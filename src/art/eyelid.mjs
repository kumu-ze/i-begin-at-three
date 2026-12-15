import {mix,sat} from './vector.mjs'
// K01's fringe sits in front of both the iris and its printed counter.
export const fringe='M395 275Q324 422 161 631Q265 491 332 315Z'
// One pair of cubic curves encloses all the moving ink. The top edge
// touches the lower one at every parameter when the blink is complete.
export function lidShape(amount){
  const a=sat(amount),o=1-a,t=(from,to)=>mix(from,to,a)
  const x0=156, y0=t(551,553),x3=690,y3=t(459,466)
  const x1=216,x2=539
  const top=[y0,t(272,541),t(214,539),y3]
  const bottom=[y0,t(813,541),t(798,539),y3]
  const upper='M'+x0+' '+y0+' C'+x1+' '+top[1]+' '+x2+' '+top[2]+' '+x3+' '+y3
  const aperture=upper+' C'+x2+' '+bottom[2]+' '+x1+' '+bottom[1]+' '+x0+' '+y0+' Z'
  const rim=upper+' Q720 '+(y3-4)+' 746 '+(y3-31)+' Q719 '+(y3-18)+' 692 '+(y3-20)+
    ' C'+(x2+16)+' '+(top[2]-22-31*o)+' '+(x1-24)+' '+(top[1]-19-26*o)+' '+x0+' '+y0+' Z'
  const lower='M'+x0+' '+y0+' C'+x1+' '+bottom[1]+' '+x2+' '+bottom[2]+' '+x3+' '+y3+
    ' C'+(x2+15*o)+' '+(bottom[2]+13*o)+' '+x1+' '+(bottom[1]+1.3*o)+' '+x0+' '+y0+' Z'
  const at=(path,t)=>{
    const b=1-t
    return [x0,x1,x2,x3].map((x,i)=>[x,path[i]]).reduce(([X,Y],[x,y],i)=>{
      const q=[b*b*b,3*b*b*t,3*b*t*t,t*t*t][i]
      return [X+x*q,Y+y*q]
    },[0,0])
  }
  const topAt=t=>at(top,t),bottomAt=t=>at(bottom,t)
  return {aperture,rim,lower,topAt,bottomAt,open:o}
}
// The silhouette and vermilion accent follow the tangent of the lower lid.
export function inkLids(p,lids,I,R){
  const {rim,lower,open:o,topAt,bottomAt}=lids
  p.p('lower-lid',lower,I)
  if(o>.001){
    for(const [u,dx,dy,w] of [[.526,34,48,22],[.635,46,63,28],[.75,55,36,22],[.847,60,18,18],[.922,56,8,12]]){
      const [x,y]=bottomAt(u),[lx,ly]=bottomAt(u-.031),[rx,ry]=bottomAt(u+.029)
      const X=x+dx*o,Y=y+dy*o
      p.p('lower-taper','M'+lx+' '+ly+' Q'+(x+w*o)+' '+(y+5*o)+' '+X+' '+Y+' Q'+(x+w*.6*o)+' '+(y+7*o)+' '+rx+' '+ry+' Z',u===.847?R:I)
    }
  }
  p.p('upper-lid',rim,I)
  const [x,y]=topAt(.832),[xl,yl]=topAt(.735)
  p.p('lash-accent','M'+xl+' '+yl+' Q'+(x+3)+' '+(y-20-11*o)+' '+(x+112)+' '+(y-45-23*o)+' Q'+(x+79)+' '+(y-11)+' '+(x+35)+' '+(y+3)+' Z',I)
}
