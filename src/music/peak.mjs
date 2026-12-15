import {I,P,M,R,BLUE,go,mix,clamp} from '../core/shared.mjs'
import {ring,portal,counter,capsule} from './counters.mjs'
import {poly,region,below,inverse} from './paper.mjs'
import {impression,accents} from './lead.mjs'
const π=Math.PI
const rad=(x)=>Math.min(.295,Math.max(-.295,x))
function printWithO(b,z,opt={}){
 const {s,word,windowO}=b
 const [left,right]=s.split('O')
 const {cx,cy,width}=z,offset=opt.gap||22
 const leftW=opt.w||1010,h=opt.h||220
 const fg=opt.color||P,stroke=opt.stroke||I,sw=opt.sw||7
 const x=cx-width/2-offset,d=cx+width/2+offset
 const props={stroke,sw,a:opt.a||0,clip:opt.clip,layer:opt.layer}
 word(left,x-leftW/2,cy,leftW,h,fg,props)
 windowO(z,opt.rim||fg,props)
 word(right,d+h*.305,cy,h*.61,h,fg,props)
}
function pressure(b){
 const {F,n,p,layout:l,s,word,windowO,info,refs,cap,shape,line}=b
 const v=go(p,.25,.77),cut=go(p,.55,.91)
 info.style='impact-'+(n-86)
 if(n===87){
  printWithO(b,counter(1246,422,116,168,200,252),{w:1010,gap:18})
 }else if(n===88){
  const y=x=>475-(x-800)*.105,lower=below(y),a=-.105
  const shift=go(F,8960,8975)*19
  word(s,800,475,1263,223,P,{clip:inverse(lower),a,stroke:I,sw:6})
  word(s,800+shift,475-2*cut,1263,223,M,{clip:lower,a,stroke:I,sw:6,decor:true})
  if(l.slash)for(const e of b.edges)shape(e.path,I,{clip:l.slash,stroke:P,sw:3})
 }else if(n===89){
  word(s,800,682,1287-176*v,198,I,{track:30*(1-v)+8})
 }else if(n===90){
  const t=go(F,9085,9098),dy=730+47*v
  word(s,728,dy,1160,155,I,{a:-.024+.04*v,stroke:P,sw:5})
  if(t>0){
   const edge=below(x=>951-1103*t-(x-800)*.167)
   for(const e of b.edges)shape(e.path,P,{clip:edge,stroke:I,sw:5})
  }
 }else if(n===91){
  const water=l.water||(x=>425)
  word(s,800,417,1284,188,P,{stroke:I,sw:5,cell:g=>{
   const x=g.x+cut*.056*(g.x-800)
   const a=rad(Math.atan((water(x+4)-water(x-4))/8))
   return {...g,x:x+100*Math.sin(a),y:water(x)-104*Math.cos(a),a}
  }})
 }else if(n===92){
  const a=-.069,mask=below(x=>572-(x-800)*.069)
  word(s,817,630,1304,168,P,{a,stroke:I,sw:11})
  word(s,817+14*cut,630,1304,168,M,{a,stroke:I,sw:5,clip:mask,decor:true})
 }else if(n===93){
  word(s,805,202,1283,178,P,{track:9,stroke:I,sw:8})
 }else if(n===94){
  const z=portal(F)
  refs.portal=z
  const move=go(F,9292,9304),rush=clamp((F-9304)/16)**2.5
  const w=957+174*move+342*rush,h=213+80*move+186*rush
  printWithO(b,z,{w,h,gap:18+34*move+104*rush,rim:M,sw:3})
  const rim=z.width-z.w
  if(move>.02){
   const lip=capsule(z.cx,z.cy,z.w+rim*.46,z.h+rim*.46)
   shape(lip,null,{stroke:I,sw:4+move*9,alpha:move})
  }
 }
}
// Strike eight owns the cut-through; nine to twelve share a single gully.
// The label is bound to its lower edge, never to the cut-local progress.
function chase(b){
 const {n,F,info,text,s,line,layout:l}=b
 const y=l.ybar??(805-72*go(F,9323,9374))
 const opts={mode:'user',wt:900,ls:-5,base:true}
 if(l.lid)opts.clip=region(...l.lid)
 const m=text(s,800,y+28,136,1360,P,opts),x=800-m.w/2-37
 line(54,y-18,x,y-18,M,3,opts)
 line(1600-x,y-18,1546,y-18,M,3,opts)
 info.style='impact-'+(n-86)
 info.bar=y
}
function numbers(b){
 const {n,rows,F,f,r,text,info,line,shape}=b,k=(n-99)%3,centers=[535,800,1065]
 const group=rows.slice(n-k-1,n-k+2),y=691
 info.active=k;info.triplet=group.map(v=>v.n);info.style='positive-count'
 for(let i=0;i<3;i++){
  const active=i===k
  text(group[i].s,centers[i],y,89,250,active?P:'#36615F',{base:true,wt:active?654:470,ls:-1})
 }
 const x=f.pose.caretX,u=1-(1-clamp((F-r.a)/7))**3,tx=mix(centers[Math.max(0,k-1)],centers[k],u)
 line(x,470,x,544,M,2);line(x,544,tx,544,M,2);line(tx,544,tx,y-108,M,2)
 shape(poly([[tx-9,y-108],[tx+9,y-108],[tx,y-96]]),M)
}
function header(b){
 const {n,F,s,info,text,phrase,layout:l,line,pin}=b
 const [x,y,w,h]=l.portrait?.header||[121,97,1358,141]
 const frame=region(x,y,w,h),opts={clip:frame}
 info.style='unbroken-header'
 info.header=[x,y,w,h]
 if(n===109||n===110)phrase(accents(b,n===109?'can':'your only'),800,139,109,1310,P,opts)
 else if(n===111)impression(b,800,150,172,-6,P,opts)
 else if(n===112||n===113){
  const [,accent]=phrase(accents(b,n===112?'you':'run'),800,139,108,1300,P,opts)
  const from=accent.x+accent.w*.5
  line(from-10,169,800,169,M,2.25,opts)
  line(800,169,800,y+h,M,2.25,opts)
  pin(800,169,4.8,M,opts)
  info.hinge=[from,169,800,y+h]
 }else if(n===114){
  const q=1-.155*go(F,10358,10368)
  impression(b,800,157,191*q,-7,P,opts)
 }else if(n===115)phrase(accents(b,'are trapped'),800,y+h*.716,96-13*go(F,10414,10494),1210,P,opts)
 else if(n===116){
  const k=go(F,10531,10596),flip=F<10562
  const parts=accents(b,'ah',flip?M:BLUE)
  parts[1].inverted=BLUE
  phrase(parts,800-295*k,198+27*go(F,10562,10596),89-8*k,1005,flip?P:I,{invert:l.corner,inverted:I})
 }
}
export function peak(b){
 const {F,n,s,p,layout:l,info,text,word}=b
 if(n>=87&&n<=94)pressure(b)
 else if(n>=95&&n<=98)chase(b)
 else if(n>=99&&n<=104)numbers(b)
 else if(n===105){info.style='hold';text(s,800,614,45,495,P,{base:true,mode:'user',wt:680,ls:4})}
 else if(n===106){
  const t=go(F,9760,9774)
  text(s,800+407*t,614-282*t,57+41*t,405+173*t,P,{base:true,a:-.085*t,layer:'front',stroke:I,sw:t>.96?0:5})
 }else if(n===107){
  const w=s.split(' ')
  text(w.slice(0,4).join(' '),1207,305,81,595,P,{a:-.085})
  text(w.slice(4).join(' '),1207,418,87,581,P,{a:-.085})
 }else if(n===108){
  const a=-.06*(1-go(F,9925,9956)),y=l.wave?.(800)??527
  const wet=below(l.wave||(x=>y+(x-800)*Math.tan(a)))
  word(s,800,y+13,1352,189,P,{a})
  for(const e of b.edges)b.shape(e.path,I,{clip:wet})
  info.style='sea-to-header'
 }else if(n>=109&&n<=116)header(b)
 else return false
}
