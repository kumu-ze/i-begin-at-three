// Story cards and the folding paper mesh.
// Supply the story.json with foldBack attached. All intervals are [a,b) at native 60 fps.
import {key,attack,spring} from '../rhythm/time.mjs'
const assert=(ok,why)=>{if(!ok)throw new Error('Story: '+why)}
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>x*x*(3-2*x)
const go=(f,a,b)=>ease(clamp((f-a)/(b-a)))
const mix=(a,b,t)=>a+(b-a)*t
const inSpan=(f,o)=>o.a<=f&&f<o.b
export function createEnglish(s){
  assert(s.fps===60&&s.totalFrames===12740&&s.language==='en','file clock')
  assert(s.cards?.length===13&&s.deletions?.length===6,'card count')
  const cards=s.cards.map((c,i)=>{
    assert(c.id===i+1&&Number.isInteger(c.a)&&Number.isInteger(c.b)&&c.a<c.b&&c.a>=0&&c.b<=s.totalFrames&&(i===0||c.a>=s.cards[i-1].b),'card '+(i+1))
    assert(!/\p{Script=Han}/u.test(c.en)&&c.fragments.join('')===c.en,'text '+c.key)
    assert(c.revealF.length===c.fragments.length&&c.revealF[0]===c.a&&c.revealF.every((f,j)=>Number.isInteger(f)&&inSpan(f,c)&&(!j||f>c.revealF[j-1])),'reveal '+c.key)
    return Object.freeze({...c,k:c.role})
  })
  const by=Object.fromEntries(cards.map(c=>[c.key,c]))
  assert(s.foldPanels.length===10&&s.foldPanels.join('')===by.promise.en&&s.foldBack.length===10,'fold text')
  let txt=by.draft.en,last=9542
  for(const [i,d] of s.deletions.entries()){
    assert(d.a===last&&d.b>d.a&&d.before===txt&&d.after+d.remove===d.before&&d.remove===by.draft.fragments[5-i],'deletion '+i)
    txt=d.after;last=d.b
  }
  assert(txt===''&&last===9708&&s.deletions[4].after==='I','last pronoun')
  const at=f=>cards.find(c=>inSpan(f,c))??null
  const display=(f,c=at(f))=>!c||!inSpan(f,c)?'':c.fragments.filter((p,j)=>f>=c.revealF[j]).join('')
  const erase=f=>{
    const d=s.deletions.find(row=>inSpan(f,row))
    if(!d)return null
    return {...d,p:go(f,d.a+3,d.a+19),opacity:1-go(f,d.a+5,d.b-4)}
  }
  return {cards:Object.freeze(cards),by:Object.freeze(by),at,display,erase,echoes:s.echoes,
    fold:f=>foldGrid(f,s.foldPanels,s.foldBack)}
}
// 11 shared vertical edges, 10 panels. No front / back reset of the mesh.
export function foldGrid(f,front,back){
  const lifted=go(f,6280,6330)
  const collapse=go(f,6391,6428)
  const squeeze=attack(f,6327,41,44,1.72)*.51
  const width=mix(mix(1600,1370,lifted)-111*squeeze,5,collapse)
  const h=mix(290,446,lifted)+19*squeeze
  const cy=mix(621.5,464,lifted),d=mix(15.5,7.41,lifted)+32*collapse
  const strike=Math.sin(Math.PI*clamp((f-6373)/27))
  const ribs=Array.from({length:11},(_,i)=>{
    const local=f-1.02*Math.abs(i-4)
    const ripple=32*spring(local,6263,80,38)*(1-go(f,6364,6373))
    const top=cy-h*.5+(i%2===0?d:-d)*(1+.78*squeeze)+ripple+strike*12*Math.sin(.88*i-.18*(f-6373))
    return {x:800+(i-5)*(width/10),top,bottom:top+h}
  })
  const faces=Array.from({length:10},(_,i)=>({left:ribs[i],right:ribs[i+1],glyph:(f<6373?front:back)[i]}))
  return {ribs,faces,width,caret:collapse>.86}
}
// Matching styles must also be used for paint. Quantize the size only once.
export function styleKey({text,family,style='normal',weight=600,size,spacing=0,kerning='normal',opsz='auto'}){
  return JSON.stringify([text,family,style,weight,Math.round(size*128)/128,spacing,kerning,opsz])
}
// Share the same clip rectangle between the title and portrait passes.
export function portraitWindow(f){
  const back=go(f,10414,10494),x=mix(0,121,back),y=mix(0,97,back)
  const w=1600-2*x,h=mix(900,704,back),hh=mix(202,141,back)
  return {header:[x,y,w,hh],image:[x,y+hh,w,h-hh],seamX:800,leftReveal:go(f,10234,10252),rightReveal:go(f,10256,10274)}
}

// Geometry adapter for the layout.foldFaces array consumed by music/second.mjs.
// The caller still owns the paper paint, foreground mask and marks in the story layer.
export function asFoldFaces(mesh,ink='#0B1B21'){
  return mesh.faces.map(({left:a,right:b,glyph},i)=>({
    i,x:a.x,y:a.top,w:b.x-a.x,h:a.bottom-a.top,ink,glyph,
    points:[[a.x,a.top],[b.x,b.top],[b.x,b.bottom],[a.x,a.bottom]]
  }))
}
