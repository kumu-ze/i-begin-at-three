// One page per reply. The page accelerates as it displaces an older line.
// The last gesture almost makes contact. The window moves first.
import {P,M,I,BLUE,pi,go,mix,clamp,at,save,fade,arc,line,dot,curve,path,clip} from './kit.mjs'
import {key,quick,attack,band,spring} from '../rhythm/time.mjs'
const {sin,cos}=Math
export const pushClock=(F,a,b)=>{
  const t=(F-a)/(b-a)
  return go(t,0,1)
}
export function clap(F){
 const leaf=key(F,[[4450,0],[4501,.32],[4568,.07],[4621,-.3],[4694,.14],[4752,.35],[4833,0]])
 const hit=.38*attack(F,4613,29,58)+.37*attack(F,4777,46,46)
 return {x:-14*leaf,w:15*leaf+23*hit,y:-8*hit+4*leaf,h:25*hit,leaf,hit}
}
export function reaction(F){
 const move=go(F,4447,4484)
 const turn=key(F,[[4466,0],[4556,.32],[4665,.54],[4767,.91],[4831,.99]])
 const off=go(F,4780,4834)
 const w=1400+180*turn
 const recoil=12*attack(F,4495,30,63)-9*attack(F,4752,45,67)
 const x=935+526*(1-move)+746*off-117*turn+22*go(F,4654,4682)
 const y=69-114*turn-15*go(F,4668,4732)
 return {x,y,w,opt:{hair:recoil-13*turn,scarf:21*turn+recoil*1.19,tail:18*turn-recoil,
    shoulder:-7*turn,nod:7*turn-5*attack(F,4681,22,38)}}
}
// Each seed carries the impulse which will turn into a letter. A set of
// curved marks stays printed on the page for a few frames after it.
export function ripen(c,F,m){
 const [x,y]=m.heart,tomato=F>=4650
 const beats=tomato?[4752]:[4473]
 for(const [j,a] of beats.entries()){
   const t=F-a,p=quick(t,-2,26)
   if(t<=-2||t>=26||F>=4819||(!tomato&&F>4611))continue
   const k=go(t,-2,2)*(1-go(t,3,25))
   const r=(tomato?148:156)+31*p
   fade(c,k,()=>{
     for(const d of [-1,1]){
       const theta=(d===1?.2:pi+.2)-.67+.39*p+.084*j
       const span=.32+1.073*sin(p*pi)
       const u=theta-.21
       arc(c,x,y,r,u,u+span,BLUE,2.3)
       arc(c,x,y,r+7,u+.11,u+span-.05,I,1.2)
       dot(c,x+r*cos(u),y+r*sin(u),5,BLUE)
       for(let b=0;b<=3;b++){
         const z=u+span+.04*b,h=r+15+22*(1-p)
         line(c,x+(r+6)*cos(z),y+(r+6)*sin(z),x+h*cos(z),y+h*sin(z),b===2?I:M,b===2?2.9:2.2)
       }
     }
   })
 }
}
export function purring(c,F,cat){
 if(F<4906||F>5033)return
 const [x,y]=cat.points.nose
 for(const start of [4925,4975]){
   const p=quick(F,start,start+48)
   if(!(p>0&&p<1))continue
   const r=23+125*p
   fade(c,(1-p)**.48,()=>{
     for(const d of [-1,1]){
       const a=pi+d*.85
       arc(c,x,y,r*.89,a-.23,a+.23,BLUE,4.5)
       arc(c,x,y,r,a-.31,a+.31,I,2.5)
     }
   })
 }
}
export function slipAway(c,F,point,win){
 if(F<5076||F>5111)return
 const [x,y]=point
 // A line of disturbed ink follows the window. It does not join the tail.
 const t=quick(F,5076,5105)
 const k=go(F,5080,5086)*(1-go(F,5089,5111))
 const v=win[1]+8
 const l=140+527*t
 fade(c,k,()=>{
    for(let i=0;i<=3;i++){
      const h=47*(1-t)*sin(.29*(F-5075)-i*.35)
      curve(c,x-l-35*i,x+112-i*27,u=>v+i*8+Math.max(0,h)*Math.exp(-((x-u)*(x-u))/6507),
           i===0?I:BLUE,i===0?3.4:1.75,4)
    }
    for(let j=0;j<3;j++){
       const z=x-38-j*22
       path(c,[[z,v],[z-3,v+30+36*(1-t)-4*j],[z-10,v+10]],I)
    }
 })
}
