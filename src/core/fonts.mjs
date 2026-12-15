// The public motion and lettering API. Font files are fetched as bytes and
// verified before registration; no local-name lookup or synthetic italic.
import {styleKey} from '../integration/language.mjs'
export {styleKey}
export const voices=Object.freeze({
  serif:['SeaVoice','normal',600,200,900],
  italic:['SeaVoice','italic',600,200,900],
  user:['SeaInter','normal',550,100,900],
  mono:['SeaMono','normal',500,100,800]
})
const aliases={voice:'serif',system:'mono',inter:'user'}
const manifestUrl=new URL('../fonts/manifest.json',import.meta.url)
const hash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('')
let boot,report
export const verified=[]
export function font(ctx,mode='serif',px=72,w,ls=0){
  const [family,style,normal,min,max]=voices[aliases[mode]||mode]||[]
  if(!family||!(px>0)||!Number.isFinite(px))throw Error('Invalid type request '+mode+' '+px)
  const weight=Math.max(min,Math.min(max,w||normal))
  const size=Math.round(px*128)/128
  ctx.font=style+' '+weight+' '+size+'px "'+family+'"'
  ctx.fontKerning='normal'
  ctx.textAlign='left';ctx.textBaseline='alphabetic'
  if('letterSpacing' in ctx)ctx.letterSpacing=ls+'px'
  return {family,style,weight,size,spacing:ls,kerning:'normal',opsz:'auto'}
}
export const apply=font
export function measure(ctx,text,mode,px,w,ls=0){
  font(ctx,mode,px,w,ls)
  return ctx.measureText(text).width
}
export function place(ctx,{full,shown=full,mode='serif',px=72,weight,ls=0,anchor=0,align=0,pad=.55,baseline=0}){
 const face=font(ctx,mode,px,weight,ls),m=ctx.measureText(full),current=ctx.measureText(shown)
 const width=m.width,left=anchor-width*align,advance=current.width
 const ink=t=>[left-t.actualBoundingBoxLeft,baseline-t.actualBoundingBoxAscent,left+t.actualBoundingBoxRight,baseline+t.actualBoundingBoxDescent]
 return {left,width,advance,cursor:left+advance+px*.085,boxX:left-px*pad,boxW:width+px*pad*2,ink:ink(m),shownInk:ink(current),face,baseline,key:styleKey({...face,text:full})}
}
export function reveal(card,F){return !card||F<card.a||F>=card.b?'':card.fragments.filter((_,i)=>F>=card.revealF[i]).join('')}
export async function loadCompanions(){
 if(report)return report
 if(boot)return boot
 boot=(async()=>{
   const manifest=await (await fetch(manifestUrl)).json()
   if(!Array.isArray(manifest)||manifest.length!==4)throw Error('Four declared faces are required')
   const ctx=document.createElement('canvas').getContext('2d')
   if(!('letterSpacing' in ctx)||!('fontKerning' in ctx))throw Error('Browser must support 2D letterSpacing and kerning')
   const active=await Promise.all(manifest.map(async(row,i)=>{
     const mode=Object.keys(voices)[i],[family,style,weight,min,max]=voices[mode]
     const r=await fetch(new URL(row.file,manifestUrl));if(!r.ok)throw Error('Missing face '+row.file)
     const bytes=await r.arrayBuffer(),sha256=await hash(bytes)
     if(bytes.byteLength!==row.bytes||sha256!==row.sha256||row.axes.wght[0]!==min||row.axes.wght[2]!==max)throw Error('Unverified font '+row.file)
     const license=await fetch(new URL(row.license,manifestUrl))
     if(!license.ok||await hash(await license.arrayBuffer())!==row.licenseSHA256)throw Error('Missing or invalid license '+row.license)
     const face=new FontFace(family,bytes,{style,weight:min+' '+max,display:'block'})
     await face.load()
     if(face.status!=='loaded')throw Error(face.family+' incomplete')
     document.fonts.add(face)
     return {mode,family,style,weight,range:face.weight,file:row.file,license:row.license,licenseSHA256:row.licenseSHA256,fontName:row.fontName,sha256,bytes:bytes.byteLength,axes:row.axes,status:face.status,face}
   }))
   await document.fonts.ready
   for(const row of active){
     const q=row.style+' '+row.weight+' 96px "'+row.family+'"',test='I’ll wait. Did I keep you waiting? One—'
     const loaded=await document.fonts.load(q,test)
     if(!loaded.includes(row.face)||!document.fonts.check(q,test))throw Error('Font not registered '+q)
     row.probe=place(ctx,{full:test,mode:row.mode,px:96,weight:row.weight,ls:-1})
     row.canvasFont=ctx.font
     row.check=true;delete row.face
     verified.push([row.file,row.status])
   }
   if(new Set(active.map(r=>r.license)).size!==3||active.some(r=>!r.licenseSHA256)||active[0].probe.width===active[1].probe.width)throw Error('face or license identity conflict')
   return report=Object.freeze(active)
 })()
 return boot
}
export const type=Object.freeze({font,apply,measure,place,reveal,styleKey,verified,voices})
export const StoryType=type
