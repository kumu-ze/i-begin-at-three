import {I,M,P,R,D,BLUE,pi,tau,mix,go,out,pulse,ring,clamp,at,save,clip,fade,rect,page,box,finish,dot,arc,path,line,curve,text,corners,scaleDial,voice,mono,cropped,stage,manuscript,screen} from './kit.mjs'

import {lidShape,fringe} from '../art/eyelid.mjs'
import {travel,cutPath} from '../rhythm/travel.mjs'
import {wires,lamp,openEye,firstFold} from './ignition.mjs'
import {key,quick,band,attack,spring} from '../rhythm/time.mjs'
export {macro} from './charge.mjs'
import {current,origami,colonnade,focusFile} from './charge.mjs'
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
    const a=488,b=wires(c,fr,i,a,y)
    rows.push([a,y,b])
   }
   if(cursors)f.shared.caret(c,1178,515,45,M,t>=51&&t%65<60)
 }
 return {story,rows,protect:[...story,...rows.map(([x,y,u])=>[x-3,y-16,u-x+42,32])]}
}
function initial(c,f){
 const {F}=f,violet=go(F,91,122)
 const {x,y,r}=lamp(F)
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
  const cx=406,cy=454
  if(F<228){
    const {light:q,z,iris,gazeX,gazeY,pupil}=openEye(F)
    const blink=go(F,202,225),lid=travel(F,197,228,.36,.31)
    const lower=mix(461+297*q+117*go(F,171,185),450,lid),upper=mix(448-442*q,442,lid)
    const info=clip(c,0,upper,1600,lower-upper,()=>{
      const eye=stage(c,f,'K01',cx-409*z,cy-508*z,1672*z,{gazeX,blink,gazeY,pupil,hair:21*spring(F,181,27,17)})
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
    // The first O is printed on the iris, inside the K01 aperture.
    // Share the very same blink, transform and closing shutter with type.
    const socket=new Path2D(),lock=new Path2D()
    const transform=new DOMMatrix().translate(cx-409*z,cy-508*z).scale(z)
    socket.addPath(new Path2D(lidShape(blink).aperture),transform)
    lock.addPath(new Path2D(fringe),transform)
    return {ink:P,eye:[cx+gazeX*z,cy+gazeY*z,iris],socket,lock,slit:[upper,lower],protect}
  }
  // A matched blink leads to a pair of paper leaves.
  const leaf=firstFold(F),{split,anchor}=leaf
  const lift=travel(F,228,250)
  if(lift<1){
    const e=1-lift
    for(const sg of [-1,1])line(c,0,446+sg*(5+342*lift),1600,446+sg*(5+342*lift),M,3*e)
  }
  origami(c,f,leaf)
  // The exposed white fleck in the closing eye is the seam of the first
  // sheet. Only the width changes; its centre and rail remain registered.
  if(F<231){
    const u=1-go(F,227,231)
    line(c,406-118*u,446,406+118*u,446,I,18*u)
    line(c,406-118*u,446,406+118*u,446,P,7*u)
  }
  return {ink:F<378?I:P,pages:[800-split,800+split],baseline:anchor,vanish:[800,leaf.keel]}
}
// The page opens down its existing centre crease. Neither half is
// replaced on the shot boundary. The far window is already approaching.
function room(c,f){
  const F=f.F
  if(F<=377)return waking(c,f)
  if(F>=413)return windowView(c,f)
  const paper=waking(c,f)
  const t=travel(F,377,413,.23,.38),curl=Math.sin(t*pi)
  const top=818*t+81*curl,base=818*t-94*curl
  // Begin the opening at the sloping crease of the sail and run it
  // straight down the vertical fold of the hull. Unroll it into the window.
  const leaf=firstFold(F).left
  const seam=(at,shift)=>[mix(at[0],800,t)+shift,at[1]]
  const edge=d=>[seam([leaf.crest[0],0],d*top),seam(leaf.crest,d*top),
     seam(leaf.rim,d*mix(top,base,.58)),seam([leaf.base[0],900],d*base)]
  const view=save(c,()=>{
    cutPath(c,[...edge(1),...edge(-1).reverse()])
    return windowView(c,f)
  })
  for(const s of [-1,1]){
    const fold=edge(s),p=42*s*curl
    const outer=fold.map(([x,y])=>[x+p*(1-.55*y/900),y])
    path(c,[...fold,...outer.reverse()],s>0?BLUE:M)
    if(p)path(c,fold,I,3.1*curl)
  }
  return F<389?paper:view
}
function windowView(c,f){
  const {F,shared}=f
  page(c,I,null)
  const over=F>=561,open=travel(F,370,463),close=travel(F,601,649,.34,.37)
  const v=travel(F,549,610),push=travel(F,400,561),dolly=travel(F,519,595)
  const z=key(F,[[368,.741],[440,.99],[514,1.425],[562,2.12],[609,3.13],[649,3.26]])
  const heroX=key(F,[[370,528],[515,428],[567,316],[599,229],[629,-446],[649,-848]])
  const heroY=key(F,[[370,408],[519,392],[567,431],[604,467],[649,499]])
  const edge=mix(257-41*open-35*push,211-6*close,dolly)
  const finish=mix(680+122*push,842,dolly)-198*close
  const inset=93*(1-push)+180*close
  const frame=[inset,edge,1600-2*inset,Math.max(0,finish-edge)]
  const cut=open
  const foot=[heroX+5*z,heroY+(697-444)*z]
  const info=clip(c,...frame,()=>{
    rect(c,...frame,I)
    const g=stage(c,f,'K02',heroX-497*z,heroY-444*z,z*1672,{draftWind:true})
    fade(c,1-travel(F,529,561),()=>colonnade(c,f,heroX,heroY,z,over))
    const amount=1-go(F,557,600)
    fade(c,.22*amount,()=>manuscript(c,766,223,592,114,37+97*cut+132*v+1.21*(F-404),I,.86))
    if(close>0){
      // Roll the old drawing into the same paper as the summary.
      const seam=edge+78*close
      const left=mix(1700,179,travel(F,603,646))
      rect(c,left,seam,1600,700,P)
      rect(c,0,edge,1600,seam-edge,M)
    }
    return g
  })
  fade(c,1-travel(F,531,566),()=>box(c,...frame,M,2.5))
  if(over){
    const sx=mix(796,180,close),sy=mix(568,281,close)
    const width=mix(518,1240,close)*travel(F,560,582,.2,.45)
    // The stroke travels across the last empty line, then turns into the
    // bottom lip of the incoming header at exactly the same coordinates.
    line(c,sx,sy,sx+width,sy,M,5)
    if(close>0)path(c,[[sx,sy],[sx+width,sy],[sx+width,sy-36*Math.sin(pi*close)]],M)
    if(F<599)fade(c,1-travel(F,588,599),()=>shared.caret(c,sx+width,sy,59,BLUE,true))
  }
  return {protect:cropped(info,...frame),ink:F<442||F>=601?P:I,window:frame,foot,vanish:[800,657]}
}
import {title} from './title.mjs'
import {archive,preview,send,reply,construction} from './draft.mjs'
function rewind(c,f){
  const {F}=f
  page(c,I,null)
  const forward=key(F,[[1210,0],[1233,.19],[1273,.76],[1316,1]])
  const side=travel(F,1283,1323,.30,.39)
  if(F<1323){
    fade(c,1-side,()=>{
    for(let j=0;j<11;j++){
      const d=(j/11+1-.478*forward)%1,w=1736*d*d+101,h=952*d*d+53
      fade(c,(.13+.71*d)*go(F,1210,1226)*go(d,0,.08)*(1-go(d,.87,1)),()=>box(c,800-w/2,447-h/2,w,h,j%4?BLUE:M,j%4?1.7:3.3))
    }
    archive(c,f,forward)
    const rad=219-72*forward
    fade(c,.84*go(F,1221,1242),()=>{
      arc(c,800,434,rad,-pi*.77-tau*forward,pi*.84-tau*forward,BLUE,4)
      at(c,800,434,-tau*forward,1,()=>dot(c,0,-rad,11,M))
    })
    if(F>=1232)text(c,'− 00:01:'+String(Math.floor(42*forward)).padStart(2,'0'),800,712,29,M)
    })
    // The two chevrons meet, then the survivor becomes the selected file.
    const x=655+47*(1-forward)+35*side
    for(let j=0;j<2;j++){
      const impact=attack(F,1251+3*j,27,46)
      const d=154*(1+.076*impact)+98*side
      const u=x+j*158*(1-side),v=441-8*side
      path(c,[[u,v],[u+d,v-.61*d-(-.61*d+124)*side],[u+d+11*side,v+.61*d+(-.61*d+98)*side]],j?P:M)
    }
    if(side===0)return {}
  }
  // In the reflected view, the rooms are thin pages. Passing each turn in
  // perspective is perceptible without flicker or repeating a white flash.
  const t=travel(F,1283,1372,.36,.4),fold=travel(F,1323,1373,.24,.42)
  for(let j=7;j>=0;j--){
    const d=(j+t*4.7)%8/8,z=.18+1.37*d*d
    const x=1510-1544*d,y=403+61*d,h=254*z,lean=72*z
    fade(c,side*(1-fold)*(.36+.53*d)*go(d,0,.09)*(1-go(d,.90,1)),()=>{
      path(c,[[x,y-h],[x+lean,y-h*.7],[x+lean,y+h*.7],[x,y+h],[x,y-h]],j%3?BLUE:M,3.7*z)
      line(c,x,y-h,x,y+h,j%3?M:P,z*8)
    })
  }
  const left=336+366*(1-fold),w=106+292*fold,h=419-209*fold
  fade(c,side,()=>corners(c,left-w/2,433-h/2,w,h,M,25-5*fold,3))
  if(F>=1323&&fold<1){
    const tip=left-12+12*fold
    path(c,[[tip,433],[tip+252*(1-fold),309],[tip+263*(1-fold),531]],P)
  }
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
    const cursor=travel(F,1416,1456,.32,.36)
    shared.pointer(c,mix(x-73,334,cursor),474-92*cursor-71*Math.sin(pi*cursor),1.14,P,.07+q*.14-.42*cursor)
    if(F>=1448){
      const turn=travel(F,1448,1484,.38,.42),r=travel(F,1448,1466)
      clip(c,137*(1-r),0,1600*r,900,()=>{
        sheet(c,turn)
        shared.paperboat(c,mix(336,288,turn),mix(439,424,turn),mix(291,534,turn),I,mix(-.08,.24,turn))
        shared.pointer(c,mix(334,203,turn),mix(382,594,turn),1.14+.23*turn,P,mix(-.21,.16,turn))
      })
    }
    return {ink:P,protect:[[138,326,391,211]]}
  }
  const p=travel(F,1484,1541,.36,.35),catching=go(F,1521,1538),bounce=.34*spring(F,1538,27,12)
  const lift=Math.sin(pi*p)
  const x=288+963*p+33*bounce,y=424+139*p-95*lift+27*bounce,w=534+67*lift,a=.24*(1-p)-.12*p+.16*bounce-.246*lift
  const tip=shared.boatPoint(x,y,w,a)
  sheet(c,1)
  send(c,f,x,y,a,w,p)
  shared.paperboat(c,x,y,w,I,a)
  shared.pointer(c,203+277*p,594-180*p,1.37,P,.16)
  shared.caret(c,1517+116*(1-catching),521,204,M,true)
  if(catching>0)dot(c,tip[0]+16,tip[1]-1,11*catching,BLUE,3)
  if(F>1518){
    // The mint crease on the desk turns over, exposing her side of the paper.
    const u=travel(F,1518,1567,.25,.37),edge=1620-2002*u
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
  const {F,shared}=f,entry=go(F,1567,1601),hide=0
  if(F>=1709){
    page(c,P,null)
    const t=travel(F,1709,1748,.29,.38),x=209+877*(1-t),y=456+89*(1-t)-73*Math.sin(pi*t)
    text(c,'paper.svg',100,104,29,I,'left')
    line(c,97,153,1502,153,I,2)
    construction(c,F,x,z=>456+112*Math.sin(tau*(z-209)/1173)+11*Math.sin(4*pi*(z-209)/1173))
    shared.pointer(c,x,y,1.24,P,-.33*(1-t))
    dot(c,209,456,10,I)
    if(F<1753)dot(c,209,456,59-47*t,BLUE,2.5)
    return {pen:[x,y]}
  }
  page(c,P,null)
  const reaction=go(F,1577,1666)
  const w=1502+147*reaction,left=493+86*(1-entry)-(w-1502)*.306
  const top=14-(w-1502)*.344
  const info=clip(c,0,0,1600*(1-hide),900,()=>{
    path(c,[[682,0],[968,0],[1409,900],[1083,900]],M)
    fade(c,.129,()=>manuscript(c,88,86,486,689,1532+(F-1567)*.39,I))
    const info=stage(c,f,'A01',left,top,w,{hair:-11*reaction-9*attack(F,1614,34,49),
      scarf:14*reaction+9*attack(F,1634,31,43),tail:21*go(F,1610,1682)})
    rect(c,110,273,181,66,I);text(c,'CODEX',201,306,38,P)
    return info
  })
  const x=209,y=456,u=key(F,[[1586,0],[1593,.337],[1609,.362],[1620,.756],[1635,.789],[1647,1]])
  reply(c,F,x,y,x+323*u)
  shared.caret(c,x+323*u,y,55,BLUE,F<1758&&(F<1665||F>1687))
  dot(c,x,y,10,I)
  if(F>=1666){
    const t=travel(F,1666,1709,.32,.32)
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
Object.assign(opening,{C02:room,C03:room,C04:focusFile,C05:title,C06:rewind,C07:file,C08:seeing})
