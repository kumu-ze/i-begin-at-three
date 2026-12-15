// A pen plucks the three control points of a curve. The tension reaches
// its other end a little late. The same overtones return at the fingertip.
import {I,M,P,BLUE,go,clamp,mix,pi,dot,line,path,fade,curve,arc} from './kit.mjs'
import {key,quick,spring,attack,band} from '../rhythm/time.mjs'
const {cos,sin,exp}=Math
export const pins=[1786,1815,1842]
export const fractions=[.23,.50,.77]
export function drawX(F){
 return key(F,[[1761,0],[1786,.23],[1815,.50],[1842,.77],[1874,.934],[1903,1]])
}
export function penCurve(F,baseline){
 const pulls=pins.map((frame,i)=>{
   const target=209+1173*fractions[i]
   const dir=[1,-1,1][i]
   const force=dir*(21*attack(F,frame,10,21)+11*spring(F,frame+2,23,13))
   return {target,force}
 })
 const bow=spring(F,1868,49,28)*65-spring(F,1897,40,25)*43
 const stretch=1-go(F,1927,1956)
 return x=>{
    let hold=0
    for(const {target,force} of pulls){
      const t=(x-target)/119
      hold+=force*exp(-t*t)
    }
    return baseline(x,F)+stretch*(hold+bow*sin(pi*(x-209)/1173*2))
 }
}
// The dot stays in the same engraving as the printed stroke. Three
// perspective lines make the tension legible without using the words.
export function pinEcho(c,F,j,x,fn){
 const t=F-pins[j],a=quick(t,0,31),sg=j===1?-1:1
 if(t<=-5||t>=31)return
 const y=fn(x),k=go(t,-5,0)*(1-go(t,7,31))
 fade(c,k,()=>{
   const d=7+49*a
   if(j===2){
     arc(c,x,y,d,.22,pi-.17,BLUE,3)
     arc(c,x,y,d+9,.54,pi-.42,I,3)
   }else{
     dot(c,x,y,d,BLUE,3)
     arc(c,x,y,d+9,pi*.7+a*2,pi*1.7+a*2,I,3.5)
   }
   line(c,x,y+sg*(d+4),x,y+sg*(d+22+38*a),I,3.3)
   for(let s=-1;s<=1;s+=2){
      const z=x+s*(d+14)
      line(c,z,y+sg*4,z+33*s*a,y+sg*11,I,2.4)
   }
   if(t>0)for(let i=0;i<3;i++){
      const left=x-194*a+29*i,right=x-(4+27*i)*a
      curve(c,left,right,u=>fn(u)+sg*(16+8*i)*sin(pi*(u-left)/(right-left)),i===0?BLUE:M,i?1.9:3,4)
   }
 })
}
export const helm=F=>key(F,[[2058,0],[2091,.29],[2119,.65],[2168,1]])
export function follow(F){
 return key(F,[[2104,1713],[2119,1456],[2146,888],[2168,648],[2228,648],
   [2257,754],[2313,1020],[2368,1149],[2390,1157],[2424,993],[2479,1907]])
}
export function contactWave(F){
 if(F<2219||F>=2500)return ()=>0
 const gate=go(F,2219,2241)*(1-go(F,2455,2500))
 const t=F-2219,tip=follow(F)
 const taps=[]
 for(const [i,frame] of [2228,2313,2424].entries()){
   const d=F-frame
   if(d>=-15&&d<59){
     const x=follow(frame)
     const sign=i===1||i===4||i===6?-1:1
     const force=(i===0?23:16)*sign
     const strike=force*attack(F,frame,15,36,1.65)
     const lag=force*spring(F,frame,41,24)
     taps.push({x,strike,lag,d})
   }
 }
 const bass=.36*band(F,'bass',7,23),hiss=.27*band(F,'treble',6,16,1)
 return x=>{
   let y=(7+7*bass)*sin(.0088*(x-tip)-.074*t)+4*hiss*sin(.028*x-.119*F)
   for(const a of taps){
     const d=x-a.x,r=(d+12.7*a.d)/165
     y+=a.strike*exp(-d*d/13536)-a.lag*exp(-r*r)
   }
   return y*gate
 }
}
