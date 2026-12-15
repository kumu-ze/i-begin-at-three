import {I,P,M,R,D,BLUE,pi,save,clip,fade,at,go,out,mix,rand,rect,dot,path,line,box,text,page,corners,manuscript,edge,jointFrame} from './press.mjs'

import * as opening from '../first/opening.mjs'
import {away,missedReply,untype,duet} from './absence.mjs'
import {travel} from '../rhythm/travel.mjs'
import {key,attack,spring,quick} from '../rhythm/time.mjs'

import {curve,detail,lettering,word} from './press.mjs'
function waveStatus(s){
  const {c,F,f}=s,t=go(F,6251,6320),r=1-go(F,6392,6428)
  const str=f.en.by.status.en,z=40,w=f.measure(str,z,'mono',520,-.8),x=(1600-w)/2
  const wave=X=>(11*(1-t)+2*r)*Math.sin((X-230)*.0085-(F-6251)*.039)
  word(s,f.en.echoes.statusLabel,86,857,21,'mono',530,1.3,M)
  for(let j=3;j>=0;j--)fade(c,j?.35*r:1,()=>curve(c,238,1496,x=>858+wave(x)+j*5*r,M,j?1.45:3))
  lettering(s,str,x,858-16*r,u=>wave(x+u*w),z,'mono',520,-.8,P,{sy:r})
  dot(c,1496,858+wave(1496),6.4,M)
}
// One mesh on both sides; the press changes ink, not width, on F6373.
function concertina(s){
  const {F,q,c,f,layout}=s
  if(F<6247){
    const k=q.seam(c,f);s.story.push(...(k.story||[]));s.keep(k);return
  }
  const lift=go(F,6293,6330),reverse=F>=6373
  // The real front and reverse share each moving rib. The disturbance runs
  // across the paper once while the last syllable approaches.
  const bow=16*Math.sin(pi*go(F,6316,6373))
  const faces=bow?f.foldFaces.map(face=>{
    const points=face.points.map(([x,y])=>[x,y+bow*Math.sin(.008*x-.113*(F-6320))])
    return {...face,points,y:points[0][1]}
  }):f.foldFaces
  layout.foldFaces=faces
  layout.foldLip={x:800,y:735,angle:0}
  rect(c,0,0,1600,900,I)
  if(F<6330){
    const top=f.pose.ribs[0].top+3,x=-7-10*go(F,6247,6300)
    const sweep=mix(-115,1670,go(F,6293,6329))
    clip(c,0,0,1600,top,()=>{
      detail(s,'P01-gaze',{x,y:-6,w:1628},[Math.max(0,sweep-14),0,1600-Math.max(0,sweep-14),top])
      path(c,[[-20,-20],[sweep+91,-20],[sweep-14,519],[-20,519]],I)
    })
  }
  for(const {points:p,glyph,i,x,y,w,h} of faces){
    const d=p[1][1]-y
    if(w<.8)continue
    path(c,p,i%2?P:M)
    if(!reverse&&i%2===0)fade(c,.73*(1-lift),()=>path(c,p,'#e5f6d4'))
    path(c,[...p,p[0]],I,Math.min(3,w*.026))
    if(!reverse&&glyph!==' '){
      save(c,()=>{
        c.moveTo(...p[0]);for(const a of p.slice(1))c.lineTo(...a);c.closePath();c.clip()
        c.translate(x+w/2,y+(h+d)/2)
        const z=Math.min(1,w/149),delay=go(F,6251+i*3,6269+i*3)
        c.transform(z,d/w*z*.46,0,Math.min(1,h/318),0,0)
        c.translate(0,-11*Math.sin(pi*delay))
        word(s,glyph,0,31,132,'serif',590,0,I,'center',false)
      })
      s.mark(x+5,y+h/2-96,w-10,157)
    }
    if(w>2.5)for(let j=0;j<(reverse?3:1);j++){
      const py=y+h*(.847+j*.036)
      line(c,x+.16*w,py+.16*d,x+.84*w,py+.84*d,I,Math.max(1,w*.019))
    }
  }
  if(f.pose.caret){line(c,800,249,800,679,M,6);dot(c,800,249,6,M)}
  if(F>=6251&&F<6428)waveStatus(s)
}
const leftStarts=[6650,6729,6782,6846,6891,6942,7032]
function pullSheet(s) {
  const {F,c,layout}=s
  if(F<6625||F>=7032)return
  const i=Math.max(0,leftStarts.findIndex(a=>a>F)-1)
  const A=leftStarts[i],land=[6688,6744,6799,6853,6910,6966][i]
  const u=go(F,A,land+11)
  layout.pageLeft={i,u,x:370,y:153}
  const y=233+143*(1-travel(F,6648,6669,.34,.43))
  if(i<2){
    // The first paper leaf, then its still legible hard edge.
    const x=62-621*u-611*(1-travel(F,6625,6652,.29,.48))
    if(i===0){
      // The summary is pulled away in strips. Its blue registration rule
      // survives for one line longer than the type.
      for(let j=0;j<3;j++){
        const h=quick(F,6650+j*4,6688+j*4)
        const v=y+64+14*j
        const w=489*(1-h)*travel(F,6634+3*j,6656+3*j)
        if(w>1)path(c,[[62,v],[62+w,v+1],[62+w*.92,v+10],[62,v+7]],j===0?M:BLUE)
      }
    }
    if(i===0){
      path(c,[[x,y],[x+543,y],[x+497,y+66],[x,y+66]],P)
      path(c,[[x+497,y],[x+543,y],[x+497,y+66]],M)
      for(let j=0;j<3;j++)rect(c,x+21,y+15+10*j,230+42*j,4,I)
    }
    line(c,i===0?62:x,y-13,i===0?62+(512-138*go(F,6659,6673))*travel(F,6625,6651):x+391,y-13,M,4)
  }
  if(i===3&&F<6871){
    // A window empties. No repeated boat is drawn.
    const w=463*(1-quick(F,6851,6871))
    clip(c,115,276,463,201,()=>{
      rect(c,115,276,w,201,D)
      fade(c,.74,()=>manuscript(c,115,276,w,201,9,M,.79))
    })
    if(w>0)corners(c,115,276,w,201,M,10,2)
  }
  if(i===4){
    for(let j=0;j<3;j++)dot(c,117+j*34,249,8*(1-go(u,.12*j,.62+.12*j)),P)
    line(c,117,269,118+164*(1-u),269,BLUE,2)
  }

  if(i===5||F>=6884){
    const l=go(F,6973,7025)
    fade(c,1-l,()=>{
      const x=60-72*l
      path(c,[[x,281],[x,437],[206*(1-l)+x,437]],M,3.5)
      dot(c,x,272,6,M)
    })
  }
}
function tri(s) {
  const {c,F,f,q}=s
  if(F<6782){
    const pull=go(F,6749,6781),frac=1-.51*pull
    page(c,I,null)
    const k=at(c,mix(800,399,pull),mix(438,433,pull),0,frac,()=>{
      c.translate(-800,-438)
      const v=opening.three(c,f,Math.min(F-6673,121),{base:false,label:false})
      for(const [j,y] of [329,424,521].entries()){
        const u=quick(F,6688+28*j,6729+28*j),x=488+625*[.68,.84,1][j]+(j===2?23:22)
        if(u===0||u===1)continue
        const rad=11+86*u
        fade(c,.87*Math.sin(pi*u),()=>{
          dot(c,x,y,rad,M,2.4)
          dot(c,x,y,rad+11,BLUE,1.8)
          line(c,x+rad+3,y,x+rad+72,y,M,3)
        })
      }
      return v
    })
    s.keep(k);s.story.push(...k.story)
    fade(c,1-pull,()=>text(c,'INBOX',1474,142,23,M,'right'))
  }else{
    const push=go(F,6782,6853)
    const pageX=1600-819*go(F,6782,6814)-117*push,w=1043+664*push,window=[pageX,0,1600-pageX,900]
    const x=1197-.51*w,y=443-.482*w
    page(c,I)
    clip(c,...window,()=>{
      rect(c,...window,P)
      const inf=s.art('A02',x,y,w,{hair:-9*attack(F,6826,30,40),
        nod:-4*attack(F,6853,18,27)},window)
      const [ex,ey]=inf.points.eye
      const blink=go(F,6807,6816)*(1-go(F,6820,6839))
      dot(c,ex-17,ey-11,12*blink,P)
    })
    if(F<6798){
      at(c,399,433,0,.49,()=>{c.translate(-800,-438);opening.three(c,f,85,{base:false,label:false})})
    }else if(F<6845){
      const t=go(F,6801,6837)
      const x=99,y=300
      corners(c,x,y,472,229,BLUE,29,3)
      // Only the empty point where an arrow waited before the fold.
      fade(c,1-t,()=>dot(c,213,410,11,P,2))
    }
    if(F>=6838){
      const e=travel(F,6838,6884,.28,.20)
      save(c,()=>{
        const lead=-256+2085*e
        path(c,[[-666,0],[lead+253,0],[lead-225,900],[-666,900]],I);c.clip()
        rect(c,0,0,1600,900,I)
        q.paperboat(c,752,441,818,P)
        q.pointer(c,334,407,1.35,P,-.24,10)
        const pt=q.boatPoint(752,441,818)
        q.caret(c,pt[0],pt[1]-22,75,M)
      })
    }
  }
}
function afterthought(s) {
  const {F,c,f}=s
  if(F<6609){
    const k=s.keep(f.shared.summary(c,f,6428));s.layout.summary=k.summary;s.story.push(...(k.story||[]))
    // The earlier view of the eye resurfaces inside the unfinished bow.
    const focus=go(F,6561,6609)
    if(focus>0){
      const x=mix(582.3,800,focus),y=mix(532.06,516,focus),radius=27*focus+1024*travel(F,6570,6609,.46,.27)
      save(c,()=>{
        c.rect(0,0,1600,673);c.clip();c.beginPath()
        c.arc(x,y,radius,0,2*pi);c.clip()
        c.translate(x-800,y-516);opening.macro(c,f,0)
      })
      clip(c,0,0,1600,673,()=>dot(c,x,y,radius,BLUE,3.5*focus))
    }
  }
  else if(F<6650&&opening.macro){
    rect(c,0,0,1600,900,I)
    const x=1630*go(F,6627,6657)
    s.keep(clip(c,x,0,1600,673+227*go(F,6609,6626),()=>opening.macro(c,f,edge(6609,6649,F))))
  }
  else if(F<6662){
    // Page lifts toward the viewer just before the very first numeral again.
    rect(c,0,0,1600,900,I)
    if(opening.macro)clip(c,1630*go(F,6627,6657),0,1600,900,()=>opening.macro(c,f,1))
  }else if(F<6884)tri(s)
  else jointFrame(s)
  pullSheet(s)
}
function dots(s){
  const {c,F,q,art,label}=s
  rect(c,0,0,1600,900,I)
  const near=F>=7208
  const scale=s.f.scale
  const x=Math.round((1600-779*go(F,7105,7142)-19*go(F,7156,7232))*scale)/scale
  const far=away(7105)
  if(F<7127)clip(c,0,0,x,900,()=>{
    const u=go(F,7105,7127)
    const cx=far.x-68*u,cy=far.y+66*u,w=far.w*(1-u)
    q.paperboat(c,cx,cy,w,P,0,1)
    fade(c,1-u,()=>q.caret(c,...q.boatPoint(cx,cy,w,0,1),w*75/818,M))
  })
  const area=[x,0,1600-x,900]
  clip(c,...area,()=>{
    rect(c,x-1,0,1602-x,900,M)
    const face=missedReply(F)
    const p=art('A02',face.x,face.y,face.w,face.opt,area).points
    // The three white keystrokes leave a shrinking catchlight at the pupil.
    if(near){
      const [xx,yy]=p.eye
      for(let i=0;i<3;i++){
        const t=go(F,7208,7224)*(1-go(F,7257-i*14,7273-i*14))
        if(t>0)dot(c,xx-22+i*10,yy+16,3.4*t,P)
      }
    }
  })
  // Keep the seam off the cheek. Only the real desk fold will cross her face.
  fade(c,go(F,7105,7119),()=>label('02   YOU',161,256,182,P))
  untype(s)
  const t=go(F,7135,7193),r=go(F,7229,7310)
  const k=go(F,7105,7141),seek=go(F,7242,7268)
  const ax=mix(far.arrow[0],334+185*t-293*r,k)
  const ay=mix(far.arrow[1],407+71*t+38*r,k)-16*seek
  q.pointer(c,ax,ay,mix(far.arrow[2],1.2-.09*r,k),P,-.24+.32*t-.29*r)
  s.protect.push([ax-8,ay-8,74,91])
  if(F>=7285){
    // Two faces of a folded sheet arrive from the same central split. The
    // pen tips are registered to the next table, continuing through the cut.
    const u=travel(F,7285,7327,.27,.37),dy=910*(1-u),edge=x=>dy+160*Math.abs(x-800)/800*(1-u)
    const mask=new Path2D()
    mask.moveTo(0,edge(0));mask.lineTo(800,edge(800));mask.lineTo(1600,edge(1600))
    mask.lineTo(1600,912);mask.lineTo(0,912);mask.closePath()
    s.layout.tableMask=mask
    save(c,()=>{
      c.clip(mask)
      c.translate(0,184*(1-u))
      q.drawingTable(c,s.f,1.64,.25,1,32,0,{gapL:.68,gapR:.05,angleL:-.36,angleR:.05})
    })
    if(u<1){
      for(const i of [0,1,2]){
        const d=9*i*Math.sin(pi*u)
        path(c,[[0,edge(0)-d],[800,dy-d],[1600,edge(1600)-d]],i?M:BLUE,i?2:4)
      }
    }
  }
}
function tableQuestion(s){
  const {c,F}=s
  duet(s)
  // The second use of a question mark has a different destination. Here
  // the wave and mark come back to the *left* bearing of the next draft.
  const window=go(F,7518,7535)
  const base=311*window+66*go(F,7535,7578)+523*go(F,7683,7714)
  s.layout.shadeEdge=base
  if(base>0)rect(c,0,0,1600,base,I)
  if(F<7536)return
  const hull=s.layout.hullMark
  // The question hits the repaired seam. Its displaced ink briefly hangs
  // below the keel before rising toward the unsent message.
  const xx=hull.x,yy=hull.y+hull.width*62/340
  const wave=go(F,7567,7678)
  if(wave>0&&wave<1)fade(c,.88*Math.sin(pi*wave),()=>{
    const r=16+331*wave
    for(let j=0;j<2;j++){
      c.beginPath()
      c.ellipse(xx,yy+5,Math.max(2,r-21*j),3+21*wave+4*j,0,0,2*pi)
      c.strokeStyle=j?M:BLUE;c.lineWidth=j?1.7:3.2;c.stroke()
    }
  })
  const f=s.f,all=f.en.by.question.en,z=82,wt=568,ls=-1.45
  const width=f.measure(all,z,'user',wt,ls),px=800-width*.5,py=229+39*(1-go(F,7537,7549))
  const anchor=px+width-f.measure('?',z,'user',wt,ls)*.5
  fade(c,1-travel(F,7678,7702),()=>{
    const bare=f.shown.replace(/\?$/,'')
    const w=word(s,bare,px,py,z,'user',wt,ls,P)
    if(f.shown.endsWith('?')){
      clip(c,anchor-40,py-92,80,70,()=>word(s,'?',anchor,py,z,'user',wt,ls,P,'center'))
    }else line(c,px+w+7,py+2,px+w+7,py-61,M,3)
  })
  if(F<7579)return
  const carry=go(F,7647,7715)
  const x=mix(anchor,198,carry),amp=1-go(F,7647,7701)
  const y0=mix(py-8,286,out(F,7579,7596))
  const y=X=>y0+(25+6*attack(F,7614,20,30))*go(F,7579,7624)*amp*Math.sin((X-227)*.017-.071*(F-7579))*Math.sin(pi*edge(198,1336,X))
  const x0=mix(anchor,198,out(F,7579,7632))
  for(let j=2;j>=0;j--)fade(c,j?.35*amp:1-.76*carry,()=>curve(c,x0+68*j*amp,anchor,X=>y(X)+9*j*amp,M,3.2-j*.91,4))
  if(carry>0)line(c,anchor,286,mix(anchor,1366,carry),286,'#315657',2)
  dot(c,x,y(x),8.7,M)
  const h=229*go(F,7687,7715)
  line(c,x,y(x),x,y(x)+h,M,5+2*carry)
  s.layout.echo=[x,y(x),h]
}
export function before(s){
  if(s.F<6429)concertina(s)
  else if(s.F<7105)afterthought(s)
  else if(s.F<7327)dots(s)
  else tableQuestion(s)
}
