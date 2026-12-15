import {I,M,P,pi,mix,go,path,save} from './kit.mjs'
import {key} from '../rhythm/time.mjs'

// The scarf's leading edge becomes the lip of the next wave. Its two edges
// never occlude the entire screen. The first syllable arrives over the sea.
export function hem(F){
  const u=go(F,3545,3578)
  return [1214-24*u,280-49*u,-.095+.025*u]
}
export function cloth(c,F,otherSide){
  if(F<3514||F>=3561)return
  const reach=key(F,[[3514,0],[3525,.158],[3540,.58],[3555,1.048],[3560,1.14]])
  const knot=1840-2210*reach
  const cut=y=>knot-(y-419)*.44 + (82+32*Math.sin(pi*reach))*Math.sin(y*.005+reach*3.45)
  const edge=Array.from({length:83},(_,i)=>{const y=12*i-36;return [cut(y),y]})
  save(c,()=>{
    path(c,[...edge,[1910,999],[1910,-80]],I)
    c.clip()
    otherSide?.()
  })
  const width=key(F,[[3514,0],[3532,158],[3544,183],[3560,0]])
  const rail=(u,[x,y])=>{
    const a=y/940,z=(Math.sin(3.2*a-1.55*reach)+1.25)*.45
    return [x+width*((u-.38)*(.27+z)+.13*Math.sin(8*a-3*reach)),y]
  }
  function stroke(a,b,ink){
    const front=edge.map(p=>rail(a,p)),back=edge.map(p=>rail(b,p)).reverse()
    path(c,[...front,...back],ink)
  }
  stroke(-.17,.8,M);stroke(.23,.38,I);stroke(.595,.635,P)
  stroke(-.20,-.17,I);stroke(-.34,-.31,M);stroke(.73,.78,I)
  stroke(.94,1.07,P);stroke(1.18,1.21,M)
}
