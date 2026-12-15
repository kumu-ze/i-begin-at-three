// Three links between the larger plates. Each line stays on one piece of paper.
import {I,P,M,BLUE,go,mix} from '../core/shared.mjs'
import {key} from '../rhythm/time.mjs'
import {opening} from './moves.mjs'
import {rest} from './rest.mjs'
// The bow lifts the word, then the word glides back past its home position.
// The smooth minimum keeps both velocity and rotation continuous near the rail.
export function visionMotion(F,home,rail){
  const {x:px,y:py,angle}=rail||{x:800,y:1200,angle:0}
  const x=home+key(F,[[2865,0],[2886,114],[2904,246],[2911,246],[2928,98],[2947,-9],[2966,0]])
  const slope=angle-Math.atan(51/1800)
  const rim=py+Math.tan(slope)*(x-px)
  const target=key(F,[[2873,140],[2884,171],[2899,314],[2908,335],[2921,213],[2939,126],[2954,142],[2966,140]])
  const gap=target-rim+56
  const y=target-.5*(gap+Math.hypot(gap,27))
  const tilt=key(F,[[2868,0],[2888,.029],[2906,-.116],[2927,-.04],[2941,.024],[2966,0]])
  return {x,y,a:tilt}
}
export function connecting(b){
 const {n,F,s,layout:l,text,metric,info}=b
 if(n<15)return opening(b)
 if(n>78)return rest(b)
 if(n===25){
   const j=s.indexOf('current'),u=go(F,2686,2734)
   const a=metric(s.slice(0,j),91),d=metric(s.slice(j),91,{mode:'italic'})
   text(a,638-d.w/2,189,0,0,P)
   text(d,641+a.w/2+143*u,189+14*Math.sin(u*Math.PI),0,0,M,{a:-.093*Math.sin(u*Math.PI)})
   info.style='current'
 }else if(n===27){
   const j=s.indexOf('vision'),a=metric(s.slice(0,j),82),d=metric(s.slice(j),82)
   text(a,800-d.w/2,140,0,0,P)
   const z=visionMotion(F,800+a.w/2,l.rail)
   text(d,z.x,z.y,0,0,P,{a:z.a})
   info.style='pitch'
 }else throw Error('Unplanned lyric '+b.r.id)
}
