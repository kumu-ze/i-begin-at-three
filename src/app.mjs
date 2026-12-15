import {createEdition} from './core/edition.mjs'
import {mount} from './core/player.mjs'

async function start(){
  const q=new URLSearchParams(location.search)
  const canvas=document.querySelector('canvas'),width=Number(q.get('width')||1600)
  if(!Number.isInteger(width)||width%16||width<320||width>3840)throw Error('宽度须为 16 的倍数，320–3840')
  canvas.width=width
  canvas.height=width*9/16
  const m=await createEdition(canvas)
  const errors=m.blockers()
  if(errors.length)throw Error(errors.join(' / '))
  if(q.has('render'))m.drawFrame(Number(q.get('frame')||0),{strict:true})
  else mount(m,q)
  document.querySelector('#loading').hidden=true
  window.__mv=m
}
start().catch(e=>{
  window.__error=e.stack
  console.error(e)
  document.querySelector('#loading').textContent=e.message
})
