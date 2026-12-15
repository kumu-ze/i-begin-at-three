// Time profile for a move with room to accelerate, travel and come to rest.
// The rising and falling sections integrate a cubic velocity ramp. Position,
// velocity and acceleration agree at both joins, including the two holds.
const run=t=>t*t*t*(1-.5*t)
export function travel(f,a,b,up=.32,down=.41){
  if(f<=a)return 0
  if(f>=b)return 1
  if(!(up>0&&down>0&&up+down<=1.00000001))throw RangeError('invalid travel ramps')
  const t=(f-a)/(b-a),s=1/(1-(up+down)*.5)
  if(t<up)return s*up*run(t/up)
  if(t>1-down)return 1-s*down*run((1-t)/down)
  return s*(t-.5*up)
}
export function cutPath(c,points){
  c.beginPath()
  c.moveTo(...points[0])
  for(let i=1;i<points.length;i++)c.lineTo(...points[i])
  c.closePath()
  c.clip()
}
