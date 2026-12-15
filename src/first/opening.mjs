import {I,M,P,R,D,BLUE,pi,tau,mix,go,out,pulse,ring,clamp,at,save,clip,fade,rect,page,box,finish,dot,arc,path,line,curve,text,corners,scaleDial,voice,mono,cropped,stage,manuscript,screen} from './kit.mjs'

import {current,hinge,colonnade,jamb,focusFile} from './charge.mjs'
// Both appearances of THREE use one press register. Counters rise in order;
// the third terminal carries the wire and later becomes the pupil.
export function three(c,f,fr=73,{base=true,cursors=true,label=true}={}){
 if(base)page(c,I,null)
 if(label){text(c,'YOU',111,98,25,P,'left');text(c,'CODEX',1488,98,25,M,'right')}
 const t=fr-12,rows=[],story=[]
 if(t>=0){
   const u=f.en.displayCount.coldOpen.slice(0,-1)
   const word=voice(c,f,u,u,475,257,'user',100,711,5,P)
   dot(c,word.end+15,247,10,P)
   story.push([word.box[0],word.box[1],word.box[2]+31,word.box[3]])
   for(const [i,y] of [329,424,521].entries()){
    const k=out(t,-8+[0,19,33][i],14+[0,21,45][i]),a=488,b=a+625*[.68,.84,1][i]*k
    if(k>0)line(c,a,y,b,y,P,16-4*go(t,63,110))
    if(k>.01)dot(c,b+(i===2?23:22),y,i===2?13:9,M,i===2?3:2)
    rows.push([a,y,b])
   }
   if(cursors)f.shared.caret(c,1178,515,45,M,t>=51&&t%65<60)
 }
 return {story,rows,protect:[...story,...rows.map(([x,y,u])=>[x-3,y-16,u-x+42,32])]}
}
function initial(c,f){
 const {F}=f,q=go(F,84,142),violet=go(F,91,122)
 const x=mix(1136,406,q),y=mix(521,454,q),r=mix(13,101,q)
 page(c,I,null)
 const l=fade(c,1-violet,()=>three(c,f,F,{base:false}))||{}
 current(c,F,x,y,r)
 if(F>=84){
   dot(c,x,y,r,I);dot(c,x,y,r,M,5)
   const pulse=go(F,111,143)
   if(pulse>0)save(c,()=>{
      c.beginPath();c.arc(x,y,r*pulse,0,tau);c.clip()
      const k=1.54
      stage(c,f,'K01',x-409*k,y-508*k,1672*k,{gazeX:0,gazeY:0})
      const h=r*go(F,131,143)
      rect(c,x-r,y-r,2*r,h-5,I)
      rect(c,x-r,y+r-h+5,2*r,h-5,I)
   })
 }
 return {...l,ink:P,dot:[x,y,r],wire:[x+r,y,1600]}
}
export const opening={C01:initial}

function waking(c,f){
  const {F,shared}=f
  page(c,I,null)
  const cx=406,cy=454,iris=127
  if(F<228){
    const q=go(F,143,174),z=1.54-.137*go(F,144,224)
    const blink=go(F,213,225),lid=go(F,215,228)
    const lower=mix(461+297*q+117*go(F,171,185),450,lid),upper=mix(448-442*q,442,lid)
    const info=clip(c,0,upper,1600,lower-upper,()=>{
      const eye=stage(c,f,'K01',cx-409*z,cy-508*z,1672*z,{gazeX:0,blink,gazeY:0})
      if(F<170){
        line(c,0,Math.max(upper,1),1600,Math.max(upper,1),P,6)
        dot(c,cx-56,cy-26,5+7*q,P)
      }
      return eye
    })
    if(lid>0){
      for(const z of [upper,lower]){
        line(c,0,z,1600,z,M,3.2*lid)
        line(c,113,z+(z===upper?-10:10),1487,z+(z===upper?-10:10),BLUE,1.5*lid)
      }
    }
    if(F>=223){
      const p=go(F,222,227)
      line(c,406-118*p,446,406+118*p,446,P,7)
    }
    const protect=[[cx-85,cy-88,170,176]]
    return {ink:P,eye:[cx,cy,iris],protect}
  }
  // Reverse view as seen from her eye. The two arrow shadows coincide while
  // the inner tips of the pages are still moving, not after a title has left.
  const press=go(F,230,272),shut=go(F,249,257)-go(F,264,276)
  const q=go(F,328,386),split=190*(1-press),y=259+41*q,h=417-31*q
  const lift=go(F,228,243)
  if(lift<1){
    const e=1-lift
    for(const sg of [-1,1])line(c,0,446+sg*(5+342*lift),1600,446+sg*(5+342*lift),M,3*e)
  }
  for(const d of [-1,1]){
    const near=800+d*split,far=800+d*(680+81*q),a=62*(1-press)
    const mat=[[near,y+a],[far,y-a],[far,y+h+a],[near,y+h-a]]
    const boxRise=out(F,227,242),rr=1-boxRise
    save(c,()=>{
    if(rr>0){
      c.rect(0,401-264*boxRise,1600,187+529*boxRise)
      c.clip()
    }
    path(c,mat,d<0?P:M)
    hinge(c,F,mat,d)
    if(F<363)fade(c,.27*(1-q),()=>{
      for(let j=0;j<5;j++)line(c,far-24*d,y+h+a-24-j*10,near+20*d,y+h-a-24-j*10,BLUE,1.5)
    })
    })
    if(d<0||press<1)fade(c,boxRise,()=>shared.pointer(c,800+d*split,305+18*press,1.45,P,.06+d*.16*(1-press)))
  }
  // The exposed white fleck in the closing eye is the seam of the first
  // sheet. Only the width changes; its centre and rail remain registered.
  if(F<239){
    const u=1-go(F,228,239)
    line(c,406-118*u,446,406+118*u,446,I,18*u)
    line(c,406-118*u,446,406+118*u,446,P,7*u)
  }
  if(shut>0){
    // The moving lids leave the reading line in clear paper.
    const open=173-128*shut
    rect(c,0,0,1600,451-open,I)
    rect(c,0,474+open,1600,437-open,I)
    line(c,0,451-open,1600,451-open,P,3)
  }
  if(F>325){
    const rise=go(F,325,389)
    for(const s of [-1,1])line(c,800,657,800+s*780*rise,657+205*rise,BLUE,2.7)
  }
  return {ink:F<378?I:P,pages:[800-split,800+split],vanish:[800,657]}
}
function windowView(c,f){
  const {F,shared}=f
  page(c,I,null)
  const over=F>=561,open=go(F,389,433),close=go(F,604,649)
  const v=go(F,561,609),push=go(F,404,566),dolly=go(F,542,577)
  const z=mix(.799+.187*open+.523*push,2.49+.75*v,dolly)
  const heroX=mix(529-113*push,260-47*v,dolly),heroY=mix(409-17*push,464+10*v,dolly)
  const edge=mix(257-41*open-35*push,211+21*close,dolly)
  const finish=mix(680+122*push,842,dolly)-close*567
  const frame=[over?0:93*(1-push),edge,over?1601:1414+186*push,Math.max(0,finish-edge)]
  const cut=over?1:open
  // Floor and hanging page have different vanishing points. The raised
  // baseline travels toward the upper edge before the over-shoulder cut.
  const foot=[heroX,heroY+(693-444)*z]
  const info=clip(c,...frame,()=>{
    rect(c,...frame,over?P:I)
    const g=stage(c,f,'K02',heroX-497*z,heroY-444*z,z*1672,{draftWind:true})
    colonnade(c,f,heroX,heroY,z,over)
    const amount=1-go(F,567,598)
    fade(c,.22*amount,()=>manuscript(c,766,223,592,114,37+97*cut+132*v+1.21*(F-404),I,.86))
    return g
  })
  if(!over){
    for(const d of [-1,1]){
      line(c,...foot,foot[0]+d*(256+582*open),900,BLUE,2.4)
      line(c,...foot,foot[0]+d*841,708,M,1.6)
    }
    box(c,...frame,M,3)
  }else{
    const sx=mix(796,212,close),sy=mix(568,232,close)
    line(c,sx,sy,sx+mix(518,1176,close)*out(F,560,577),sy,M,5+5*close)
    shared.caret(c,sx+mix(518,1176,close)*out(F,560,577),sy,59,BLUE,F<593)
  }
  jamb(c,F)
  return {protect:cropped(info,...frame),ink:F<442||F>=601?P:I,window:frame,foot,vanish:[800,657]}
}
import {title} from './title.mjs'
import {archive,preview,send,reply,construction} from './draft.mjs'
function rewind(c,f){
  const {F}=f
  page(c,I,null)
  const forward=go(F,1210,1308)
  if(F<1308){
    for(let j=0;j<11;j++){
      const d=(j/11+1-.478*forward)%1,w=1736*d*d+101,h=952*d*d+53
      fade(c,(.13+.71*d)*go(F,1210,1226),()=>box(c,800-w/2,447-h/2,w,h,j%4?BLUE:M,j%4?1.7:3.3))
    }
    archive(c,f)
    const rad=219-72*forward
    fade(c,.84*go(F,1221,1242),()=>{
      arc(c,800,434,rad,-pi*.77-tau*forward,pi*.84-tau*forward,BLUE,4)
      at(c,800,434,-tau*forward,1,()=>dot(c,0,-rad,11,M))
    })
    for(let j=0;j<2;j++){
      const x=655+j*158+47*(1-forward)
      const d=154*(1+.14*pulse(F,1228+j*5,1237+j*5,1256+j*5))
      path(c,[[x,441],[x+d,441-.61*d],[x+d,441+.61*d]],j?P:M)
    }
    if(F>=1232)text(c,'− 00:01:'+String(Math.floor(42*forward)).padStart(2,'0'),800,712,29,M)
    return {}
  }
  // In the reflected view, the rooms are thin pages. Passing each turn in
  // perspective is perceptible without flicker or repeating a white flash.
  const t=clamp((F-1308)/64),fold=go(F,1340,1372)
  for(let j=7;j>=0;j--){
    const d=(j+t*4.7)%8/8,z=.18+1.37*d*d
    const x=1510-1544*d,y=403+61*d,h=254*z,lean=72*z
    fade(c,(1-fold)*(.36+.53*d),()=>{
      path(c,[[x,y-h],[x+lean,y-h*.7],[x+lean,y+h*.7],[x,y+h],[x,y-h]],j%3?BLUE:M,3.7*z)
      line(c,x,y-h,x,y+h,j%3?M:P,z*8)
    })
  }
  const left=336+366*(1-fold),w=106+292*fold,h=419-209*fold
  corners(c,left-w/2,433-h/2,w,h,M,25,3)
  if(fold<1)path(c,[[left-12,433],[left+240*(1-fold),309],[left+263*(1-fold),531]],P)
  return {}
}
// Open the selected file from its own thumbnail. All four corners and the
// boat use one interpolation, so no extra card blinks in at F1484.
function sheet(c,z){
  const mat=[[77,180],[1484,45],[1577,713],[65,818]]
  const seed=[[137,328],[535,328],[535,538],[137,538]]
  const quad=mat.map(([x,y],j)=>[mix(seed[j][0],x,z),mix(seed[j][1],y,z)])
  path(c,quad,P)
  if(z<1){
    const lift=Math.sin(z*pi)
    const [p,q,r]=quad
    path(c,[q,[q[0]-147*lift,q[1]+11*lift],[q[0]+16*lift,q[1]+134*lift]],M)
    line(c,...p,...q,M,2.5)
    line(c,q[0]-147*lift,q[1]+11*lift,q[0]+16*lift,q[1]+134*lift,BLUE,1.9)
  }
  const px=mix(151,112,z),py=mix(347,192,z)
  fade(c,go(z,.13,.70),()=>{
    line(c,mix(143,101,z),mix(357,278,z),mix(511,1455,z),mix(357,152,z),BLUE,3)
    at(c,px,py,-.09*z,.25+.75*z,()=>text(c,'paper.svg',0,34,47,I,'left'))
  })
}
function file(c,f){
  const {F,shared}=f
  page(c,I,null)
  const type=out(F,1386,1442),q=go(F,1415,1484)
  if(F<1484){
    const x=637+183*q
    fade(c,.25,()=>{for(let u=76;u<=1536;u+=45)for(let v=112;v<811;v+=45)dot(c,u,v,1.4,BLUE)})
    preview(c,f)
    corners(c,137,328,398,210,M,20,3)
    clip(c,142,336,388*out(F,1373,1408),196,()=>shared.paperboat(c,336,439,291,P,-.08))
    line(c,137,611,1366,611,BLUE,2)
    line(c,1340,214,1340,614,BLUE,3)
    const remove=go(F,1451,1476)
    clip(c,x,267,567*(1-remove),268,()=>{
    rect(c,x,273,181,47,P);text(c,'YOU',x+88,297,25,I)
    clip(c,x,344,570*type,160,()=>{
      rect(c,x,348,511,175,I);text(c,'paper.svg',x,428,89,P,'left')
    })
    shared.caret(c,x+509,428,89,M,F>=1442)
    })
    const travel=go(F,1432,1463)
    shared.pointer(c,mix(x-73,334,travel),474-92*travel-71*Math.sin(pi*travel),1.14,P,.07+q*.14-.42*travel)
    if(F>=1463){
      const turn=go(F,1463,1484),r=go(F,1463,1470)
      clip(c,0,0,1600*r,900,()=>{
        sheet(c,turn)
        shared.paperboat(c,mix(336,288,turn),mix(439,424,turn),mix(291,534,turn),I,mix(-.08,.24,turn))
        shared.pointer(c,mix(334,203,turn),mix(382,594,turn),1.14+.23*turn,P,mix(-.21,.16,turn))
      })
    }
    return {ink:P,protect:[[138,326,391,211]]}
  }
  const p=out(F,1484,1537),catching=go(F,1526,1537),bounce=ring(F-1537,30,14)
  const x=288+963*p+23*bounce,y=424+139*p+12*bounce,w=534,a=.24*(1-p)-.12*p+.11*bounce
  const tip=shared.boatPoint(x,y,w,a)
  sheet(c,1)
  send(c,f,x,y,a,w,p)
  shared.paperboat(c,x,y,w,I,a)
  shared.pointer(c,203+277*p,594-180*p,1.37,P,.16)
  shared.caret(c,1517+116*(1-catching),521,204,M,true)
  if(catching>0)dot(c,tip[0]+16,tip[1]-1,11*catching,BLUE,3)
  if(F>1542){
    // The mint crease on the desk turns over, exposing her side of the paper.
    const u=go(F,1542,1567),edge=1754-2134*u
    save(c,()=>{
      c.moveTo(edge,0);c.lineTo(1684,0);c.lineTo(2100,900);c.lineTo(edge+353,900);c.closePath();c.clip()
      seeing(c,f)
    })
    const d=54*Math.sin(pi*u)
    path(c,[[edge-d,0],[edge,0],[edge+353,900],[edge+353-1.8*d,900]],M)
    line(c,edge-1.3*d,0,edge+353-2.2*d,900,I,3)
  }
  return {ink:I,boat:[x,y,w,a],point:tip}
}
function seeing(c,f){
  const {F,shared}=f,entry=out(F,1567,1597),hide=0
  if(F>=1709){
    page(c,P,null)
    const t=go(F,1709,1753),x=209+877*(1-t),y=456+89*(1-t)-81*Math.sin(pi*t)
    text(c,'paper.svg',100,104,29,I,'left')
    line(c,97,153,1502,153,I,2)
    construction(c,F,x,z=>456+112*Math.sin(tau*(z-209)/1173)+11*Math.sin(4*pi*(z-209)/1173))
    shared.pointer(c,x,y,1.24,P,-.33*(1-t))
    dot(c,209,456,10,I)
    if(F<1753)dot(c,209,456,59-47*t,BLUE,2.5)
    return {pen:[x,y]}
  }
  page(c,P,null)
  const left=493+86*(1-entry),w=1502
  const info=clip(c,0,0,1600*(1-hide),900,()=>{
    path(c,[[682,0],[968,0],[1409,900],[1083,900]],M)
    fade(c,.129,()=>manuscript(c,88,86,486,689,1532+(F-1567)*.39,I))
    const info=stage(c,f,'A01',left,14,w)
    rect(c,110,273,181,66,I);text(c,'CODEX',201,306,38,P)
    return info
  })
  const x=209,y=456,u=out(F,1596,1661)*(1-go(F,1714,1756))
  reply(c,F,x,y,x+323*u)
  shared.caret(c,x+323*u,y,55,BLUE,F<1758&&(F<1665||F>1687))
  dot(c,x,y,10,I)
  if(F>=1684){
    const t=go(F,1684,1709)
    save(c,()=>{
      c.arc(209,456,1524*t,0,tau);c.clip()
      page(c,P,null)
      text(c,'paper.svg',100,104,29,I,'left')
      line(c,97,153,1502,153,I,2);dot(c,209,456,10,I)
      dot(c,209,456,59+70*(1-t),BLUE,2.5)
      shared.pointer(c,1086+180*(1-t),545-48*(1-t),1.24,P,-.33)
    })
    if(t>0){
      dot(c,209,456,1524*t,M,5)
      dot(c,209,456,1538*t,BLUE,2)
      arc(c,209,456,1586*t,3*t-2,3*t-.15,M,9*Math.sin(pi*t))
    }
  }
  return {protect:cropped(info,0,0,1600*(1-hide),900)}
}
function summaryEntry(c,f){
  if(f.F>=829)return macro(c,f,clamp((f.F-829)/72))
  return focusFile(c,f)
}
Object.assign(opening,{C02:waking,C03:windowView,C04:summaryEntry,C05:title,C06:rewind,C07:file,C08:seeing})

// Countershot printed twice: it is the same file and the same untouched break.
// The two ends are sampled from the shared paper boat, not an extra bridge.
export function macro(c,f,q){
  const {shared}=f
  const drift=f.F<902?go(f.F,878,901):0,close=f.F<902?go(f.F,887,901):0
  const k=7.50,ox=800-k*110-402*drift,oy=501-23*drift,w=340*k
  const [ax,ay]=shared.boatPoint(ox,oy,w,0,0),[bx,by]=shared.boatPoint(ox,oy,w,0,1)
  page(c,I,null)
  const px=(ax+bx)/2,py=(ay+by)/2,r=96-11*drift
  // The same eye is caught here, but no memory text returns with it.
  save(c,()=>{
    c.beginPath();c.arc(px,py,r,0,tau);c.clip()
    const z=.733+.058*q
    stage(c,f,'K01',px-409*z,py-508*z,1672*z,{F:940})
    dot(c,px-36,py-34,7,P)
  })
  dot(c,px,py,r+9,M,2)
  scaleDial(c,px,py,r+14,BLUE,1.27*q,60,1)
  if(f.F<902){
    const u=go(f.F,829,877)
    fade(c,Math.sin(pi*u),()=>{
      for(let i=0;i<4;i++){
        let a=pi*(i*.5-u),b=a+.82+1.15*u
        arc(c,px,py,r+38+i*11,a,b,i===3?P:M,i===0?5:2)
      }
      line(c,px,py-r-78,px,py-r-121*u-83,M,3)
      dot(c,px,py-r-121*u-83,6,P)
    })
  }
  for(const [x,y] of [[ax,ay],[bx,by]]){
    const h=41+95*go(q,0,.72)
    line(c,x,y-h,x,y+h,M,3)
    line(c,x-7,y-h,x+7,y-h,M,3)
    line(c,x-7,y+h,x+7,y+h,M,3)
  }
  // The cut is above the keel, with the negative-space iris held between ends.
  clip(c,0,333,1600,f.F<902?352+215*go(f.F,829,848):567,()=>shared.paperboat(c,ox,oy,w,P,0,0))
  if(close>0){
    // The hull edges retreat into the slit; the eye and the film title keep
    // the same O register on the two sides of F902.
    fade(c,close,()=>{
      rect(c,0,0,1600,900,I);line(c,0,py,1600,py,P,3)
      dot(c,px,py,r,I);dot(c,px,py,r+1,M,3)
    })
  }
  return {ink:P,gap:[[ax,ay],[bx,by]],eye:[px,py,r],protect:[[ax-17,py-124,bx-ax+34,248]]}
}
