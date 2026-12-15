import {I,P,M,R,D,BLUE,pi,save,clip,fade,at,go,out,mix,rand,rect,dot,path,line,box,text,page,corners} from './press.mjs'
import {travel} from '../rhythm/travel.mjs'
import {word} from './press.mjs'
import {shoutPose,rift,crossing,duet,splitLetter} from './rift.mjs'
import {pool,gusts} from './tidepool.mjs'
import {key,band,spring,attack} from '../rhythm/time.mjs'
import {entry,TIDE_START,THREAD} from './shore.mjs'
import {screen,below,curve,arc} from '../first/kit.mjs'

// Everything, from the first splinter to the last trace of cloth, is accelerated
// along the same outward diagonal. There is no second flash at the profile cut.
function openWindow(s){
  const {c,F,art}=s
  const age=F-9764,impact=travel(age,-1,22,.16,.51)
  const pose=shoutPose(F)
  rect(c,0,0,1600,900,R)
  // Carry the original angle change through the same held note. The lens
  // moves below her jaw once and never springs back between syllables.
  const t=go(F,9797,9869),w=1672+68*go(F,9764,9822)+270*t
  const left=-.285*(w-1600),top=-.38*(w*941/1672-900)
  save(c,()=>{
    c.translate(mix(left+561*w/1672,533,t),mix(top+338*w/1672,335,t))
    c.transform(1,-.102*t,.10*t,1+.085*t,-561*w/1672,-338*w/1672)
    art('K06',0,0,w,pose)
  })
  // The arresting stroke in the previous shot is both jambs of this window.
  // The opening reveals the silhouette first. The face then carries the verse.
  if(age<22){
    const cut=804*(1-impact)
    for(const sign of [-1,1]){
      const side=sign===1?1600:0
      const a=side-sign*cut,b=a-sign*cut*.41*impact
      path(c,[[side,0],[a,0],[b,900],[side,900]],I)
      line(c,a,0,b,900,R,5)
    }
  }
}
function profile(s){
  const {c,F,art}=s
  const kick=1-travel(F,9851,9918,.34,.46),slip=go(F,9874,9984)
  const bar=go(F,9953,9984)
  rect(c,0,0,1600,900,I)
  const x=1202-361*bar-97*go(F,9874,9922)
  path(c,[[453+145*slip,0],[1600,0],[1600,900],[133+145*slip,900]],R)
  for(let j=0;j<6;j++){
    const a=x+j*104,b=a-467*(1-bar)
    const width=23+14*j
    path(c,[[a,0],[a+width,0],[b+width,900],[b,900]],j===2?M:I)
  }
  at(c,0,-14,-.038,1,()=>art('A05',-104+131*kick-63*slip,-149,2011))
  if(bar>0){
    const z=796-3*bar
    rect(c,z,0,6,900*bar,R)
  }
}
// The shout leaves a single dark channel that crosses the scarlet shards
// before it reaches the sea. The two voices don't share the actor's mouth.
function turnHead(s){
  const {c,F}=s
  // The black underside of the scarf leads. Change angle only once
  // its broadest part spans the eyes, then reveal the new profile.
  if(F<=9822)return openWindow(s)
  if(F>=9881)return profile(s)
  const p=travel(F,9822,9881,.21,.22),u=1710-2290*p
  const breadth=460*Math.sin(pi*p)
  const x=y=>u+.38*(y-406)+Math.sin(y*.005+1.8)*(.29*breadth)
  const edge=(t,i)=>[x(i*25)+t*breadth*(.82+.24*Math.cos(.0028*i*25-1.1)),i*25]
  const track=t=>Array.from({length:37},(_,i)=>edge(t,i))
  const left=track(-.5),right=track(.58)
  openWindow(s)
  save(c,()=>{
    path(c,[[2400,0],...left,[2400,900]],I);c.clip()
    profile(s)
  })
  path(c,[...left,...right.reverse()],I)
  for(const [t,w,col] of [[-.52,.055,I],[-.25,.037,M],[.135,.102,R],[.35,.013,M]]){
    const a=track(t),b=track(t+w)
    path(c,[...a,...b.reverse()],col)
  }
}
function wedge(s){
  const {F,c}=s
  const fork=go(F,9844,9873),k=go(F,9874,9905)
  const pocket=1-go(F,9765,9779)
  const base=mix(563,527,k)+92*pocket,profile=travel(F,9850,9875,.36,.38)
  const sx=mix(706-101*fork,713,profile),sy=mix(458-73*fork,528,profile)
  path(c,[[sx,sy],[857,210],[1650,72-157*k],[1650,base],[859-137*pocket,base-2],[sx+18,sy+19]],I)
  const v=go(F,9770,9792)
  const beam=[[sx,sy+8],[mix(sx,851,v),mix(sy+8,525,v)],[mix(sx,1600,v),mix(sy+8,479,v)]]
  path(c,beam,I,9+12*k);path(c,beam,M,3.5+4*k)
}
function emptySea(s){
  const {c,F,layout}=s
  const t=travel(F,9903,9956,.32,.4)
  // The mint edge climbs through the last sixteenth of the preceding line.
  // When EXECUTION arrives it inherits that edge and its inclination.
  const q=go(F,9905,9956),high=key(F,[[9881,984],[9905,527],[9956,202]])
  const wave=x=>high-(x-800)*.06*(1-t)+
    21*(1-q)*Math.sin((x-800)*.008-.16*(F-9905))*go(F,9905,9910)
  const crest=go(F,9896,9935)
  rect(c,0,0,1600,900,I)
  if(crest<1){
    save(c,()=>{
      const end=920-1230*crest
      c.beginPath();c.rect(0,0,1600,Math.max(0,end));c.clip()
      profile(s);wedge(s)
    })
    // A dark fold carries the pale upper half of the word across her cheek.
    const lip=x=>wave(x)-715*crest-31*Math.sin(.011*x+.10*(F-9905))*crest
    path(c,[...Array.from({length:201},(_,i)=>[8*i,lip(i*8)]),[1600,900],[0,900]],I)
  }
  path(c,[...Array.from({length:201},(_,i)=>[8*i,wave(8*i)]),[1600,900],[0,900]],M)
  for(let j=0;j<16;j++){
    const y=x=>wave(x)+145+j*23+(1-q)*42*Math.cos((x-102*j)*.008-.081*F)
    fade(c,(1-q)/(1+j*.09),()=>curve(c,0,1600,y,I,j?2.4:5))
  }
  if(F>=9933){
    const t=go(F,9933,9956)
    for(let i=0;i<11;i++){
      const dx=42+167*i,offset=22*Math.sin(F*.13+i*.71)
      const k=Math.sin(pi*t)
      fade(c,k*.71,()=>{
        const y=wave(dx)+18+(i%5)*56+70*(1-t)
        line(c,dx-190*k+offset,y,dx+149*k+offset,y-30*(1-t),i%3?BLUE:I,i%3?1.8:4)
      })
    }
    line(c,800,wave(800),800,900-274*(1-t),I,6*t)
  }
  layout.wave=wave
}
function portraits(s){
  const {c,F,layout,art,f}=s
  const plate=layout.portrait=f.portrait
  const [x,y,w,h]=plate.header,[,ty,,height]=plate.image,b=go(F,10414,10494)
  const rise=travel(F,9956,10003,.38,.49)
  const close=go(F,10174,10207),hinge=go(F,10207,10244)
  const lower=ty+height
  rect(c,0,0,1600,900,I)
  if(b>0){
    for(let j=0;j<7;j++)fade(c,(1-j*.11)*b,()=>curve(c,0,1600,X=>823+14*j+11*Math.sin(.011*X-.042*F-.21*j),P,j===0?4:2))
    box(c,x,y,w,height+h,M,2.75)
  }
  clip(c,...plate.image,()=>{
    rect(c,...plate.image,M)
    if(F<10003)rect(c,797,ty,6,height,I)
    if(F>9956)rect(c,800,ty,800,height*rise,P)
    if(F<10207){
      const d=rift(F),half=800*(1-close)
      const slot=[800-half,ty,2*half,height*rise]
      clip(c,...slot,()=>{
        for(const [side,xx] of [['left',800-half],['right',800]]){
          const win=[xx,ty,half,height*rise]
          clip(c,...win,()=>{
            const sign=side==='right'?1:-1,wide=d[side]
            const ax=800-.4952*wide+sign*(d.gap*.71-d.reach*(sign===1?.9:.83))
            const ay=ty-84+100*(1-rise)-.205*(wide-1650)
            art('K04',ax,ay,wide,{side,
              blink:sign>0?go(F,10012,10022)-go(F,10023,10036):0,
              gazeX:sign>0?-4-4*go(F,10033,10072)+6*go(F,10106,10151):0,
              scarf:-14+30*go(F,9993,10087)-12*go(F,10098,10172)
            },win)
          })
        }
        crossing(s,ty,height,d.gap)
      })
      if(close>0)for(const px of [800-half,800+half])line(c,px,ty,px,lower,I,5)
    }else{
      const half=(800-x)*hinge,shift=47*(1-hinge),d=duet(F)
      const left=[800-half,ty,half,height],right=[800,ty,half,height]
      clip(c,...left,()=>{
        c.translate(800,0);c.scale(-1,1)
        const wide=1297-213*b+115*d.l+79*d.n
        const ax=-62+shift+9*b-(wide-1297+213*b)*.35-26*d.n+48*d.fall
        const p=f.art.draw(c,'A01',{x:ax,y:ty-7-.27*(wide-1297+213*b)-13*d.l+d.offset,
          w:wide,F,blink:1-go(F,10310,10317)})
        s.keep({...p,protect:p.protect.map(([x,y,w,h])=>[800-x-w,y,w,h])},left)
      })
      clip(c,...right,()=>{
        const size=65*d.n+87*d.r
        art('A02',862-shift+8*b-.50*size-27*d.n+65*d.fall,ty-30-.43*size+17*d.r-d.offset,
          680-84*b+size,{blink:go(F,10252,10258)-go(F,10261,10268)},right)
      })
      rect(c,796,ty,8,height,I)
      splitLetter(s,plate)
    }
  })
  if(F>=10130&&F<10185)layout.objects=(ctx,f,g)=>{
    const [ox,oy]=g.love?.holes?.[0]||[1097.92578125,87.22]
    const t=go(F,10143,10185),drop=go(F,10135,10150)
    const px=mix(ox,800,t),py=mix(oy,ty,drop)
    fade(c,go(F,10130,10135),()=>{
      line(c,px,py,ox,py,M,2.1)
      line(c,px,py,px,ty,I,2.5)
      dot(c,px,py,6,M)
    })
  }
  if(F>10512){
    const fall=go(F,10512,10562),y0=635+212*fall
    // The mint fold exits at the same height as the loose end on the page
    // about to turn over. It moves first; the figure behind it stays seated.
    save(c,()=>{
      c.beginPath();c.moveTo(1193,y0-11)
      c.bezierCurveTo(1297,y0+131-79*fall,1391,y0+47,1608,770+27*fall)
      c.bezierCurveTo(1442,y0+133-97*fall,1306,y0+196-112*fall,1193,y0-11)
      c.fillStyle=M;c.fill()
    })
    const flip=travel(F,10512,10562,.26,.32)
    if(flip>0){
      // Turn the whole spread over its lower-right corner. The chorus uses
      // the same moving mask to invert "trapped" without losing the line.
      const end=1615-2430*flip
      const mask=layout.corner=new Path2D()
      mask.moveTo(end,900);mask.lineTo(end+792,0);mask.lineTo(2600,0)
      mask.lineTo(2600,920);mask.lineTo(end,920);mask.closePath()
      save(c,()=>{
        c.clip(mask)
        seat(s)
      })
      const a=Math.sin(pi*flip)
      path(c,[[end,900],[end+792,0],[end+792-64*a,0],[end-29*a,900]],M)
      const ink=new Path2D();ink.moveTo(end-29*a,900);ink.lineTo(end+792-64*a,0)
      ink.lineTo(2600,0);ink.lineTo(2600,900);ink.closePath()
      layout.corner=ink
      line(c,end+792-65*a,0,end-30*a,900,I,2.4)
      line(c,end+804,0,end+12,900,BLUE,1.65)
    }
  }
}
function seat(s){
  const {F,c,q,art}=s
  const drift=1-go(F,10562,10785),w=1600+25*drift,k=w/1672
  const x=-15*drift,y=-12*drift
  rect(c,0,0,1600,900,P)
  const sea=gusts(F)
  art('K08',x,y,w,{saltAir:true,water:pool,sea})
  const X=x+143*k,Y=y+825*k
  const roll=(F-10542)*.036
  const salt=go(F,10591,10659)*(1-go(F,10764,10826))
  const ebb=salt*8*sea.push
  const surface=X0=>Y+19-ebb+3.6*Math.sin((X0-X)*.039-roll)+1.7*Math.cos(X0*.061-roll*.82)
  const tilt=.059*Math.cos(roll)-.006*ebb
  const deck=surface(X)-20
  q.paperboat(c,X,deck,93*k,I,tilt,1)
  for(let j=0;j<4;j++){
    const a=31+93*(1-j*.17)+18*Math.sin(.024*F+j),m=X+18*Math.cos(.024*F+.52*j)
    curve(c,m-a,m+a,t=>surface(t)+4+7*j+sea.push*4,j===0?BLUE:j===1?M:I,j===0?2.6:j===1?3.4:1.2,3)
  }
  const t=go(F,10708,10822)
  if(t>0&&t<1){
    fade(c,.75*Math.sin(pi*t),()=>{
      c.beginPath();c.ellipse(X,Y+30,39+296*t,4+17*t,0,0,pi*2)
      c.strokeStyle=BLUE;c.lineWidth=2.25;c.stroke()
    })
  }
}
function quiet(s){
  const {F,c,q,art,layout}=s
  seat(s)
  if(F>TIDE_START){
    // The edges go dark first. The light between the hands narrows more
    // slowly, so neither hand ever has to jump straight to its mark.
    const {left,right}=entry(s.f),z=left[1]+3
    const roll=10794+.65*(F-10794)
    const tide=x=>{
      const shore=(Math.abs(x-800)/800)**1.62
      return go(F,TIDE_START+4*shore,THREAD-30*shore)
    }
    const top=x=>{
      const t=tide(x)
      return z-(z+60)*(1-t)+Math.sin(pi*t)*(42*Math.sin(x*.006-.115*roll)+.071*(x-800))
    }
    const low=x=>{
      const t=tide(x)
      return z+(997-z)*(1-t)+Math.sin(pi*t)*(63*Math.sin(x*.007+.078*roll)-.123*(x-800))
    }
    const seam=new Path2D()
    seam.moveTo(0,-112);seam.lineTo(1600,-112)
    for(let x=1600;x>=0;x-=4)seam.lineTo(x,top(x))
    seam.closePath()
    seam.moveTo(0,1124);seam.lineTo(1600,1124)
    for(let x=1600;x>=0;x-=4)seam.lineTo(x,low(x))
    seam.closePath()
    c.fillStyle=I;c.fill(seam)
    layout.seam=seam
    const a=Math.max(0,left[0]),b=Math.min(1600,right[0])
    for(const [i,edge] of [top,low].entries()){
      curve(c,a,b,edge,M,3.7,3)
      const foam=Math.sin(pi*go(F,TIDE_START,THREAD-5))
      for(let j=1;j<4;j++)fade(c,foam*.92,()=>curve(c,a,b,x=>{
        const q=Math.sin(pi*tide(x))
        return edge(x)+(i===0?-1:1)*(9+7*j)*q
      },j===1?M:BLUE,j===1?2.35:1.5,4))
    }
    if(F>10824){
      const pins=[left,right].map(([x,y],i)=>s.f.art.detail(c,i?'P02-right':'P02-left',{x,y,F}).tip)
      layout.tips=pins
    }
    layout.threadFoot=low(800)
  }
  if(F>=10791&&F<10847){
    const breathe=go(F,10791,10819)*(1-.39*go(F,10821,10844))
    // The tips are mirror cuts of the actual two dashes, not two added rules.
    layout.objects=(_,f,geom)=>{
      const marks=geom?.edges?.filter(e=>e.s==='-')||[]
      for(const [j,{x,y,h,w}] of marks.entries()){
        c.save()
        c.globalAlpha*=travel(F,10791+j*4,10803+j*4)*(1-go(F,10807,10822))
        const yy=y+h*.062,ex=j===1?1105:247,ey=j===1?322:649
        c.beginPath();c.moveTo(x-w*.17,yy)
        if(j)c.bezierCurveTo(x+23,yy+259+28*breathe,ex-221,ey+90*breathe,ex,ey)
        else c.bezierCurveTo(x+32,yy+112,ex+66,ey-76,ex,ey)
        if(j)c.bezierCurveTo(ex-222,ey+112+16*breathe,x+81,yy+154,x-w*.17,yy)
        else c.bezierCurveTo(ex+65,ey-106,x-28,yy+88,x-w*.17,yy)
        c.fillStyle=M;c.fill()
        c.restore()
      }
    }
  }
}
export function breakThrough(s){
  const F=s.F
  if(F<9881){
    turnHead(s)
    wedge(s)
  }else if(F<9956)emptySea(s)
  else if(F<10562)portraits(s)
  else quiet(s)
}
