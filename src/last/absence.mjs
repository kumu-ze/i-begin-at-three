// The missing reply, in three states: unmoored, typing, severed.
// All distances are in paper space. Only the drawing moves at the keyboard.
import {I,P,M,BLUE,pi,mix,save,go,line,at,path,fade,dot,curve} from '../first/kit.mjs'
import {travel} from '../rhythm/travel.mjs'
import {key,quick} from '../rhythm/time.mjs'

// The repair is complete. Pull back once, through the first syllable
// of ISOLATION. Hold the little boat long enough to recognise it.
export function away(F){
  const w=key(F,[[6971,818],[6995,722],[7032,308],[7062,164],[7085,137]])
  const t=(818-w)/681
  const x=752+47*t,y=441+75*t+26*Math.sin(pi*t)
  return {x,y,w,arrow:[x-.511*w-17*t,y-w*.0416,1.35-.99*t,-.24]}
}
export function wake(c,F,x,y,w){
  if(F<6971||F>=7104)return
  const easeOut=1-go(F,7076,7103)
  const surface=y+w*.182
  // A sheet of ocean in two-point perspective. Each crease peels downward
  // from under the keel. The vanishing point stays still as the sea leaves.
  const wide=go(F,6971,7021)
  for(const [i,a] of [6972,7021].entries()){
    const t=go(F,a,a+76),p=quick(F,a,a+74)
    if(t<=0||t>=1)continue
    const spread=155+1090*p-i*23
    const dip=12+302*(F-a)**2/76**2
    const y0=surface+dip
    fade(c,easeOut*(1-t),()=>{
      for(let j=0;j<3;j++){
        const h=(7+j*1.9+41*t)*(1-.12*i),r=spread-j*(9+18*t)
        c.beginPath()
        c.ellipse(x,y0+8*j*(1.2+t),r,h,0,0,2*pi)
        c.lineWidth=j===0?3.4:1.5
        c.strokeStyle=(i===0||j>0)?BLUE:M;c.stroke()
      }
    })
  }
  for(const sign of [-1,1]){
    const r=.56*w+13,dy=surface+12
    fade(c,.75*wide*easeOut,()=>line(c,x+sign*r,dy,x+sign*(r+740*wide),dy+25*wide,BLUE,1.4))
  }
}
export function missedReply(F){
  // Let the look lead. The camera arrives after the last typing dot.
  const glide=key(F,[[7105,0],[7153,.09],[7208,.83],[7244,1]])
  const w=875+638*glide
  const follow=go(F,7147,7227),lose=go(F,7255,7312)
  const x=1194-w*.5+9*follow
  const y=mix(-93,411-1513*.473+11,glide)
  const opt={head:-1.8-1.9*follow+.6*lose,nod:7-6*follow+8*lose,
    hair:8*go(F,7171,7244)-6*lose,shoulder:-8*follow+4*lose,
    scarf:-6*go(F,7164,7249),tail:4*go(F,7185,7267)}
  return {x,y,w,opt}
}

export function untype(s){
  const {c,F}=s
  // The ellipsis lands on the very first three bass notes. A single
  // diagonal crease folds each dot away from right to left, like backspace.
  for(const [i,a] of [7132,7160,7187].entries()){
    const b=[7269,7255,7242][i]
    if(F<a-14||F>b+41)continue
    const fall=go(F,a-14,a)
   const t=travel(F,b,b+38,.4,.5),z=go(F,b-1,b+12)
    const x=209+i*78,y=418-18*(1-fall)
    if(F<b+12)dot(c,x,y,16*fall*(1-z),P)
    if(t<=0||t>=1)continue
    // Fold the keystroke into a paper corner. Its point leads, with the
    // crease tangent to the arc. Dissolve before the edge of her hair.
    const dx=736-x,dy=-207+i*26,h=28+8*i
    const flight=X=>418+dy*(X-x)/dx-h*Math.sin(pi*(X-x)/dx)
    const u=x+dx*t,py=flight(u)
    const angle=Math.atan((dy-pi*h*Math.cos(pi*t))/dx)
    const tail=Math.max(x,u-137*Math.sin(pi*t))
    const alpha=1-go(t,.69,1),k=go(F,b,b+10)*(.74+.16*Math.sin(pi*t))
    fade(c,alpha,()=>{
      if(u-tail>2){
        curve(c,tail,u,flight,M,2.2,5)
        if(u-tail>34)curve(c,tail+20,u-10,X=>flight(X)+8,BLUE,1.35,5)
      }
      at(c,u,py,angle,k,()=>{
        path(c,[[-33,-13],[39,0],[-27,16],[-15,0]],P)
        path(c,[[-15,0],[39,0],[-27,16]],M)
        line(c,-15,0,34,0,I,1.9)
      })
    })
  }
}
// A failed duet. There is always a gap on the far side when one tip lands.
// Both nibs and the torn ink threads share the coordinates of the desk.
export function duet(s){
  const {F,c,table}=s
  // One hand comes back too late. Keep the desk on the same axis so
  // the narrowing space between nib and bow is the event in this shot.
  const L=key(F,[[7327,.68],[7359,0],[7379,0],[7422,.38],[7466,1.29],[7519,1.68],[7574,2.95]])
  const H=key(F,[[7327,.05],[7366,.46],[7390,.45],[7421,0],[7436,0],
    [7475,.85],[7500,1.61],[7574,2.84]])
  const w=key(F,[[7327,1.64],[7425,1.80],[7470,1.80],[7585,1.69]])
  const pan=32*(1-go(F,7327,7436))
  const {x,y,w:width,left,right}=table(w,.25,1,pan,0,{
    gapL:L,gapR:H,angleL:-.04-.218*L-.17176*(1-go(F,7327,7359)),
    angleR:-.027+.173*H+.06835*(1-go(F,7327,7366))})
  s.layout.hullMark={x,y,width}
  for(const [j,[u,v]] of [left,right].entries()){
    const hand=j===0?-1:1
    const root=x+hand*width*165/340,base=y-width*5/340
    const breakAt=j?7491:7464
    const tight=go(F,j?7421:7359,(j?7421:7359)+17)
    const letGo=go(F,breakAt-7,breakAt+28)
    const ink=j?BLUE:I
    if(tight>0 && letGo<1){
      const len=Math.hypot(u-root,v-base)
      if(len>14){
        const sag=(.47-.32*go(F,breakAt-25,breakAt))*len
        const bend=4*go(F,7436,7464)
        const flip=36*Math.sin(pi*letGo)
        const draw=(t,sign)=>[mix(root,u,t)+sign*hand*flip*.15*Math.sin(pi*t),mix(base,v,t)+Math.sin(t*pi)*(sag+bend+flip*sign)]
        fade(c,(1-letGo)*tight,()=>{
          for(const sign of [-1,1]){
            const start=sign<0?1:0
            const count=Math.max(2,Math.ceil(28*(1-letGo)))
            const pts=Array.from({length:count+1},(_,i)=>draw(start+sign*i/count*(1-letGo)*.5,sign))
            path(c,pts,ink,j?4.6:3.3)
            if(letGo>0)dot(c,...pts.at(-1),6+3*letGo,ink)
          }
        })
      }
    }
  }
}
