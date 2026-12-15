import {inkyEdge} from '../first/cargo.mjs'
import {messages,desk} from './window.mjs'
// The flange, wave, and later the rolled paper all use physical positions,
// not a second oscillator for the text. Every group can be sought directly.
import {I,P,M,R,BLUE,go,mix,clamp} from '../core/shared.mjs'
import {cast} from './press.mjs'
import {ring} from './counters.mjs'
import {poly,below,region,inverse} from './paper.mjs'
const pi=Math.PI
const slope=(water,x)=>Math.atan((water(x+3)-water(x-3))/6)
const tilt=(water,x)=>Math.min(.314,Math.max(-.314,slope(water,x)))
function unpin(b){
 const {F,layout:l,word,info,s}=b
 const [x,y,r]=l.circle||[439,456,209]
 const R=r+73,h=103,span=2.63*R
 info.style='release'
 word(s,0,0,span,h,I,{cell:g=>{
  const theta=g.x/R,j=g.i/(s.length-1)
  const t=l.peel?.(j)??go(F,2200+8*(1-j),2219)
  const fall=go(F,2200,2219),edge=1-fall,scale=1-.30*fall
  // Arc-length parametrisation: release along the normal only. A local
  // horizontal recoil would let the last E collide with the preceding C.
  const dtheta=theta*edge
  const spread=(edge>1e-6?Math.sin(dtheta)/edge:theta)*scale
  const cx=mix(x,350,fall)+R*spread+45*Math.sin(fall*pi)
  const cy=mix(y-R,393,.41*fall+.59*t)+R*(1-Math.cos(dtheta))*scale
  return {...g,w:g.w*scale*(1-.123*Math.sin(fall*pi)),h:g.h*scale,x:cx,y:cy,a:dtheta,fg:t>.2?BLUE:I}
 }})
}
function wave(b){
 const {F,n,s,info,text,layout:l,metric}=b
 const water=l.wave||l.water||(()=>456)
 info.style='contact-wave'
 const [from,to]=n===19?[73,625]:[85,978]
 const letters=Array.from(s),len=(em)=>letters.reduce((z,c)=>z+metric(c,em).w,0)
 const size=92*(to-from)/len(92)
 const chars=letters.map(c=>metric(c,size)),lower=chars.reduce((m,c)=>Math.max(m,c.bot),0)
 const sink=(go(F,2328,2349)-go(F,2350,2372))*17
 let pen=from
 const sit=s.indexOf('sit')
 chars.forEach((m,j)=>{
   const x=pen+m.w/2;pen+=m.w
   const a=tilt(water,x),gap=lower+10-(n===20&&j>=sit&&j<sit+3?sink:0)
   const px=x+Math.sin(a)*gap,y=water(x)-Math.cos(a)*gap
   text(m,px,y,0,0,I,{a,base:true})
 })
 info.advance=pen-from
}
function tangent(b){
 const {layout:l,F,s,word,info}=b,[x,y,slope]=l.tangent||[580,452,-.12]
 const a=Math.atan(slope),h=161,dist=h/2+9
 info.style='tangent'
 const cx=x+Math.sin(a)*dist,cy=y-Math.cos(a)*dist
 word(s,cx,cy,862,h,I,{a})
}
function dimension(b){
 const {F,n,s,info,word,line,edges}=b
 info.style='projection'
 const d=1-go(F,1969,1999)
 const x=801,y=677,h=160,w=1120
 word(s,x+9*d,y-32*d,w,h,M,{decor:true})
 word(s,x,y,w,h,I)
 if(d>0)for(const e of edges)line(e.x-e.w/2,e.y-e.h/2,e.x-e.w/2+9*d,e.y-e.h/2-32*d,BLUE,1.5)
}
function deeply(b){
 const {F,s,layout:l,info,text,fit}=b
 const {x=1238,upper=341,lower=735,a=-.04}=l.deeply||{}
 const [first,second]=[s.slice(0,s.indexOf(',')+1),s.slice(s.indexOf(',')+1).trim()]
 const firstBeat=go(F,3410,3426),secondBeat=go(F,3438,3468)
 const voice={mode:'italic',ls:-4.1,wt:490}
 const one=fit(first,176,611,voice),two=fit(second,159,535,{...voice,wt:530})
 info.style='silk'
 text(one,x-12*(1-firstBeat),upper+21*(1-firstBeat),0,0,I,{a:a*.55,layer:'front',alpha:1-go(F,3546,3549)})
 text(two,x+46+7*(1-secondBeat),lower+9*(1-secondBeat),0,0,P,{a,layer:'front',stroke:I,sw:2.8})
}
function circleWord(b){
 const {F,s,layout:l,text,info}=b
 const [x,y,r]=l.circle||[439,456,209]
 info.style='inside'
 text(s,x,y-64,64,1.71*r,I,{stroke:P,sw:5})
}
function lineAndTide(b){
 const {n,F,s,layout:l,word,text,fit,info}=b
 const w=l.water||l.wave||(()=>500),edge=below(w)
 const p=go(F,2441,2498)
 info.style='tidal-edge'
 if(n===22){
  const cy=mix(226,208,p),x=mix(613,627,p),m=fit(s,86,838),a=mix(-.21,-.036,go(F,2438,2464))
  text(m,x,cy,0,0,I,{a,layer:"front"});text(m,x,cy,0,0,P,{a,layer:"front",decor:true,clip:below(z=>w(z)-721*(l.night||0))})
 }else if(n===23){
  const cx=745,cy=231,a=-.055,m=fit(s,99,1096)
  text(m,cx,cy,0,0,P,{a})
  const k=go(F,2555,2602)
  for(let i=0;i<3;i++){
   const y=cy+52+8*i
   text(m,cx+(i-1)*k*14,cy+98,0,0,M,{a,reflect:true,alpha:.6-i*.16,clip:region(0,y,1600,4),decor:true,bounds:[cx-m.w*.5-18,y,m.w+36,5]})
  }
 }else if(n===24)word(s,805,222,1350,175,M,{stroke:I,sw:4})
}
function arms(b){
 const {n,F,p,s,layout:l,info,text}=b
 const j=s.indexOf(','),w=s.split(' '),k=Math.ceil(w.length/2)
 const a=j<0?w.slice(0,k).join(' '):s.slice(0,j+1)
 const d=j<0?w.slice(k).join(' '):s.slice(j+1).trim()
 if(n===26){
   const pick=go(F,2782,2816)
   text(a,393,139,113-25*pick,611,pick>.54?P:M,{a:-.048+.027*pick,wt:624})
   text(d,1198,139,88+25*pick,611,pick>.54?M:P,{a:.021+.027*pick,wt:624})
   info.style='reverse-current'
   return
 }
 const v=go(p,.41,.59),tilt=n===28?.085*v:0
 const side=n===30?[[224,182],[751,182],F>=3260?78:81,I]:n===62?[[245,643],[439,752],84,M]:
  n>=58?[[424,741],[1175,741],78,I]:[[396,139],[1204,142],85,P]
 const [lft,rgt,em,col]=side
 const c=l.ink||col,other=n===62?P:c===I?BLUE:M
 info.style='exchange'
 const W=n===30?373:n===62?280:628
 text(a,...lft,em,W,v<.5?c:other,{a:n===28?-.11*(1-v):-.025,stroke:n===30?P:null,sw:8})
 const m=text(d,...rgt,em,W,v<.5?other:c,{a:tilt+.028,stroke:n===30?P:null,sw:8})
 if(n===28){
  const broken=go(p,.30,.47)*(1-go(p,.48,.72))
  if(!broken)return
  for(let i=0;i<3;i++){
   const y=409+i*11,clip=region(rgt[0]-m.w*.81,y,m.w*1.62,6-i)
   text(m,rgt[0]+(i-1)*broken*27,422,0,0,M,{a:-.07,reflect:true,alpha:broken*(.81-.16*i),clip,decor:true})
  }
 }
}
export function chorus(b){
 const {n,s,F,layout:l,word,windowO,info}=b
 const re=n>=108,plate=l.plate
 if(n===35||n===108){
  const [x,y,w,h]=plate?.type||[800,477,1350,201],a=plate?.angle??-.08727
  const sea=l.wave||((z)=>485-.08749*(z-800)),waterside=below(sea)
  info.style='plate/sea'
  word(s,x,y,w,h,P,{a,stroke:I,sw:3})
  // A second *colour* through a mask, from exactly the same contours.
  for(const e of b.edges)b.shape(e.path,I,{clip:waterside})
 }else if(n===38||n===111){
  const O=ring(38),[first,last]=s.split('O'),a=go(F,b.r.a+Math.ceil((b.r.b-b.r.a)*.51),b.r.b-1)
  info.style='plate/anchor'
  const bow=(x)=>((x-698)/583)**2
  const height=188
  word(first,636,328,1062,height,I,{cell:g=>{
   const u=bow(g.x)
   return {...g,y:292+u*68+a*32*(1-u),a:.00037*(g.x-698)*(1-.5*a)}
  }})
  windowO(O,I,{prop:!re||!!l.propO})
  word(last,1452,395,108,height,I,{a:.229})
 }else if(n===41||n===114){
  const [before,after]=s.split('O'),O=ring(41),a=.055
  info.style='plate/tail'
  const angle=l.plate?.lip||[-.8,.97],lip=new Path2D()
  lip.moveTo(O.cx,O.cy);lip.arc(O.cx,O.cy,130,...angle);lip.closePath()
  word(before,582,196,953,251,I,{a,stroke:M,sw:2.4})
  windowO(O,I,{lip})
  word(after,1427,273,144,251,I,{a})
 }else if(n===44){
  info.style='plate/frame'
  const [x,y,w,h]=plate?.type||[800,232,1198,209]
  if(plate?.cap>y-h){
    word(s,x,y,w,h,P)
    const wet=region(0,plate.cap,1600,900-plate.cap)
    for(const e of b.edges)b.shape(e.path,I,{clip:wet})
  }else word(s,x,y,w,h,I)
 }
}
export function first(b){
 const {n,s,F,info,layout:l,word,text,point,line,metric,fit}=b,ink=l.ink
 if(n===15)return dimension(b)
 if(n===16)return circleWord(b)
 if(n===17){
  info.style='outside'
  text(s,989,222,69,802,I,{a:-.055})
 }else if(n===18)unpin(b)
 else if(n===19||n===20)wave(b)
 else if(n===21)tangent(b)
 else if(n>=22&&n<=24)lineAndTide(b)
 else if([26,28,30].includes(n))arms(b)
 else if(n===29){
  const p=go(F,3089,3150)
  const mask=l.edge?poly([[0,0],[l.edge[0],0],[l.edge[1],900],[0,900]]):null
  text(s,mix(829,1130,p),mix(171,270,p),83,mix(986,735,p),P,{a:-.053,invert:mask,inverted:I})
 }else if(n===31){
  const [x,y,a]=l.cloth||[1220,365,-.105],d=1-go(F,3321,3351),cut=s.indexOf('unite')
  const m=fit(s,82,563),v=metric(s.slice(0,cut),m.z),u=metric(s.slice(cut),m.z)
  text(v,...point(x+55*go(F,3362,3406),y,a,-u.w/2-27*d,0),0,0,ink||I,{a,stroke:P,sw:4,layer:'front'})
  text(u,...point(x+55*go(F,3362,3406),y,a,v.w/2+27*d,0),0,0,ink||I,{a,stroke:P,sw:4,layer:'front'})
 }else if(n===32)deeply(b)
 else if(n===33){
  const [x,y,a]=l.cloth||[1180,315,-.105]
   const reveal=go(F,3548,3557)
   text(s,x+22*(1-reveal),y,119+7*reveal,558,P,
     {a,mode:'italic',alpha:reveal,layer:'front',stroke:I,sw:6})
 }
 else if(n===34){
   const p=l.seaPan||0,lift=go(F,3674,3706),w=s.split(' '),o={a:-.07-.046*p,layer:'front',stroke:I,sw:6}
   const lean=go(F,3579,3623)
   text(w.slice(0,4).join(' '),1204-752*p-52*lift,219-83*p-32*lift-9*lean,90-9*lift,602,P,o)
   text(w.slice(4).join(' '),1260-693*p-96*lift,338-76*p-86*lift-10*lean,93-11*lift,530,P,o)
 }else if([35,38,41,44].includes(n))chorus(b)
 else if(n===36){
  const [u,v,k]=l.ring||[800,237,46],x=u-160,y=Math.max(76,v-k-70)
  const fitRing=l.aperture?new Path2D():null
  if(fitRing)fitRing.arc(...l.aperture,0,pi*2)
  text(s,x,y,89,732,fitRing?P:I,{invert:fitRing,inverted:I})
  info.style='iris-paper'
 }
 else if(n===37){
  const dy=33*(go(F,3822,3855)-go(F,3856,3903))
  const last=s.lastIndexOf(' '),c=metric(s.slice(last+1),85)
  const whole=metric(s,85),hang=.69*(go(F,3822,3858)-go(F,3858,3915))
  const px=800-(whole.w-c.w)*.5*hang-178*go(F,3890,3914)
  b.phrase([s.slice(0,last+1),{s:s.slice(last+1),fg:'#227463',mode:'italic'}],px,767+dy,85,1126,ink||I)
 }else if(n===39){
  const last=s.lastIndexOf(' ')
  b.phrase([s.slice(0,last+1),{s:s.slice(last+1),mode:'italic'}],769,142,88,1240,ink||I)
 }
 else if(n===40){
  const a=-.082*go(F,4092,4135),m=text(s,425,175,94,649,ink||I,{a})
  const start=metric(s.slice(0,s.indexOf('run')),m.z).w-m.w/2,tip=metric('run',m.z).w
  const u=go(F,4093,4125)
  if(u>0)line(...point(425,175,a,start,48),...point(425,175,a,start+tip*u,48),I,3)
 }
 else if(n===42){
   const tint=F<4225?{invert:below(x=>inkyEdge(x,F)),inverted:P}:{}
   text(s,800,112,89,1091-72*go(F,4201,4237),F<4225?I:P,{layer:'front',...tint})
 }
 else if(n===43){
  const w=s.split(', '),p=go(F,4351,4384)
  text(w[0]+',',431,111,82,669,ink||P,{a:-.065})
  text(w[1],1170,120-p*21,91,462,M,{a:.025,mode:"italic",wt:600})
  }else if(n>=45&&n<=56)messages(b)
 else if(n>=57&&n<=62)desk(b)
 else return false
}
