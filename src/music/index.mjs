import {I,P,M,total} from '../core/shared.mjs'
import {portal,ring,readWindow} from './counters.mjs'
import {connecting} from './score.mjs'
import {paper} from './paper.mjs'
import {first} from './first.mjs'
import {second} from './second.mjs'
import {peak} from './peak.mjs'


export async function loadMusic({timing,contacts={}}){
  if(timing.length!==129)throw Error('需要129个印位')
  const rows=Object.freeze(timing.map((r,i)=>{
    if(r.n!==i+1||!Number.isInteger(r.a)||!Number.isInteger(r.b)||r.a<0||r.b<=r.a||r.b>total||
       (i&&timing[i-1].b>r.a)||typeof r.s!=='string')throw Error('时码冲突 '+r.id)
    return Object.freeze({...r,line:r.n})
  }))
  const index=Array(total).fill(null)
  for(const r of rows)index.fill(r,r.a,r.b)
  const at=F=>index[F]??null
  const plan=(g,f,l={})=>{
    const r=at(f.F)
    if(!r)return {info:null}
    // The boat, dots and scarf still make contact with the unwritten
    // letters in story mode. These are positions, never a lyric source.
    if(!r.s){
      const xy=contacts[f.F]||[]
      const edges=xy.map(v=>Array.isArray(v)?{s:'-',x:v[0],y:v[1],w:v[2],h:v[3]}:{x:v})
      return {info:null,edges}
    }
    g.save()
    try{
     const b=paper(g,f,l,r,rows)
     if(r.n===12){
      b.mark(l.title||[82,749,591,60])
      Object.assign(b.info,{external:true,style:'credit',size:33})
     }else{
      const res=r.n<63?first(b):r.n<=78?second(b):r.n>=87&&r.n<=116?peak(b):false
      if(res===false&&connecting(b)===false)throw Error('Unplaced '+r.id)
     }
     return b.finish()
    }finally{g.restore()}
  }
  function paint(g,f,l){
    if(f.clean)return null
    const p=plan(g,f,l)
    p.back?.(g);p.front?.(g)
    return p.info
  }
  return {ready:true,rows,at,portal,ring,readWindow,plan,paint,measure:(g,f,l)=>plan(g,f,l).info}
}
