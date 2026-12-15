// Three links between the larger plates. Each line stays on one piece of paper.
import {I,P,M,BLUE,go,mix} from '../core/shared.mjs'
import {opening} from './moves.mjs'
import {rest} from './rest.mjs'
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
   const j=s.indexOf('vision'),a=metric(s.slice(0,j),82),d=metric(s.slice(j),82),u=go(F,2879,2908)-go(F,2909,2941)
   text(a,800-d.w/2,140,0,0,P)
   const q=go(F,2856,2944),px=800+652*(q-.5),py=832-436*Math.sin(Math.PI*q)
   const alpha=(l.boat?.[3]||0)+.057,cx=800+a.w/2+137*go(F,2875,2894)*(1-go(F,2919,2937))
   const angle=alpha+Math.atan(-49/1800)
   const slope=Math.tan(angle),rim=py+slope*(cx-px)
   // At the apex the rail may graze the feet, never erase the word.
   const grazed=F>=2856&&F<2945?rim-33:1000
   const y=Math.min(140+226*u,grazed)
   const rot=go(F,2885,2898)*(1-go(F,2913,2922))*angle
   text(d,cx,y,0,0,P,{a:rot})
   info.style='pitch'
 }else throw Error('Unplanned lyric '+b.r.id)
}
