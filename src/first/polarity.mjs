// The current changes under a moving hull. The signal at the top travels
// in the same direction as the damped front in the water.
import {I,M,P,D,BLUE,pi,tau,mix,go,clamp,at,save,fade,rect,dot,arc,path,line,curve,below,rand} from './kit.mjs'
import {band,attack,key,quick} from '../rhythm/time.mjs'
const {cos,sin,exp}=Math
const swellWidth=(x,c,r)=>exp(-((x-c)*(x-c))/(r*r))
const gate=F=>go(F,2660,2701)*(1-go(F,2844,2863))
const front=F=>key(F,[[2780,-460],[2811,876],[2840,2080]])
export function charge(F){
  if(F<2500||F>=3079)return null
  const bass=band(F,'bass',6,18)*.46,tap=band(F,'treble',5,13,1)*.37
  const take=go(F,2500,2532)*(1-go(F,3053,3079))
  const rail=go(F,2787,2818)*(1-go(F,2832,2865)),wall=front(F)
  const back=key(F,[[2662,0],[2727,48],[2760,145],[2812,206],[2872,167],[2950,66],[3027,112],[3079,0]])
  const dc=go(F,2791,2824)*(1-go(F,2838,2874))
  const swell=attack(F,2756,36,51)
  const dx=key(F,[[2660,0],[2715,11],[2772,35],[2816,65],[2856,121],[2937,0],
    [3000,-49],[3054,12],[3079,0]])
  const height=(x,v0,y0,A,phase,omega)=>{
    const strength=go(F,2660,2730)
    const shifted=sin(phase-omega*back)
    const base=v0+A*(shifted-sin(phase))+(strength*10*swell+3*bass*take)*shifted
    const held=rail*go(x,wall+555,wall-555)
    return mix(base,y0-31+3.1*sin(.008*x),held)-10*rail*swellWidth(x,wall-18,199)
  }
  return {dx,height,zoom:17*dc,dc,bass,tap,rail}
}
function wheel(c,x,y,r,q,angle,ac){
  const col=ac?P:M
  at(c,x,y,angle,1,()=>{
    dot(c,0,0,r*1.04,I)
    arc(c,0,0,r,0,tau,col,2.5)
    for(let j=0;j<2;j++)arc(c,0,0,r+6,pi*j,pi*j+1.14+q*.8,col,4+6*q)
    if(ac)curve(c,-r*.72,r*.72,X=>.47*r*sin(X*pi/(r*.72)),M,3+q*2,1)
    else{
      line(c,-r*.64,-r*.11,r*.64,-r*.11,P,4+q)
      for(let i=-1;i<=1;i++)line(c,i*r*.43-4,r*.21,i*r*.43+4,r*.21,M,2.7)
    }
  })
}
export function switchboard(c,F,boat){
  if(F<2660||F>=2866)return
  const {x,y,size,w,a}=boat
  const {rail,bass,tap}=w.power
  const intro=go(F,2671,2738),on=gate(F)
  const wall=front(F)
  const flip=attack(F,2756,14,24)+attack(F,2811,16,26)
  const axis=258
  const sweep=key(F,[[2681,0],[2744,.24],[2785,.49],[2811,.85],[2839,1]])
  const pole=182+1236*sweep
  const dc=go(F,2787,2813)
  const wave=z=>{
    const travel=.031*(z-183)-.066*(F-2749)
    return axis+intro*(1-dc)*(22+5*bass+7*flip)*sin(travel)*swellWidth(z,pole,720)
  }
  fade(c,on,()=>{
    const end=mix(182,1418,quick(F,2677,2739))
    for(const j of [-1,1])curve(c,181,end,s=>wave(s)+j*8,BLUE,1.5,5)
    curve(c,181,end,wave,M,3,3)
    for(let i=1;i<=5;i++){
      const p=clamp(sweep-.026*i)
      const X=182+1236*p
      if(X<end)dot(c,X,wave(X),6-i*.8,P)
    }
    if(pole<end+1){dot(c,pole,wave(pole),7+5*tap,P);dot(c,pole,wave(pole),12+9*tap,M,2.5)}
    const gap=48+8*flip
    for(const [j,u] of [182,1418].entries()){
      const start=j===0?2680:2725
      const amp=quick(F,start,start+16)
      if(amp>0)wheel(c,u,wave(u),gap*amp,bass*(j===0?1-dc:dc),0,!j)
    }
    if(sweep>.04&&sweep<1){
      fade(c,go(sweep,.04,.25)*(1-go(sweep,.9,1)),()=>{
        curve(c,Math.max(pole-166,235),Math.min(pole+12,1366),wave,P,4.6,4)
      })
    }
  })
  // The front is a change of surface tension. No blade crosses the boat.
  if(rail>0)save(c,()=>{
    below(c,w.height)
    fade(c,rail,()=>{
      const right=Math.min(1620,wall+182)
      if(right<=-20)return
      const p=[],q=[]
      for(let x=-20;x<=right;x+=9){
        const y=w.height(x)
        p.push([x,y]);q.push([x,y+112*go(x,wall+182,wall-186)])
      }
      if(p.length>2)path(c,[...p,...q.reverse()],M)
      for(let j=0;j<7;j++){
        const x=right-230-j*10
        if(x<0)continue
        const a=Math.max(-18,x-720-j*144)
        curve(c,a,x,z=>w.height(z)+17+13*j,I,j%4?1.75:3.4,7)
      }
    })
  })
}
export function dizzy(c,F,w,x,y){
  // One broad arc links the two sung notes without rocking the horizon.
  const tilt=go(F,2945,3074),show=go(F,2945,2974)*(1-go(F,3037,3074))
  if(!show)return
  fade(c,show,()=>{
    for(let j=0;j<2;j++){
      const ang=pi*(1.01+.73*tilt)+.06*j
      arc(c,800,727,500+20*j,ang,ang+.43*show,j?P:M,j?1.45:3.2)
    }
  })
}
