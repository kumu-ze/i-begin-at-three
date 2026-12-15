import {I,M,P,pi,mix,go,path} from './kit.mjs'

// One piece of fabric crosses the C17/C18 cut. The far hem reaches the
// reflected scarf on K07. Parameter F, not shot progress, moves the creases.
export function hem(F){
  if(F<3549){
    const q=go(F,3362,3406)
    return [1220-26*q,365-37*q,-.105]
  }
  const t=(F-3549)/27
  return [1180+40*t,315-51*t,-.105]
}
export function cloth(c,F){
  if(F<=3537||F>=3584)return
  const shrink=go(F,3560,3584)
  const x0=648-674*go(F,3537,3555),x1=1624
  const threads=[]
  for(let i=0;i<=192;i++){
    const x=mix(x0,x1,i/192)
    const lag=1-x/1600,near=go(F,3537+12*lag,3557+3*lag)
    const ridge=868-.988*(x-654)+57*Math.sin((x-730)*.0061)
    const edge=714-.109*(x-765)+18*Math.sin((x-23*(F-3561))*.008)
    const upper=mix(mix(ridge,-286+117*lag,near),edge,shrink**4.85)
    const lower=mix(mix(ridge,1047+151*lag,near),edge,shrink)
    const tilt=Math.sin((x+22*(F-3561))*.004)*(lower-upper)*.038
    threads.push([x,upper+tilt,lower+tilt])
  }
  const seam=(t,x,y,z)=>[x,mix(y,z,t)]
  const fold=(a,b,col)=>{
    const v=(t,[x,y,z],i)=>seam(typeof t==='function'?t(i/192,x):t,x,y,z)
    path(c,[...threads.map((p,i)=>v(a,p,i)),...threads.map((p,i)=>v(b,p,i)).reverse()],col)
  }
  fold(0,1,M)
  fold(0,.004,I)
  fold(.975,1,I)
  fold(.952,.961,P)
  fold((p,x)=>.67-.10*p+.16*Math.sin(.003*x-.041*F)*Math.pow(1-p,2),
       (p,x)=>.67-.10*p+.16*Math.sin(.003*x-.041*F)*Math.pow(1-p,2)+.11*p,I)
  fold(.835,(p)=>.846+.083*Math.sin(2*pi*p),P)
  fold(.077,(p)=>.077+(.027+.19*Math.pow(1-p,4))*(1-go(F,3570,3577)*go(p,.28,.52)),I)
  for(let j=0;j<4;j++)fold(.715+j*.014,.717+j*.014,I)
}
