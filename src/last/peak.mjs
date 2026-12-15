import {I,P,M,R,D,BLUE,pi,tau,save,clip,fade,at,go,out,mix,rand,rect,dot,path,line,box,text,page,corners,curve,edge} from './press.mjs'
import {anchor} from '../first/cargo.mjs'
import {draftSea,word} from './press.mjs'
import {counter} from '../music/counters.mjs'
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
function rail(s,n){
  const {F,c,q}=s
  rect(c,0,0,1600,900,I)
  if(n===45){
    const squeeze=go(F,8892,8908),tight=go(F,8919,8932)
    const impulse=go(F,8878,8895),slam=1-impulse
    const w=815+205*tight-338*slam,x=1246-w*110/340,y=422-w*2/340
    const end=q.paperboat(c,x,y,w,P,0,1)
    if(slam>0)fade(c,slam,()=>{
      for(let j=0;j<3;j++){
        const rx=63+impulse*(611-j*74)
        c.beginPath();c.ellipse(1246,422,rx,rx*(1.45-.64*impulse),0,0,tau)
        c.lineWidth=j===0?6:2.1;c.strokeStyle=j===1?P:M;c.stroke()
      }
    })
    const [a,b]=q.boatPoint(x,y,w,0,0)
    // The joint remains whole. A glint follows its contour, never writes a
    // new second stroke. Its outer end is the cut point in C46.
    const top=46+104*squeeze,bottom=809-138*squeeze
    for(const y0 of [top,bottom]){
      rect(c,114,y0,1364,11,M)
      for(let i=0;i<=48;i++)rect(c,114+28*i,y0+(y0>400?12:-12),2,i%6?7:12,M)
    }
    q.pointer(c,303,583,1.13,P,-.22)
    fade(c,go(F,8906,8911),()=>{
      const [ex,ey]=q.boatPoint(x,y,w,0,go(F,8906,8927))
      line(c,a,b,ex,ey,M,16)
      dot(c,ex,ey,6,P)
    })
    s.layout.joint=[a,b,...end]
    return
  }
  const hold=go(F,8933,8952),hot=go(F,8961,8979),knife=go(F,8974,8987)
  const w=4032+1056*hold,turn=-.105,x=1306.29-w*130/340*Math.cos(turn)
  const y=415.97-w*130/340*Math.sin(turn)
  q.paperboat(c,x,y,w,P,turn,1)
  const a=q.boatPoint(x,y,w,turn,0),b=q.boatPoint(x,y,w,turn,1)
  s.layout.joint=[...a,...b]
  line(c,...a,...b,BLUE,w*.020)
  line(c,...a,...q.boatPoint(x,y,w,turn,hot),M,w*.019)
  line(c,0,720-80*hold,...a,BLUE,3)
  if(knife>0){
    const x=b[0]-170*knife,y=b[1]-40*knife
    path(c,[[x,y],[x+291,17],[1559,60],[x+46,y-30]],P)
    path(c,[[x,y],[x+31,y-42],[x+47,y-28]],I)
    line(c,x,y,x+14,y-8,M,5)
  }
  if(F>=8979){
    const t=go(F,8979,8989)
    const a=1053-1282*t,b=1053+743*t
    const rule=new Path2D()
    rule.moveTo(a+99,0);rule.lineTo(b+99,0);rule.lineTo(b-112,900);rule.lineTo(a-112,900);rule.closePath()
    s.layout.slash=rule
    save(c,()=>{
      c.clip(rule);rect(c,0,0,1600,900,P)
      for(const [i,side] of ['left','right'].entries()){
        const x=(i===0?598:1002)+(i===0?-104:104)*(1-t)
        s.f.art.nib(c,side,{x,y:504-87*(1-t),F,scale:1.31,angle:(i===1?1:-1)*.26})
      }
    })
    line(c,a+99,0,a-112,900,M,8)
  }
}
function nib(s){
  const {c,F,q}=s
  rect(c,0,0,1600,900,P)
  const contact=go(F,8988,9016),away=go(F,9030,9043)
  const y=504-66*contact+56*away,d=202-154*contact
  const tip=[800-d,y,800+d,y]
  s.layout.tips=tip
  // The white between two poised pens is the unprinted keel of the next boat.
  if(away>0){
    const w=88+476*away
    line(c,800-w/2,507,800+w/2,507,I,4+11*away)
  }
  s.layout.objects=()=>{
    for(const [i,side] of ['left','right'].entries()){
      const x=tip[2*i],y=tip[2*i+1]
      s.keep(s.f.art.nib(c,side,{x,y,F,scale:1.31+.45*contact,angle:(i===1?1:-1)*(.02+.24*(1-contact))}))
    }
  }
}
function cargo(s){
  const {c,q,f,F}=s,fall=go(F,9085,9098),sink=go(F,9044,9074)
  rect(c,0,0,1600,900,P)
  q.paperboat(c,802,449+69*sink,724,I,.016+.098*sink,1)
  const lift=go(F,9044,9082),free=go(F,9049,9088)
  const cx=984+44*lift,cy=366-178*lift+72*go(F,9081,9098)
  const t=F<9052?'sit':'drift'
  const opt={pose:t,F,paper:false,x:cx,y:cy,scale:t==='sit'?.56:.62,pivot:'body',angle:.013-.14*lift}
  const pt=f.art.cat?.(null,opt)
  if(pt){
    opt.y+=Math.max(0,29-pt.bounds[1])
    const body=f.art.cat(null,opt)
    save(c,()=>{c.lineJoin='round';c.strokeStyle=P;c.lineWidth=10;c.stroke(new Path2D(body.mask))})
  }
  const result=f.art.cat?.(c,opt)
  if(result){
    s.layout.cat={nose:result.points.nose,bands:result.points.bands,bounds:result.bounds,tip:result.points.tailTip}
    s.keep(result)
  }
  anchor(c,553-157*free,354-216*free,1.13,BLUE,.04-.85*free)
  if(fall>0){
    // A single passing wave, never two flashes. Tail marks lag behind.
    const y=x=>951-1103*fall-(x-800)*.167
    path(c,[[0,y(0)],[1600,y(1600)],[1600,988],[0,988]],I)
    line(c,0,y(0),1600,y(1600),M,9)
    if(result){
      const u=go(F,9086,9098),[x0,y0]=result.points.bands
      for(let j=0;j<2;j++){
        const x=mix(x0-4+11*j,835,u)
        const yy=mix(y0+17*j,334+26*j,u)
        const w=20+176*u
        curve(c,x-w,x+w,p=>yy+(.40*u+.006)*(p-x)**2/w,M,7,3)
      }
    }
  }
}
function swell(s){
  const {q,c,F}=s,u=go(F,9113,9141),rise=go(F,9099,9113),turn=go(F,9127,9154)
  rect(c,0,0,1600,900,I)
  const head=835+271*u
  const y=x=>421+69*rise-98*Math.cos((x-head)*.0044)+turn*148
  s.layout.wave=x=>y(x)-108
  s.layout.water=y
  const half=205+1008*rise
  for(let j=13;j>=0;j--)fade(c,j>1?rise*.78/(1+j*.21):1,()=>{
    const a=Math.max(-24,835-half),b=Math.min(1630,835+half)
    curve(c,a,b,x=>y(x+11*j)+j*(26+2*rise),j?M:mixColor(rise),j>1?2.3:6.7,6)
  })
  if(turn>0){
    const hy=923-209*turn
    path(c,[[0,hy],[1600,hy-147*turn],[1600,900],[0,900]],P)
  }
  function mixColor(t){return t>.7?P:M}
}
function oldSea(s,plate,protect=true){
  const {c,q,art}=s,{x,y,w,window}=plate,k=w/1672
  clip(c,...window,()=>{
    if(protect)art('K07',x,y,w,{},window)
    else s.f.art.draw(c,'K07',{x,y,w,F:s.F})
    q.paperboat(c,x+1452*k,y+641*k,93*k,P,0,1)
  })
}
function salt(s){
  const {F,c}=s
  const t=go(F,9155,9190),cut=go(F,9169,9183),rip=go(F,9183,9196)
  rect(c,0,0,1600,900,I)
  const w=1860-244*t,x=-162+146*t,y=-151+76*t
  oldSea(s,{x,y,w,window:[0,0,1600,900]})
  const flight=x=>572-.069*(x-800)
  const wake=1381
  if(cut>0){
    line(c,686,flight(686),1600,flight(1600),M,2+6*cut)
    const k=go(F,9180,9190)*(1-go(F,9196,9209))
    if(k>0)rect(c,wake-279,547,283*k,36,I)
    line(c,1380,557,835+460*rip,580,M,3)
    if(rip>0)line(c,1031,541,1254,535,I,23*rip)
  }
  if(F>=9196){
    const z=go(F,9196,9209)
    for(const y0 of [146,306,702,811]){
      const strip=[0,y0,1600,24*z]
      rect(c,...strip,I)
      oldSea(s,{x:x+z*92,y,w,window:strip},false)
    }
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
  rect(c,0,0,1600,900,I)
  const top=(slot-86)*go(F,9210,9232),bottom=900-(900-slot-86)*go(F,9224,9238)
  oldSea(s,{x:-16-208*go(F,9210,9243),y:-75+64*go(F,9210,9230),w:1616,window:[0,top,1600,bottom-top]})
  const {start,width,phrase,x}=fragment(s)
  fade(c,go(F,9228,9239),()=>{
    rect(c,0,top,1600,bottom-top,D)
    word(s,phrase,start,slot+42,wordSize,'serif',590,-2,M)
    q.caret(c,start+width+26,slot,131,P)
  })
  for(const sign of [-1,1]){
    const xx=mix(wordX+sign*727,x+sign*43,go(F,9251,9264))
    line(c,xx,top,xx+sign*33,top,M,6)
    line(c,xx,bottom,xx+sign*33,bottom,M,6)
  }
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
  const pull=go(F,9279,9294),a=fragment(s)
  const move=go(F,9292,9304),rush=edge(9304,9320,F)**2.5
  layout.portal={cx,cy,w,h}
  if(pull<1){
    fade(c,1-pull,()=>{
      rect(c,0,slot-86,1600,172,D)
      q.caret(c,a.start+a.width+26,slot,131,P)
    })
    const clear=go(F,9279,9285)
    clip(c,a.start+a.w-2,slot-86,(a.width+8)*(1-clear),172,()=>{
      word(s,a.phrase,a.start,slot+42,wordSize,'serif',590,-2,M)
    })
  }
  const x=mix(a.x,cx,go(F,9280,9289)),y=mix(slot,cy,go(F,9288,9293))
  const z=mix(wordSize,97,go(F,9279,9289))+81*move+154*rush
  const trace=go(F,9290,9301)
  if(trace>0){
    const flight=go(F,9292,9314)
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
      const gate=Math.min(z*.544,h*.355)
      const b=cy+gate
      line(c,cx,cy-h*.5,cx,cy-gate,R,4)
      line(c,cx,b,cx,cy+h*.5,R,4)
      dot(c,cx,b+17,7*trace,M)
    })
  }
  const print=()=>{
    const noun=s.f.en.echoes.pronoun
    if(F>=9287&&F<=9293)save(c,()=>{
      s.f.type.font(c,'serif',z,590)
      c.textAlign='center';c.lineJoin='round';c.strokeStyle=I;c.lineWidth=7
      c.strokeText(noun,x,y+z*.324)
    })
    word(s,noun,x,y+z*.324,z,'serif',590,0,F<9281?M:P,'center')
  }
  if(F>=9287&&F<=9293)layout.foreground=print
  else if(F<9319)print()
  else clip(c,cx-z*.6,cy-z*.47,1.2*z,z*.94*(1-go(F,9317,9321)),print)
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
        for(const [side,t] of [['left',go(F,9321,9330)],['right',go(F,9327,9338)]]){
          const old=side==='left',range=[old?800-800*t:800,0,800*t,Math.min(900-900*part,vocalBed?ybar-91:900)]
          clip(c,...range,()=>{
            rect(c,...range,P)
            const y=Math.min(0,355-29*open-42*part-(old?372:338)*k)
            art('K04',800-828*k,y,body,{side},range)
          })
        }
        const meet=go(F,9324,9344)
        if(F===9321){
          line(c,800,0,800,269.4,R,4);line(c,800,630.6,800,900,R,4);dot(c,800,647.6,7,M)
        }else{
          rect(c,798,0,4,494,R)
          path(c,[[800,394],[809,473],[800,516],[791,473]],R)
          rect(c,798,580,4,370,R)
          if(meet>0)q.paperboat(c,800,555,112*meet,I,-.045,1)
        }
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
    if(vocalBed)rect(c,0,ybar-91,1600,151,I)
  })
  if(close>0)for(const j of [0,1]){
    const y=win[1]+win[3]*j
    line(c,130,y,1470,y,M,2.25)
  }
}
export function peak(s){
  const n=+s.f.shot.id.slice(1)
  if(n>=45&&n<=56)s.layout.accent=pulses[n-45].filter(x=>s.F>=x).length
  if(n<=46)rail(s,n)
  else if(n===47)nib(s)
  else if(n===48)cargo(s)
  else if(n===49)swell(s)
  else if(n===50)salt(s)
  else if(n===51)thread(s)
  else if(n===52)pronoun(s)
  else if(n<=56)passage(s)
  else wipeDraft(s)
}
