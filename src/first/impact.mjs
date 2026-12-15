// Impulses transfer through a solid, then through a surface. No camera bounce.
import {I,M,P,BLUE,pi,tau,clamp,mix,go,save,at,fade,dot,arc,path,line,curve,rand} from './kit.mjs'
import {key,quick,spring,attack,band} from '../rhythm/time.mjs'
const {cos,sin}=Math
function blade(c,x,y,u,v,wide,ink){
  const w=(v-y)*.05
  c.beginPath();c.moveTo(x,y)
  c.quadraticCurveTo(mix(x,u,.33),v+w,u,v)
  c.quadraticCurveTo(mix(x,u,.35),v+wide,x,y)
  c.fillStyle=ink;c.fill()
}
export function weight(c,F,tip){
 if(F<3818||F>=3919)return
 const hit=F-3836
 const load=quick(F,3819,3836)*(1-go(F,3872,3913)),wake=quick(F,3831,3871)
 const r=26+207*load+550*wake
 // It presses a horizontal slit in the page. The lower rim stays above
 // the text baseline through the release. All the ink emerges from it.
 fade(c,load,()=>{
   at(c,800,622,0,1,()=>{
     const scale=9+32*Math.sin(pi*wake)+13*attack(F,3836,3,19)
     c.beginPath();c.ellipse(0,0,r,scale,0,0,tau);c.fillStyle=M;c.fill()
     c.beginPath();c.ellipse(0,0,r*.68,scale*.47,0,0,tau);c.lineWidth=3;c.strokeStyle=BLUE;c.stroke()
   })
 })
 if(F<3833)return
 for(let side of [-1,1]){
   for(let j=0;j<4;j++){
     const d=hit+3-j*3,p=quick(d,0,50+j*5)
     if(!(p>0&&p<1))continue
     const envelope=sin(pi*go(d,0,50+j*5))**.75
     const reach=150+411*p-12*j,front=800+side*reach
     const rise=(147-j*20)*envelope
     const draw=(col,off)=>{
       const a=800+side*(33+220*p)
       c.beginPath();c.moveTo(a,621-off)
       c.bezierCurveTo(a+side*201,610-off,front+side*10,605-rise,front+side*108,525-rise-off)
       c.bezierCurveTo(front+side*10,604-rise,front-side*35,615-off,a,621-off)
       c.fillStyle=col;c.fill()
     }
     fade(c,Math.min(1,2.2*(1-p)**.38),()=>{
       draw(j%2?I:M,7+j*7)
       for(let i=0;i<3;i++){
         const x=front+side*(67+58*rand('inkline',i)+119*p)
         const y=603-rise-147*rand('rain',j*3+i)+104*p
         blade(c,x,y,x+(90-21*i)*side,y-68+146*p,8,j%2?I:BLUE)
       }
     })
   }
 }
}
export function skid(c,F,opt){
 if(F<4030||F>4061)return
 const x=936,y=653,k=quick(F,4032,4059)
 if(k<=0||k>=1)return
 for(const side of [-1,1]){
   for(let j=1;j<5;j++){
     const dx=side*(29+j*38)*k
     const X=x+dx*2+41*j,y0=y+9*j
     fade(c,1-k,()=>{
       path(c,[[X,y0],[X+dx,y0+j*7],[X+dx*.33,y0-7]],j===1?M:I)
     })
   }
 }
}
export function displacement(c,F,x,water){
 for(const [i,start] of [4278,4305,4333,4361].entries()){
   const u=quick(F,start,start+53),k=1-go(F,4352,4386)
   if(u===0||u===1)continue
   for(const side of [-1,1]){
     for(let j=0;j<4;j++){
       const w=157+232*u+j*39
       const a=x+side*w,b=a+side*(214+13*j)
       const h=(31+j*23)*(1-u)**.47
       const y=water(a)
       fade(c,(1-u**2)*k,()=>blade(c,a,y+7,b,y-h,14,j===0?M:P))
     }
   }
 }
}
