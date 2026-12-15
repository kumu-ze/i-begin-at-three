// K08. One fold of ink grows out of her cast shadow and travels towards
// the little boat. The next shot closes over this water while it settles.
import {I,M,P,BLUE,pi,save,fade,go,curve,path,mix} from '../first/kit.mjs'
import {key} from '../rhythm/time.mjs'
const {sin,exp}=Math
const bell=t=>exp(-t*t)
export function gusts(F){
  const body=key(F,[[10556,0],[10663,.49],[10716,.66],[10742,.59],[10846,0]])
  const push=go(F,10594,10731)*(1-go(F,10731,10830))
  const jets=Array.from({length:21},(_,j)=>{
    const t=F-1.84*j
    return -36*go(t,10578,10665)+41*go(t,10665,10771)-5*go(t,10771,10825)
  })
  return {body,push,jets}
}
export function tideState(F){
  const edge=key(F,[[10552,1284],[10594,1033],[10655,468],[10731,-167],[10796,-385]])
  const full=key(F,[[10558,0],[10633,.42],[10731,1],[10794,.51],[10850,.23]])
  const peak=key(F,[[10559,1151],[10668,787],[10731,536],[10829,135]])
  return {edge,full,peak}
}
export function pool(c,F){
  if(F<10552||F>10857)return
  const {edge,full,peak}=tideState(F)
  const t=F-10552
  const current=go(F,10563,10645)
  const water=x=>{
    const keel=go(x,167,463)*(1-go(x,825,1123))
    const wave=188*bell((x-peak)/249)+47*bell((x-peak-342)/185)
    const level=848-43*go(x,238,1028)+13*sin(.008*x+.018*t)
    const swell=level-keel*full*(42+wave+16*sin(.014*x+.034*t+.7))
    const foot=810+8*sin(.013*x+.017*t)
    const joint=mix(swell,foot,go(x,928,1100))
    const skirt=mix(joint,795-(x-1170)*.112+9*sin(.013*x+.021*t),go(x,1110,1470))
    return skirt+(1-go(x,edge-216,edge+200))*252
  }
  save(c,()=>{
    // The lower left edge of the shoes is left in the paper colour.
    const mask=new Path2D()
    mask.moveTo(-20,435);mask.lineTo(922,435);mask.lineTo(1027,718)
    mask.lineTo(1082,785);mask.lineTo(1168,769);mask.lineTo(1352,730)
    mask.lineTo(1700,691);mask.lineTo(1700,975);mask.lineTo(-20,975);mask.closePath()
    c.clip(mask)
    const body=new Path2D()
    body.moveTo(-20,976)
    for(let x=-20;x<=1690;x+=5)body.lineTo(x,water(x))
    body.lineTo(1690,976);body.closePath()
    c.fillStyle=I;c.fill(body)
    // Two fine contour cuts give the dark crest a little breathing room.
    for(let j=0;j<2;j++){
      const y=x=>water(x)-(7+j*6)*go(x,195,398)*(1-go(x,843,1045))
      fade(c,current*(j?.45:.70),()=>curve(c,-12,1050,y,j?BLUE:I,j?1.3:2.4,5))
    }
    c.clip(body)
    // Three long, tapered impressions move left at different depths.
    // Their paths have no wrap point during the shot.
    for(let j=0;j<8;j++){
      const y=x=>water(x)+(13+16*j)*(.53+.55*go(x,178,457)-.55*go(x,890,1316))+
         6*sin(x*.012+.036*t+j*.41)
      if(j!==1&&j!==3&&j!==6){
        fade(c,current*(j===0?.87:.76),()=>curve(c,-20,1690,y,j===0?M:BLUE,j===0?2.7:1.65,6))
      }else{
        const mid=1486+58*j-(5.5+.21*j)*t
        const width=603-24*j,pts=[]
        for(let i=0;i<=72;i++){
          const x=mid-width+i*width/36
          pts.push([x,y(x)])
        }
        for(let i=72;i>=0;i--){
          const x=mid-width+i*width/36
          pts.push([x,y(x)+(j===3?7:5)*sin(i*pi/72)**2])
        }
        fade(c,current,()=>path(c,pts,j===3?P:M))
      }
    }
  })
}
