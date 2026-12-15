// Early scenes share the main ink, paper and cursor press with the recovered scenes.
import {I,M,P,R,D,BLUE,clamp,ease,mix,go,ticks,rand} from '../core/shared.mjs'
import {font} from "../core/fonts.mjs"
export {I,M,P,R,D,BLUE,clamp,ease,mix,go,ticks,rand}
export const pi=Math.PI, tau=2*pi, cn='serif', mono='mono'
export const out=(F,a,b)=>1-(1-clamp((F-a)/(b-a)))**4
export const pulse=(F,a,b,d)=>go(F,a,b)-go(F,b,d)
export const ring=(t,p=26,d=31)=>t<=0?0:Math.exp(-t/d)*Math.sin(t*tau/p)
export function save(c,fn){c.save();c.beginPath();try{return fn()}finally{c.restore();c.beginPath()}}
export function at(c,x,y,r,k,fn){return save(c,()=>{c.translate(x,y);c.rotate(r);c.scale(k,k);return fn()})}
export function clip(c,x,y,w,h,fn){if(w<=0||h<=0)return;return save(c,()=>{c.rect(x,y,w,h);c.clip();return fn()})}
export function fade(c,k,fn){if(k>0)return save(c,()=>{c.globalAlpha*=clamp(k);return fn()})}
export function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
export function page(c,col,ink=col===P?BLUE:M){rect(c,0,0,1600,900,col);if(ink)ticks(c,ink)}
export function box(c,x,y,w,h,col,s=2){c.strokeStyle=col;c.lineWidth=s;c.strokeRect(x,y,w,h)}
export function finish(c,col,sw=0){if(sw){c.lineWidth=sw;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}}
export function dot(c,x,y,r,col,sw=0){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,tau);finish(c,col,sw)}
export function arc(c,x,y,r,a,b,col,sw=2){if(r<=0)return;c.beginPath();c.arc(x,y,r,a,b);finish(c,col,sw)}
export function path(c,pts,col,sw=0){if(!pts.length)return;c.beginPath();c.moveTo(...pts[0]);for(let j=1;j<pts.length;j++)c.lineTo(...pts[j]);finish(c,col,sw)}
export function line(c,x,y,u,v,col,sw=2){path(c,[[x,y],[u,v]],col,sw)}
export function curve(c,x0,x1,y,col,sw,step=8){
  if(x1<=x0)return
  c.beginPath();c.moveTo(x0,y(x0))
  for(let x=x0+step;x<x1;x+=step)c.lineTo(x,y(x))
  c.lineTo(x1,y(x1));finish(c,col,sw)
}
export function text(c,str,x,y,px,col,align='center',family=mono,weight=700){
  font(c,['mono','user','serif','italic'].includes(family)?family:mono,px,weight,0);c.fillStyle=col;c.textAlign=align;c.textBaseline='alphabetic'
  const m=c.measureText(str);c.fillText(str,x,y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5)
  return m.width
}
export function corners(c,x,y,w,h,col,len=21,k=2){for(const i of [0,1])for(const j of [0,1]){
  const X=x+w*i,Y=y+h*j;path(c,[[X+(1-i*2)*len,Y],[X,Y],[X,Y+(1-j*2)*len]],col,k)
}}
export function scaleDial(c,x,y,r,col,turn=0,n=72,amt=1){
  at(c,x,y,turn,1,()=>{for(let j=0;j<n*amt;j++){
    const a=j*tau/n,p=r+(j%6===0?18:j%3===0?11:5),u=Math.cos(a),v=Math.sin(a)
    line(c,r*u,r*v,p*u,p*v,col,j%6===0?2.5:1.3)
  }})
}
export function cropped(info,x=0,y=0,w=1600,h=900){
  const keep=[]
  for(const [a,b,u,v] of info?.protect||[]){
    const X=Math.max(a,x),Y=Math.max(b,y),W=Math.min(a+u,x+w)-X,H=Math.min(b+v,y+h)-Y
    if(W>0&&H>0)keep.push([X,Y,W,H])
  }
  return keep
}
export function stage(c,f,key,x,y,w,opt={}){
  return save(c,()=>f.art.draw(c,key,{x,y,w,F:f.F,...opt}))
}
export function manuscript(c,x,y,w,h,dy,col,scale=1){
  const code=['YOU','ME','sin(t)','draw( )','path','•••']
  clip(c,x,y,w,h,()=>{
    for(let j=0;j<h/(48*scale)+2;j++){
      const cy=y+(22+j*48)*scale-(dy%(48*scale)),n=j+Math.floor(dy/(48*scale))
      text(c,code[n%code.length],x+8,cy,18*scale,col,'left')
      const m=Math.floor((w/scale-148)*(.36+.64*rand('first-note',n))/14)
      for(let k=0;k<m;k++)if(rand('first-dash',57*n+k)>.17)rect(c,x+(139+k*14)*scale,cy-7*scale,9*scale,14*scale,col)
    }
  })
}

// Letterpress screen: the dot field is pinned to the paper, never to the lens.
export function screen(c,x,y,w,h,ink,pitch=15,r=4.5){
  for(let j=0;j<h;j+=pitch)for(let i=0;i<w;i+=pitch){
    const q=(1-i/w)*(1-j/(2*h))
    if(q>.095)dot(c,x+i+((j/pitch)&1)*pitch*.5,y+j,Math.max(.55,r*q),ink)
  }
}
// A single sampled contour can serve both the paper mask and the water stroke.
export function below(c,fn,col,x0=-8,x1=1608,step=7){
  c.beginPath();c.moveTo(x0,1030);c.lineTo(x0,fn(x0))
  for(let x=x0+step;x<=x1;x+=step)c.lineTo(x,fn(x))
  c.lineTo(x1,fn(x1));c.lineTo(x1,1030);c.closePath()
  if(col)finish(c,col);else c.clip()
}

// Measure the final run before its first character is printed. Return screen
// extents of the visible ink; callers may rotate them as part of a solid.
export function voice(c,f,full,shown,x,y,mode,px,weight,ls,ink,width=Infinity,align=0){
  return save(c,()=>{
    const advance=f.measure(full,px,mode,weight,ls)
    if(advance>width)px*=width/advance
    const m=f.type.place(c,{full,shown,anchor:x,align,baseline:y,mode,px,weight,ls})
    c.fillStyle=ink
    if(shown)c.fillText(shown,m.left,y)
    const [l,t,r,b]=m.shownInk
    return {box:[l,t,r-l,b-t],x:m.left,end:m.left+m.advance,px,y,width:m.width}
  })
}
