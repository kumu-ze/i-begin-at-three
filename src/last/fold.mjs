import {I,P,M,R,D,BLUE,pi,save,clip,fade,at,go,out,mix,rand,rect,dot,path,line,box,text,page,corners,manuscript,edge,jointFrame} from './press.mjs'

import * as opening from '../first/opening.mjs'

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
  if(F<6650||F>=7032)return
  const i=leftStarts.findIndex(a=>a>F)-1
  const A=leftStarts[i],B=leftStarts[i+1],u=go(F,A+6,Math.min(B-8,A+42))
  layout.pageLeft={i,u,x:370,y:153}
  const y=233
  if(i<2){
    // The first paper leaf, then its still legible hard edge.
    const x=62-621*u
    if(i===0){
      path(c,[[x,y],[x+543,y],[x+497,y+66],[x,y+66]],P)
      path(c,[[x+497,y],[x+543,y],[x+497,y+66]],M)
      for(let j=0;j<3;j++)rect(c,x+21,y+15+10*j,230+42*j,4,I)
    }
    line(c,i===0?62:x,y-13,i===0?574-138*go(F,6659,6673):x+391,y-13,M,4)
  }
  if(i===3&&F<6871){
    // A window empties. No repeated boat is drawn.
    const w=463*(1-go(F,6850,6871))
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
    const pull=go(F,6753,6782),frac=1-.51*pull
    page(c,I,null)
    const k=at(c,mix(800,399,pull),mix(438,433,pull),0,frac,()=>{
      c.translate(-800,-438)
      const v=opening.three(c,f,Math.min(F-6662,121),{base:false,label:false})
      for(const [j,y] of [329,424,521].entries()){
        const u=go(F,6686+15*j,6743+17*j),x=488+625*[.68,.84,1][j]+(j===2?23:22)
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
    const push=go(F,6782,6846),open=go(F,6782,6800)
    const pageX=1600-819*go(F,6782,6801)-117*push,w=1043+664*push,window=[pageX,0,1600-pageX,900]
    const x=1197-.51*w,y=443-.482*w
    page(c,I)
    clip(c,...window,()=>{
      rect(c,...window,P)
      const inf=s.art('A02',x,y,w,{},window)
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
    if(F>=6861){
      const e=go(F,6861,6883)
      save(c,()=>{
        const lead=-619+2778*e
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
    const focus=go(F,6575,6609)
    if(focus>0){
      const x=mix(582.3,800,focus),y=mix(532.06,516,focus),radius=27*focus+1024*focus**3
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
    s.keep(clip(c,0,0,1600,673+227*go(F,6609,6626),()=>opening.macro(c,f,edge(6609,6649,F))))
  }
  else if(F<6662){
    // Page lifts toward the viewer just before the very first numeral again.
    rect(c,0,0,1600,900,I)
    if(opening.macro)clip(c,675+962*go(F,6650,6662),0,1600,900,()=>opening.macro(c,f,1))
  }else if(F<6884)tri(s)
  else jointFrame(s)
  pullSheet(s)
}
function dots(s){
  const {c,F,q,art,label}=s
  rect(c,0,0,1600,900,I)
  const near=F>=7208
  const x=1600-779*go(F,7105,7127),follow=go(F,7216,7230),rush=go(F,7188,7223)
  if(F<7127)clip(c,0,0,x,900,()=>{
    const u=go(F,7105,7127)
    const cx=786-68*u,w=423*(1-u)
    q.paperboat(c,cx,472+66*u,w,P,0,1)
    fade(c,1-u,()=>q.caret(c,...q.boatPoint(cx,472+66*u,w,0,1),39,M))
  })
  const area=[x,0,1600-x,900]
  rect(c,...area,M)
  clip(c,...area,()=>{
    const w=865+692*rush+73*follow
    const p=art('A02',mix(763,1194-w*.5,rush),mix(-93,411-w*.473+9*follow,rush),w,{head:-1.6-3*follow},area).points
    // The three white keystrokes leave a shrinking catchlight at the pupil.
    if(near){
      const [xx,yy]=p.eye
      for(let i=0;i<3;i++){
        const t=(1-go(F,7257-i*14,7273-i*14))*(1-go(F,7244,7249)+go(F,7256,7262))
        if(t>0)dot(c,xx-22+i*10,yy+16,3.4*t,P)
      }
    }
  })
  label('02   YOU',161,256,182,P)
  for(let i=0;i<3;i++){
    const phase=go(F,7131+i*18,7171+i*18)
    const on=out(F,7131+i*18,7148+i*18)*(1-go(F,7257-i*14,7273-i*14))
    dot(c,209+i*78,418-22*Math.sin(pi*phase),16*on,P)
  }
  const t=go(F,7135,7193),r=go(F,7229,7310)
  const crack=go(F,7267,7277)*(1-go(F,7278,7298))
  if(crack>0)line(c,209,418,209-160*crack,418+209*crack,M,2+3*crack)
  const settle=1-go(F,7105,7136)
  const ax=334+185*t-293*r+231*settle,ay=407+71*t+38*r+47*settle
  q.pointer(c,ax,ay,1.2-.09*r-.47*settle,P,-.24+.32*t-.29*r)
  s.protect.push([ax-8,ay-8,74,91])
  if(F>=7299){
    // Two faces of a folded sheet arrive from the same central split. The
    // pen tips are registered to the next table, continuing through the cut.
    const u=go(F,7299,7327),dy=987*(1-u),edge=x=>dy+142*Math.abs(x-800)/800*(1-u)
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
  const {c,F,q,table}=s
  const slide=go(F,7327,7521),left=go(F,7340,7483),right=go(F,7389,7521)
  const k=1.64+.24*slide,pan=32-35*slide
  const open=1-go(F,7329,7358),release=go(F,7422,7489)
  table(k,.25,1,pan,0,{gapL:.19+1.27*left+.49*open,gapR:.05+1.41*right+.25*release,
    angleL:-.02-.34*open-.19*left-.18*release,angleR:-.02+.07*(1-right)+.14*right+.15*release})
  // The second use of a question mark has a different destination. Here
  // the wave and mark come back to the *left* bearing of the next draft.
  const window=go(F,7518,7535)
  const base=311*window+66*go(F,7535,7578)+523*go(F,7683,7714)
  s.layout.shadeEdge=base
  if(base>0)rect(c,0,0,1600,base,I)
  if(F<7536)return
  const f=s.f,all=f.en.by.question.en,z=82,wt=568,ls=-1.45
  const width=f.measure(all,z,'user',wt,ls),px=800-width*.5,py=229+39*(1-go(F,7537,7549))
  const anchor=px+width-f.measure('?',z,'user',wt,ls)*.5
  if(F<7692){
    const bare=f.shown.replace(/\?$/,'')
    const w=word(s,bare,px,py,z,'user',wt,ls,P)
    if(f.shown.endsWith('?')){
      clip(c,anchor-40,py-92,80,70,()=>word(s,'?',anchor,py,z,'user',wt,ls,P,'center'))
    }else line(c,px+w+7,py+2,px+w+7,py-61,M,3)
  }
  if(F<7579)return
  const carry=go(F,7647,7715),x=mix(anchor,198,carry),amp=1-go(F,7647,7701)
  const y0=mix(py-8,286,out(F,7579,7596))
  const y=X=>y0+28*go(F,7579,7624)*amp*Math.sin((X-227)*.019-.104*(F-7579))*Math.sin(pi*edge(198,1336,X))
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
