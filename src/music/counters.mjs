// Shared negative forms. All paths are in logical screen coordinates.
// The visible letter, foreground lip and aperture use the very same curves.
import {go,mix} from '../core/shared.mjs'
import {travel} from '../rhythm/travel.mjs'
// One long lens move. Interpolate a little closer to log size early on,
// then cap the edge travel as the aperture nears the frame.
export function portalMove(F){
  const move=travel(F,9280,9310,.31,.41),u=travel(F,9277,9319,.37,.34)
  const depth=u*(.47+.53*u)
  const w=90+950*depth,h=145+1115*depth
  const rim=43+99*u
  return {cx:1170-370*move,cy:264+186*move,w,h,rim,move,u,depth}
}
export function capsule(cx,cy,w,h){
  const p=new Path2D(),r=.499*Math.min(w,h)
  p.roundRect(cx-w/2,cy-h/2,w,h,r);return p
}
export function counter(cx,cy,w,h,width,height){
  const path=capsule(cx,cy,w,h),outer=capsule(cx,cy,width,height),face=new Path2D()
  face.addPath(outer);face.addPath(path)
  return {cx,cy,w,h,width,height,path,outer,face}
}
export function ring(n=41){
  const a=n===38||n===111
  return a?counter(1274.376,360.257,86,86,146,146):counter(1202.475,253,150,150,220,220)
}
export function portal(F){
  const {cx,cy,w,h,rim}=portalMove(F)
  return counter(cx,cy,w,h,w+2*rim,h+2*rim)
}
export const readWindow=r=>{
  const spans={18:[2173,2200],19:[2220,2284],20:[2311,2381],21:[2398,2420],22:[2438,2497],
    32:[3478,3549],35:[3713,3745],38:[3919,3959],41:[4151,4177],44:[4386,4418],50:[4833,4863],
    53:[5052,5080],56:[5271,5295],67:[6373,6401],80:[7247,7277],83:[7489,7517],
    94:[9265,9293],95:[9349,9376],97:[9432,9460],98:[9487,9525],129:[12344,12524]}
  return spans[r.n]||[r.a,r.b]
}
