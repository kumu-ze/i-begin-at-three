export function union(parts){
  const l=Math.min(...parts.map(b=>b[0])),r=Math.max(...parts.map(b=>b[0]+b[2]))
  const t=Math.min(...parts.map(b=>b[1])),b=Math.max(...parts.map(b=>b[1]+b[3]))
  return [l,t,r-l,b-t]
}
export function boxes(list=[]){
  if(!Array.isArray(list))list=[list]
  if(typeof list[0]==='number')list=[list]
  return list.map(b=>Array.isArray(b)?b:(b.box||[b.x,b.y,b.w,b.h])).filter(b=>b.length>=4&&b.slice(0,4).every(Number.isFinite)&&b[2]>0&&b[3]>0)
}
export function overlaps(a,b){
  return a[0]<b[0]+b[2] && a[1]<b[1]+b[3] && b[0]<a[0]+a[2] && b[1]<a[1]+a[3]
}
