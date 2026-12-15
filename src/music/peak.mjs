import {I,P,M,R,BLUE,go,mix,clamp} from '../core/shared.mjs'
import {ring,portal,counter,capsule,portalMove} from './counters.mjs'
import {poly,region,below,inverse} from './paper.mjs'
import {impression,accents} from './lead.mjs'
import {cast} from './press.mjs'
import {printPose} from '../last/undertow.mjs'
import {travel} from '../rhythm/travel.mjs'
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
function register(b,p,first){
 const h=first?220:213,w=first?1010:957
 const z=first?counter(1246,422,116,168,200,252):portal(9265)
 const run=cast(b.s.split('O')[0],h,1e6,1.5)
 const target=run.cells.map(g=>[z.cx-z.width/2-18-w/2+g.x*w/run.advance,g.w*w/run.advance,h])
 target.push([z.cx,z.width,z.height],[z.cx+z.width/2+18+h*.305,h*.61,h])
 return g=>{
   const a=target[g.i]
   if(!a)return g
   return {...g,x:mix(g.x,a[0],p),w:mix(g.w,a[1],p),h:mix(g.h,a[2],p),fg:!first&&g.c==='O'&&p>=.98?M:g.fg}
 }
}
function pressure(b){
 const {F,n,p,layout:l,s,word,windowO,info,refs,cap,shape,line}=b
 const v=go(p,.25,.77),cut=go(p,.55,.91)
 info.style='impact-'+(n-86)
 if(n===87){
  printWithO(b,counter(1246,422,116,168,200,252),{w:1010,gap:18})
 }else if(n<=93){
  const a=printPose(F),fold=travel(F,9198,9225,.36,.45),dock=travel(F,9241,9264)
  const snap=dock>0?register(b,dock,false):F<8949?register(b,1-go(F,8933,8949),true):null
  const cell=g=>{
    const h=a.cell(g)
    const pos={...h,x:mix(h.x,g.x,fold),y:mix(h.y,202+62*dock,fold),a:h.a*(1-fold)}
    return snap?snap(pos):pos
  }
  const dark=F>=8995&&F<9105
  const sw=5+3*go(F,9131,9155)-5*dock
  word(s,mix(a.x,805-39*dock,fold),a.y,mix(a.w,1283-10*dock,fold),a.h+35*dock,dark?I:P,
    {track:mix(a.track,9,fold),cell,stroke:dark?P:I,sw})
  const tint=(color,clip,stroke,size=sw)=>{
    for(const e of b.edges)shape(e.path,color,{clip,stroke,sw:size})
  }
  if(F<8995){
    tint(M,below(x=>475-(x-800)*.105),I)
    if(l.slash)tint(I,l.slash,P)
  }else if(l.tide)tint(P,below(l.tide),I)
  if(F>=9128&&F<9225)tint(M,below(l.water),I)
 }else if(n===94){
  const z=portal(F)
  refs.portal=z
  const {move,depth}=portalMove(F)
  const w=957+516*depth,h=213+266*depth
  printWithO(b,z,{w,h,gap:18+168*depth,rim:M,sw:3})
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
 if(F<9331){
   const w=1600*travel(F,9321,9331,.22,.35)
   opts.clip=region(800-w*.5,0,w,900)
 }else if(l.lid)opts.clip=region(...l.lid)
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
 if(n===109||n===110){
   const u=travel(F,9951,9973,.27,.50)
   phrase(accents(b,n===109?'can':'your only'),800,mix(278,139,u),109,1310,P,opts)
 }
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
  const t=go(F,9762,9785)
  text(s,800+407*t,614-282*go(F,9762,9782),57+41*t,405+173*t,P,{base:true,a:-.085*t,layer:'front',stroke:I,sw:5*(1-go(F,9771,9783))})
 }else if(n===107){
  const w=s.split(' ')
  text(w.slice(0,4).join(' '),1207,305,81,595,P,{a:-.085})
  text(w.slice(4).join(' '),1207,418,87,581,P,{a:-.085})
 }else if(n===108){
  const a=l.wave?Math.atan((l.wave(1600)-l.wave(0))/1600):-.06,y=l.wave?.(800)??527
  const wet=below(l.wave||(x=>y+(x-800)*Math.tan(a)))
  // Drop the old impression through its own waterline. The delay
  // travels out from the split where the two portraits will meet.
  word(s,800,y+13,1352,189,P,{a,clip:inverse(wet),cell:g=>{
    const d=Math.abs(g.x-800)/680
    const u=travel(F,9934+d*7,9951+d*7,.38,.36)
    return {...g,y:g.y+124*u,a:a-.043*Math.sign(g.x-800)*Math.sin(π*u)}
  }})
  for(const e of b.edges){
    const d=Math.abs(e.x-800)/680,k=travel(F,9935+d*6,9952+d*7)
    if(k>=1)continue
    const low=below(x=>l.wave(x)+146*(1-k))
    const strip=new Path2D(wet);strip.addPath(low)
    b.shape(e.path,I,{clip:strip})
  }
  info.style='sea-to-header'
 }else if(n>=109&&n<=116)header(b)
 else return false
}
