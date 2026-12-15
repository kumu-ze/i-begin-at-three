import {I,P,M,R,D,BLUE,pi,save,clip,fade,at,go,out,mix,rand,rect,dot,path,line,box,text,page,corners,manuscript,draftSea} from './press.mjs'
import {three} from '../first/opening.mjs'
import {attack,spring,key,quick} from '../rhythm/time.mjs'
import {travel} from '../rhythm/travel.mjs'
import {curve} from './press.mjs'

// The gap above the back edge is measured to the rig's index pivot.
// Contact is along the underside of the pad (roughly 38 units lower).
// It takes one beat to decide, and only the finger and cap move on impact.
export function pushKey(F){
  const travelDown=travel(F,8008,8018,.28,.44)
  const up=travel(F,8027,8046,.24,.57)
  const load=travelDown-up
  const red=travel(F,8016,8024,.24,.48)*(1-travel(F,8048,8075))
  const block=travel(F,8020,8040,.27,.46)
  return {load,depth:72*load,red,block}
}
export function hover(F){
  const scale=.84*go(F,7890,7970),button=pushKey(F)
  const x=key(F,[[7839,1748],[7858,1411],[7877,1067],[7914,812],[7965,699],[8002,691],
    [8012,684],[8028,679],[8050,925],[8102,1628]])
  const h=key(F,[[7841,228],[7872,177],[7914,103],[7964,71],[7986,65],[8000,65],
    [8009,31],[8018,16],[8028,16],[8039,54],[8064,198],[8101,271]])
  const edge=594-16*scale+button.depth
  const angle=.035-.061*go(F,7870,7955)+.033*button.load+.137*go(F,8033,8081)
  const press=key(F,[[7872,0],[7910,.25],[7970,.76],[7998,.81],[8019,1],[8028,.96],[8066,.16],[8102,.09]])
  return {x,y:edge-h,edge,h,k:1.39+.86*scale,scale,angle,press,button}
}
function draft(s){
  const {c,F}=s
  rect(c,0,0,1600,900,I)
  // Move the manuscript out as the key comes forward. Its label stays in
  // view across the switch from the outlined button to the physical key.
  if(F<7872){
    const u=travel(F,7831,7872,.36,.20)
    const zoom=1+.35*u,dx=-1900*u,dy=-94*u
    save(c,()=>{
      c.transform(zoom,0,0,1,dx,dy)
      draftSea({...s,mark:(x,y,w,h)=>s.mark(x*zoom+dx,y+dy,w*zoom,h)})
    })
  }
  // The lower edge grows from the previous question. Its last corner
  // turns down to draw the key, several beats before her hand arrives.
  if(F>=7740)keyside(s)
}
export const capTime=F=>travel(F,7834,7884,.36,.43)
export function capAt(F){
  const t=capTime(F),h=hover(F),scale=h.scale,entry=.12*(1-go(F,7872,7910))
  const x0=mix(1159,270-506*scale-106*entry,t)
  const x1=mix(1366,858+86*scale+169*entry,t)
  return {x0,x1,y:mix(575,h.edge,t)-9*Math.sin(pi*t),thick:mix(82,76+145*scale+57*entry,t),
    skew:(70+106*scale+51*entry)*t,depth:172*travel(F,7841,7887)-h.button.depth,entry,t,h}
}
function keyside(s){
  const {c,F,q}=s
  const {x0,x1,y,thick,skew,depth,entry,t,h}=capAt(F),scale=h.scale
  s.layout.macro=scale*(1-go(F,8015,8078))
  const lift=go(F,8030,8058),shadow=go(F,7875,7895)
  const {load,red,block}=h.button
  const grow=travel(F,7740,7762,.32,.35),width=travel(F,7748,7773)
  if(F<7773){
    const right=x1,yy=515+(y-515)*grow
    fade(c,go(F,7740,7747)*(1-go(F,7759,7773)),()=>line(c,right,515,right,yy,BLUE,2.4))
    const a=right-(right-x0)*width,b=yy+thick*width
    if(width>0){
      path(c,[[right,yy],[a,yy],[a,b],[right,b],[right,yy]],BLUE,2)
      clip(c,a,yy,right-a,b-yy,()=>text(c,'ENTER',1262,yy+thick*.53+11*(1-width),32,P))
    }
    s.layout.enter=[a,yy,right-a,b-yy]
    return
  }
  const tip=x1+skew
  if(depth>0){
    path(c,[[x0-skew*.28,y+thick],[tip,y+thick],[tip,y+thick+depth],[x0-skew*.28,y+thick+depth]],D)
    fade(c,Math.min(1,depth/24),()=>{
      line(c,x0-skew*.28,y+thick+6,tip,y+thick+6,BLUE,5)
      for(let i=0;i<5;i++)line(c,tip+14*i*t,y+thick+.07*depth,tip+25*i*t,y+thick+.93*depth,BLUE,1.6)
    })
  }
  const outline=[[x0,y],[x1,y],[tip,y+thick],[x0-skew*.28,y+thick]]
  const cap=travel(F,7840,7873,.35,.32)
  path(c,outline,I)
  // A single line of light rolls over the bevel. Invert the type in the
  // same clipping plane, so ENTER is fully readable on both papers.
  if(cap<1)path(c,[...outline,outline[0]],BLUE,2)
  const print=ink=>text(c,'ENTER',mix(1262,mix(453-entry*106,266,scale),t),y+thick*.53,
    mix(32,57+81*scale+18*entry,t),ink)
  if(cap<1)print(P)
  if(cap>0)save(c,()=>{
    const left=x0-skew*.28-4+(tip-x0+skew*.28+10)*(1-cap)
    c.rect(left,y-3,tip-left+18,thick+6);c.clip()
    path(c,outline,P);print(I)
  })
  if(F<7859){
    const p=travel(F,7788,7841),drift=7*Math.sin(pi*p)
    fade(c,1-travel(F,7839,7859),()=>q.pointer(c,1496+152*(1-travel(F,7773,7798))-166*p+(x1-1366),756-113*p-drift+(y-575),
      .9-.44*t,P,-.06+.06*Math.sin(pi*p),5))
    s.layout.enter=[x0,y,x1-x0,thick]
  }
  if(F<7842)return
  const shade=Math.max(0,1-h.h/231)
  const span=(214+183*scale)*(1-.39*shade)
  const left=Math.min(x1-span-28,h.x-51-214*(1-shadow))
  // As the pad nears the key its reflection shortens and darkens.
  const reflection=go(F,7891,7963)*(1-lift)*(1-go(F,8000,8012))
  if(reflection>0)fade(c,.8*reflection,()=>{
    const a=h.x+107*scale-44,w=47+114*scale
    const y0=y-3-(h.h-44)*.19
    const z=key(F,[[7890,0],[7964,.92],[7998,1],[8054,0]])
    const arch=X=>y0-3.9*z*Math.sin((X-a)*.017)*Math.cos(pi*.5*(X-a)/w)
    curve(c,a-w,a+w,arch,M,3.3,4)
  })
  fade(c,shadow*(1-lift)*(.49+.44*shade),()=>{
    path(c,[[left,y],[left+span,y],[left+span+56,y+15],[left+25,y+15]],BLUE)
    for(let j=0;j<4;j++)line(c,left+26+19*j,y+21+6*j,left+span+43-13*j,y+21+6*j,BLUE,1.6)
  })
  const l=scale
  fade(c,travel(F,7863,7887),()=>{
  const ox=mix(841+159*entry,930,l),ah=mix(8,22,l),tipX=mix(666+104*entry,588,l)
  const turn=ox+16+36*l,rail=y+thick*.69
  const arrow=ink=>{
    path(c,[[ox,y+thick*.26],[turn,rail],[tipX+13+8*l,rail]],ink,ah)
    path(c,[[tipX,rail],[tipX+48+52*l,y+thick*.44],[tipX+48+62*l,y+thick*.9]],ink)
  }
  arrow(I)
  if(red>0){
    fade(c,red,()=>{
      const span=(turn+20-tipX)*travel(F,8016,8031)
      clip(c,turn+20-span,y+22,span+1,thick-27,()=>arrow(R))
      // The same red line recurs in the error, then in the six deletions.
      line(c,tip,y+thick+6,tip-(tip-x0)*block,y+thick+6,R,6)
    })
  }
  })
  const p=s.finger({x:h.x,y:h.y,scale:h.k,angle:h.angle,press:h.press,
    curl:h.press+.06*load,push:.057*attack(F,7992,44,40)})
  s.layout.pad=[...p.tip,y]
  s.layout.rejected={load,red,block}
  // The cream cap under the finger stretches into the first search slot.
  if(F>=8066){
    const t=travel(F,8066,8102,.29,.31),x=707*t
    save(c,()=>{
      c.rect(0,0,x,900);c.clip()
      rect(c,0,0,707,900,M)
      s.art('A02',346-1093*.5-149*(1-t),389-1093*.484,1093,{gazeY:.22,nod:0,hair:0},[0,0,x,900])
    })
    clip(c,x,900*(1-t),1600-x,900*t,()=>{
      rect(c,0,0,1600,900,I)
      clip(c,783,211,633,509,()=>{
        for(let i=-2;i<=3;i++){
          const ty=345+164*i+193*(1-t),px=831+157*(1-t)
          rect(c,px,ty,557,120,P);rect(c,px,ty+119,557,17,BLUE)
          path(c,[[px+557,ty],[px+575,ty+16],[px+575,ty+137],[px+557,ty+137]],M)
          rect(c,px+61,ty+25,425,66,I)
          rect(c,px+62,ty+91,425,5,M)
        }
      })
    })
    fade(c,travel(F,8080,8102),()=>{
      corners(c,783,211,633,509,BLUE,20,3)
      rect(c,1468,107,2,611,BLUE);rect(c,1461,572,16,100,P)
    })
    if(t>0&&t<1)line(c,x,0,x,900,M,3*Math.sin(pi*t))
  }
}
function look(s){
  const {c,q,F}=s
  if(F>=8240){through(s);return}
  const gaze=go(F,8112,8157),scroll=key(F,[[8131,0],[8150,.13],[8198,.87],[8219,1]])
  const view=[0,0,707,900]
  rect(c,0,0,1600,900,I)
  clip(c,...view,()=>{
    rect(c,...view,M)
    const w=1093-54*gaze
    s.art('A02',346-w*.50,389+62*gaze-w*.484,w,{
      hair:11*attack(F,8162,38,62),
      gazeY:.22-.89*scroll,
      nod:-5*gaze
    },view)
  })
  if(F<8109)s.layout.type=[1128,141,704,68]
  const paper=[783,211,633,509]
  clip(c,...paper,()=>{
    const cx=1106
    for(let i=-3;i<=3;i++){
      const y=345+164*i+418*scroll
      rect(c,cx-275,y,557,120,P)
      rect(c,cx-275,y+119,557,17,BLUE)
      path(c,[[cx+282,y],[cx+300,y+16],[cx+300,y+137],[cx+282,y+137]],M)
      rect(c,cx-214,y+25,425,66,I)
      rect(c,cx-213,y+91,425,5,M)
      if(i===-2)rect(c,cx-155,y+49,304,12,M)
    }
  })
  corners(c,...paper,BLUE,20,3)
  rect(c,1468,107,2,611,BLUE)
  rect(c,1461,572-151*gaze-255*scroll,16,100,P)
  const track=travel(F,8197,8240)
  if(F<8203)fade(c,go(F,8194,8205),()=>q.pointer(c,1441-177*track,198+282*track,1.22,P,-.14))
  if(F>=8203){
    const u=travel(F,8203,8240,.39,.29)
    const w=555+1137*u,h=122+847*travel(F,8203,8227,.34,.35),x=1108-301*u,y=476-21*u
    const open=travel(F,8203,8218,.29,.43)
    clip(c,x-w/2,y-h/2,w,h,()=>clip(c,x-w/2,y-open*h/2,w,open*h,()=>through(s,u)))
    fade(c,go(F,8194,8205),()=>q.pointer(c,1441-177*track,198+282*track,1.22,P,-.14))
  }
}
// Keep a single vanishing point as the eye follows the cursor. The paper
// gets closer, but its lit edges stop growing before they fill the field.
function through(s,enter=1){
  const {F,c,q}=s
  rect(c,0,0,1600,900,I)
  const p=travel(F,8228,8324,.36,.47)
  const d=key(F,[[8203,-.626],[8240,-.03],[8270,.62],[8302,1.35],[8324,1.55]])
  const fly=go(F,8274,8324)
  const x=1003-204*p,y=455-43*p
  fade(c,1-travel(F,8281,8324),()=>{
   for(let i=2;i>=0;i--){
    const k=Math.pow(5.2,d-.7*i)
    const u=x-73*i*(1-p)+105*(1-enter),v=y+36*i*(1-p)+21*(1-enter)
    const w=1154*k,h=267*k
    const depth=(i===0?62:34)*Math.tanh(.82*k)
    const a=i===0?P:i===1?M:BLUE
    path(c,[[u-w*.5,v-h*.5],[u+w*.5,v-h*.5],[u+w*.5-depth,v-h*.5+depth],[u-w*.5+depth,v-h*.5+depth]],i===0?BLUE:D)
    path(c,[[u-w*.5,v-h*.5],[u-w*.5+depth,v-h*.5+depth],[u-w*.5+depth,v+h*.5-depth],[u-w*.5,v+h*.5]],i===0?M:BLUE)
    const cap=[44,22,15][i]
    const sw=cap*Math.tanh(118*k/cap)*(1-.85*go(k,1.05,3.4))
    box(c,u-w*.5-sw*.5,v-h*.5-sw*.5,w+sw,h+sw,a,sw)
   }
  })
  const z=go(F,8276,8324)
  if(fly>0)fade(c,fly,()=>{
     const x=473,y=420,h=457
     clip(c,x,y-h/2,1440-x,h,()=>{
       fade(c,.31,()=>manuscript(c,x+12,y-h/2+7,1407-x,h,0,M,.88))
       rect(c,x,y-74,1442-x,148,I)
     })
     corners(c,x,y-h/2,1440-x,h,M,43,4)
     q.caret(c,1154,420,88,M)
  })
  rect(c,813-330*z,420-17*z,648*z,34*z,M)
  if(F>=8240)q.pointer(c,1264-146*go(F,8240,8278)+67*z,480-53*go(F,8240,8324),1.22-.29*Math.sin(pi*go(F,8240,8324)),P,-.14)
}
function searchOne(s){
  const {F,c,q}=s
  if(F>=8464){reverse(s);return}
  page(c,I,BLUE)
  const take=go(F,8324,8389),miss=go(F,8380,8459)
  // General position and width also index the tape in the following search.
  const x=mix(473,151,take),y=420,h=457
  const win=[x,y-h/2,1440-x,h]
  clip(c,...win,()=>{
    fade(c,.31*(1-go(F,8437,8464)),()=>manuscript(c,x+12,y-h/2+7,1407-x,h,377*miss,M,.88))
    rect(c,x,y-74,1442-x,148,I)
    const pos=807-1116*miss
    // The line carries a wave only while it is still in the window.
    const twang=24*attack(F,8362,28,52)
    const crest=X=>y+twang*Math.sin((X-pos)*.021-(F-8350)*.092)*Math.cos((X-pos)*pi/648)
    const lip=Array.from({length:109},(_,i)=>pos-324+i*6)
    path(c,[...lip.map(u=>[u,crest(u)-17]),...lip.reverse().map(u=>[u,crest(u)+17])],M)
    for(let i=1;i<3;i++)fade(c,Math.min(1,Math.abs(twang)*.036),()=>curve(c,pos-324,pos+324,X=>crest(X)+23+6*i,BLUE,2,4))
    q.caret(c,pos+347,y,88,M)
  })
  const hinge=go(F,8437,8464)
  fade(c,1-hinge,()=>{
    corners(c,...win,M,43,4)
    s.label('01',x,108,94,M)
  })
  const chase=go(F,8396,8463)
  fade(c,1-go(F,8449,8464),()=>q.pointer(c,1185-1011*chase,427+34*Math.sin(pi*chase),1.22,P,-.14+.49*chase))
  if(hinge>0)reverse(s,hinge)

}
function reverse(s,hinge=1){
  const {c,F}=s
  if(hinge===1)rect(c,0,0,1600,900,I)
  const u=go(F,8464,8492)
  const t=go(F,8492,8544)
  const left=90-90*u+61*(1-hinge),right=1491+109*u-51*(1-hinge)
  const top=217+145*u-97*t,bottom=627-100*u+32*t
  // Only the paper section fills the field. No answer is hidden behind it.
  for(const j of [-1,1]){
    const h=mix(64+76*u,156,t)*hinge,y=j<0?top:bottom
    const x0=left+(j<0?274:2)*t
    const span=right-x0-(j<0?2:274)*t
    rect(c,x0,y-h/2,span,h,P)
    if(t<1)rect(c,x0,y-h/2-j*4,span,10*hinge*(1-t),BLUE)
    const infill=go(F,8525,8545),cx=x0+span/2,count=j<0?664:803
    for(let i=0;i<3;i++)fade(c,(1-infill)*hinge,()=>line(c,x0+(j>0?1-t:t)*322,y-j*(39+15*i),x0+span,y-j*(39+15*i),M,3))
    if(infill>0){
      rect(c,cx-count/2,y-17,count*infill,34,I)
      fade(c,infill,()=>text(c,j<0?'01':'02',cx-591,y,25,I))
    }
  }
}
function searchTwo(s){
  const {F,c,q,f}=s,p=f.u
  page(c,I,BLUE)
  const turn=go(F,8650,8699),join=travel(F,8660,8700,.37,.31)
  const scan=t=>key(t,[[8561,0],[8585,.19],[8634,.84],[8655,1]])
  const amount=go(F,8545,8566)*(1-turn)
  const aperture=147+56*Math.sin(pi*p)
  const xx=1125-861*scan(F+6)+545*turn
  const yy=412-aperture+2*aperture*go(F,8625,8651)-147*turn
  for(const k of [-1,1]){
    const y=mix(412+k*aperture,k<0?272:567,join)
    const x=800+k*(1620*scan(F-(k===1?11:0))-136)
    const half=mix(78,17,join)
    clip(c,36*join,y-half,1600-72*join,half*2,()=>{
      rect(c,0,y-78,1600,156,D)
      fade(c,.33*(1-join),()=>manuscript(c,83,y-64,1450,126,118*p,M,.82))
      if(join>0)fade(c,.29*join,()=>rect(c,0,y-17,1600,34,BLUE))
      rect(c,x-662,y-78,1324,156,P)
      text(c,k===-1?'01':'02',x-591,y,25,I)
      const w=k===1?803:664
      rect(c,x-w/2,y-17,w,34,I)
    })
  }
  box(c,800-158*amount,357,316*amount,109,BLUE,3)
  fade(c,amount,()=>text(c,'0 / 2',800,410,49,P))
  fade(c,turn*(1-join),()=>q.caret(c,800,412,109,M))
  const hand=travel(F,8655,8700)
  fade(c,travel(F,8545,8565),()=>q.pointer(c,mix(xx,1165,hand),mix(yy,538,hand)+49*Math.sin(pi*hand),
    1.16-.03*hand,P,.09+.31*go(F,8625,8657)-.62*hand))
  fade(c,join,()=>{corners(c,653,300.5,294,229,M,40,4);text(c,'YOU',730,351.5,27,M)})
}
function searchThree(s){
  const {F,c,q}=s
  if(F>=8820){iris(s);return}
  page(c,I,BLUE)
  const trace=go(F,8700,8742),recover=travel(F,8791,8820,.34,.30)
  const returnToWidth=go(F,8700,8729)
  fade(c,.45*(1-returnToWidth),()=>{
    for(const i of [-1,1]){
      const w=mix(1528,385,trace),y=mix(i<0?272:567,402+97*i,trace)
      rect(c,800-w/2,y-17,w,34,BLUE)
    }
  })
  const x=800,w=294+442*trace
  const H=229+247*trace
  const sweep=travel(F,8797,8820,.28,.4)
  if(recover>0){
    dot(c,1039,504,14*recover,M,5*recover)
    fade(c,Math.sin(pi*recover),()=>dot(c,1039,504,126-105*recover,BLUE,2.2))
  }
  fade(c,1-sweep,()=>{
    c.translate(1039,504);c.scale(1-.80*recover,1-.85*recover);c.translate(-1039,-504)
    corners(c,x-w/2,415-H/2,w,H,M,40,4)
    text(c,'YOU',x-w/2+77,415-H/2+51,27,M)
    // Restore the surviving THIRD receipt, not a free-standing ideogram.
    clip(c,x-w/2,415-H/2,w,H,()=>{
      at(c,1039,504,0,.64,()=>{
        c.translate(-1136,-521)
        three(c,s.f,F-8694,{base:false,cursors:false,label:false})
      })
      if(F>=8710)q.caret(c,x+299,496,75,M)
    })
  })
  const arrow=go(F,8763,8819)
  q.pointer(c,1165-862*arrow,538+45*arrow-59*Math.sin(pi*arrow),1.13,P,-.22)
}
function iris(s){
  const {F,c,q}=s
  rect(c,0,0,1600,900,I)
  const t=go(F,8820,8868),k=go(F,8832,8868)
  const x=mix(1039,1246,t),y=mix(504,422,t)
  const r=14+88*out(F,8820,8847)+156*Math.sin(pi*t)-44*k
  save(c,()=>{
    c.beginPath();c.ellipse(x,y,r,r*(1+.448*k),0,0,2*pi);c.clip()
    const w=3890-3075*k
    clip(c,x-r,y-w*.058,r*2,w*.116,()=>q.paperboat(c,x-w*110/340,y-w*2/340,w,P,0,1))
  })
  {
    c.beginPath();c.ellipse(x,y,r,r*(1+.448*k),0,0,2*pi)
    c.lineWidth=7+7*k;c.strokeStyle=t<.015?P:M;c.stroke()
  }
  q.pointer(c,303,583,1.13,P,-.22)
}
export function doubt(s){
  if(s.F<8102)draft(s)
  else if(s.F<8324)look(s)
  else if(s.F<8545)searchOne(s)
  else if(s.F<8700)searchTwo(s)
  else searchThree(s)
}
