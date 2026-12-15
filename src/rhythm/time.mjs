// Local, seekable clocks for one object at a time. A beat is an arrival.
// attack() anticipates it, catchUp() lets a heavier part trail the joint.
import {events} from './events.mjs'
import {mix, clamp, musicClock} from '../core/shared.mjs'
const {sin,PI}=Math
const ease=x=>x*x*(3-2*x)
const unitEase=x=>ease(clamp(x))
// Read the transport only when sampling. The shared drawing primitives
// and the staged type can import this clock in either order.
const position=F=>(F-60*musicClock.first)*musicClock.bpm/(30*musicClock.fps)
const strokes=['index','frame','bass','attack','treble','side']

export function hit(near){
  const index=Math.max(0,Math.min(events.length-1,Math.round(position(near))))
  return events[index][1]
}
// Every accent reaches zero velocity at contact and on release.
// The envelopes are local to the implement or the fabric. They never shake the camera.
export function attack(F,at,rise=7,decay=17,power=2.5){
  const t=F-at
  if(t<=-rise||t>=decay)return 0
  if(t<0)return ease(1+t/rise)
  const u=t/decay
  return (1-ease(u))*(1-Math.min(.68,Math.max(0,power-1)*.33)*u*u)
}
// A loose edge trails its support, then settles, without a second reversal.
export function spring(F,start,period=20,loss=7){
  const k=(F-start)/(.77*period+.48*loss)
  if(k<=0||k>=1)return 0
  return .33*sin(PI*k)**2*(1.25-.5*k)
}
export function catchUp(F,start,half=8,damping=1.8){
  const u=(F-start)/half
  const extra=.042/Math.max(1,damping)
  return (1+extra)*unitEase(u)-extra*unitEase((u-1)/1.23)
}
// A pressure-sensitive envelope. Skip every second eighth for the
// hull's mass. Paper teeth and small reflections answer quicker accents.
export function band(F,name='bass',rise=2,decay=14,spacing=2,offset=0){
  const k=strokes.indexOf(name)
  if(k<2)throw Error('Unknown band '+name)
  const lo=Math.max(0,Math.floor(position(F-decay))-1)
  const hi=Math.min(events.length-1,Math.ceil(position(F+rise))+1)
  let sum=0
  for(let i=lo;i<=hi;i++){
    if((i-offset)%spacing)continue
    const e=events[i]
    const w=attack(F,e[1],rise,decay)
    sum+=w*e[k]
  }
  return Math.min(1.4,sum)
}
// Connect the keys with a monotone cubic. Both sides of an interior key use
// the same velocity, except at a deliberate step. At an extremum we stop.
// Asymmetric timing is applied only to the spare part of the segment, so
// it never changes a shared tangent or creates ringing on a long hold.
function slope(points,i){
  if(i<1||i+1>=points.length)return 0
  const [l,a]=points[i-1],[m,b,tag]=points[i],[r,c,next]=points[i+1]
  if(tag==='hold'||next==='hold'||m<=l||r<=m)return 0
  const u=(b-a)/(m-l),v=(c-b)/(r-m)
  if(u*v<=0)return 0
  const d=2*u*v/(u+v)
  return Math.sign(d)*Math.min(Math.abs(d),1.48*Math.min(Math.abs(u),Math.abs(v)))
}
const bend={snap:1.72,drop:1,drift:.48,rush:-1.72,hinge:-1.18,start:-.76}
export function key(F,points){
  if(F<=points[0][0])return points[0][1]
  for(let i=1;i<points.length;i++){
    const [right,b,mode]=points[i],[left,a]=points[i-1]
    if(F>right)continue
    if(F===right)return b
    if(mode==='hold'||a===b)return a
    const dt=right-left,t=(F-left)/dt,v=1-t
    const m=slope(points,i-1)*dt/(b-a),n=slope(points,i)*dt/(b-a)
    const curve=ease(t)+t*v*(v*m-t*n)
    const shape=(bend[mode]||0)*Math.max(0,1-(m+n)/1.5)
    return mix(a,b,curve+shape*t*t*v*v)
  }
  return points.at(-1)[1]
}
export const quick=(F,a,b)=>{
  const t=clamp((F-a)/(b-a))
  return ease(t)+2.3*t*t*(1-t)**2
}
export const slow=(F,a,b)=>1-quick(a+b-F,a,b)
