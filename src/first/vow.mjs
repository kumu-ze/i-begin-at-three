import {I,P,M,BLUE,pi,mix,go,fade,at,path,line,dot,curve,save} from './kit.mjs'
import {key,quick,attack,band,spring} from '../rhythm/time.mjs'
// One invitation. Their pens hold the same sheet, looking for a common
// resting position. Two light presses answer one another on each phrase.
export function liftAt(F){
 const lift=go(F,5416,5457)
 const l=.6*attack(F,5457,16,35)+attack(F,5637,32,48)
 const r=.6*attack(F,5482,21,41)+attack(F,5664,30,49)
 const heave=6*attack(F,5475,28,63)+5*attack(F,5665,50,73)
 const lean=key(F,[[5420,0],[5465,.19],[5520,-.09],[5637,.23],[5696,-.14],[5749,0]])
 const k=.32+.68*lift
 return {lift,k,lean,heave,l,r}
}
export function tidePrint(c,F,g){
 if(F<5450||F>=5761)return
 const {lPress,rPress,lean}=g
 const grow=quick(F,5450,5535)*(1-go(F,5713,5759))
 const x=800-30*lean,y=g.top+177
 // A reflection of the two hulls registered to their actual bottom edge.
 const radius=(330+32*(lPress+rPress))*grow
 const east=x+radius*(1-.149*lean),west=x-radius*(1+.149*lean)
 const base=u=>y+7*Math.sin((u-x)*.018-F*.044)-.036*(u-x)*lean
 fade(c,grow,()=>{
   const dots=127
   for(let j=0;j<5;j++){
     const amp=(8+5*(lPress+rPress))*Math.exp(-j*.26)
     const pts=[],bot=[]
     for(let i=0;i<=dots;i++){
       const t=i/dots,xx=mix(west,east,t),lip=Math.sin(pi*t)
       const n=lip*(1-.13*j)
       const h=base(xx)+j*9+n*amp*Math.sin(t*12+F*.058-j*.56)
       pts.push([xx,h])
       bot.push([xx,h+(j?2.3:8.4)*n])
     }
     path(c,[...pts,...bot.reverse()],j===0?BLUE:j===2||j===4?I:M)
   }
   for(let side of [-1,1]){
     const v=side===-1?lPress:rPress,q=side===-1?west:east
     const x1=q+side*(20+49*v)
     path(c,[[q,base(q)],[x1,base(q)-9-v*16],[q+side*14,base(q)+1]],I)
     if(v>0)dot(c,x1+side*12,base(q)-12-v*17,6*v,BLUE)
   }
 })
}
export function crease(c,F,g){
 if(F<5444||F>=5755)return
 for(const [i,a] of [5457,5482,5637,5664].entries()){
   if(F<=a||F>=a+30)continue
   const right=i%2===1,u=quick(F,a,a+30),sign=right?-1:1
   const [x,y]=right?g.right:g.left
   const [ex,ey]=g.translate(g.spine)
   // The two graphite shocks meet at the centre seam. On the dark side
   // the crease is white. On the bright side the same crease is dark.
   const xx=mix(x,ex,u),yy=mix(y,ey,u)
   const len=sign*167*(1-u)
   fade(c,Math.sin(pi*go(F,a,a+30))**.6,()=>{
     line(c,xx-len,yy-Math.abs(len)*.105,xx,yy,right?I:M,5.2)
     dot(c,xx,yy,6.8,right?I:M)

   })
 }
}
export function yes(F){
 const z=key(F,[[5733,0],[5802,.46],[5871,1],[5926,1],[5997,0]])
 const follow=go(F,5783,5891)*(1-go(F,5913,5997))
 const wind=-21*attack(F,5830,59,76)+10*attack(F,5935,40,51)
 const w=1477+139*z
 return {x:-62*z,y:13-46*z,w,opt:{hair:wind*.81-8*z,
    scarf:14+wind,tail:16*z-1.34*wind,shoulder:-5*z-4*follow}}
}
export function catchInk(c,F,x,y){
 if(F<5855||F>5970)return
 for(const a of [5915]){
   const u=quick(F,a,a+52)
   if(u<=0||u>=1)continue
   fade(c,(1-u)**.56,()=>{
     const d=83+381*u
     const v=X=>y+16+17*(1-u)*Math.sin(.023*(X-x)-.083*(F-a))
     for(let j=0;j<3;j++){
       const x1=x-j*41
       curve(c,x1-d,x1-26,t=>v(t)+9*j,j?BLUE:M,j?1.9:3.5,4)
     }
     dot(c,x,y,16+31*u,M,2.3)
   })
 }
}
