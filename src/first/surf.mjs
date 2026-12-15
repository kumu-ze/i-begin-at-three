// The wind and the passing wave share a clock with the original
// STIMULATIONS plate. The crest hands its boat to the ring at F3713.
import {I,M,P,D,BLUE,pi,tau,clamp,mix,go,out,pulse,at,save,clip,fade,rect,page,dot,arc,path,line,curve,cropped,stage,below,rand} from './kit.mjs'
import {travel} from '../rhythm/travel.mjs'
import {hem} from './cloth.mjs'
import {key,quick} from '../rhythm/time.mjs'
import {seaLevel,plates} from './plates.mjs'
const {sin,cos,exp,atan}=Math
const bump=(x,w)=>exp(-(x*x)/(w*w))
const filled=(c,d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))}
function plume(c,x,y,dx,dy,h,col){
 const n=Math.hypot(dx,dy)
 if(n<.5)return
 at(c,x,y,Math.atan2(dy,dx),1,()=>{
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(n*.12,-h,n*.27,-h*.69,n,0)
   c.quadraticCurveTo(n*.25,h*.98,0,0);c.fillStyle=col;c.fill()
 })
}
// A breaking wave drawn as nested swept arcs. The foam points at the
// tangent, while the trailing seams stand up and become the wind in her hair.
function barrel(c,F){
 const t=Math.max(0,F-3523),v=go(F,3550,3626),fall=go(F,3605,3673),turn=travel(F,3607,3674,.24,.29)
 const bloom=go(F,3536,3582)
 const cx=442+40*v-1515*turn,cy=452+78*(1-bloom)-38*fall
 const base=210+103*bloom+39*v-23*fall,top=4.02+1.13*bloom+1.11*v+.50*fall
 const phase=t*.041+1.08*bloom
 const pos=(u,o=0)=>{
   const a=1.9+(top-1.9)*u,r=base+o+7*sin(phase-u*11)+4*sin(phase*1.3-u*18)-184*u**6
   return [cx+1.16*r*cos(a)+143*u**3,cy+r*sin(a)+50*u**5]
 }
 const strip=(a,b,inset,span,col)=>{
   let q=[],r=[]
   for(let i=0;i<=84;i++){
     const u=mix(a,b,i/84),j=sin(pi*i/84)**.68
     q.push(pos(u,inset+span*j));r.push(pos(u,inset))
   }
   path(c,[...q,...r.reverse()],col)
 }
 strip(.02,.978,-38,129,M)
 strip(.05,.98,-52,36,I)
 strip(.11,.94,42,15,I)
 for(let j=0;j<5;j++){
    const a=.04+j*.024+.019*sin(j*.5+phase),b=.63+j*.059
    strip(a,b,-58-10*j,j%3?2.1:5.2,j===4?P:j%2?M:BLUE)
 }
 // Scallops are curved knives on the leading edge. Each is carried
 // forward by the crest, and loses its width as it is shed.
 strip(.092,1.01,13,64,P)
 const blade=(u,w,base,tip,color)=>{
   const q=pos(u,base),b=pos(u+w*.72,base+tip*.88),end=pos(u+w,base+tip)
   c.beginPath();c.moveTo(...q)
   c.quadraticCurveTo(...pos(u+w*.65,base*.7),...end)
   c.quadraticCurveTo(...pos(u+w*.73,base+tip*.65),...pos(u+w*.43,base+tip*.60))
   c.quadraticCurveTo(...pos(u+w*.5,base+tip*.4),...q)
   c.fillStyle=color;c.fill()
 }
 for(let j=0;j<12;j++){
    const f=(j/12+t*.0027)%1,u=.09+f*.88,g=sin(pi*f)**.7
    const l=(.08+.08*rand('rF',j))*g
    blade(u,l,58*g,26*g+22*rand('rG',j)*g,P)
    blade(u+.02,l*1.04,48*g,-(71+44*rand('rH',j))*g,P)
    blade(u+.035,l*.83,18*g,-(30+38*rand('rI',j))*g,I)
    if(j%2)blade(u+.001,l*.78,77*g,21*g,I)
 }
 strip(.26,.90,41,4,I)
 strip(.07,.79,-39,17,M)
 strip(.76,1.006,-14,28,P)
 for(let j=0;j<11;j++){
   const n=(j*.61803399+t*.009)%1,life=sin(pi*n)
   const u=.43+.39*(j%7)/7
   const [a,b]=pos(u,22+120*n)
   const x=a+159*n,y=b-100*n+142*n*n
   const w=life*(28+7*(j%6))
   plume(c,x,y,w,-18*life+21*n,5+6*life,j%3?P:M)
 }
 // A second, narrow arc tears off. The crest never crosses the reading area.
 for(let j=0;j<5;j++){
   const v=(t*.0057+.17*j)%1
   const u=.16+.67*v
   strip(u*.69,u,105+16*j,4+j%3*3,j%2?M:P)
 }
}
// Used by C18a and the letterpress view of C18b. Keep the water tangent
// under the short hull until the rising lip throws the boat clear of it.
export function rising(F){
 // The gaze, shoreline and hull lead the same way. The camera overtakes
 // the boat once. Let it glide before a single lift into the circular seal.
 const t=F-3559,run=go(F,3558,3647)
 const pan=travel(F,3604,3675,.21,.31)
 const drive=go(F,3630,3687),flat=go(F,3672,3713)
 const launch=travel(F,3650,3703,.385,.49)
 const x=key(F,[[3523,1025],[3566,1089],[3613,1279],[3653,1098],[3680,1207],[3707,1246]])
 const cy=628-37*run,w=118+77*run+101*pan-92*launch
 const h=z=>mix(cy+17*sin(z*.012-t*.052)+29*sin(z*.0067-t*.043)
   -148*drive*bump(z-(1360-233*drive),292),seaLevel(z),flat)
 const waterAngle=atan((h(x+4)-h(x-4))/8)
 const a=.76*waterAngle*(1-launch)-.27*pulse(F,3647,3675,3704)
 const heave=h(x)-.195*w
 const y=mix(heave,229,launch)-23*sin(launch*pi)
 return {x,y,w,h,a,flat,pan,run,drive,spring:launch}
}
function offshore(c,F,g){
 const t=Math.max(0,F-3523),{h,flat,pan}=g
 const sky=1-flat
 for(let j=0;j<9;j++){
   const n=(j*.391+.006*t*(.38+.093*(j%7))+.32*pan)%1
   const x=266+1390*n,y=42+448*rand('gust',j)-58*n
   const space=go(y,350,455)+(1-go(y,350,455))*(1-go(x,716-724*pan,864-724*pan))
   const len=48+170*rand('gust-x',j)
   fade(c,sky*.65*space*sin(pi*n),()=>plume(c,x,y,len,-.09*len,1.3+j%4,j%3?P:M))
 }
 // Set the near lines at a different phase and speed from the horizon.
 below(c,h,M)
 if(flat<1)fade(c,1-flat,()=>below(c,z=>h(z)+8+6*sin(.012*z-t*.113),I))
 for(let j=0;j<23;j++){
   const y=z=>mix(h(z-5*j)+19+j*17+(j+3)*1.08*sin(z*.012-t*.069+.19*j),seaLevel(z)+22+j*17+(3+j*.93)*sin(z*.012-(F-3713)*.072+j*.22),flat)
   const sw=j===15?3+11*flat:j%4?1.35:3.2
   fade(c,(1-flat)*.48,()=>curve(c,-8,1608,y,j===15?P:BLUE,sw,8))
   fade(c,flat,()=>curve(c,-8,1608,y,j===15?P:I,sw,10))
 }
 for(let j=0;j<20;j++){
   const speed=1.7+.85*(j%7)+j*.078
   const x=-400+((j*349+speed*t+1040*(1-pan))%2272),l=(j*73)%303+91
   const row=15+((j*37)%366)
   const y=z=>h(z-55)+row+10*sin(.009*z-t*.094+j)
   const p=[],q=[]
   for(let i=0;i<=20;i++){
      const u=i/20,z=x+l*u,dy=sin(pi*u)**1.7*(2+row*.041)
      p.push([z,y(z)-dy]);q.push([z,y(z)+dy*.54])
   }
   fade(c,sky,()=>path(c,[...p,...q.reverse()],j%3?P:M))
 }
}
function crest(c,F,g){
 const {x,y,w,h,a,run,pan,flat,spring}=g
 const t=Math.max(0,F-3559),bring=go(F,3559,3583)*(1-spring)
 const bow=x+.324*w,stern=x-.25*w
 const offset=21+23*sin(t*.073)
 fade(c,bring,()=>{
   for(let j=0;j<8;j++){
     const tail=stern-105-44*j,level=z=>h(z)+5+j*9+6*sin(z*.044-t*.19+j)
     curve(c,tail,stern+(5*j),level,j%2?M:P,j%3?2:5,3)
   }
   for(let j=0;j<13;j++){
      const p=(rand("splash",j)+t*(.014+j%3*.003))%1
      const wave=sin(pi*p),side=j%4?-1:1
      const z=(side<0?stern:bow)+side*(124+22*(j%6))*p
      const r=1.8+3*(j%3)
      const yy=mix(h(z),h(z)-62-offset,pan*.41)-wave*(23+12*(j%5)+46*pan)
      plume(c,z,yy,side*wave*(r*4.9),wave*(p-.38)*55,r*wave,j%3?P:M)
   }
 })
 if(spring>0){
   for(let j=0;j<4;j++){
     const p=quick(F,3677+4*j,3706+2*j)
     if(p<=0)continue
     const r=107+22*j,from=pi*(1.43-j*.32)-spring*2
     arc(c,1246,240,r,from,from+tau*p,j?P:M,j?1.6:7.5)
   }
   for(let i=0;i<6;i++){
     const p=go(F,3694+i*2,3713)
     if(p>0)line(c,115-i*21,252+i*19,115-i*21+(646+i*40)*p,252+i*19+(-88+i)*p,i%2?BLUE:P,2+i*.33)
   }
   fade(c,1-spring,()=>{
     for(let j=0;j<6;j++){
       const u=x-76+28*j
       plume(c,u,h(u),x-u+(j-2.5)*4,y-h(u)+65,3+j%3*1.6,j%3?P:M)
     }
   })
 }
}
export function windSea(c,f){
 const {F,shared}=f,g=rising(F),{x,y,w,h,a,run,pan}=g
 page(c,I,null)
 if(F<3677)barrel(c,F)
 offshore(c,F,g)
 crest(c,F,g)
 const move=pan
 const size=1860+162*go(F,3536,3612)+151*pan
 const ax=500-size*.272-42*run-1619*move
 const ay=412-size*.269+12*(1-go(F,3536,3586))+90*move
 // Pan past the actor to the paper boat, revealing the water behind her.
 let info
 if(F<3670)info=stage(c,f,'K07',ax,ay,size,{wind:true})
 if(F>=3558)fade(c,go(F,3558,3576),()=>{
   at(c,x,y,a,w/340,()=>path(c,[[-165,-5],[-115,1],[-25,-91],[18,-27],[43,-47],[77,5],[130,0],[165,-5],[92,62],[-94,62]],I))
   shared.paperboat(c,x,y,w,P,a)
 })
 return {ink:P,cloth:hem(F),protect:[...cropped(info),[x-w*.52,y-w*.32,w*1.04,w*.6]],boat:[x,y,w,a],seaPan:move,wave:h}
}
