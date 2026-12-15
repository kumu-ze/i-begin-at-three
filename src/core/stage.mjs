import {createEnglish,asFoldFaces,portraitWindow} from '../integration/language.mjs'
import {poseAt,canvasAdvance,onCurve} from '../integration/poem-geometry.mjs'
import {loadCompanions,type} from './fonts.mjs'
import {bindLyrics} from './lyrics.mjs'
import * as shared from './shared.mjs'
export const base=new URL('../../',import.meta.url)
const {W,H,SEED,total,rand,musicClock,beat,I,M,P}=shared
async function source(path){
 const r=await fetch(new URL('./data/'+path+'.json',import.meta.url))
 if(!r.ok)throw Error('缺少 '+path+'.json')
 return r.json()
}
function isolate(c,draw){c.save();c.beginPath();try{return draw()}finally{c.restore();c.beginPath()}}
function table(rows){
 const out=Array(total).fill(null)
 for(const r of rows){
  if(!Number.isInteger(r.a)||!Number.isInteger(r.b)||r.a<0||r.b>total||r.a>=r.b)throw Error('区间无效 '+r.id)
  for(let F=r.a;F<r.b;F++){if(out[F])throw Error('重复帧 '+F);out[F]=r}
 }
 return out
}
export async function createFilm(canvas,{story=false,lyrics=''}={}){
 const scale=canvas.width/W
 if(canvas.height*W!==canvas.width*H)throw Error('需要 16:9 画幅')
 const ctx=canvas.getContext('2d',{alpha:false,colorSpace:'srgb',willReadFrequently:true})
 const issues=[],problem=e=>String(e.message||e).replaceAll(base.href,'')
 const [slots,raw,plan,poem,details,cuts,contacts]=await Promise.all(
   ['cues','shots','panels','story','details','chapters','contacts'].map(source))
 const timing=await bindLyrics(slots,lyrics)
 poem.foldBack=Array.from(timing[66].s||'          ')
 const shots=Object.freeze(raw.map((r,index)=>Object.freeze({...r,index})))
 const en=Object.freeze({...poem,...createEnglish(poem)})
 const cards=en.cards
 if(details.length!==12||details.some((t,i)=>t.id!=='D'+String(i+1).padStart(2,'0')||!(t.a<=t.f&&t.f<t.b)))throw Error('镜内动作时钟不一致')
 if(cards.length!==13||shots.length!==79||timing.length!==129||shots[30].a!==6219||shots.some((s,i)=>s.owner!==(i<30?'D':'E')||s.id!=='C'+String(i+1).padStart(2,'0')))throw Error('镜表、剧情或歌字位不符')
 const shotOf=table(shots),cardOf=table(cards),vocalOf=table(timing)
 if(shotOf.some(v=>!v))throw Error('镜表有空帧')
 // A cut never changes a clock or creates a new lyric cue. The master
 // 79-entry shot table and cues.json are checked against the 127 panels.
 const panels=Object.freeze(plan.cuts.map((v,index)=>Object.freeze({...v,id:v.n,index})))
 const panelOf=table(panels)
 if(plan.fps!==60||plan.totalFrames!==total||panels.length!==127||
    new Set(panels.map(t=>t.id)).size!==127||panelOf.some((v,F)=>!v||v.C!==shotOf[F].id||v.who!==shotOf[F].owner))throw Error('分段未与 79 主镜严格对齐')
 const companions=await loadCompanions()
 const metrics=document.createElement('canvas').getContext('2d')
 const measure=canvasAdvance(metrics,type)
 const prepared=F=>poseAt(F,en,measure)
 const sections=Object.freeze(details.map(d=>Object.freeze(d)))
 const data={base,contacts,timing,shots,panels,plan,cards,shared,en,type,measure,details:sections,clock:musicClock}
 const mods={},errors={}
 await Promise.all(Object.entries({B:'music',C:'art',D:'first',E:'last'}).map(async([k,dir])=>{
  try{
   const mod=await import(new URL('src/'+dir+'/index.mjs',base))
   if(k==='B'){
    const music=await mod.loadMusic(data)
    if(typeof music?.paint!=='function'||typeof music?.at!=='function')throw Error('缺少 at/paint')
    mods.B=music
   }else if(k==='C'){
    const art=await mod.loadArt(data)
    if(typeof art?.draw!=='function')throw Error('缺少 draw')
    mods.C=art
   }else{
    if(!Array.isArray(mod.ids)||typeof mod.render!=='function')throw Error('缺少镜号或 render')
    if(new Set(mod.ids).size!==mod.ids.length||mod.ids.some(id=>!shots.some(s=>s.id===id&&s.owner===k)))throw Error('镜号重复或归属不符')
    mods[k]=mod
   }
  }catch(e){errors[k]=problem(e)}
 }))
 await document.fonts.ready
 const missing=shots.filter(s=>!mods[s.owner]?.ids?.includes(s.id)).map(s=>s.id)
 let checked=0
 if(mods.B)for(let n=0;n<total;n++){
  const b=mods.B.at(n)
  if((b?.n||0)===(vocalOf[n]?.n||0))checked++
 }
 const report={language:'en',title:en.title,details:sections,layerPasses:typeof mods.B?.plan==='function',total,fps:60,logical:[W,H],width:canvas.width,height:canvas.height,scale,seed:SEED,clock:musicClock,
  issues,fonts:companions,shots,panels,lines:timing.length,cards:cards.length,checked,cuts,missing,errors,fontsReady:companions.length===4&&companions.every(t=>t.check)&&document.fonts.status==='loaded',
  ready:Object.fromEntries(['B','C','D','E'].map(k=>[k,!!mods[k]&&mods[k].ready!==false]))}
 function blockers(a=0,b=total){
  const r=issues.slice(),set=shots.filter(s=>s.a<b&&s.b>a)
  if(!report.layerPasses)r.push('字面几何接口未接')
  if(!report.fontsReady)r.push('字库未完成')
  const need=new Set(['B','C',...set.map(s=>s.owner)])
  for(const k of need)if(!report.ready[k])r.push(k+' 未完成 '+(errors[k]||''))
  const absent=set.filter(s=>missing.includes(s.id));if(absent.length)r.push('缺镜 '+absent.map(s=>s.id).join(' '))
  if(checked!==total)r.push('原歌词时钟不一致：'+checked+'/'+total)
  return r
 }
 // Replace the type layer atomically. All timing, illustration and story
 // data stay in place when a local file is loaded in the player.
 const hasLyrics=()=>!!timing[0].s
 async function setLyrics(text){
   const rows=await bindLyrics(slots,text)
   const {loadMusic}=await import('../music/index.mjs')
   const next=await loadMusic({...data,timing:rows})
   poem.foldBack.splice(0,10,...Array.from(rows[66].s||'          '))
   timing.splice(0,timing.length,...rows)
   mods.B=next
 }
 function frameData(F,{clean=story}={}){
  if(!Number.isInteger(F)||F<0||F>=total)throw RangeError('全局帧超出范围 '+F)
  clean=clean||!hasLyrics()
  const shot=shotOf[F],cut=panelOf[F],vocal=mods.B?mods.B.at(F):vocalOf[F]
  const pose=prepared(F)
  return {F,frame:F,t:F/60,en,type,measure,shown:en.display(F),erase:en.erase(F),pose,onCurve,
   portrait:F>=9956&&F<10562?portraitWindow(F):null,foldFaces:pose?.kind==='fold'?asFoldFaces(pose):null,
   detail:sections.find(o=>o.a<=F&&o.b>F)||null,song:F/60,shot,cut,cutU:(F-cut.a)/(cut.b-cut.a),u:(F-shot.a)/(shot.b-shot.a),beat:beat(F),scale,clean:!!clean,
   story:!!clean,textMode:clean?'story':'lyrics',clock:musicClock,vocal,art:mods.C,shared,music:mods.B,
   rand,card:cardOf[F],cur:cardOf[F],cards,shorthand:shared.fillAt(F)}
 }
 function drawFrame(F,{clean=story,strict=false,audit=false,guide=false}={}){
  const f=frameData(F,{clean}),s=f.shot,unit=mods[s.owner]
  clean=f.clean
  if(ctx.reset)ctx.reset();else canvas.width=canvas.width
  ctx.setTransform(scale,0,0,scale,0,0)
  ctx.lineJoin='miter';ctx.lineCap='butt';ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium'
  ctx.fillStyle=I;ctx.fillRect(0,0,W,H)
  const info={F,frame:F,shot:s.id,cut:f.cut.n,title:s.title,mode:f.textMode,line:f.vocal?.n||0,card:f.card?.id||0,fill:f.shorthand}
  try{
   if(!unit?.ids.includes(s.id))throw Error((errors[s.owner]||'待接镜')+' '+s.id)
   const layout=isolate(ctx,()=>unit.render(ctx,f))||{}
   if(f.foldFaces)layout.foldFaces??=f.foldFaces
   if(f.portrait)layout.portrait??=f.portrait
   if(audit){
     info.english={text:f.shown,card:f.card?.key,detail:f.detail?.id,erase:f.erase}
     info.pose=f.pose
     if(f.pose?.kind==='draft')info.water=[0,.25,.5,.75,1].map(f.pose.waterY)
   }
   // One print geometry per F. Objects see the same counterforms in both
   // modes; disabling ink must not disable the gestures or the story.
   const geom=mods.B?.plan?isolate(ctx,()=>mods.B.plan(ctx,f,layout)):null
   if(geom?.then)throw Error('plan 必须同步')
   const stack=audit?['paper']:null
   function pass(name,fn){
     if(!fn)return
     isolate(ctx,fn);stack?.push(name)
   }
   let type=null
   if(!clean&&geom?.back)pass('back',()=>geom.back(ctx))
   if(layout.objects)pass('objects',()=>layout.objects(ctx,f,geom))
   if(!clean){
    if(geom){
     if(geom.front)pass('front',()=>geom.front(ctx))
     type=geom.info
    }else if(mods.B)pass('paint',()=>{type=mods.B.paint(ctx,f,layout)})
    else if(strict)throw Error('原词模块未接')
    if(type?.ink)info.ink=type.ink
    if(audit&&type)info.type=type
   }
   if(layout.foreground)pass('foreground',()=>layout.foreground(ctx,f,geom))
   if(audit){info.stack=stack;info.layered=!!geom;info.layout=Object.fromEntries(Object.entries(layout).filter(([,v])=>typeof v!=='function'));if(unit.audit)info.audit=unit.audit(f)}
  }catch(e){
   info.error=problem(e)
   if(strict)throw Error(s.id+' F'+F+' '+info.error+'\n'+e.stack)
   ctx.fillStyle=I;ctx.fillRect(0,0,W,H);ctx.fillStyle=M;ctx.font='bold 66px "Noto Sans CJK SC", sans-serif';ctx.fillText(s.id+'  '+s.title,110,417)
   ctx.fillStyle=P;ctx.font='30px "Noto Sans CJK SC", sans-serif';ctx.fillText(info.error,114,506,1372)
  }
  if(guide){
   ctx.fillStyle=I;ctx.fillRect(0,0,550,54);ctx.fillStyle=P;ctx.font='24px "SeaMono",monospace'
   ctx.fillText('F'+F+'   '+f.cut.n+'   L'+info.line+'   '+info.mode,24,36)
  }
  return info
 }
 return {canvas,ctx,hasLyrics,setLyrics,frameData,drawFrame,blockers,report,mods,shots,panels,plan,timing,cards,shared,en,type,measure,details:sections,clock:musicClock}
}
