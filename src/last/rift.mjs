// Three responses to the same sung word. The voice opens a window, the
// window turns into a channel, and the last current erases an unfinished line.
import {I,M,P,R,BLUE,pi,at,line,path,rect,go,save,clip,word,curve} from './press.mjs'
import {travel} from '../rhythm/travel.mjs'
import {key} from '../rhythm/time.mjs'

export function shoutPose(F){
  // The head lifts into a vowel, then holds. Hair and cloth follow through.
  const reach=go(F,9764,9797)
  return {
    head:-3.7+5.9*reach-.84*go(F,9803,9858),
    shoulder:-24+28*go(F,9764,9809)-10*go(F,9814,9874),
    hair:key(F,[[9764,39],[9777,41],[9825,-23],[9874,-4]]),
    scarf:56-78*go(F,9769,9835)+16*go(F,9835,9874),
    tail:45-62*go(F,9783,9849)
  }
}

// A common dolly, two slightly different looks. A single gap opens and
// remains just long enough to see that the paper boat is still there.
export function rift(F){
  const lean=go(F,9972,10107)
  const left=1748+93*lean,right=1729+101*go(F,9995,10128)
  const reach=24*lean
  const gap=key(F,[[10100,0],[10135,144],[10152,144],[10190,0]])
  return {left,right,gap,reach}
}
export function crossing(s,ty,h,gap){
  const {c,F,q}=s
  if(gap<=3){
    rect(c,796,ty,8,h,R)
    return
  }
  const flow=go(F,10100,10190)
  const edge=(j,sign)=>800+sign*gap*(.87+.05*Math.sin(j*1.47+.77*sign)+.14*(1-j/13))
  const a=[],b=[]
  for(let j=0;j<=13;j++){
    const y=ty+h*j/13
    a.push([edge(j,-1),y]);b.push([edge(j,1),y])
  }
  path(c,[...a,...b.slice().reverse()],I)
  path(c,a,M,4);path(c,b,P,4)
  const water=ty+h*(.78-.25*flow)
  const x=800+gap*.076*Math.sin(pi*2*flow)
  const size=gap*.75
  const tangent=.093*Math.cos(.047*F)
  const height=X=>water+8*Math.sin(.027*(X-x)-.071*(F-10127))+.062*(X-x)
  q.paperboat(c,x,height(x)-size*.19,size,P,tangent,1)
  for(let j=0;j<7;j++){
    const len=gap*(.58+.07*Math.sin(j+flow*11))
    curve(c,x-len,x+len,u=>height(u-j*4)+j*9,j?BLUE:M,j?1.95:3.8,4)
  }
}

export function duet(F){
  const n=go(F,10207,10335)*(1-go(F,10352,10440))
  const l=go(F,10223,10319)*(1-go(F,10338,10430))
  const r=go(F,10255,10325)*(1-go(F,10348,10441))
  const fall=go(F,10344,10391)*(1-go(F,10391,10447))
  return {l:l*.54,r:r*.49,n:n*.59,fall:fall*.5,offset:3.5*fall}
}

// One boat carries both readings of the promise. The fold in the hull
// stays registered to the division between the portraits until it parts.
export function splitLetter(s,plate){
  const {F,c,f}=s
  if(F<10221||F>=10440)return
  const part=travel(F,10350,10399,.38,.45)
  const sink=travel(F,10380,10440,.41,.36)
  const swell=travel(F,10225,10295,.31,.48)*(1-sink)
  const gap=3+part*64+sink*98
  const cy=735-12*swell+403*sink
  const ripple=travel(F,10357,10404)*(1-travel(F,10404,10447))
  const roll=-.015*Math.cos((F-10225)*.059)
  for(const side of [-1,1]){
    const left=side===-1,ink=left?P:M,edge=left?M:P
    const u=travel(F,left?10221:10239,left?10256:10274,.35,.43)
    const show=left?plate.leftReveal:plate.rightReveal
    if(!u)continue
    const txt=left?f.en.echoes.promise:f.en.echoes.broken
    const dx=800+side*gap,dy=cy+296*(1-u)+part*(left?12:34)
    const a=roll*(1-part)-side*(.078*part+.28*sink)
    at(c,dx,dy,a,1,()=>{
      const lift=(1-u)*76
      const fold=left?[[0,25],[-57,-178+lift],[-281,-6]]:[[0,25],[0,-102+lift],[55,-55+lift*.45],[111,-99+lift],[228,1]]
      // The overlap is separated by one hairline of unprinted paper.
      const panel=left?[[0,25],[0,-105+lift],[-57,-178+lift]]:null
      const hull=[[0,20],[side*491,-32],[side*297,143],[0,143]]
      save(c,()=>{
        c.lineJoin='round'
        for(const p of [fold,panel])if(p){
          path(c,p,ink);path(c,[...p,p[0]],I,9)
        }
        path(c,hull,I);path(c,[...hull,hull[0]],edge,5);path(c,hull,I)
        line(c,side*22,124,side*287,124,ink,3.2)
        path(c,[[side*368,-6],[side*466,-17],[side*394,44]],ink)
        // The short piece of green on the deck is the repaired seam.
        line(c,side*310,-10,side*377,-17,ink,8)
      })
      const x=side*176
      if(show>0&&sink<.7){
        const z=left?70:76,w=f.measure(txt,z,'serif',610)+14
        const q=x-w/2
        const reveal=show
        clip(c,q,24,w*reveal,96,()=>word(s,txt,x,99,z,'serif',610,0,ink,'center',false))
      }
    })
  }
  if(ripple>0){
    for(let j=0;j<3;j++){
      const len=(88+484*part-50*j)*ripple
      const v=x=>866-18*part+13*j+5.4*Math.sin((x-800)*.021+.04*F-j*.29)
      curve(c,800-len,800+len,v,j?BLUE:I,(j?2:5)*ripple)
    }
  }
}
