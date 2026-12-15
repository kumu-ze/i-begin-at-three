import {press,jointAt} from './press.mjs'
import {before} from './fold.mjs'
import {doubt,hover} from './doubt.mjs'
import {peak,deletion} from './peak.mjs'
import {breakThrough} from './break.mjs'
import {THREAD} from './shore.mjs'
import {end,horizon} from './end.mjs'
export const ids=Array.from({length:49},(_,i)=>'C'+(i+31))
export function render(ctx,f){
  const s=press(ctx,f)
  if(f.F<7715)before(s)
  else if(f.F<8878)doubt(s)
  else if(f.F<9764)peak(s)
  else if(f.F<THREAD)breakThrough(s)
  else end(s)
  return s.layout
}
export function audit(f){
  const F=f.F
  if(F>=12339)return horizon(F)
  if(F>=9542&&F<9708)return {draft:deletion(f)}
  if((F>=6884&&F<7105)||(F>=11536&&F<11685))return {joint:jointAt(f)}
  if(F>=7715&&F<8102)return {finger:hover(F)}
  return {F}
}
