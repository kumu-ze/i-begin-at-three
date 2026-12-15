// Compute all screen-space geometry once. Neither pass measures, fits or lays out.
// The construction is also run in story mode: props have the same targets then.
import {I,P,M,go} from '../core/shared.mjs'
import {outline,cast,plates} from './press.mjs'
import {union,boxes,overlaps} from './bed.mjs'
import {readWindow} from './counters.mjs'
const π=Math.PI
const R=x=>Math.round(x*100)/100,xy=a=>a.map(R)
const toScreen=(x,y,a,dx,dy)=>[x+dx*Math.cos(a)-dy*Math.sin(a),y+dy*Math.cos(a)+dx*Math.sin(a)]
export function poly(points){
 const p=new Path2D();p.moveTo(...points[0]);for(let i=1;i<points.length;i++)p.lineTo(...points[i]);p.closePath();return p
}
export function region(x,y,w,h){const p=new Path2D();p.rect(x,y,Math.max(w,0),Math.max(h,0));return p}
export function inverse(path){
 const p=region(-3000,-3000,7600,6900)
 p.addPath(path);return p
}
export function below(w,inc=11){
 const pts=[[0,1200],[0,w(0)]]
 for(let x=inc;x<1600;x+=inc)pts.push([x,w(x)])
 pts.push([1600,w(1600)],[1600,1200]);return poly(pts)
}
export function safe(b){
 const [x,y,w,h]=b
 const l=Math.max(0,x),t=Math.max(0,y),r=Math.min(1600,x+w),d=Math.min(900,y+h)
 return l<r&&t<d?[l,t,r-l,d-t]:null
}
export function rectAt(x,y,w,h,angle=0){
 const b=Math.abs(w*Math.cos(angle))+Math.abs(h*Math.sin(angle)),d=Math.abs(w*Math.sin(angle))+Math.abs(h*Math.cos(angle))
 return [x-b/2,y-d/2,b,d]
}
const measurements=new Map()
export function paper(g,f,layout,r,rows){
 const {F}=f,read=readWindow(r),q={back:[],front:[]},masks=[],ink=[],bases=[],edges=[],holes=[]
 const info={n:r.n,line:r.n,id:r.id,kind:r.kind,style:'paper',read,readable:F>=read[0]&&F<read[1],external:false}
 const refs={holes,edges}
 const state=(c,fn)=>{c.save();c.beginPath();try{fn(c)}finally{c.restore();c.beginPath()}}
 function mark(b,foot,isInk=true){
  const v=safe(b);if(!v)return
  if(isInk)ink.push(v)
  masks.push(v);if(Number.isFinite(foot))bases.push(foot)
 }
 function add(draw,o={}){
  const layer=o.layer||'back'
  const fn=c=>state(c,()=>{
   // An aperture may be occluded by a second physical shutter.
   if(Array.isArray(o.clip)){for(const mask of o.clip)c.clip(mask,'evenodd')}
   else if(o.clip)c.clip(o.clip,'evenodd')
   c.globalAlpha=o.alpha??1
   draw(c)
  })
  if(o.lip){
   // Complementary stencil; the lip is never a second ink strike.
   const mask=inverse(o.lip)
   q.back.push(c=>state(c,()=>{c.clip(mask,'evenodd');fn(c)}))
   q.front.push(c=>state(c,()=>{c.clip(o.lip,'evenodd');fn(c)}))
  }else q[layer].push(fn)
 }
 // Metrics and paint share a verified face, optical behavior and kerning.
 // All coordinates are logical. Weight is clamped before keying the cache;
 // italic uses a separate file. Keep glyph extents, not only advances.
 const voice={serif:['SeaVoice',600],italic:['SeaVoice',590],user:['SeaInter',550],mono:['SeaMono',520]}
 const {font,styleKey}=f.type
 function metric(s,z,o={}){
  z=Math.round(z*128)/128
  const mode=o.mode||'serif',[family,normal]=voice[mode],ls=o.ls||0
  const wt=Math.min(mode==='mono'?800:900,Math.max(family==='SeaVoice'?200:100,o.wt||normal))
  const key=styleKey({text:s,family,style:mode==='italic'?'italic':'normal',weight:wt,size:z,spacing:ls,kerning:'normal',opsz:'auto'})
  if(measurements.has(key))return measurements.get(key)
  font(g,mode,z,wt,ls)
  const m=g.measureText(s)
  const t={s,z,w:m.width,l:-m.actualBoundingBoxLeft,r:m.actualBoundingBoxRight,top:-m.actualBoundingBoxAscent,bot:m.actualBoundingBoxDescent,mode,wt,ls}
  if(measurements.size>8192)measurements.clear()
  measurements.set(key,t)
  return t
 }
 function fit(s,z,max=1e5,o={}){
  let v=metric(s,z,o)
  for(let j=0;j<2&&v.w>max+.02;j++){
   const shrink=max/v.w
   v=metric(s,v.z*shrink,{...o,ls:v.ls*shrink})
  }
  return v
 }
 function text(s,x,y,z,max,fg,o={}){
  const a=o.a||0,m=typeof s==='string'?fit(s,z,max,o):s
  if(!m.s.trim())return m
  const dx=typeof o.anchor==='number'?-o.anchor*m.w:o.align==='left'?0:o.align==='right'?-m.w:-m.w/2
  const dy=o.base?0:-(m.top+m.bot)/2
  const sx=o.sx??1,sy=(o.sy??1)*(o.reflect?-1:1),shear=o.tilt||0
  const map=(u,v)=>toScreen(x,y,a,u*sx,v*sy+u*shear*sx)
  const [cx,cy]=map(dx+(m.l+m.r)/2,dy+(m.top+m.bot)/2)
  const foot=map(dx+m.w/2,dy)[1],b=union([m.l,m.r].flatMap(u=>[m.top,m.bot].map(v=>[...map(dx+u,dy+v),0,0])))
  if(!o.decor){
   mark(b,foot)
   edges.push({s:m.s,x:cx,y:cy,w:m.w*sx,h:(m.bot-m.top)*Math.abs(sy),a,box:b,baseline:foot,mode:m.mode,wt:m.wt,ls:m.ls,z:m.z})
   info.size=Math.max(info.size||0,m.z)
  }else if(o.bounds)mark(o.bounds,undefined,false)
  add(c=>{
   c.translate(x,y);if(a)c.rotate(a)
   if(sx!==1||sy!==1||shear)c.transform(sx,shear*sx,0,sy,0,0)
   font(c,m.mode,m.z,m.wt,m.ls);c.lineJoin='round'
   if(o.stroke){c.lineWidth=o.sw||4;c.strokeStyle=o.stroke;c.strokeText(m.s,dx,dy)}
   if(fg){c.fillStyle=fg;c.fillText(m.s,dx,dy)}
   if(o.invert){ // One measured strike, ink reversed inside the moving paper.
    const tr=c.getTransform()
    c.setTransform(f.scale,0,0,f.scale,0,0);c.clip(o.invert,'evenodd');c.setTransform(tr)
    c.fillStyle=o.inverted||I;c.fillText(m.s,dx,dy)
   }
  },o)
  return m
 }
 function phrase(runs,x,y,z,max=1e5,fg=P,o={}){
  const parts=runs.map(t=>typeof t==='string'?{s:t}:t)
  const compose=ratio=>parts.map(t=>metric(t.s,(t.z||z)*ratio,{...o,...t,ls:(t.ls??o.ls??0)*ratio}))
  let ratio=1,layout=compose(1),w=layout.reduce((sum,m)=>sum+m.w,0)
  for(let j=0;j<2&&w>max+.02;j++){
   ratio*=max/w;layout=compose(ratio);w=layout.reduce((sum,m)=>sum+m.w,0)
  }
  const start=x-(o.anchor??.5)*w
  let pen=start
  return layout.map((m,i)=>{
   const t=parts[i],px=pen+(t.dx||0),py=y+(t.dy||0);pen+=m.w
   text(m,px,py,0,0,t.fg||fg,{...o,...t,anchor:0,base:true})
   return {...m,x:px,y:py,r:px+m.w}
  })
 }
 function pin(x,y,r,col,o={}){
  if(r<=0)return
  const p=new Path2D();p.arc(x,y,r,0,2*π)
  mark([x-r,y-r,r*2,r*2],undefined,false)
  shape(p,col,o)
 }

 function shape(path,fg,o={}){
  add(c=>{
   if(o.stroke){c.lineWidth=o.sw||5;c.strokeStyle=o.stroke;c.lineJoin='round';c.stroke(path)}
   if(fg){c.fillStyle=fg;c.fill(path,'evenodd')}
  },o)
  return path
 }
 function line(x,y,u,v,col,w=2,o={}){
  const p=new Path2D();p.moveTo(x,y);p.lineTo(u,v)
  mark([Math.min(x,u)-w/2,Math.min(y,v)-w/2,Math.abs(x-u)+w,Math.abs(y-v)+w],undefined,false)
  shape(p,null,{...o,stroke:col,sw:w})
 }
 function cap(t,x,y,w,h,fg,o={}){
  if(t===' '||w<=0||h<=0)return
  const a=o.a||0,b=rectAt(x,y,w,h,a)
  const mat=new DOMMatrix().translate(x,y).rotate(a*180/π).skewY((o.shear||0)*180/π).translate(-w/2,-h/2).scale(w/(o.units||plates[t][0]),h/100)
  const path=new Path2D()
  path.addPath(o.form||outline(t),mat)
  if(!o.decor){
   const foot=y+h/2*Math.cos(a)
   mark(b,foot);edges.push({s:t,x,y,w,h,a,box:b,path,baseline:foot})
   info.size=Math.max(info.size||0,h)
  }
  shape(path,fg,o)
  return path
 }
 function windowO(hole,fg,o={}){
  const {cx:x,cy:y,width:w,height:h,face,path}=hole
  holes.push(hole);refs.ring=hole
  if(!o.decor){
   mark([x-w/2,y-h/2,w,h],y+h/2)
   edges.push({s:'O',x,y,w,h,path:face,hole:path,baseline:y+h/2,box:[x-w/2,y-h/2,w,h]})
  }
  if(!o.prop)shape(face,fg,o)
 }
 function word(s,x,y,w,h,fg,o={}){
  const run=cast(s,h,1e6,o.track??1.5),a=o.a||0,sx=w/run.advance
  for(const cell of run.cells){
   const [cx,cy]=toScreen(x,y,a,sx*cell.x,0)
   const val={...cell,x:cx,y:cy,w:cell.w*sx,h,a,fg,units:cell.w/h*100}
   const t=o.cell?o.cell(val):val
   if(t&&t.c!==' ')cap(t.c,t.x,t.y,t.w,t.h,t.fg??fg,{...o,...t})
  }
  if(!o.decor)info.advance=w
 }
 function finish(){
  // Entirely intentional hold-open frames during the passage through O have
  // measurable edges even if the counter has just exceeded the camera gate.
  const box=masks.length?union(masks):[0,0,0,0]
  const [x,y,w,h]=ink.length?union(ink):box
  const limits=bases.length?[Math.min(...bases),Math.max(...bases)]:[y+h,y+h]
  const hits=xs=>boxes(xs).filter(z=>masks.some(m=>overlaps(z,m))).map(xy)
  Object.assign(info,{box:xy(box),mask:masks.map(xy),ink:xy([x,y,x+w,y+h]),highest:R(y),width:R(w),baselines:xy(limits),baseline:R((limits[0]+limits[1])/2),
    size:R(info.size||h),advance:R(info.advance||w),overlap:hits(layout.protect),storyOverlap:hits(layout.story),
    runs:edges.filter(e=>e.mode).map(e=>({mode:e.mode,weight:e.wt,ls:R(e.ls),size:R(e.z),box:xy(e.box),baseline:R(e.baseline)})),
    holes:holes.map(z=>xy([z.cx,z.cy,z.w,z.h,z.width,z.height])),passes:[q.back.length,q.front.length]})
  const render=which=>c=>{if(f.clean)return;for(const job of q[which])job(c)}
  return {...refs,info,back:render('back'),front:render('front')}
 }
 return {f,F,layout,r,n:r.n,s:r.s,rows,info,refs,edges,holes,mark,add,metric,fit,text,phrase,pin,shape,line,cap,windowO,word,finish,point:toScreen,p:(F-r.a)/(r.b-r.a)}
}
