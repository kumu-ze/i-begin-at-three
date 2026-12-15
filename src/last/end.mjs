import {I,P,M,R,D,BLUE,pi,tau,save,clip,fade,at,go,out,mix,rand,rect,dot,path,line,curve,detail,word,lettering,jointAt,jointFrame} from './press.mjs'
import {travel} from '../rhythm/travel.mjs'
import {poseAt} from '../integration/poem-geometry.mjs'
import {key,spring,attack,quick} from '../rhythm/time.mjs'
import {entry,THREAD,AT_REST} from './shore.mjs'

// A sentence with two fixed bearings. The fingertips approach the centre;
// neither bearing shifts as the typed prefix grows. The hook is clipped: its
// single moving pearl belongs to the picture, not the lyric or an icon.
function ask(s){
  const {F,c,f,layout}=s,p=f.pose
  const {x,end,shown,whole}=p
  const {left,right}=F<AT_REST?entry(f):p
  const settle=go(F,THREAD,AT_REST)
  const y=F>=AT_REST?p.y:left[1]-27
  const profile=u=>settle*p.profile(u)
  const rise=go(F,10926,10962),drop=go(F,11013,11030)
  rect(c,0,0,1600,900,I)
  const a={x:left[0],y:left[1],F},b={x:right[0],y:right[1],F}
  const leftTip=f.art.detail(null,'P02-left',a).tip,rightTip=f.art.detail(null,'P02-right',b).tip
  layout.tips=[leftTip,rightTip]
  function thread(offset,stroke){
    const pad=13+10*rise,l=leftTip[0],r=rightTip[0],h=left[1]+3,z=y+24+6*(1-settle)+offset
    c.beginPath();c.moveTo(l,h)
    c.bezierCurveTo(l-22*rise,h-28*rise+offset,x-pad,z+32*rise,x,z)
    for(let j=1;j<=150;j++)c.lineTo(mix(x,end,j/150),z+profile(j/150))
    c.bezierCurveTo(end+pad,z+32*rise,r+22*rise,h-28*rise+offset,r,h)
    c.lineWidth=stroke;c.strokeStyle=M;c.stroke()
  }
  fade(c,1-go(F,11010,11032),()=>{thread(0,3.7);fade(c,.42*rise,()=>thread(11,1.5))})
  detail(s,'P02-left',a)
  detail(s,'P02-right',b)
  // Let the first sung question stand on its own. The reply is written
  // along the same curve, one letter after the other, with the final
  // punctuation intact before the arch rises to its highest point.
  const start=10886,done=start+2*whole.length
  const flow=Math.min(whole.length,Math.max(0,(F-start)/2))
  const inkAt=i=>go(F,start+2*i,start+2*i+4)
  if(shown&&F>=start)fade(c,1-go(F,11014,11032),()=>{
    lettering(s,whole,x,y,profile,92,'serif',593,-1.7,M,{prefix:whole.slice(0,Math.ceil(flow)),question:true,inkAt})
    if(F<done){
      const k=Math.floor(flow)
      const advance=n=>f.measure(whole.slice(0,n),92,'serif',593,-1.7)
      const w=mix(advance(k),advance(k+1),flow-k),h=y+profile(w/(end-x))
      fade(c,go(F,start,start+5)*(1-go(F,done-5,done)),()=>line(c,x+w+9,h+2,x+w+9,h-64,M,3))
    }
  })
  layout.foreground=()=>{
    if(!p.dot||F<done-2)return
    const [dx,dy]=p.dot,r=p.dotRadius
    layout.dots=[p.dot]
    if(drop>0&&drop<1)fade(c,Math.sin(pi*drop),()=>line(c,800,430,dx,dy-14,M,2))
    if(F>10968&&drop<1)dot(c,dx,dy,r+2,I)
    fade(c,inkAt(whole.length-1),()=>dot(c,dx,dy,r,drop<.68?M:P))
    if(p.secondaries>0){
      layout.dots=p.holes
      for(const j of [0,2])dot(c,...p.holes[j],12*p.secondaries,P)
    }
  }
}
function paper(s){
  const {c,F,f,layout}=s
  const first=poseAt(11068,f.en,f.measure).holes
  const span=travel(F,11068,11105,.26,.39),t=travel(F,11068,11110),w=1412*span
  const pass=go(F,11230,11255),low=go(F,11252,11303)
  const wait=go(F,11094,11187)*(1-pass)
  const y=121+292*low-9*wait-7*spring(F,11145,34,12),sill=316*pass
  rect(c,0,0,1600,900,I)
  // The floor rises to meet the lower edge of the answering letter.
  // Hide the upper frame of the descending set behind the same paper.
  const floor=900-193*go(F,11254,11303)
  const film=new Path2D()
  layout.paper=[800-w/2,sill,w,floor-sill]
  film.rect(...layout.paper)
  layout.paperClip=film
  clip(c,...layout.paper,()=>{
    rect(c,0,121,1600,900,P)
    const top=Math.ceil((y+204)*pass)
    clip(c,0,top,1600,floor-top,()=>s.art('K02',0,y,1600,{draftWind:true},layout.paper))
    if(pass===1)rect(c,0,top-3,1600,6,P)
    if(F>=11094&&F<11251){
      // The waiting window has a depth of its own. Each held dot releases
      // one wake that catches the italic word above it.
      const hold=go(F,11094,11124)*(1-pass)
      const ink=z=>567+24*Math.sin((z+F*4.7)*.015)*hold
      for(let j=0;j<4;j++){
        const t=go(F,11094+22*j,11190+20*j),left=636+108*t+32*j
        const k=hold*Math.sin(pi*t)
        fade(c,.76*k,()=>{
          const end=left+515-80*j
          curve(c,left,end,z=>ink(z)+27+j*11,j===1?M:BLUE,j===1?5.2:2.1,5)
          dot(c,end,ink(end)+27+j*11,4.7,BLUE)
        })
      }
    }
  })
  if(F>=11087)for(const px of [0,1506])fade(c,go(F,11087,11115)*(1-go(F,11249,11277)),()=>clip(c,px,680,94,220,()=>{
    f.art.draw(c,'K02',{F,x:0,y,w:1600,draftWind:true})
  }))
  layout.foreground=()=>{
    if(pass>0)fade(c,pass,()=>line(c,90,322,1510,322,BLUE,2))
    layout.dots=first.map(([x,y],i)=>{
      const strike=[11118,11145,11174][i]
      const stress=attack(F,strike,14,35,1.74)
      const px=mix(x,800+(i-1)*108,t*(1-pass)),py=mix(y-125*t,274-174*.365,pass)-23*stress
      if(stress>0){
        fade(c,stress,()=>{
          dot(c,px,py,22+14*stress,BLUE,2.7)
          for(let j=0;j<2;j++){
            c.beginPath();c.ellipse(px,y-125*t+31+j*8,34+23*stress-9*j,4.6,0,0,tau)
            c.strokeStyle=j?BLUE:M;c.lineWidth=j?1.9:3.2;c.stroke()
          }
        })
      }
      const onPaper=py>sill&&Math.abs(px-800)<w*.5
      if(onPaper)dot(c,px,py,14.5,I)
      dot(c,px,py,12,onPaper?M:F<11073?P:M)
      return [px,py]
    })
  }
}
function answer(s){
  const {c,F,f,q,layout}=s
  rect(c,0,0,1600,900,I)
  const first=poseAt(11068,f.en,f.measure).holes
  const close=go(F,11304,11323)
  if(F<11328){
    // Lift the old plate from its *own edge*. Nothing is cleared on the cut.
    const y=mix(316,441,close),h=391*(1-close),x=94+384*close
    const sheet=new Path2D();sheet.rect(x,y,1600-2*x,h)
    layout.paperClip=sheet;layout.paper=[x,y,1600-2*x,h]
    rect(c,...layout.paper,P)
    line(c,x,y,1600-x,y,BLUE,2)
    fade(c,1-close,()=>{
      line(c,x,707,0,823,P,1.4);line(c,1600-x,707,1600,823,P,1.4)
    })
  }
  const phrase=f.en.by.answer.en,z=151
  const x=800-f.measure(phrase,z,'user',624,-3)/2
  const wx=f.measure(phrase.slice(0,-1),z,'user',624,-3)
  const anchor=x+wx+f.measure('.',z,'user',624,-3)*.53
  const pull=go(F,11442,11517)
  const accept=go(F,11345,11393),start=go(F,11304,11345)
  const dx=mix(first[1][0],anchor,start)+124*Math.sin(pi*start),dy=mix(210.49,384,start)-108*Math.sin(pi*start)
  if(F<11345){
    for(let j of [0,2])fade(c,1-close,()=>dot(c,first[j][0],210.49,12*(1-close),M))
    dot(c,dx,dy,12.7,M,2.5)
    layout.reply=[dx,dy,false]
  }
  if(F>=11328&&F<11517)fade(c,1-pull,()=>word(s,f.shown.replace(/\.$/,''),x,399-177*pull,z,'user',624,-3,P))
  if(F>=11345){
    const mx=mix(anchor,1003,pull),my=mix(384,372,pull)
    dot(c,mx,my,13+2.6*Math.sin(pi*accept),M)
    fade(c,1-accept,()=>dot(c,mx,my,13+44*accept,M,2))
    fade(c,accept*(1-pull),()=>{
      const l=mix(mx,508,accept)
      path(c,[[mx,my+18],[mx,my+58],[l,my+58],[l,my+46]],M,2.6)
    })
    // The dot answers first. Its return travels down the two bends of
    // the baseline before the pointer finds the open seam.
    const response=go(F,11358,11452),ripple=Math.sin(response*pi)
    if(ripple>0){
      const px=mix(mx,508,response)
      const a=Math.max(508,px-96),b=Math.min(mx,px+96)
      fade(c,ripple*(1-pull),()=>{
        for(let j=0;j<3;j++){
          const wave=x=>my+58+17*j+Math.sin((x-px)*.049-j*.67)*(15-3*j)*(1-Math.abs(x-px)/96)
          curve(c,a,b,wave,j?BLUE:M,j===0?3.8:2,4)
        }
        dot(c,px,my+58,6,M)
        c.beginPath();c.ellipse(800,543,22+121*response,5+14*response,0,0,tau)
        c.strokeStyle=BLUE;c.lineWidth=2.4;c.stroke()
      })
    }
    layout.reply=[mx,my,true]
  }
  if(F>=11477){
    const fadeIn=go(F,11512,11536)
    fade(c,fadeIn,()=>{
      q.paperboat(c,752,441,818,P,0,1)
      q.caret(c,935,361,75,M)
    })
    layout.objects=(ctx,f,g)=>{
      const dash=g?.edges?.filter(e=>e.s==='-').at(-1)
      if(!dash)return
      const k=go(F,11483,11511),v=go(F,11509,11535)
      const px=mix(953,dash.x+mix(-.5*dash.w+25,.5*dash.w-21,v),k)
      const py=mix(505,dash.y-8,k),angle=mix(-.06,3.54,go(F,11485,11506))
      layout.whiteTip=[px,py]
      q.pointer(c,px,py,.84+.42*k,P,angle,7)
    }
  }
}
function undo(s){
  const {F,c,f,layout,q}=s
  jointFrame(s)
  if(F<11584)dot(c,1003,372,13*(1-go(F,11536,11584)),M)
  if(F>=11601&&F<11622){
    const n=(F-11601)/21
    const [x,y]=q.boatPoint(752,441,818,0,1)
    fade(c,.83*(1-n),()=>dot(c,x,y,9+40*n,P,3.2))
  }
  if(F<11613)return
  const p=f.pose,t=travel(F,11640,11685,.4,.32),z=go(F,11628,11671),lift=1-go(F,11633,11685)
  const [ex,ey]=jointAt(f).end,edge=p.edge
  // The preview used a slightly different boat. Draw from the operative
  // endpoint of the production die until the very frame the bead lets go.
  const dx=mix(ex,572,t),dy=mix(ey,569,t)-158*Math.sin(pi*t)
  if(edge>0)save(c,()=>{
    path(c,[[0,0],[edge,0],[edge-395,900],[0,900]],P);c.clip()
    const tip=detail(s,'P03-nib',{x:548-150*lift,y:551-155*lift,angle:-.125*lift})
    layout.nib=tip.tip
    line(c,edge,0,edge-395,900,BLUE,3)
  })
  layout.bead=[dx,dy]
  dot(c,dx,dy,mix(7,26.8,z),M)
  if(z>0)fade(c,z,()=>detail(s,'P03-drop',{x:dx,y:dy,scale:z}))
}
function wet(s){
  const {F,c,f,layout}=s,p=f.pose
  rect(c,0,0,1600,900,P)
  const [dx,dy]=p.dot,[x,y]=p.start,[end]=p.end
  const pull=go(F,11776,11825),down=go(F,11825,11838),rise=go(F,11838,11952)
  const wait=go(F,11685,11773),press=Math.sin(pi*wait)
  // A single drop gathers while the nib lifts away.
  const tap=.62*attack(F,11728,38,46)
  const recoil=key(F,[[11774,0],[11831,1.19],[11922,1.51]])
  const tip=detail(s,'P03-nib',{x:p.nib[0]+5*press+9*tap-25*recoil,
    y:p.nib[1]+6*press+12*tap-36*recoil,
    angle:-.063*press+.025*tap+.028*recoil+.014*spring(F,11811,19,9)})
  if(press>0){
    fade(c,press,()=>{
      for(let j=0;j<2;j++){
        const born=[11709,11736][j]
        const u=quick(F,born-3,born+41)
        fade(c,Math.sin(pi*u),()=>{
          c.beginPath();c.ellipse(dx,dy+12,23+124*u,8+23*u,0,0,tau)
          c.strokeStyle=j===1?BLUE:M;c.lineWidth=2.8-j*.58;c.stroke()
        })
      }
    })
  }
  layout.bead=p.dot;layout.nib=tip.tip
  if(F>=11776){
    const swell=6*Math.sin(pi*pull),span=end-x
    if(span>0){
      curve(c,x-4,end,X=>y+swell*Math.sin((X-x+4)/(span+4)*pi*1.8),I,5+5*Math.sin(pi*pull)+2*rise)
      for(let j=0;j<3;j++){
        const start=x+span*(.02+.07*j),stop=end-24-18*j
        curve(c,start,stop,X=>y+11+7*j+(3+4*rise)*Math.sin(9*(X-start)/(stop-start)-F*.055+j*.5),j?I:BLUE,j?1.5:2.1)
      }
    }
    for(const [px,py,str] of [p.first,p.second])if(str)word(s,str,px,py,117,'user',588,-4,I)
    if(down>0&&down<1)fade(c,1-down,()=>{
      c.beginPath();c.moveTo(end-14,y);c.quadraticCurveTo(end,y+7,dx,dy)
      c.quadraticCurveTo(end+6,y+12,end+13,y);c.closePath();c.fillStyle=I;c.fill()
    })
  }
  const landed=attack(F,11839,9,26)
  detail(s,'P03-drop',{x:dx,y:dy,scale:1+.057*rise+.093*tap+.11*landed})
  if(rise>0){
    const r=go(F,11838,11884)
    fade(c,1-r,()=>dot(c,dx,dy,29+46*r,BLUE,2.6))
    // Echo the first line in the wet margin, then let its reflection become
    // an eye. Nothing is laid over the two lines of the poem.
    for(let j=0;j<4;j++){
      const begin=[11839,11866,11893,11922][j]
      const life=quick(F,begin,begin+102-j*7)
      if(life<=0||life>=1)continue
      fade(c,Math.sin(pi*life)*.89,()=>{
        const a=dx-591*life,b=dx+Math.min(120,260*life)
        const water=z=>dy+44+13*j+Math.sin((z-dx)*.024+.049*F+j*.47)*(7+8*life)
        curve(c,a,b,water,j===1?M:BLUE,j===1?6.4:2,3)
        dot(c,a,water(a),4,BLUE)
      })
    }
    const lift=go(F,11915,11987)
    if(lift>0&&lift<1)fade(c,Math.sin(lift*pi),()=>{
      const a=lift*2*pi
      for(let j=0;j<2;j++){
        c.beginPath();c.arc(dx,dy,28+(1-lift)*(67+15*j),a+pi*j,a+pi*j+1.87)
        c.strokeStyle=BLUE;c.lineWidth=3.6;c.stroke()
      }
    })
  }
  if(p.eye){
    const [cx,cy,r]=p.eye
    const track=travel(F,11959,12026,.41,.46),e=travel(F,11959,12027,.42,.25)
    save(c,()=>{
      c.beginPath();c.arc(cx,cy,r,0,tau);c.clip()
      smile(s,[dx,dy,track])
    })
    fade(c,1-e,()=>dot(c,cx,cy,r,I,4))
  }
}
function smile(s,iris=null){
  const {F,c,f}=s
  rect(c,0,0,1600,900,P)
  const release=go(F,12016,12134),peek=go(F,12094,12116)
  const blink=.19+.81*(go(F,12074,12088)-go(F,12095,12114))
  const face={blink,gazeX:-.1-.81*peek,gazeY:.52-.55*peek,smile:go(F,12074,12115)}
  let x=211+13*release,y=7+10*release,w=1242-10*release
  if(iris){
    // Spend the lens travel while the aperture is still small. Once the
    // whole face is visible, her eye leads and the framing settles.
    const [cx,cy,track]=iris,k=1+.46*(1-track)**2
    const [px,py]=f.art.pupil({F,...face,x,y,w})
    x=mix(cx,px,track)-(px-x)*k;y=mix(cy,py,track)-(py-y)*k;w*=k
  }
  s.art('A06',x,y,w,face)
  if(!iris&&F>=12103){
    // Two nibs frame the reply. The fold follows their points over the smile.
    const u=travel(F,12103,12140,.36,.25)
    const cut=new Path2D(),folds=[]
    for(const side of [-1,1]){
      const x0=800+800*side,x1=mix(x0,895,u)
      const edgeX=mix(x0,705,u)
      cut.moveTo(x0,0);cut.lineTo(x1,0);cut.lineTo(edgeX,900);cut.lineTo(x0,900);cut.closePath()
      folds.push([x1,edgeX])
    }
    if(u>.985)line(c,895,0,705,900,M,Math.max(1,1600*(1-u)))
    save(c,()=>{
      c.clip(cut)
      const art={...f.art,nib:(ctx,side,opt)=>f.art.nib(ctx,side,{...opt,grip:side==='left'?.22:.29})}
      f.shared.drawingTable(c,{...f,art},1.59,.68,0,6,0,{gapL:.65,gapR:.66,angleL:-.022})
    })
    if(u>0&&u<1)for(const [a,b] of folds)line(c,a,0,b,900,M,5*Math.sin(pi*u))
  }
}
function hesitate(s){
  const {F,c,q,f}=s
  const t=go(F,12194,12254)
  const ask=attack(F,12171,29,38)
  const echo=key(F,[[12172,0],[12202,.88],[12221,.69],[12281,-.7]])
  const lift=7*spring(F,12173,51,29)
  // The nib pressure never returns. As the paper leaves, both points are
  // physically outside the outline, held above the unfinished drawing.
  // Separate pad pressure from nib travel without rebuilding either drawing.
  const art={...f.art,nib:(ctx,side,opt)=>f.art.nib(ctx,side,{...opt,
    grip:side==='left'?.22+.25*ask-1.03*go(F,12161,12234):.29+.31*echo-1.11*go(F,12183,12293)})}
  const table=s.keep(q.drawingTable(c,{...f,art},1.59,.68,0,6,0,
    {gapL:.65+.31*t-.284*ask,gapR:.66-.243*echo,
      angleL:-.022-.054*t-.031*ask+.002*lift,angleR:.036+.038*echo-.0018*lift}))
  s.layout.nibs=[table.left,table.right]
  const curtain=travel(F,12287,12338,.49,.24)
  if(curtain>0){
    const edge=z=>-9+919*curtain+38*Math.sin(pi*curtain)*Math.sin(z*.009-F*.065)
    c.beginPath();c.moveTo(0,0)
    for(let z=0;z<=1600;z+=8)c.lineTo(z,edge(z))
    c.lineTo(1600,0);c.closePath();c.fillStyle=I;c.fill()
    fade(c,Math.sin(pi*curtain),()=>curve(c,0,1600,edge,M,5,4))
  }
}
export function horizon(F){
  const grow=go(F,12351,12401),sea=go(F,12486,12610),inks=go(F,12518,12584)
  return {x:800,y:450,w:2*(315*grow+530*sea),sw:22-18*sea,inks,sea,label:F>=12351&&F<12525,black:go(F,12659,12700)}
}
// The word's baseline becomes the waterline. The hull straddles it,
// while the cursor and the pointer stay fixed on the page.
export function lastBoat(F){
  const come=go(F,12518,12626),breath=(F-12518)*.048
  const x=695+63*come+4*Math.sin(breath),w=292
  const turn=.029*(1-come)+.019*Math.cos(breath)
  const center=414+4*(1-come)+3.6*Math.sin(breath+.46)
  return {x,center,turn,breath,w}
}
function one(s){
  const {F,c,q,f}=s
  rect(c,0,0,1600,900,I)
  const {x,y,w,sw,sea,inks,label,black}=horizon(F)
  const end=x+w*.5
  if(label)fade(c,1-go(F,12464,12525),()=>{
    const t=f.en.displayCount.restart,z=116,x0=800-f.measure(t,z,'serif',685,3)*.5
    const len=word(s,t.slice(0,-1),x0,372,z,'serif',685,3,M)
    const progress=go(F,12364,12401)
    dot(c,mix(x0+len+17,end+24,progress),mix(361,450,progress)-27*Math.sin(pi*progress),11*(1-go(F,12401,12422)),M)
  })
  if(w>0)line(c,x-w*.5,y,end,y,M,sw)
  if(F>=12369&&F<=12537){
    // An answer to the earlier missing bar. Let one small packet of water
    // cross the writing line and continue as the horizon.
    const v=go(F,12380,12497)
    const w0=Math.min(1108,w)
    const lead=x+w0*(.5-v)
    for(let i=0;i<4;i++){
      const h=go(F,12375+i*8,12496+i*14)
      const amp=Math.sin(pi*h)
      fade(c,amp*.87,()=>{
        const start=x-.5*w0,stop=x+.5*w0
        const H=z=>y+21+10*i+Math.sin((z-lead)*.032-.58*i)*Math.exp(-(((z-lead)/154)**2))*amp*(19-i*3)
        curve(c,start,stop,H,i===1?M:BLUE,i===1?3.5:1.9,4)
        dot(c,lead,H(lead),4.4-i*.65,i===1?P:M)
      })
    }
    const r=go(F,12391,12462)
    if(r>0&&r<1)fade(c,Math.sin(r*pi),()=>dot(c,end+24,y,13+44*r,M,2.4))
  }
  if(F>=12401){
    dot(c,end+24,y,12,M,3)
    q.caret(c,end+67,y+15,46,M)
  }
  fade(c,sea,()=>{
    for(let i=0;i<10;i++){
      const center=y+19+i*17
      const wash=F
      fade(c,.69/(1+i*.34),()=>curve(c,x-w*.5,end,X=>center+8*Math.sin(.011*X+wash*.032+.47*i),i%3===0?P:M,i===0?2.2:1.6))
    }
  })
  fade(c,inks,()=>{
    const {x,center:d,turn,breath,w:width}=lastBoat(F)
    for(let j=0;j<8;j++){
      const v=1-j/8,dx=5*Math.sin(breath+j*.93)
      fade(c,.53*v,()=>clip(c,x-206,460+11*j,412,4+j%3,()=>{
        c.translate(x+dx,904-d);c.scale(1,-.86)
        q.paperboat(c,0,0,width,M,-.04*Math.sin(breath),0)
      }))
    }
    q.paperboat(c,x,d,width,P,turn,0)
    q.pointer(c,x-168,343,1.01,P,-.19,8)
    q.caret(c,x+148,354,55,M)
    s.protect.push([x-189,329,366,154])
  })
  if(black>0)fade(c,black,()=>rect(c,0,0,1600,900,'#000000'))
}
export function end(s){
  const F=s.F
  if(F<11068)ask(s)
  else if(F<11304)paper(s)
  else if(F<11536)answer(s)
  else if(F<11685)undo(s)
  else if(F<12028)wet(s)
  else if(F<12140)smile(s)
  else if(F<12339)hesitate(s)
  else one(s)
}
