// A width address, not a previous-frame lookup. Negative letter spacing is
// included in both the prefix and the O; the half advance returns the side
// bearing once. This is shared with the fingertip, the typing marks and lip.
import {I,P,M} from '../core/shared.mjs'
export function impression(b,x,y,z,ls,col,o={}){
 const {s,metric,text,info,refs,f}=b
 const face={mode:'user',wt:900,ls}
 const full=metric(s,z,face),left=x-full.w*.5,holes=[]
 const glyph=metric('O',z,face)
 for(let j=0;j<s.length;j++)if(s[j]==='O'){
   const u=metric(s.slice(0,j),z,face)
   holes.push([left+u.w+(glyph.w-ls)*.5,y-z*.365])
 }
 refs.love={x:left,y,width:full.w,holes}
 info.apertures=holes
 if(b.n===122){
  const v=f.pose
  if(!v?.holes?.length||v.holes.some(([x,y],j)=>Math.hypot(x-holes[j][0],y-holes[j][1])>.05))throw Error('O registration drift')
  info.point=v.dot
 }
 text(full,x,y,0,0,col,{base:true,...o})
 return refs.love
}
export function accents(b,term,fg=M){
 const k=b.s.indexOf(term)
 if(k<0)throw Error('Missing emphasis '+b.r.id)
 return [b.s.slice(0,k),{s:term,mode:'italic',fg},b.s.slice(k+term.length)].filter(Boolean)
}
