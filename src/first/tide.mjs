// C10-C16. The contact and the reflected hull are sampled from the
// very same height function as the letters. All timing is absolute.
import {I,M,P,D,BLUE,pi,tau,mix,go,out,pulse,clamp,at,save,clip,fade,rect,dot,arc,path,line,curve,below,rand,stage} from './kit.mjs'
import {key,spring,attack} from '../rhythm/time.mjs'
const {sin,cos,atan}=Math
function taper(c,x0,x1,height,thickness,col){
 if(x1-x0<1)return
 const a=[],b=[]
 const n=Math.min(64,Math.max(10,Math.ceil((x1-x0)/10)))
 for(let i=0;i<=n;i++){
    const p=i/n,x=mix(x0,x1,p),y=height(x),d=thickness*sin(pi*p)**1.4
    a.push([x,y-d]);b.push([x,y+.56*d])
 }
 path(c,[...a,...b.reverse()],col)
}
export function compass(c,F,x,y,r){
 const rad=r+39,u=go(F,1988,2061),rake=go(F,2051,2164),n=1-go(F,2142,2171)
 const phase=-pi+tau*(u*.77+.66*rake)
 fade(c,go(F,1991,2008)*n,()=>{
   for(let i=0;i<3;i++){
     const a=phase+i*1.24
     const b=a+.1+.81*u,Q=rad+i*14
     arc(c,x,y,Q,a,b,i===1?I:BLUE,i===1?5:2)
     dot(c,x+cos(b)*Q,y+sin(b)*Q,5-i,I)
   }
   const target=x+cos(phase)*rad,s=y+sin(phase)*rad
   for(let j=0;j<3;j++){
     const len=129+70*j,off=45-j*7
     const h=z=>729-.199*z+(31+j*19)*sin(z*.008-.047*F+j*.3)
     const tip=mix(1699-j*52,456,go(F,2004+j*7,2171))
     taper(c,tip-len*2.3,tip,h,7+j*3,j===1?I:BLUE)
   }
 })
}
// Draw a widening surface ring as a projected ellipse on a moving sheet.
// One crest has already left the finger when the next one is born.
export function touch(c,F,w,hand){
 const {x,y}=hand
 const on=go(F,2219,2246)*(1-go(F,2429,2456))
 if(on<=0)return
 save(c,()=>{
   below(c,w.height)
   fade(c,on,()=>{
    for(const [j,start] of [2228,2257,2313,2368,2424].entries()){
      if(F<start||F>start+112)continue
      const t=(F-start)/112,r=13+458*t,q=1-(1-t)**2
      const ox=[648,754,1020,1149,930][j]+39*t
      fade(c,1-q*q,()=>{
        for(let n=0;n<3;n++){
          const d=r-18*n
          if(d<1)continue
          const pts=[]
          for(let i=0;i<=74;i++){
            const a=pi*i/74,X=ox+d*cos(a)
            pts.push([X,w.height(X)+.268*d*sin(a)+15*q])
          }
          path(c,pts,n===0?P:I,n===0?6:1.7)
        }
      })
    }
    // The surface receives a trailing, refracted shadow of the fingertip.
    const wet=go(F,2230,2274)*(1-go(F,2406,2432))
    for(let j=1;j<=8;j++){
      const a=x-27+11*sin(j*.88-F*.127),b=x+244+18*j
      taper(c,a+j*10,b,z=>w.height(z)+j*14+3*sin(z*.05+F*.211+j*.38),wet*(8-.67*j),j<3?I:BLUE)
    }
   })
 })
}

// Counter-current in the deeper water. The uppermost line remains the
// physical water surface. Accent lines are clipped to its wet side.
export function inkSea(c,F,w,dark,amount){
 const Q=go(F,2220,2338),speed=go(F,2660,2850)
 const t=(F-2220)*.051+2.7*speed
 const amp=12+23*Q+19*speed
 const damp=1-go(F,3060,3118)
 fade(c,amount*damp,()=>save(c,()=>{
    below(c,w.height)
    const color=dark?M:P
    const v=x=>Math.max(w.height(x)+85,w.y0+233+amp*sin(.009*x-t)-30*cos(x*.0043-.9*t)-58*sin(.006*x+t*.47))
    const z=x=>w.y0+340+65*sin(.005*x-t*.87)+16*cos(.012*x-.54*t)
    below(c,v,dark?I:BLUE)
    curve(c,-6,1606,v,color,3.8,6)
    for(let j=1;j<6;j++)curve(c,-6,1606,x=>v(x-13*j)+16*j,j===4?color:dark?BLUE:M,j===4?3:1.5,7)
    below(c,z,dark?D:I)
    for(let i=0;i<14;i++){
       const n=(rand('drifting',i)+.00064*(F-2100)*(2+rand('velocity',i)))%1
       const x=2180*n-580
       const off=(i%6)*13
       const k=i%2
       const h=s=>k?z(s)+off:v(s)-19-off
       taper(c,x,x+125+i%4*72,h,4+i%3*2,k?BLUE:color)
    }
    for(let j=0;j<8;j++){
       const x=((j*467+2170-(F-2220)*5.56)%2170+2170)%2170-418
       const lift=4+(j%3)*5
       const n=x=>w.height(x)+lift+3.6*sin(x*.015+F*.17)
       taper(c,x,x+285,n,3.7+j%3,dark?(j%3?M:P):P)
    }
 }))
}
export function shiver(c,f,ship,amount){
 const {F,shared}=f,{x,y,a,size,w}=ship
 const t=F-2500,front=x+.30*size,back=x-.26*size
 const loose=go(F,2645,2757),heel=pulse(F,2856,2896,2945)
 fade(c,amount,()=>{
   // Reprint only slivers of the reflected hull, below its own tangent.
   save(c,()=>{
     below(c,w.height)
     const scale=size/340
     for(let i=0;i<10;i++){
        const offset=16+9*i+6*sin(.083*t+.28*i),height=4+(i%3)
        const strip=x=>w.height(x)+offset
        fade(c,.81-.069*i,()=>save(c,()=>{
           below(c,strip)
           c.beginPath()
           c.moveTo(x-size,0)
           for(let j=-36;j<=36;j++){
             const z=x+j*size/36
             c.lineTo(z,strip(z)+height)
           }
           c.lineTo(x+size,0);c.closePath();c.clip()
           c.translate(x+(4+.9*i)*sin(.152*t+.77*i),y+scale*130);c.scale(1,-.82)
           shared.paperboat(c,0,0,size,M,a)
        }))
     }
     for(let i=0;i<5;i++){
        const slope=.04+.018*i
        const len=(98+52*i+177*loose)*(1-.35*heel)
        const z=back+22*i
        const y0=X=>w.height(X)+11+i*9+(z-X)*slope+4*sin(X*.02-.13*t-.8*i)
        taper(c,z-len,z,y0,3.2+.61*i,i===2?P:M)
     }
   })
   // Ordinary bow spray is deliberately small. It gains height at the
   // current reversal and again when the paper climbs over the large lip.
   const kick=pulse(F,2588,2621,2664)+pulse(F,2717,2760,2819)+pulse(F,2966,3013,3076)
   for(let j=0;j<14;j++){
     const p=(rand('wake',j)+t*(.018+j%5*.002))%1
     const life=sin(pi*p)
     const leading=j%4===0
     const u=(leading?front:back)+(leading?1:-1)*(78+rand('length',j)*192)*p
     const lift=21+32*rand('heel',j)+56*kick*rand('break',j)
     const v=w.height(u)-lift*life
     const a=Math.atan(w.slope(u))+(leading?1:-1)*(.8*(2*p-1))
     const r=(1.1+(j%4)*.87)*(1+.55*kick)
     at(c,u,v,a,life,()=>{
         path(c,[[-r*2.1,0],[0,-r],[r*3.4,0],[0,r]],j%3?M:P)
     })
   }
 })
}
// A current passing through two terminals becomes the balance's compass.
export function exchange(c,F){
 const q=go(F,2674,2719)*(1-go(F,2831,2856))
 if(!q)return
 fade(c,q,()=>{
    const progress=go(F,2690,2849)
    const base=261+24*sin(pi*progress)
    const signal=z=>{
       const input=go(z,404,776),stop=go(z,967,1231)
       const h=base+23*sin((z-341)*.028-F*.11)*(1-input)
       return h+18*stop*Math.tanh(6*sin(z*.023-F*.10))
    }
    const x=mix(199,1401,progress)
    curve(c,199,1401,signal,BLUE,2.1,3)
    curve(c,Math.max(x-229,199),x,signal,M,5,3)
    dot(c,x,signal(x),8,P)
    dot(c,x,signal(x),17,M,2)
    for(const k of [199,1401])dot(c,k,signal(k),9,M,2.5)
 })
}

// Look up from under the travelling rail. The eyelid shares its angle.
// The image is the original editable K01 eye in a moving die, not a still.
export function blind(c,f){
 const F=f.F,amount=pulse(F,2857,2901,2945)
 const r=go(F,2864,2894)*(1-go(F,2909,2938))
 if(amount<=0)return
 save(c,()=>{
   c.moveTo(-1777,0);c.lineTo(0,10);c.lineTo(1777,0)
   c.lineTo(1777,1600);c.lineTo(-1777,1600);c.closePath();c.clip()
   for(let j=0;j<9;j++){
     const u=j*.68
     curve(c,-1400,1400,x=>20+12*j+5*sin(.0075*x+u-.087*F),j%4?BLUE:M,j%4?1.6:3.7)
   }
   const close=go(F,2897,2912)
   const y=294+75*(1-amount)
   const centre=182-361*go(F,2862,2936)
   const w=714*(.52+.48*r),h=199*r*(1-.967*close)
   const shape=new Path2D()
   shape.moveTo(centre-w,y)
   shape.bezierCurveTo(centre-w*.36,y-1.5*h,centre+.26*w,y-1.25*h,centre+w,y)
   shape.bezierCurveTo(centre+.33*w,y+1.43*h,centre-w*.31,y+1.32*h,centre-w,y)
   shape.closePath()
   if(r>.025)save(c,()=>{
     c.clip(shape);rect(c,-1200,0,2400,800,P)
     const z=1.09+.63*amount
     stage(c,f,'K01',centre-409*z,y-508*z,1672*z,{gazeX:-34+81*amount,gazeY:-8,hair:4})
   })
   if(r>.025){c.lineWidth=7*r;c.strokeStyle=M;c.stroke(shape)}
   for(let j=0;j<4;j++){
     const x=centre-712+365*j+106*go(F,2866,2926)
     line(c,x,y+h+73,x+176,y+h+73,M,3)
   }
 })
}
export function timepiece(c,F,x,y,r,tilt){
 const turn=go(F,3118,3189),back=go(F,3189,3276),out=go(F,3284,3339)
 const open=go(F,3118,3148)*(1-out)
 const spin=key(F,[[3118,-2.1],[3144,-.15,'start'],[3152,.18,'drop'],[3167,.42],
   [3172,2.52,'rush'],[3188,2.43,'snap'],[3199,.23,'start'],[3216,-.21,'drop'],
   [3227,-1.72,'rush'],[3246,-2.18,'drop'],[3254,-4.48,'rush'],[3268,-4.25,'snap'],[3339,-5.69]])
 const radius=r+38
 fade(c,open,()=>{
   save(c,()=>{
      if(F>=3189&&F<3300)clip(c,0,F<3276?245:289,1100,656,()=>rays())
      else rays()
   })
   function rays(){
     for(let i=0;i<3;i++){
       const a=spin+tau*i/3,R=radius+i*17
       arc(c,x,y,R,a,a+1.29,BLUE,i===1?2:5)
       dot(c,x+cos(a)*R,y+sin(a)*R,i===1?6:10,I)
       dot(c,x+cos(a)*R,y+sin(a)*R,i===1?3:5,M)
     }
   }
   // In A.D. the paper occupies the lower half of the chronometer.
   // B.C. empties it from the opposite direction.
   save(c,()=>{
      c.arc(x,y,r-11,0,tau);c.clip()
      const v=319+96*turn-157*back
      const shock=-19*attack(F,3199,32,48)
      const h=z=>y+118+63*sin(F*.057-.28)+.74*tilt*(z-x)+(18+shock*.38)*sin(z*.013-spin)+shock
      below(c,h,M)
      for(let j=0;j<5;j++)curve(c,x-r,x+r,z=>h(z-10*j)+11*j,BLUE,j===0?3.2:1.4)
   })
 })
}
export function timeBackground(c,F){
 if(F<3189)return
 const lead=go(F,3189,3250),shift=go(F,3240,3320),end=go(F,3315,3339)
 const bottom=go(F,3192,3258)
 const floor=45*attack(F,3254,43,60)
 const edge=x=>921-bottom*141+(x-700)*.096+38*sin(.007*x-F*.047)-end*412-floor*(.87+.35*sin(.008*x))
 below(c,edge,M)
 fade(c,1-end,()=>{
    for(let i=0;i<10;i++)curve(c,0,1600,x=>edge(x)+7+i*12+(13+i)*sin(x*.005+i*.13+.068*F),BLUE,i%4?1.3:3.2)
 })
 // The diagonal above the new horizon is the opening edge of C17a.
 path(c,[[1600,0],[1600-611*end,0],[1600-960*end,900],[1600,900]],P)
}
