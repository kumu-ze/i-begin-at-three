// Closing credits · local frame numbers, 1600 × 900 logical coordinates.
// The cut in the paper boat remains open as the last wave recedes.
import {I,P,M,D,BLUE,pi,tau,mix,go,out,at,save,clip,fade,rect,dot,line,arc,curve,text,path} from '../first/kit.mjs'
import {font} from './fonts.mjs'
import {paperboat} from './shared.mjs'
const {sin,cos,sqrt,abs,min,max}=Math
export const OUTRO=408
const type=(c,s,x,y,px,ink=P,voice='user',weight=500,spacing=0,where='left')=>{
 font(c,voice,px,weight,spacing);c.textAlign=where;c.fillStyle=ink;c.fillText(s,x,y)
 return c.measureText(s).width
}
const label=(c,s,x,y,ink=M)=>type(c,s,x,y,22,ink,'mono',590,2.7)
function light(c,x,y,r,col){
 if(r<=0)return
 at(c,x,y,0,r/40,()=>{
   c.beginPath();c.moveTo(0,-44)
   c.quadraticCurveTo(2,-2,39,0);c.quadraticCurveTo(2,2,0,44)
   c.quadraticCurveTo(-2,2,-39,0);c.quadraticCurveTo(-2,-2,0,-44)
   c.fillStyle=col;c.fill()
 })
}
const bob=(x,t)=>6*sin(x*.025-t)+3*sin(x*.044-.61*t)
function aperture(c,x,y,r,a,b,ink,w){
 if(b-a>.0001)arc(c,x,y,r,a,b,ink,w)
}
// The two words share the dot. Its x coordinate is computed from the real
// type advances, so the combined title is centered, including the italic.
export function signature(c,x,y,z,amount=1,showDot=true){
 const left='Kumuze',right='Codex',size=145*z
 font(c,'serif',size,580,-4*z);const a=c.measureText(left).width
 font(c,'italic',size*1.05,570,-3.6*z);const b=c.measureText(right).width
 const axis=x+(a-b)*.5,space=z*51
 const px=axis+(1-amount)*24*z
 type(c,left,px-space,y,size,P,'serif',580,-4*z,'right')
 type(c,right,axis+space-(1-amount)*24*z,y,size*1.05,M,'italic',570,-3.6*z)
 if(showDot)dot(c,axis,y-45*z,10*z,P)
 return [axis,y-45*z]
}
const ping=(dt,span=23)=>dt>0&&dt<span?Math.sin(pi*dt/span)**.7:0
// A small moon over a sea cut from the same circle as the pupil.
function seascape(c,F){
 const a=out(F,0,64),progress=go(F,4,388),p=F*.033
 const cx=381,cy=435,rad=255,moon=73+7*sin(p*.28)
 const y=x=>461+9*sin(.019*x-p)+6*sin(.038*x-.68*p)
 const boatX=254+235*progress,scale=160+26*sin(pi*progress)
 const tilt=.56*Math.atan((y(boatX+3)-y(boatX-3))/6)
 fade(c,go(F,0,27),()=>{
   const ring=1.48*a
   for(const d of [-1,1]){
     const t=d>0?0:pi
     aperture(c,cx,cy,rad+22,t-ring,t+ring,BLUE,2)
     for(const j of [-1,1]){
       const theta=t+ring*j
       dot(c,cx+(rad+22)*cos(theta),cy+(rad+22)*sin(theta),4.1,M)
     }
   }
   for(let j=0;j<96;j++){
     const theta=j*pi/48-.9+progress*.25,r=rad+3,l=j%8?3.4:10
     if(j/96>=a)break
     line(c,cx+r*cos(theta),cy+r*sin(theta),cx+(r+l)*cos(theta),cy+(r+l)*sin(theta),j%8?BLUE:M,j%8?1.55:2.4)
   }
   save(c,()=>{
     c.arc(cx,cy,rad*a,0,tau);c.clip()
     rect(c,0,0,730,850,D)
     const sx=419-79*progress,sy=282-11*sin(pi*progress)
     dot(c,sx,sy,moon,M)
     dot(c,sx+51-28*progress,sy-22,moon*.94,D)
     for(const [n,x,y] of [[0,325,253],[2,510,289],[4,240,290],[7,455,352],[8,305,349]]){
       const k=ping(F-(.12+n*60/130)*60,46)
       if(k)light(c,x,y,20*k,M)
     }
     for(const [x,b,r] of [[239,289,13],[511,290,21],[555,385,10],[194,382,8],[453,353,6],[475,223,7],[545,342,5],[288,356,4]])light(c,x,b,r*(1+.25*sin(p+x)),P)
     c.beginPath();c.moveTo(42,768)
     for(let x=42;x<=716;x+=3)c.lineTo(x,y(x))
     c.lineTo(716,768);c.closePath();c.fillStyle=I;c.fill()
     curve(c,46,706,y,P,3,3)
     for(let j=1;j<22;j++){
       const sea=x=>463+j*12.6+9*sin(.019*x-p+j*.24)+6*sin(.038*x-.68*p-j*.16)+j*.64*sin(.012*x+p*.77-j*.21)
       curve(c,45,722,sea,j%4===1?M:BLUE,j%4===1?2.3:1.5,3)
       const x=boatX+24*sin(p+j*.69),r=(19+17*sin(j*.75+p))*(1-j/26)
       curve(c,x-r,x+r,sea,P,3,2)
     }
     paperboat(c,boatX,y(boatX)-scale*.19,scale,P,tilt,0)
   })
 })
}
function coda(c,F){
 rect(c,0,0,1600,900,'#000')
 fade(c,go(F,-1,21)*(1-go(F,367,402)),()=>{
   rect(c,0,0,1600,900,I)
   seascape(c,F)
   const x=795
   const row=(i,fn)=>{
     const start=4+i*3,k=out(F,start,40+3*i)
     fade(c,go(F,start,start+18),()=>at(c,0,24*(1-k),0,1,fn))
   }
   row(0,()=>label(c,'ORIGINAL SONG',x,152))
   row(1,()=>type(c,'world.execute(me);',x-5,240,63,P,'mono',540,-2.4))
   row(2,()=>type(c,'Mili',x-6,358,118,M,'italic',550,-3))
   const u=out(F,20,73)
   if(u>0){
     const y=z=>398+(2+3*sin(F*.022))*sin(.019*z-F*.041)
     curve(c,x,x+640*u,y,BLUE,1.8,4)
     dot(c,x+640*u,y(x+640*u),4.4,M)
   }
   for(const [j,[s,v]] of [['VOCALS','Cassie Wei'],['LYRICS','momocashew'],['ALBUM','Miracle Milk']].entries()){
     row(3+j,()=>{
       label(c,s,x,467+j*56)
       type(c,v,x+187,470+j*56,40,P,j===2?'italic':'serif',520,-.55)
     })
   }
   row(6,()=>type(c,'℗ 2016 Saihate Records',x,656,32,P,'user',490,-.4))
   row(7,()=>{
     type(c,'Unofficial fan MV',x,747,26,M,'user',510,-.25)
     dot(c,x+225,738,3.6,M)
     type(c,'AI-generated visuals',x+247,747,26,M,'user',510,-.25)
     signature(c,381,792,.425)
   })
 })
}
export function drawCredits(canvas,F){
 const c=canvas.getContext('2d'),s=canvas.width/1600
 if(c.reset)c.reset();else canvas.width=canvas.width
 c.setTransform(s,0,0,s,0,0)
 c.lineJoin='round';c.lineCap='butt'
 coda(c,F)
}
