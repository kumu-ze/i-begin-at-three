import {water,swell,handState,radiusTip,hullState} from './water.mjs'
import {pledge,nibPlan} from './pledge.mjs'
import {cargo} from './cargo.mjs'
import {opening} from './opening.mjs'
// Let the window complete the turn onto the desk across the cut. Only its
// mask continues. The timing of the hands, hull and lettering is unchanged.
const shots={...opening,...water,...cargo,...pledge,
  C26:(c,f)=>f.F<5344?cargo.C25(c,f):pledge.C26(c,f)}
export const ids=Object.freeze(Object.keys(shots).sort())
export function render(c,f){
  const l=shots[f.shot.id](c,f)||{}
  if(f.F>=601&&f.F<661)l.type=[800,130,1187,107]
  return l
}
export function audit(f){
  const {F}=f
  if(F>=2104&&F<2500){
    const {x,y,press}=handState(F),w=swell(F)
    return {crest:w.crest,tip:[x,y],press,waterAtTip:w.height(x),radius:radiusTip(F)}
  }
  if(F>=2500&&F<3118){const {x,y,a,w}=hullState(F);return {boat:[x,y,a],crest:w.crest,slope:w.slope(x),joint:0}}
  if(F>=5333&&F<5776)return {joint:0,pose:nibPlan(F)}
  if(F>=5998)return {joint:0,bars:F>=6108?2:1,interface:'shared.seam'}
  return {}
}
