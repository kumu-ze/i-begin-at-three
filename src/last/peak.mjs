import {I,P,M,R,D,BLUE,pi,tau,save,clip,fade,at,go,out,mix,rand,rect,dot,path,line,box,text,page,corners,curve,edge} from './press.mjs'
import {liftPage,printSea} from './print.mjs'
import {travel} from '../rhythm/travel.mjs'
import {draftSea,word} from './press.mjs'
import {counter,capsule,portalMove} from '../music/counters.mjs'
import {seamPose} from './undertow.mjs'
export function deletion(f){
  const {pose:p,erase:r}=f
  if(!r)return null
  return {number:f.en.deletions.findIndex(z=>z.a===r.a)+1,removed:r.remove,remainder:p.txt,left:p.x,water:p.len,caret:[p.caretX,p.y,93]}
}
function wipeDraft(s){
  const {F,f,c,q}=s
  rect(c,0,0,1600,900,I)
  if(F>=9708){
    q.caret(c,800,448,93,M)
    if(F>=9753){
      const l=.024+.976*go(F,9753,9764)
      rect(c,797.5,448-450*l,5,Math.min(904*l,450*l+114),R)
      if(448+454*l>628)rect(c,797.5,630,5,448+454*l-630,R)
    }
    return
  }
  draftSea(s,true)
  const p=f.pose,r=f.erase
  const x=p.x+p.len,z=p.x+mix(p.old,p.len,r.p),u=edge(r.a+4,r.b,F)
  if(z>x+.1)curve(c,x,z,t=>p.y+31+Math.sin((t-x)/(z-x)*tau)*Math.sin(r.p*pi)*21,M,3,3)
  const fly=out(F,r.a,r.b-2)
  fade(c,r.opacity,()=>at(c,x+42*fly,p.y-174*u*u,-.18*fly,1-.15*fly,()=>{
    word(s,r.remove,0,0,93,'serif',590,-2,u<.05?M:P,'left',false)
  }))
}

// Four physical accents per stamp. Keep this clock separate from vocal onset:
// a pull can start before its quarter if an object has inertia.
const pulses=[
 [8878,8892,8906,8919],[8933,8947,8961,8974],[8988,9002,9016,9030],
 [9044,9058,9072,9085],[9099,9113,9127,9141],[9155,9169,9183,9196],
 [9210,9224,9238,9251],[9265,9279,9293,9307],[9321,9335,9349,9362],
 [9376,9390,9404,9418],[9432,9446,9460,9473],[9487,9501,9515,9528]
]
function rail(s){
  const {F,c,q}=s
  rect(c,0,0,1600,900,I)
  {
    const squeeze=go(F,8892,8908),tight=travel(F,8918,8933)
    const impulse=go(F,8878,8895),slam=1-impulse
    const {w:full,turn,x:ax,y:ay}=seamPose(F)
    const w=full-338*slam,x=ax+338*slam*110/340,y=ay+338*slam*2/340
    const end=q.paperboat(c,x,y,w,P,turn,1)
    if(slam>0)fade(c,slam,()=>{
      for(let j=0;j<3;j++){
        const rx=63+impulse*(611-j*74)
        c.beginPath();c.ellipse(1246,422,rx,rx*(1.45-.64*impulse),0,0,tau)
        c.lineWidth=j===0?6:2.1;c.strokeStyle=j===1?P:M;c.stroke()
      }
    })
    const [a,b]=q.boatPoint(x,y,w,turn,0)
    // The joint remains whole. A glint follows its contour, never writes a
    // new second stroke. Its outer end is the cut point in C46.
    const top=46+104*squeeze-200*tight,bottom=809-138*squeeze+257*tight
    for(const y0 of [top,bottom]){
      rect(c,114,y0,1364,11,M)
      for(let i=0;i<=48;i++)rect(c,114+28*i,y0+(y0>400?12:-12),2,i%6?7:12,M)
    }
    q.pointer(c,303-445*tight,583+184*tight,1.13+.63*tight,P,-.22)
    fade(c,go(F,8906,8911),()=>{
      const [ex,ey]=q.boatPoint(x,y,w,turn,go(F,8906,8927))
      line(c,a,b,ex,ey,M,16*(1-tight)+tight*w*8/340)
      dot(c,ex,ey,6*(1-tight),P)
    })
    s.layout.joint=[a,b,...end]
    return
  }
}
const wordX=756,slot=482,wordSize=131
function fragment(s){
  const phrase=s.f.en.echoes.promise
  const width=s.f.measure(phrase,wordSize,'serif',590,-2)
  const w=s.f.measure(phrase[0],wordSize,'serif',590,-2)
  return {start:wordX-width/2,x:wordX-(width-w)/2,w,width,phrase}
}
function thread(s){
  const {F,c,q}=s
  const {start,width,phrase,x}=fragment(s)
  const {top,bottom}=printSea(s,start+width+26)
  if(F<9221)return
  fade(c,travel(F,9221,9239),()=>{
    rect(c,0,top,1600,bottom-top,D)
    word(s,phrase,start,slot+42,wordSize,'serif',590,-2,M)
    q.caret(c,start+width+26,slot,131,P)
  })
  fade(c,travel(F,9224,9238),()=>{for(const sign of [-1,1]){
    const xx=mix(wordX+sign*727,x+sign*43,go(F,9251,9264))
    line(c,xx,top,xx+sign*33,top,M,6)
    line(c,xx,bottom,xx+sign*33,bottom,M,6)
  }})
}
// The aperture paths here are furnished by B, even when English ink is off.
// Nested strokes are paper thickness, never a second O in the line of type.
function gateDepth(c,hole,t,scale0,count,step,ink){
  const {cx,cy,path}=hole
  for(let j=0;j<count;j++)fade(c,t*(1-j/(count+2)),()=>at(c,cx,cy,0,scale0+j*step,()=>{
    c.translate(-cx,-cy)
    c.lineWidth=j===0?4:2.1;c.strokeStyle=ink;c.stroke(path)
  }))
}
function pronoun(s){
  const {c,F,q,layout}=s
  const hole=s.f.music.portal(F)
  const {cx,cy,w,h,path:inside}=hole
  rect(c,0,0,1600,900,I)
  const pull=go(F,9271,9289),a=fragment(s),clear=travel(F,9269,9279,.29,.33)
  const {depth}=portalMove(F),seed=travel(F,9278,9297,.36,.42)
  layout.portal={cx,cy,w,h}
  if(pull<1){
    fade(c,1-pull,()=>{
      rect(c,0,slot-86,1600,172,D)
      const pen=mix(a.start+a.width+26,a.start+a.w+12,clear)
      fade(c,1-go(F,9276,9280),()=>q.caret(c,pen,slot,131,P))
    })
    clip(c,a.start+a.w-2,slot-86,(a.width-a.w+13)*(1-clear),172,()=>{
      word(s,a.phrase,a.start,slot+42,wordSize,'serif',590,-2,M)
    })
  }
  // The I leaves the promise, arcs in from below and rests in the moving
  // counter. Its vertical stroke becomes the seam of the next two faces.
  const x=mix(a.x,cx,seed),y=mix(slot,cy,travel(F,9286,9299,.35,.44))+68*Math.sin(seed*pi)
  const z=wordSize-42*seed+241*depth
  const trace=go(F,9288,9305),pinch=travel(F,9309,9321,.44,.39)
  if(trace>0){
    const flight=go(F,9290,9315)*(1-go(F,9313,9320))
    for(let i=0;i<20;i++){
      const a=i*pi*.1,b=Math.sin(a),d=Math.cos(a)
      const X=cx+d*(w*.65+115),Y=cy+b*(h*.63+119)
      fade(c,.45*flight,()=>line(c,X,Y,cx+1175*d,cy+960*b,BLUE,1.3))
    }
    gateDepth(c,hole,trace,.976,6,-.047,M)
    // In the action-only edit, the opening in the paper remains a real frame.
    if(s.f.clean)gateDepth(c,hole,trace,1.08,1,.1,M)
    save(c,()=>{
      c.clip(inside)
      const gate=Math.min(z*.544,h*.355)*(1-pinch)
      const b=cy+gate
      fade(c,trace,()=>{
        line(c,cx,cy-h*.5,cx,cy-gate,R,4)
        line(c,cx,b,cx,cy+h*.5,R,4)
        dot(c,cx,b+17,7*trace*(1-pinch),M)
      })
    })
  }
  const print=()=>{
    const noun=s.f.en.echoes.pronoun
    if(F>=9281&&F<=9299)save(c,()=>{
      s.f.type.font(c,'serif',z,590)
      c.textAlign='center';c.lineJoin='round';c.strokeStyle=I;c.lineWidth=7
      c.strokeText(noun,x,y+z*.324)
    })
    word(s,noun,x,y+z*.324,z,'serif',590,0,F<9279?M:P,'center')
  }
  if(F>=9281&&F<=9299)layout.foreground=print
  else if(pinch===0)print()
  else if(pinch<1)fade(c,1-go(pinch,.58,1),()=>{
    c.translate(cx,cy);c.scale(1-.97*pinch,1-.09*pinch);c.translate(-cx,-cy)
    print()
  })
}
// The aperture never resets to a rectangular frame. The body drops through,
// first the dot and then the index sweep down. The eye grows out of that dot.
export function gully(F){
  const t=go(F,9323,9374),r=520-236*go(F,9321,9389)+74*go(F,9405,9460)+141*go(F,9460,9523)
  const ry=r+110*(1-t),rim=32+110*(1-go(F,9321,9338))
  const h=counter(800,450,2*r,2*ry,2*(r+rim),2*(ry+rim))
  return {...h,ybar:805-72*t}
}
function passage(s){
  const {F,c,art,q,layout}=s
  // The vocal die is ink, not a shutter. In story mode the same faces
  // continue all the way to the physical aperture instead of meeting a bar.
  const vocalBed=!s.f.clean
  const hole=gully(F),{cx,cy,w,h,path:mask,ybar}=hole
  const close=go(F,9525,9541),win=[0,447*close,1600,900-894*close]
  layout.portal={cx,cy,w,h};layout.lid=win;layout.ybar=ybar
  const open=go(F,9321,9348),part=go(F,9357,9404),fall=go(F,9376,9442)
  const move=go(F,9412,9459),dive=go(F,9464,9499),e=go(F,9473,9500)
  const dx=mix(844-252*move,800,dive),dy=mix(274+250*move,450,dive),radius=15+46*e
  layout.drop=[dx,dy,radius]
  rect(c,0,0,1600,900,I)
  clip(c,...win,()=>{
    c.fillStyle=M;c.fill(hole.outer);c.fillStyle=I;c.fill(mask)
    save(c,()=>{
      c.clip(mask)
      if(part<1){
        const body=1770-98*open-132*part,k=body/1672
        for(const [side,t] of [['left',travel(F,9321,9337,.37,.48)],['right',travel(F,9324,9342,.4,.47)]]){
          const old=side==='left',range=[old?800-800*t:800,0,800*t,Math.min(900-900*part,vocalBed?ybar-91:900)]
          clip(c,...range,()=>{
            rect(c,...range,P)
            const y=Math.min(0,355-29*open-42*part-(old?372:338)*k)
            art('K04',800-828*k,y,body,{side},range)
          })
        }
        const meet=go(F,9324,9344)
        const reveal=travel(F,9321,9332,.31,.46)
        rect(c,798,0,4,555-61*reveal,R)
        if(reveal>0)path(c,[[800,394],[800+9*reveal,473],[800,516],[800-9*reveal,473]],R)
        rect(c,798,555+25*reveal,4,370,R)
        if(meet>0)q.paperboat(c,800,555,112*meet,I,-.045,1)
      }
      if(part>0){
        const top=900-900*part
        clip(c,0,top,1600,900-top,()=>{
          rect(c,0,0,1600,900,P)
          for(let j=0;j<16;j++)for(let i=0;i<15;i++)dot(c,637+i*22,215+j*25,Math.max(.9,3.4-.08*i-.12*j),M)
          if(F<=9442){
            const size=316+142*fall,r=[800-w/2,top,w,ybar-91-top]
            // The sung bed has already hidden the whole figure by F9432.
            // Let the residual ink below it finish falling behind the rim
            // instead of dropping one visible fragment on the next cut.
            const runoff=vocalBed?0:176*go(F,9432,9442)
            const x=689-79*fall,y=248+409*fall
            if(runoff>0){
              clip(c,0,0,1600,ybar-91,()=>art('A04',x,y,size,{},r))
              clip(c,0,ybar-91,1600,991-ybar,()=>s.f.art.draw(c,'A04',{x,y:y+runoff,w:size,F}))
            }else art('A04',x,y,size,{},r)
          }
          if(F>=9416&&e<1){
            const slide=1-go(F,9416,9443),x=609+517*slide,y=80+103*slide
            const p=art('A03',x,y,866,{},[800-w/2,top,w,ybar-91-top])
            layout.finger=p.points.index
            layout.grabGap=Math.hypot(p.points.index[0]-dx,p.points.index[1]-dy)-radius
          }
          if(e<1){
            const appear=go(F,9392,9404)
            dot(c,dx,dy,(radius+4)*appear,P)
            dot(c,dx,dy,radius*appear,I)
          }
          if(e>0)save(c,()=>{
            c.beginPath();c.arc(dx,dy,radius+e*740,0,tau);c.clip()
            const size=2622+291*e
            const p=art('K01',dx-409*size/1672,dy-508*size/1672,size,{blink:go(F,9515,9537),gazeX:0,gazeY:0},win)
            layout.eye=p.points.eye
          })
        })
      }
    })
    const carry=1-go(F,9321,9329)
    if(carry>0)gateDepth(c,hole,carry,.976,6,-.047,M)
    if(vocalBed){
      if(F<9339)fade(c,1-travel(F,9321,9339),()=>{
        const margin=(hole.width-w)*.46
        c.strokeStyle=I;c.lineWidth=13;c.stroke(capsule(cx,cy,w+margin,h+margin))
      })
      const z=travel(F,9321,9331,.22,.35)
      rect(c,800-800*z,ybar-91,1600*z,151,I)
    }
  })
  if(close>0)for(const j of [0,1]){
    const y=win[1]+win[3]*j
    line(c,130,y,1470,y,M,2.25)
  }
}
export function peak(s){
  const n=+s.f.shot.id.slice(1)
  if(n>=45&&n<=56)s.layout.accent=pulses[n-45].filter(x=>s.F>=x).length
  if(n===45)rail(s)
  else if(s.F<9105)liftPage(s)
  else if(n<=51)thread(s)
  else if(n===52)pronoun(s)
  else if(n<=56)passage(s)
  else wipeDraft(s)
}
