// A single pair of edge coordinates belongs to both sides of the page.
// E paints the paper and front. B strikes only the reverse, on that same mesh.
import {I,P,M,go,mix,clamp} from '../core/shared.mjs'
import {poly,region} from './paper.mjs'
const fast=(f,a,b)=>1-(1-clamp((f-a)/(b-a)))**3
function fold(b){
 const {s,F,layout:l,info,text,f}=b
 const faces=l.foldFaces||f.foldFaces
 info.style='concertina'
 if(!faces||faces.length!==10)throw Error('L067 requires all ten paper faces')
 info.faces=faces.map((z,i)=>{
  const [a,d,c,e]=z.points,w=d[0]-a[0],height=e[1]-a[1],x=a[0]+w*.5,y=(a[1]+d[1]+c[1]+e[1])*.25
  if(z.glyph&&z.glyph!==s[i])throw Error('Unexpected glyph on reverse '+i)
  const sx=Math.min(1,w/150),sy=Math.min(1,height/318)
  if(w>.81)text(s[i],x,y+54*sy,158,1e3,z.ink||I,{mode:'user',wt:900,ls:-1.5,base:true,sx,sy,tilt:.46*(d[1]-a[1])/w,clip:poly(z.points)})
  return [a,d,c,e]
 })
 if(F===6428){info.style='concertina-caret';info.readable=false}
}
function feel(b){
 const {F,s,info,text,phrase}=b,k=s.indexOf('feel')
 const merge=go(F,6309,6330),size=mix(87,92,merge),sx=mix(62,500,merge),sy=mix(139,161,merge)
 const one=text(s.slice(0,k).trim(),sx,sy,size,404,P,{align:'left',base:true,wt:575,ls:-1.7})
 const x=mix(62,sx+one.w+21,go(F,6309,6319)),y=mix(312,161,go(F,6312,6325))-17*(go(F,6309,6314)-go(F,6315,6319))
 phrase([{s:s.slice(k,k+4),fg:M,mode:'italic'},s.slice(k+4)],x,y,90,381,P,{anchor:0})
 info.style='gaze-to-fold'
}
function leaves(b){
 const {n,s,F,info,text,layout:l}=b
 if(n<=72)text(s,800,755,98,1132,P,{base:true,wt:625,ls:-2})
 else {
  const {x,y}=l.pageLeft||{x:373,y:681}
  const pinch=n===75?go(F,6900,6940):0,shift=n===76?go(F,6990,7025)*20:0
  text(s,x-55*pinch+shift,y,n<=74?87:78,633,P,{base:n<=74,wt:625,ls:-2})
 }
 info.style='leaf-'+(n-70)
}
export function second(b){
 const {n,F,s,info,layout:l,text,word,phrase,line}=b
 if(n===63&&F<5998){
  const p=go(F,5956,5998)
  const {x,y,anchor,px,width,ink}=l.lyric||{x:mix(210,800,p),y:mix(260,216,p),anchor:.5*p,px:69+32*p,width:644+400*p}
  text(s,x,y,px,width,ink||P,{base:true,anchor,wt:580+10*p,ls:-1.4-.6*p})
 }else if(n===63||n===65){
  const p=go(F,6226,6247)
  text(s,800-738*p,216-77*p-61*Math.sin(Math.PI*p)**2,101-14*p,1100,P,{base:true,anchor:.5*(1-p),wt:590-15*p,ls:-2+.3*p})
 }else if(n===64){
  const j=s.indexOf(',')+2
  phrase([s.slice(0,j),{s:s.slice(j),mode:'italic',fg:M}],800,216,96,1235)
 }else if(n===66)feel(b)
 else if(n===67)fold(b)
 else if(n===68){
  const w=mix(6,1240,fast(F,6428,6449)),clip=l.summary||[800-w/2,205,w,439]
  const opts={align:'left',base:true,wt:600,ls:-1.9,clip:region(...clip)}
  text(s,768,460,95,581,I,opts)
 }else if(n===69){
  const j=s.indexOf('finally')
  const [,accent]=phrase([s.slice(0,j),{s:s.slice(j,j+7),mode:'italic',fg:M},s.slice(j+7)],800,798,82,1275)
  line(accent.x+accent.w/2,650,accent.x+accent.w/2,706,M,2)
 }else if(n===70){
  const stamp=go(F,6609,6627)
  word(s,800,180,1200,173,M,{stroke:I,sw:4,cell:g=>({...g,y:g.y+Math.sin(Math.PI*stamp)*14*Math.cos(g.i*.6)})})
 }else if(n>=71&&n<=76)leaves(b)
 else if(n===77){
   const lift=go(F,7032,7103)
   word(s,800,205,1252+102*lift,211,M,{cell:g=>{
     const t=go(F,7032+g.i*1.2,7050+g.i*1.2)
     return {...g,y:g.y+31*(1-t)+9*Math.sin(lift*Math.PI*2-g.i*.65),a:-.051*(1-t)}
   }})
 }
 else if(n===78)text(s,370,154,78,580,P)
 else return false
}
