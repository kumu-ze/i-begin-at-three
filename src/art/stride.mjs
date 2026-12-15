// Inbetweens between the registered poses of the tabby. Keep the
// silhouette opaque. The nose, toe pads, markings and tail hinge have their
// own tracks, so a planted forepaw can lead a still airborne hind leg.
import {key} from '../rhythm/time.mjs'
const lerp=(a,b,t)=>a+(b-a)*t
const point=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]
const third=(a,b)=>point(a,b,1/3)
function segments(ops){
  const start=ops[0].slice(1)
  let p=start
  const list=[]
  for(const [tag,...v] of ops.slice(1)){
    const q=tag==='Z'?start:v.slice(-2)
    if(tag==='C')list.push([p,v.slice(0,2),v.slice(2,4),q])
    else if(tag==='Q')list.push([p,third(v,p),third(v,q),q])
    else if(tag!=='Z'||Math.hypot(q[0]-p[0],q[1]-p[1])>.01)list.push([p,third(p,q),third(q,p),q])
    p=q
  }
  return list
}
function divide(p,i){
  const [a,b,c,d]=p[i],ab=point(a,b,.5),bc=point(b,c,.5),cd=point(c,d,.5)
  const l=point(ab,bc,.5),r=point(bc,cd,.5),o=point(l,r,.5)
  p.splice(i,1,[a,ab,l,o],[o,r,cd,d])
}
const winding=p=>p.reduce((sum,[a,,,b])=>sum+a[0]*b[1]-a[1]*b[0],0)
// Correspondences mark the elbow or hock in each of the source drawings.
// De Casteljau subdivision adds the missing knots without moving the curves.
function pairPath(x,y,t,g){
  if(x.length===y.length&&x.every(([tag],i)=>tag===y[i][0]))
    return x.map(([tag,...a],i)=>[tag,...a.map((n,j)=>lerp(n,y[i][j+1],t))])
  function pieces(ops){
    const result=[]
    for(const op of ops){
      if(op[0]==='M')result.push([])
      result.at(-1).push(op)
    }
    return result
  }
  if(x.slice(1).some(op=>op[0]==='M')){
    const a=pieces(x),b=pieces(y)
    return a.flatMap((p,i)=>pairPath(p,b[i],t,g))
  }
  const u=segments(x),v=segments(y)
  if(winding(u)*winding(v)<0){
    v.reverse()
    for(const c of v)c.reverse()
  }
  const short=u.length<v.length?u:v, span=Math.abs(u.length-v.length)
  const splits={
    'tail':[1,3], 'fore-near':[1,3], 'fore-far':[0,2], 'hind-near':[1,3,5], 'hind-far':[0,3],
    'body':[1,3,5]
  }
  for(let j=0;j<span;j++)divide(short,Math.min(short.length-1,splits[g]?.[j]??0))
  return [['M',...point(u[0][0],v[0][0],t)],...u.map((c,i)=>['C',
    ...point(c[1],v[i][1],t),...point(c[2],v[i][2],t),...point(c[3],v[i][3],t)]),['Z']]
}
function keyed(d){
  const count={},table=new Map()
  for(const item of d){
    const g=item[0]
    const n=count[g]||0
    table.set(g+n,item)
    count[g]=n+1
  }
  return table
}
// An inbetween for the opposing curls. Rotating the cap through a straight
// interpolation pinches it to a point. Keep a broad tip and two bands at
// the vertical tangent. The values below live at the moving tail joint.
const curl=[['M',-54,2],['C',33,0,61,-73,58,-123],
  ['C',56,-177,17,-194,50,-210],['C',91,-233,138,-153,114,-79],
  ['C',97,-25,65,20,-14,40],['Z']]
const bands=[['M',122,-172],['Q',74,-173,28,-145],['L',27,-157],['Q',74,-186,121,-184],['Z'],
  ['M',132,-134],['Q',82,-140,35,-121],['L',34,-134],['Q',85,-151,130,-147],['Z']]
const hook=[['M',-44,-1],['C',55,-6,102,-123,57,-149],
  ['C',22,-169,-5,-148,-16,-171],['C',-31,-205,27,-243,91,-201],
  ['C',175,-144,131,-2,5,43],['Z']]
const hookBands=[['M',2,-222],['Q',34,-203,13,-134],['L',1,-133],['Q',22,-196,-9,-217],['Z'],
  ['M',25,-236],['Q',61,-207,38,-137],['L',25,-137],['Q',49,-196,14,-226],['Z']]
function upright(a,b,t,g,root,unit,from,to){
  const extend=ops=>{
    if(g!=='tail'||ops.length!==5)return ops
    const q=segments(ops)
    divide(q,1)
    return [ops[0],...q.slice(0,4).map(([,p,r,s])=>['C',...p,...r,...s]),['Z']]
  }
  a=extend(a); b=extend(b)
  const rev=to.pose==='run'
  // The two stripe paths in the flight drawing start on the inner edge,
  // in reverse order. Match the same corner before interpolating them.
  function lineUp(d){
    const turn=([m,q,l,z])=>[['M',...l.slice(1)],z,['L',...m.slice(1)],q,['Z']]
    return [...turn(d.slice(5)),...turn(d.slice(0,5))]
  }
  if(g==='tail-bands'){
    if(rev)b=lineUp(b)
    else a=lineUp(a)
  }
  // Express both endpoints relative to the moving socket. Midpoints are
  // registered at the tip, so the inside and outside of the hook cannot swap.
  const later=g==='tail'?hook:hookBands
  return (g==='tail'?curl:bands).map(([tag,...v],i)=>[tag,...v.map((x,j)=>{
    const s=(a[i][j+1]-from.points.tail[j%2])/from.k
    const e=(b[i][j+1]-to.points.tail[j%2])/to.k
    const u=key(rev?1-t:t,[[0,rev?e:s],[.43,x],[.75,later[i][j+1]],[1,rev?s:e]])
    return root[j%2]+unit*u
  })])
}
export function stride(from,to,t,pose,tailTime){
  const sit=pose==='sit'
  function at(g){
    if(g.startsWith('tail')&&tailTime!=null)return tailTime
    const drag=g.startsWith('tail')?.155:g.startsWith('hind')?.103:g.startsWith('fore')?-.069:0
    return t-16*drag*t*t*(1-t)*(1-t)
  }
  const pins={tail:'tail',tailTip:'tail',band1:'tail',band2:'tail',bands:'tail',sole:'fore',raisedPaw:'fore'}
  const points={}
  for(const key of Object.keys(to.points))points[key]=point(from.points[key],to.points[key],at(pins[key]||key))
  const a=keyed(from.shapes),b=keyed(to.shapes),shapes=[]
  const order=[...new Set([...(sit&&t>.71?b:a).keys(),...a.keys(),...b.keys()])]
  for(const name of order){
    const x=a.get(name),y=b.get(name)
    const [g,color,pad]=y||x
    // The tucked hind leg disappears behind the haunch. The old open-eye
    // detail closes inside the new eyelid, without printing a second head.
    if(!x||!y){
      if(!x&&t<.71||!y&&t>.71)continue
      const r=x?Math.max(0,1-t/.71):Math.max(0,(t-.71)/.29)
      const hinge=g.startsWith('hind')?points.body:g.startsWith('eye')?points.eye:g.startsWith('tail')?points.tail:points.sole
      const ops=(x||y)[3].map(([tag,...v])=>[tag,...v.map((k,i)=>lerp(hinge[i%2],k,r))])
      shapes.push([g,color,pad,ops])
      continue
    }
    const tail=g.startsWith('tail')&&(from.pose==='run'||pose==='run')
    const ops=tail?upright(x[3],y[3],at(g),g,point(from.points.tail,to.points.tail,t),lerp(from.k,to.k,at(g)),from,to):pairPath(x[3],y[3],at(g),g)
    shapes.push([g,color,pad,ops])
  }
  return {points,shapes}
}
