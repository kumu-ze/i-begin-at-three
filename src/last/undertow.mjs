// The six ink impressions share one geometry, measured on the song clock.
// At any instant the wave, both tail bands and the lyric use this same curve.
import {go,mix,clamp} from '../core/shared.mjs'
import {travel} from '../rhythm/travel.mjs'
import {key} from '../rhythm/time.mjs'
const {sin,cos,PI}=Math
export function seamPose(F){
  const magnify=travel(F,8916,8952,.4,.39)
  const w=815*Math.pow(5088/815,magnify)
  const turn=-.105*magnify
  const edgeX=mix(1246+815*20/340,1306.29,magnify),edgeY=mix(422-815*2/340,415.97,magnify)
  const x=edgeX-w*130/340*Math.cos(turn),y=edgeY-w*130/340*Math.sin(turn)
  return {w,turn,x,y,magnify}
}
export const openPage=F=>travel(F,8967,8995,.27,.45)
export const lowerType=F=>travel(F,8961,8997,.28,.45)
export function tips(F){
  const spread=1-travel(F,8967,8995,.26,.46)
  const contact=travel(F,8984,9016,.37,.39),rise=travel(F,9026,9059,.31,.35)
  const d=202-154*contact+spread*203+904*rise
  return {d,y:504-26*spread-46*contact-502*rise,
    angle:.26-.24*contact+.23*rise,scale:1.31+.38*contact-.41*rise}
}
export function undertow(F){
  const take=travel(F,9077,9099,.28,.48)
  const roll=travel(F,9084,9119,.26,.39)
  const tail=travel(F,9090,9101,.22,.45)
  const release=travel(F,9128,9173,.41,.39)
  const span=key(F,[[9080,13],[9090,13],[9098,225],[9105,626],[9116,1298]])
  const x=key(F,[[9085,835],[9099,835],[9115,913],[9144,1178],[9180,1270]])
  const center=key(F,[[9077,877],[9084,875],[9091,783],[9101,611],[9114,475],[9125,496],[9149,641],[9173,665],[9206,652]])
  const amp=key(F,[[9080,20],[9099,81],[9117,94],[9130,81],[9150,47],[9172,0]])
  const lean=-.066*release
  const water=X=>center+lean*(X-800)-amp*cos((X-x)*.0044)
  const face=X=>water(X)-114+94*release
  const tilt=X=>Math.atan(lean+.0044*amp*sin((X-x)*.0044))
  const horizon=X=>mix(1020,-129,travel(F,9079,9104,.36,.36))-(X-800)*.127
  return {take,roll,tail,release,span,x,water,tilt,face,horizon}
}
export function printPose(F){
  const release=travel(F,9013,9060,.3,.39)
  const gather=go(F,8998,9028)
  const q=undertow(F)
  const near=key(F,[[8933,422],[8949,475],[8961,475],[8983,614],[8996,692],[9023,673],[9056,730],[9082,744]])
  const shift=key(F,[[8961,800],[9018,800],[9058,743],[9080,758],[9106,800]])
  const w=key(F,[[8961,1263],[8991,1297],[9023,1128],[9052,1120],[9085,1217],[9114,1250],[9140,1280],[9173,1346]])
  const h=key(F,[[8961,223],[8990,198],[9024,186],[9057,157],[9087,156],[9114,181],[9148,171],[9176,178]])
  const track=1.5+24*lowerType(F)*(1-gather)+4.7*gather*(1-release)
  const angle=-.105*go(F,8933,8950)*(1-lowerType(F))-.024*release
  function cell(g){
    const x=g.x
    const a=mix(angle,clamp((q.tilt(x)+.38)/.76)*.76-.38,q.roll)
    const adjust=q.roll*(1-q.release)
    const base=near+angle*(x-shift)
    const y=mix(base,q.face(x),q.take)+12*adjust*(1-cos(a))
    return {...g,x:x+22*adjust*sin(a),y,a}
  }
  return {x:shift,y:near,w,h,track,cell}
}
