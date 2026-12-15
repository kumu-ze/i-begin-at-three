// Every signal begins as pen pressure. The last note is the terminal
// of the next shot. Coordinates are shared by the wire, iris and counter.
import {I,M,P,BLUE,pi,tau,go,mix,fade,path,at,dot,line,arc,curve,clamp,save} from './kit.mjs'
import {key,quick,attack} from '../rhythm/time.mjs'
import {travel} from '../rhythm/travel.mjs'
const {sin,cos}=Math

export function wires(c,F,i,x,y){
 const a=[15,42,70][i]
 const t=F-a
 const u=go(F,Math.max(0,a-20),a+3)
 if(!u)return x
 const end=x+625*[.68,.84,1][i]*u
 const d=quick(F,a,a+28),kick=attack(F,a,7,16)
 const n=end+(i===2?23:22)
 const phase=go(F,a-2,a+29)
 const profile=X=>{
   const p=clamp((X-x)/(end-x))
   const wave=sin(t*.14+pi*2.36*p)*sin(p*pi)
   return y+(10*wave*(1-d)*go(t,-7,4))
 }
 curve(c,x,end,profile,P,16-4*go(F,75,122)+8*kick,5)
 // No separate emitter. The leading needle of the reflected ink
 // travels back along the underside of the stroke, dies on its left end.
 if(t>0&&t<28){
   const head=mix(end,x,d),tail=Math.min(end,head+201*(1-d)+20)
   fade(c,1-d,()=>{
     curve(c,head,tail,X=>profile(X)+18+8*d,M,4.4,4)
     dot(c,head,profile(head)+18+8*d,3.6,M)
   })
 }
 if(u>.01){
   dot(c,n,y,(i===2?13:9)*(1+.59*kick),M,i===2?3:2)
   if(kick>0)dot(c,n,y,(i===2?8:5)*kick,P)
 }
 return end
}
export function lamp(F){
 const swing=go(F,84,134)
 const lift=83*sin(pi*swing)
 const radius=key(F,[[84,13],[111,41],[135,98],[142,101]])
 return {x:mix(1136,406,swing),y:mix(521,454,swing)-lift,r:radius}
}
export function openEye(F){
 // A single light reflex. The framing holds while the pupil adjusts.
 const light=key(F,[[143,0],[161,.72],[181,1]])
 const z=1.54-.126*go(F,152,220)
 const gazeX=key(F,[[143,-3],[162,-3],[182,4.7],[199,4.7],[223,0]])
 const gazeY=-4*attack(F,186,22,31)
 const iris=127+3*attack(F,181,18,31)
 const pupil=key(F,[[143,72],[170,59],[200,76],[221,77]])
 return {light,z,gazeX,gazeY,iris,pupil}
}
// Two pieces meet at the same spine. Their inner corners stay in contact
// when the peak rises, so the fold can be read on every frame.
export function firstFold(F){
 const press=travel(F,232,269,.42,.39),split=183*(1-press)
 const fold=travel(F,267,330,.34,.48),peak=travel(F,280,338,.39,.47)
 const edge=travel(F,288,344,.31,.47),settle=travel(F,332,381,.32,.46)
 const water=travel(F,319,366),off=travel(F,359,393,.39,.5)
 const y=11*attack(F,334,19,36)-12*settle+31*off
 const cx=800-26*peak,apex=800-92*peak
 const w=664-49*edge+21*settle
 const seam=413+105*fold+y,tip=413+34*edge+y,keel=667+48*fold+y
 const anchor=458+156*travel(F,268,327,.42,.46)+y
 const side=d=>{
   const x=800+d*w,h=1-press,j=peak
   const crest=[apex+d*split,234+69*h-105*j+y+145*off]
   const rim=[cx+d*split,seam],outside=[x,tip-24*h]
   const toe=[800+d*(664-312*edge),keel+44*h]
   const base=[cx+d*split,keel-36*h]
   const shoulder=[mix(x,d<0?363:1088,fold),mix(234-59*h+y,tip+65,fold)]
   return {crest,rim,outside,toe,base,shoulder}
 }
 return {press,fold,peak,edge,settle,water,off,split,y,keel,anchor,left:side(-1),right:side(1)}
}
