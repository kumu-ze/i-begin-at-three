// K08 → the question. A single path for the two fingers before and
// after the change of lyric. Only the incoming pose is retimed here.
import {go,mix} from '../core/shared.mjs'
export const TIDE_START=10794, THREAD=10857, AT_REST=10871
export function entry(f){
 const {F}=f
 const d=f.measure(f.en.by.sent.en,92,'serif',593,-1.7)/2+23
 const u=go(F,10824,AT_REST)
 const y=mix(412,407,u)
 const left=[mix(-24,796-d,u),y],right=[mix(1625,805+d,u),y]
 return {left,right}
}
