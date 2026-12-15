import {travel} from '../rhythm/travel.mjs'
import {key,band,attack,spring,quick} from '../rhythm/time.mjs'
import {pins,fractions,drawX,penCurve,pinEcho,helm,follow,contactWave} from './resonance.mjs'
import {silk} from '../art/laugh.mjs'
import {compass,touch,inkSea,shiver,blind,timepiece,timeBackground} from './tide.mjs'
import {charge,switchboard,dizzy} from './polarity.mjs'
import {construction} from './draft.mjs'
import {cloth,hem} from './cloth.mjs'
import {windSea} from './surf.mjs'
import {I,M,P,BLUE,D,pi,tau,clamp,mix,go,out,pulse,ring,at,save,clip,fade,rect,page,dot,arc,path,line,curve,text,scaleDial,cropped,stage,screen,below} from './kit.mjs'

// One physical coordinate for the pin, tip, water, baseline and hull. All F are
// file frames. No animation state is retained between seeks.
const x0=209,x1=1382
const crooked=x=>456+112*Math.sin(tau*(x-x0)/(x1-x0))+11*Math.sin(4*pi*(x-x0)/(x1-x0))
const straighten=(x,F)=>456+(crooked(x)-456)*(1-go(F,1956,1999))
const v=(x,q,n)=>Math.exp(-((x-q)**2)/(2*n*n))
export function swell(F){
  const sea=go(F,2438,2507),press=go(F,2220,2280),burst=go(F,2715,2801),panic=go(F,2943,3005)
  const A=press*(58+19*sea+24*burst+6*panic)
  const y0=456+84*sea-11*burst+30*go(F,2785,2830)-47*go(F,3070,3110)
  const omega=tau/1130
  // Ramp the current, including its derivative, into the higher speed.
  const drift=(f,d)=>f<=-d?0:f>=d?f:d*(1+f/d)**2*.25
  const distance=3.85*(F-2418)+2.12*drift(F-2670,17)+1.52*drift(F-2820,18)
  const argument=x=>omega*(x-580-distance)-1.94
  const power=charge(F),ripple=contactWave(F)
  const reach=x=>go(F,2220+Math.abs(x-648)*.069,2254+Math.abs(x-648)*.069)
  const pinch=pulse(F,2219,2235,2278)
  const sit=pulse(F,2335,2350,2373)
  const ruler=pulse(F,2397,2406,2423)
  const front=648-9.7*Math.max(0,F-2231)
  // The right-hand breaker has to hit the real lower lip of L024.
  // Restrict the collision to the type bed, far from the slim open bow.
  const breaker=F>=2606&&F<2663?pulse(F,2606,2635,2663):0
  function height(x){
   const waterLine=y0+A*reach(x)*Math.sin(argument(x))+
    pinch*(31*v(x,front,83)-7*v(x,front-123,62))*go(F,2219,2226)+
    19*sit*v(x,521,127)+16*ruler*v(x,580,302)+ripple(x)
   const level=power?power.height(x,waterLine,y0,A,argument(x),omega):waterLine
   if(!breaker||x<760||x>1600)return level
   const lip=1116+278*go(F,2606,2651)
   const rise=261*breaker*v(x,lip,191)*go(x,760,1030)*(1-go(x,1408,1600))
   return Math.max(310,level-rise)
  }
  const slope=x=>(height(x+1)-height(x-1))/2
  return {A,y0,argument,reach,height,slope,power,glyph:height,crest:580+distance+(1.94-pi/2)/omega}
}
export function radiusTip(F){
  const turn=-.905*pi*(1-helm(F))
  return [439+209*Math.cos(turn),456+209*Math.sin(turn)]
}
export function handState(F){
  const w=swell(F),b=go(F,2312,2379),d=go(F,2430,2487)
  const x=follow(F),strike=.42*band(F,'bass',8,18)*go(F,2146,2199)*(1-go(F,2418,2466))
  const y=w.height(x)-33*(1-go(F,2119,2168))-108*d
  return {x,y,F,scale:1.045+.202*go(F,2180,2222)-.355*go(F,2261,2312)+.093*b,
    angle:mix(.04,.005,go(F,2117,2192))+.105*pulse(F,2215,2256,2306)-.176*d-.047*strike,
    press:go(F,2199,2238)-go(F,2418,2466)}
}
function gridPaper(c,F){
  page(c,P,null)
  const file=1-go(F,1926,1956)
  if(file>0)clip(c,97,73,1404*file,102,()=>{
    text(c,'paper.svg',100,104,29,I,'left');line(c,97,153,1502,153,I,2)
  })
}
function firstLine(c,f){
  const {F,shared}=f
  gridPaper(c,F)
  const p=drawX(F),x=mix(x0,x1,p),wire=penCurve(F,straighten)
  construction(c,F,x,wire)
  dot(c,x0,456,10,I)
  fade(c,.42*(1-go(F,1852,1901)),()=>line(c,x0,456,x1,456,BLUE,1.4))
  let three=[]
  if(F>=1956){
    const j=quick(F,1954,1963)*(1-go(F,1974,1985))
    const shift=42*j
    for(let u=1;u<=6;u++){
      curve(c,x0,x,t=>straighten(t,F)+u*shift/6,u<6?M:I,u<6?2:5,5)
    }
  }
  curve(c,x0,x,wire,I,7,5)
  for(const [i,s] of fractions.entries()){
    const a=mix(x0,x1,s),b=wire(a),progress=go(F,pins[i]-8,pins[i])
    three.push([a,b])
    if(progress>0){
      line(c,a-21,b,a+21,b,BLUE,2);dot(c,a,b,11*progress,I);dot(c,a,b,4*progress,M)
      pinEcho(c,F,i,a,wire)
    }
  }
  return {ink:I,points:three,pen:[x,wire(x)],objects(){shared.pointer(c,x,wire(x),1.24-.042*band(F,'bass',8,19),P,-.14*Math.sin(p*tau))}}
}
function ripples(c,F,w,dark,k=1){
  const ink=dark?M:I
  fade(c,k,()=>{
    for(let j=1;j<=14;j++){
      fade(c,(dark?.48:.26)*(1-j/16),()=>{
        curve(c,-180,1780,x=>w.y0+17*j+(w.height(x-6*j)-w.y0)*(1-j*.014),ink,j%4?1.4:3.1,11)
      })
    }
    for(let j=0;j<43;j++){
      const x=-173+((113*j+F*1.33)%1944),n=1+j%11
      fade(c,.37*(1-n/14),()=>{
        curve(c,x,x+15+(j*17)%65,z=>w.y0+17*n+(w.height(z-6*n)-w.y0)*(1-n*.014),ink,2,6)
      })
    }
  })
}
export function circleState(F){
  const r=209+32*go(F,2199,2207)+11*spring(F,2201,15,7)*(1-go(F,2210,2219)),x=648-r
  // Real delays across the entire upper bow span eight frames at most.
  const peel=i=>go(F,2200+8*(1-clamp(i)),2211+8*(1-clamp(i)))
  return {circle:[x,456,r],peel}
}
function circlePaper(c,f){
  const {F,shared}=f
  if(F>=2220)return surface(c,f)
  gridPaper(c,F)
  const l=circleState(F),[cx,cy,r]=l.circle,[ex,ey]=radiusTip(F)
  const xp=mix(x0,0,go(F,2045,2142)),xe=mix(x1,1603,go(F,2120,2168))
  const intro=key(F,[[1983,0],[1992,.47,'drop'],[1998,.503],[2009,1.076],[2021,.972],[2036,1]])
  const fill=key(F,[[1985,0],[2009,.38,'start'],[2023,.461,'drop'],[2036,.982],[2059,1,'drift']]),fall=go(F,2200,2219)
  const apron=x=>mix(936,710-.199*x,fill)
  if(fill>0){
    below(c,apron,M)
    fade(c,fill,()=>screen(c,38,750,356,104,I,14))
  }
  curve(c,xp,xe,t=>straighten(t,F),I,7-4*intro,6)
  if(F<2021)dot(c,xp,456,10,I)
  if(F>=1989){
    const radius=r*intro
    const toXY=(s,d=0)=>{
      const t=-pi+s*pi,detach=l.peel(s),a=radius+d
      return [cx+a*Math.cos(t),cy+(1-detach)*a*Math.sin(t)]
    }
    const lip=Array.from({length:97},(_,j)=>toXY(j/96))
    const bowl=Array.from({length:97},(_,j)=>[cx+Math.cos(pi*j/96)*radius,cy+Math.sin(pi*j/96)*radius*(1-fall)])
    path(c,[...lip,...bowl],P);path(c,[...lip,...bowl,[cx-radius,cy]],I,5)
    if(intro>.5){
      path(c,Array.from({length:85},(_,j)=>[cx+Math.cos(pi*j/84)*(radius-16),cy+Math.sin(pi*j/84)*(radius-16)*(1-fall)]),BLUE,1.2)
      for(let j=0;j<49;j++){
        const s=j/48,d=j%6===0?21:(j%3===0?13:8),t=pi*s
        const a=toXY(s,7),b=toXY(s,d+7)
        if(s>.016&&s<.99)line(c,...a,...b,I,j%6===0?2.1:1.4)
        const lo=q=>[cx+Math.cos(t)*(radius+q),cy+Math.sin(t)*(radius+q)*(1-fall)]
        if(s>.01&&s<.99)line(c,...lo(6),...lo(6+d),I,j%6===0?2.1:1.4)
        if(F>=2173&&F<2220){
          const step=go(F,2172+s*24,2175+s*24)
          if(step>0)dot(c,...toXY(s,1),step*(3.6+2.4*l.peel(s)),BLUE)
        }
      }
    }
    if(F>=2058){
      const a=go(F,2058,2072)
      if(F>=2143){
        const wedge=go(F,2143,2168)
        path(c,[[cx,cy],...lip.slice(75),[cx,cy]],M)
        line(c,cx,cy,...lip[75],I,2*wedge+.01)
      }
      line(c,cx-r,cy,cx+r,cy,I,3)
      line(c,cx,cy,mix(cx,ex,a),mix(cy,ey,a),I,5)
      dot(c,cx,cy,13,I);dot(c,cx,cy,4,P)
      dot(c,ex,ey,12,I);dot(c,ex,ey,6,M)
      const sweep=go(F,2081,2164)
      if(F<2219)fade(c,1-go(F,2198,2212),()=>shared.pointer(c,mix(1317,cx-56,sweep),506+26*sweep,.89,I,.08,2))
    }
  }
  if(F<2082){
    const a=go(F,1982,2051),pos=mix(933,439,a)
    shared.caret(c,pos,straighten(pos,F),77,BLUE,F<2062)
  }
  if(F<2081)shared.pointer(c,1382-65*go(F,2044,2081),456+50*go(F,2044,2081),1.14,P)
  compass(c,F,cx,cy,r)
  return withFinger(c,f,{...l,ink:I,radius:[ex,ey]})
}
function withFinger(c,f,l){
  const {F}=f
  if(F<2104||F>2487)return l
  const h=handState(F)
  const protect=[[h.x-5,h.y-26,Math.min(148,1605-h.x),68]].filter(b=>b[2]>0)
  return {...l,finger:[h.x,h.y],protect,objects(){
    const info=save(c,()=>f.art.finger(c,h))
    if(F>=2168&&F<2240){
      const v=1-go(F,2222,2238),q=pulse(F,2173,2197,2219)
      dot(c,h.x,h.y,13*v+2*q,I);dot(c,h.x,h.y,7*v+2*q,M)
    }
  }}
}
function surface(c,f){
  const {F}=f,w=swell(F),height=w.height
  page(c,P,null)
  const wet=go(F,2219,2271)
  below(c,x=>height(x)+mix(Math.max(0,254-.175*x),0,wet),M)
  if(F<2274)fade(c,1-wet,()=>screen(c,38,750,356,104,I,14))
  ripples(c,F,w,false,wet)
  if(F>=2438)nightSweep(c,F,w,travel(F,2438,2500,.33,.39))
  else {
    // The night front propagates from below. At the word change it has just
    // reached the tangent, whose phase does not reset at F2438.
    const fill=travel(F,2406,2438,.28,.37)
    if(fill>0)save(c,()=>{
      below(c,x=>height(x)+653*(1-fill))
      rect(c,-8,0,1616,909,D);ripples(c,F,w,true)
    })
    curve(c,-3,1605,height,fill>.986?M:I,4.8,4)
  }
  if(F>=2220&&F<2272){
    const q=go(F,2220,2272)
    fade(c,1-q,()=>at(c,648,height(648),0,1,()=>{
      c.scale(1,.215);dot(c,0,0,12+150*q,BLUE,4)
    }))
  }
  if(F<2438){
    inkSea(c,F,w,false,go(F,2219,2275)*(1-travel(F,2406,2438,.28,.37)))
    touch(c,F,w,handState(F))
  }
  const px=580,py=height(px),m=w.slope(px)
  if(F>=2398&&F<2476){
    const slide=go(F,2438,2476),u=-528+2350*slide,v=611+1084*slide
    for(const [a,b] of [[u,-12],[12,v]])if(a<b)line(c,px+a,py+m*a,px+b,py+m*b,I,4)
    if(F<2438){dot(c,px,py,10,P);dot(c,px,py,6,I)}
  }
  return withFinger(c,f,{wave:height,tangent:[px,py,m],ink:I,night:F>=2438?go(F,2438,2500):0})
}
function nightSweep(c,F,w,k=1){
  if(k>=1){
    page(c,I,null);below(c,w.height,D)
    ripples(c,F,w,true);curve(c,-8,1608,w.height,P,4.8,6);return
  }
  // The slit is the sea. Both ink faces use this same contour.
  rect(c,0,0,1600,900,P)
  below(c,w.height,D);ripples(c,F,w,true)
  curve(c,-8,1608,w.height,M,5,6)
  if(k>0)save(c,()=>{
    below(c,x=>w.height(x)-721*k)
    rect(c,-8,-8,1616,930,I);below(c,w.height,D)
    ripples(c,F,w,true);curve(c,-8,1608,w.height,P,4.8,6)
  })
}
export function hullState(F){
  const w=swell(F)
  const x=key(F,[[2499,562],[2576,650],[2638,434],[2658,434],[2716,596],[2781,783],
    [2819,845],[2877,807],[2925,815]])+(w.power?.dx||0)
  const size=key(F,[[2499,189],[2579,339],[2631,189],[2680,189],[2785,366],[2856,366],
    [2938,422],[3063,422],[3115,376]])+(w.power?.zoom||0)
  // A keel takes its pitch from the water under *both* ends. A single
  // normal at its centre used to flip on the short front of the AC wave.
  const r=size*.238
  const a=Math.atan(Math.max(-.82,Math.min(.82,(w.height(x+r)-w.height(x-r))/(2*r))))
  // Fit the keel at 25 stations, so pitching in a trough never floats the hull.
  const k=size/340,s=Math.sin(a),cs=Math.cos(a)
  let y=Infinity
  for(let j=0;j<=24;j++){
    const u=mix(-94,92,j/24)*k,h=62*k
    y=Math.min(y,w.height(x+u*cs-h*s)-u*s-h*cs)
  }
  y-=4.2*k
  return {x,y,a,size,w}
}
function voyage(c,f){
  const {F,shared}=f,{x,y,a,size,w}=hullState(F)
  nightSweep(c,F,w)
  const ship=out(F,2499,2525)
  const td=go(F,2945,2963)
  inkSea(c,F,w,true,go(F,2500,2540))
  shiver(c,f,{x,y,a,size,w},go(F,2500,2526)*(1-go(F,3075,3092)))
  switchboard(c,F,{x,y,a,size,w})
  if(F>=2945){
    dizzy(c,F,w,x,y)
    const heel=go(F,2968,2983)*(1-go(F,3049,3076))
    for(const x of [396,1204]){
      const y=x===396?399-209*heel:399-207*heel
      // The horizon remains level. Two registration notches catch the words.
      const bump=x===396?pulse(F,2975,2985,3009):pulse(F,3027,3036,3050)
      fade(c,.66*heel,()=>line(c,x-179,y+5*bump,x+179,y+5*bump,M,2.1))
    }
    const spread=travel(F,2944,2972,.26,.45)
    line(c,800-800*spread,399,800+800*spread,399,M,2)
    for(const d of [-1,1])line(c,800+d*37*spread,399,800+d*80*spread,399,P,6*spread)
    dot(c,800,399,9*spread,M,2)
    fade(c,.58*td,()=>screen(c,70,761,387,79,BLUE,12))
  }
  // Roll the swell into the circular dial, keeping one registered hull.
  // Its moving waterline leaves a short arc on the face of the clock.
  if(F>=3075){
    const t=travel(F,3075,3118,.3,.46),lay=travel(F,3076,3118,.22,.34)
    const sx=mix(x,449,t),sy=mix(y,399,t)-91*Math.sin(pi*t),sw=mix(size,302,t),ang=mix(a,.30,t)
    const edge=Y=>mix(-582,489,lay)+Y*(530/900)
    const face=()=>{c.beginPath();c.moveTo(-4,0);c.lineTo(edge(0),0);c.lineTo(edge(900),900);c.lineTo(-4,900);c.closePath()}
    fade(c,go(F,3093,3118),()=>rect(c,0,0,1600,900,I))
    face();c.fillStyle=P;c.fill()
    if(lay>0){
      line(c,edge(0),0,edge(900),900,M,4)
      line(c,edge(0)-26,0,edge(900)-26,900,BLUE,1.4)
    }
    const hull=[sx,sy,sw,ang]
    return {boat:hull,point:shared.boatPoint(...hull),wave:w.height,ink:P,night:1,objects(){
      const u=go(F,3075,3108),r=219+94*(1-u),ax=sx,ay=sy+9
      const ring=(col,shipInk)=>{
        for(let j=0;j<2;j++)fade(c,Math.sin(pi*t),()=>{
          const a=t*4+j*pi
          arc(c,ax,ay,r+18+j*8,a,a+2.52,col,3)
          dot(c,ax+(r+18+j*8)*Math.cos(a),ay+(r+18+j*8)*Math.sin(a),5,col)
        })
        if(lay>0)fade(c,lay,()=>{
          for(let i=0;i<72;i++){
            const z=tau*i/72+tau*(1-u)*.14,L=i%6===0?17:8
            line(c,ax+r*Math.cos(z),ay+r*Math.sin(z),ax+(r+L)*Math.cos(z),ay+(r+L)*Math.sin(z),col,i%6?1.8:3)
          }
          arc(c,ax,ay,r-7,pi*1.05,pi*1.95,col,1.7)
          at(c,ax,ay,ang,1,()=>{
            line(c,-205,90,205,90,col,5)
            for(const j of [-1,1])dot(c,j*205,90,6,col)
          })
        })
        shared.paperboat(c,...hull.slice(0,3),shipInk,ang,0)
      }
      ring(M,P)
      save(c,()=>{face();c.clip();page(c,P,null);ring(BLUE,I)})
      const old=hullState(F-13)
      shared.pointer(c,mix(old.x+size*.5+63,451,t),mix(old.y+Math.sin(old.a)*size*.51-77,546,t),1.15+.16*t,P,mix(old.a*.51-.12,.30,t))
    }}
  }
  const hull=[x,y,size,a],pivot=shared.boatPoint(x,y,size,a)
  const q=go(F,2856,2944)
  const rail={x:800+652*(q-.5),y:key(F,[[2856,1212],[2879,635],[2900,409],[2921,630],[2945,1192]]),angle:(a+.057)*.316}
  return {wave:w.height,boat:hull,point:pivot,ink:P,night:1,rail,objects(){
    clip(c,x-size*.61,y-size*.59,size*1.22*ship,size*1.18,()=>{
      if(F>=2662&&F<3075)at(c,x,y,a,size/340,()=>{
        path(c,[[-165,-5],[-116,1],[-25,-91],[18,-27],[43,-47],[77,5],[90,4],[130,0],[165,-5],[92,62],[-94,62]],I)
      })
      shared.paperboat(c,x,y,size,P,a,0)
    })
    if(F>=2730){
      const old=hullState(F-13),dx=624*(1-go(F,2730,2761))+42*pulse(F,2790,2836,2891)
      const dy=-77+23*pulse(F,2776,2818,2869)-41*pulse(F,2905,2942,2997)
      const py=old.y+Math.sin(old.a)*size*.51+dy
      const smoothFloor=.5*(332+py+Math.hypot(332-py,39))
      shared.pointer(c,old.x+size*.5+63+dx,smoothFloor,1.15,P,old.a*.51-.12)
    }
    if(F>=2856&&F<2945){
      // Near gunwale turns around one pin with the horizon dead level.
      at(c,rail.x,rail.y,rail.angle,1,()=>{
        path(c,[[-1800,-49],[0,0],[1800,-51],[1800,1600],[-1800,1600]],I)
          blind(c,f)
        path(c,[[-1800,-49],[0,0],[1800,-51]],P,13)
        dot(c,0,0,9,I);dot(c,0,0,4,P)
      })
    }
  }}
}
export function steady(F){
  const punch=pulse(F,3157,3188,3243)
  const angle=.30*(1-go(F,3118,3180))-.138*punch+.05*pulse(F,3213,3251,3293)
  const slip=go(F,3265,3313),arrest=go(F,3305,3321),bluff=go(F,3314,3330)
  const x=451-82*punch+54*pulse(F,3213,3251,3275)-183*slip+17*arrest+3*bluff
  const y=524+22*(1-go(F,3118,3158))-12*punch-19*pulse(F,3231,3256,3271)+93*slip-9*arrest-11*bluff
  return {x,y,angle,pen:angle-.63*slip+.16*arrest+.48*bluff,slip}
}
function balance(c,f){
  const {F,shared}=f,q=1+.32*go(F,3218,3308),x=449,y=408,r=219
  const {x:u,y:h,angle,pen,slip}=steady(F)
  page(c,P,null)
  const peel=travel(F,3167,3208,.31,.34)
  const edge=[489+116*go(F,3118,3145)+1009*peel,1019+712*peel]
  if(peel<1){
    const [e,h]=edge
    path(c,[[e,0],[2050,0],[2050,900],[h,900]],I)
    if(peel>0){
      line(c,e,0,h,900,M,8*Math.sin(pi*peel))
      line(c,e-12,0,h-12,900,BLUE,1.7)
    }
  }
  if(peel>0)path(c,[[0,900-223*peel],[849*peel,900],[0,900]],M)
  timeBackground(c,F)
  const p=(u,v)=>[x+(u-x)*q,y+(v-y)*q]
  const pt=p(u,h)
  return {pointer:pt,edge,boat:[x,y,302*q,angle],dial:[x,y,r*q],ink:F<3189?P:I,
    objects(){
      at(c,x,y,0,q,()=>{
        c.translate(-x,-y)
        timepiece(c,F,x,y,r,angle)
        for(let j=0;j<72;j++){
          const t=tau*j/72
          if((F<3189||F>=3300||Math.sin(t)>-.79)&&!(F>=3292&&j>=23&&j<30)){
            line(c,x+r*Math.cos(t),y+r*Math.sin(t),x+(r+(j%6?8:17))*Math.cos(t),y+(r+(j%6?8:17))*Math.sin(t),BLUE,j%6?1.8:3)
          }
        }
        arc(c,x,y,r-7,pi*1.05,pi*1.95,BLUE,1.7)
        at(c,x,y,angle,1,()=>{
          line(c,-205,90,205,90,BLUE,5)
          for(const j of [-1,1])dot(c,j*205,90,6,BLUE)
        })
        shared.paperboat(c,x,y-9,302,I,angle)
        if(slip>.02&&F<3317){
          const z=go(F,3293,3317)
          for(let i=0;i<3;i++){
            const t=.92-i*.14
            line(c,u+21+88*(1-z)*t,h-9-38*(1-z)*t+i*6,u+17,h-6+i*6,I,2.6)
          }
        }
      })
      // Carry the face of the clock through the eye of the next close-up.
      const turn=travel(F,3299,3339,.44,.3)
      if(turn>0)save(c,()=>{
        const r=1080*turn,mid=449+210*turn
        c.arc(mid,408,r,0,tau);c.clip()
        page(c,P,null)
        const cam=laughCamera(3339)
        stage(c,f,'A08',cam.x-21*(1-turn),cam.y+9*(1-turn),cam.w,{F:3339})
        if(r>2)fade(c,1-go(turn,.45,.93),()=>dot(c,mid,408,r-2,M,5))
        if(r>18)fade(c,1-go(turn,.45,.93),()=>dot(c,mid,408,r-17,BLUE,1.6))
      })
      shared.pointer(c,...pt,1.31*q,P,pen,6)
    }}
}
export function laughCamera(F){
  // Hold the last half-beat for the look, then let the scarf take the cut.
  const push=travel(F,3345,3415,.42,.45)
  const release=travel(F,3415,3492,.37,.48)
  const k=.848+.313*push-(1.161-1600/1672)*release
  const x=76-258*push+182*release,y=67-192*push+125*release
  return {x,y,k,w:k*1672,push,release,near:F>=3382}
}
function laugh(c,f){
  const {F,shared}=f,g=laughCamera(F)
  page(c,P,null)
  const {tide,late,tip}=silk(F)
  // The two voices ride separate edges of the same piece of cloth.
  const info={cloth:hem(F),deeply:{
    x:1238,upper:341+10*Math.sin(.045*(F-3450)),lower:745+.26*late+.30*tip+.10*tide+18*go(F,3492,3530),
    a:-.024+.037*Math.sin((F-3442)*.061)
  },ink:I,protect:[]}
  if(F>=3449&&F<3549){
    const t=key(F,[[3449,0],[3479,.55],[3515,.96],[3548,1]])
    const u=go(F,3449,3475),water=x=>179-13*Math.sin((x-1160)*.014-F*.043)-.058*(x-1274)
    const px=1096+280*t,py=water(px)-48*u
    const step=(water(px+1)-water(px-1))*.5
    fade(c,u,()=>{
      const start=px-224*u,end=px+162*u
      const pts=[]
      for(let i=0;i<=60;i++){const x=mix(start,end,i/60);pts.push([x,water(x)])}
      for(let i=60;i>=0;i--){const x=mix(start,end,i/60);pts.push([x,water(x)+12*Math.sin(pi*i/60)])}
      path(c,pts,M);shared.paperboat(c,px,py,145*u,I,.58*Math.atan(step))
    })
  }
  info.objects=()=>{
    const toward=stage(c,f,'A08',g.x,g.y,g.w)
    info.protect.push(...cropped(toward))
    if(F<3380||F>=3451&&F<3498){
      const e=steady(3338),u=go(F,3339,3363),s=F<3380?1-go(F,3360,3380):go(F,3451,3470)*(1-go(F,3481,3498))
      fade(c,s,()=>shared.pointer(c,mix(449+(e.x-449)*1.32,68,u),mix(408+(e.y-408)*1.32,650,u),mix(1.31*1.32,.87,u),P,mix(e.pen,-.37,u),6))
    }
    if(F>=3549)cloth(c,F,()=>windSea(c,f))
  }
  // The fabric takes the old line out of print. The new one is waiting
  // on the dark reverse, instead of being superimposed across the folds.
  if(F>=3514&&F<3549)info.foreground=()=>cloth(c,F,()=>windSea(c,f))
  return info
}
export const water={C09:firstLine,C10:circlePaper,C11:circlePaper,C12:surface,C13:voyage,C14:voyage,C15:voyage,C16:balance,C17:laugh}
