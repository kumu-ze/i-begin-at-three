// The backing card, its real clip and the cat's projected nose belong to D.
// The ink has no independent scroll position. Each call concerns one live row.
import {I,P,M,BLUE,go,mix,clamp} from '../core/shared.mjs'
import {band,spring,quick,attack} from '../rhythm/time.mjs'
import {region,poly} from './paper.mjs'
import {accents} from './lead.mjs'
const π=Math.PI
const deep='#24796B'
function sprout(b,m,run,clip){
 const {F,n,pin,line,add,info}=b
 if(!m.fruit)return
 const start=n===45?4457:4658
 const u=go(F,start-7,start+11),p=go(F,start+4,start+32)
 const [tx,ty]=m.fruit
 const x=run.x,y=run.y+run.bot+15
 const a=x+(run.w+13)*u,dy=ty-y
 if(u>0)line(x,y,a,y,deep,2.8,{clip})
 if(u>0)pin(a,y,5.6,deep,{clip})
 if(p<=0||tx<=a)return
 const right=mix(a,tx,p),endY=y+dy*p
 add(c=>{
   c.beginPath();c.moveTo(a,y)
   c.bezierCurveTo(a+42*p,y,right-42*p,endY,right,endY)
   c.strokeStyle=deep;c.lineWidth=2.25;c.stroke()
 },{clip})
 pin(right,endY,4,deep,{clip})
 info.stem=[a,y,right,endY]
}
function purr(b,m,run,clip){
 const {F,n,shape,pin,info}=b
 if(!m.nose||F>=5045)return
 const x=run.x+run.r+20,y=run.y+run.top*.42
 const [tx,ty]=m.nose
 if(tx<=x+10)return
 const begin=go(F,4879,4898),end=1-go(F,5028,5045)
 const u=begin*end,k=n===52?go(F,4965,4979)*(1-go(F,5006,5025)):0
 const r=tx-9,dy=ty-y
 const curve=new Path2D()
 curve.moveTo(x,y)
 for(let j=1;j<=160;j++){
   const t=u*j/160
   const wave=k*(9+8*band(F,'treble',6,12,1))*Math.sin((r-x)*t*.107-(F-4978)*.134)*Math.sin(π*t)
   curve.lineTo(x+(r-x)*t,y+dy*t*t*(3-2*t)+wave)
 }
 shape(curve,null,{clip,stroke:deep,sw:2.4+k*2})
 pin(x,y,5,deep,{clip})
 info.purr=[x,y,r,ty,u,k]
}
function labels(b,m,clip){
 const {F,n,layout:l,info,text,metric,s}=b
 const [x,y,w,h]=l.plate?.type||[800,375,1000,150]
 if(n===47&&m.seeds?.length===9){
   const ms=[...s].map(c=>metric(c,153,{mode:'user',wt:900}))
   const gap=9,letters=ms.reduce((v,q)=>v+q.r-q.l,0)
   const scale=Math.min(1,(w-gap*(ms.length-1))/letters)
   let start=x-(letters*scale+gap*(ms.length-1))*.5
   const baseline=y+55
   for(const t of ms){
    const cx=start+(t.w*.5-t.l)*scale
    const hit=F-4613-(b.edges.length%9)*1.15
    text(t,cx,baseline-29*spring(hit,0,21,9),0,0,I,{sx:scale,clip,base:true})
    start+=(t.r-t.l)*scale+gap
   }
   info.seedX=b.edges.map(g=>g.x)
   return
 }
 // The extrema are taken from the narrowing paper, not the whole stage.
 if(n===56){
   const unwind=go(F,5294,5310)
   b.word(s,x,y,w,h,I,{clip})
   const e=b.edges.at(-1),right=e.x+e.w*.5
   const left=e.x-e.w*.5,t=e.y+e.h*.41
   if(unwind>0)b.line(left,t,mix(right,l.window[0]+l.window[2],unwind),t,I,Math.max(3,28-20*unwind),{clip})
 }else {
   const z=n===50?171:159
   text(s,x,y,z,w,I,{layer:n===50?'front':'back',mode:'user',wt:900,ls:-5,clip})
 }
}
export function messages(b){
 const {F,n,layout:l,info,s,text,pin}=b,m=l.message
 if(!m?.clip)throw Error('Missing window '+F)
 const [rx,ry,rw,rh]=m.clip,clip=region(...m.clip)
 info.style='paper-feed';info.leaf=m.clip
 if([47,50,53,56].includes(n))return labels(b,m,clip)
 const lines=s.split(' ')
 const cut=3
 const chunks=n===54?[s]:n===52?[lines.slice(0,3).join(' '),lines[3],lines.slice(4).join(' ')]:
    [lines.slice(0,cut).join(' '),lines.slice(cut).join(' ')]
 if(chunks.join(' ')!==s)throw Error('Unexpected message wrap '+b.r.id)
 const sprouting=n===45||n===48,sound=n===51||n===52
 const clear=go(F,5100,5115)
 const runs=chunks.map((part,i)=>{
   const [bx,base]=m['base'+(i+1)]
   const retreat=go(F,5108,5124)
   const x=n===54?mix(bx-159+193*clear,bx+102,retreat):n===55?bx+66:bx
   const y=n===55?base-44:base
   const face=i===1&&(sprouting||sound),wt=face?610:i===1?605:565
   const col=sound&&face?'#154e4b':face||i===1&&!sound&&n!==55?deep:I
   const t=text(part,x,y,m.sz[i],n===54?586+159*retreat:m.width,col,{clip,mode:face?'italic':'serif',wt,ls:face?-2.9:-1.8,align:'left',base:true})
   return {...t,x,y}
 })
 info.lines=chunks;info.anchors=runs.map(r=>[r.x,r.y])
 if(sprouting)sprout(b,m,runs[1],clip)
 if(sound)purr(b,m,runs[1],clip)
}
export function desk(b){
 const {F,n,s,layout:l,text,info,phrase,line}=b
 info.style='hull-to-reply'
 if(n===58||n===60){
  const j=s.indexOf(' to '),a=s.slice(0,j),d=s.slice(j+1),tilt=go(F,5650,5723)*.08
  const left=attack(F,n===58?5457:5637,16,36)
  const right=attack(F,n===58?5482:5664,18,36)
  for(const [r,x,fg,ang,mode] of [[a,320,I,-tilt,'serif'],[d,1280,deep,tilt,'italic']]){
   const k=fg===I?left:right
   const y=752-17*k,z=94+13*k
   text(r,x,y,z,450,fg,{base:true,a:ang,mode})
   const pa=b.point(x,y,ang,-179-21*k,34),pb=b.point(x,y,ang,179+21*k,34)
   line(...pa,...pb,fg===I?deep:I,2.7)
  }
 }else if(n===59){
  const [a,d]=phrase(accents(b,'whatever',deep),800,810,85,1015,I)
  line(a.x,740,585,699,I,2);line(d.r,740,1014,699,I,2)
 }else if(n===57||n===61||n===62){
  const {x,y,anchor=.5,px,width,ink}=l.lyric||{x:800,y:750,px:81,width:740,ink:F>=5723?P:I}
  const flip=n===61&&F<=5732&&l.flip?poly([[0,l.flip[0]],[1600,l.flip[1]],[1600,916],[0,916]]):null
  const t=text(s,x,y,px,width,flip?I:ink,{base:true,anchor,wt:580,ls:-1.4,invert:flip,inverted:P})
  if(n===62)line(x-t.w*anchor,y+29,x+(1-anchor)*t.w,y+29,P,2)
 }
}
