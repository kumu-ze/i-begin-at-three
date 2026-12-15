import {cloth,hem} from './cloth.mjs'
import {I,M,P,BLUE,D,pi,tau,clamp,mix,go,out,pulse,ring,at,save,clip,fade,rect,page,box,dot,arc,path,line,curve,text,corners,cropped,stage,below,screen} from './kit.mjs'
import {plates,seaLevel,outside} from './plates.mjs'
import {transcript,interior,carried} from './window.mjs'
export {carried}
export {sill} from './window.mjs'
import {sill,leaf} from './window.mjs'

// The same anchor is in E's remembered print. The actual right edge, not its
// bounding rectangle, is the contact: the normal at that point is (42,-16).
export function anchor(c,x,y,k,col,angle=0,{ring=true,arm=57}={}){
  at(c,x,y,angle,k,()=>{
    if(ring)dot(c,0,-85,20,col,11)
    line(c,0,-64,0,76,col,13);line(c,-arm,-37,arm,-37,col,13)
    arc(c,0,-10,87,pi*.09,pi*.91,col,13)
    path(c,[[-107,37],[-91,-5],[-59,24]],col);path(c,[[107,37],[91,-5],[59,24]],col)
  })
}
export const project=([x,y,k,a],u,v)=>[x+k*(u*Math.cos(a)-v*Math.sin(a)),y+k*(v*Math.cos(a)+u*Math.sin(a))]
export const contact=a=>project(a,101,21.25)
const drawAnchor=(c,a,col)=>anchor(c,a[0],a[1],a[2],col,a[3])
function stateAnchor(F){
  // The heavy stock does not respond on the frame it is touched.
  if(F<4008){
    const n=go(F,3992,4008)
    return [mix(1274.376,455,n),mix(558.3,508,n)-42*Math.sin(pi*n),mix(2.33,1.65,n),-.141*Math.sin(pi*n)]
  }
  const inShot=go(F,4054,4075),leave=go(F,4135,4151),near=inShot-leave
  const t=pulse(F,4092,4108,4152)
  return [455+(89-53*t)*near,508-8*(1-t)*near+11*leave,1.65+.588*near-.025*leave,
    (-.142*t+.016*ring(F-4108,37,22))*near-.062*leave]
}
const planeY=654
export function catApproach(F){
  const stock=stateAnchor(F),[a,b]=contact(stock)
  if(F<4034){
    const t=clamp((F-4004)/30),s=t*(2-t)
    return {pose:'run',pivot:'nose',F,x:1604-829*(.72*t+.28*s),y:456+96*t-122*Math.sin(t*pi),scale:.976,angle:-.015-.13*t}
  }
  if(F<4054){
    const t=go(F,4042,4053)
    return {pose:'land',pivot:'sole',F,x:936,y:653,scale:.97,angle:0,head:5+9*t,extend:11*t}
  }
  if(F<4055){
    return {pose:'sniff',pivot:'nose',F,x:781-63*go(F,4054,4065),y:planeY-144*.982,scale:.982,angle:0,extend:-11*(1-go(F,4054,4063))}
  }
  if(F<4151){
    const room=51*(1-go(F,4064,4087))+9*(1-go(F,4086,4090))
    // Arc length is measured in screen units after the stock's transformation.
    // Press together 4090..4092; the spring lets go first, then the kitten.
    const back=go(F,4093,4107),gap=pulse(F,4093,4110,4154)
    // The atlas nose pivot is inside the muzzle. A cubic support test on
    // its actual face curve gives 2.616 projected px; leave a subpixel kiss.
    const [a0,b0]=contact(stateAnchor(4090))
    const push=go(F,4054,4075),release=go(F,4135,4151)
    const x=mix(781-63*go(F,4054,4065),a0+2.55+room+31*back+26*gap,push)
    const y=mix(planeY-144*.982,b0-10*gap-12*back-18*(1-go(F,4064,4089)),push)
    return {pose:'sniff',pivot:'nose',F,x:mix(x,690.46,release),y:mix(y,521.67,release),
      scale:mix(.982+.492*push,.912,release),angle:.006*back*(1-release),extend:-11*(1-go(F,4054,4063))}
  }
  const q=go(F,4171,4183),end=go(F,4191,4205),crouch=go(F,4215,4224)
  return {pose:'sniff',pivot:'sole',F,x:861-6*q+11*end,
    y:653,scale:.912+.225*q-.221*end,angle:0,head:-2*crouch}
}
function snapshot(f,opt){
  if(!f.art.cat)return {protect:[],bounds:[],tailBox:[],pawBox:[],points:{}}
  return f.art.cat(null,opt)
}
function drawCat(c,f,opt){
  if(f.art.cat)return f.art.cat(c,opt)
}
function catLayout(f,opt){
  const {protect,bounds,points,tailBox,pawBox}=snapshot(f,opt)
  const {nose,eye,tailTip,bands,band1,band2,sole}=points
  return {cat:{opt,bounds,nose,eye,sole,pawBox},tail:{tailTip,bands,band1,band2,tailBox},protect}
}

import {windSea} from './surf.mjs'
function oldSea(c,f){return f.F>=3713?printSea(c,f):windSea(c,f)}
export function seaEye(F){
  const {ring:[rx,ry,r]}=plates.sea
  const u=go(F,3751,3782)
  return {ring:[mix(rx,800,u),mix(ry,237,u),mix(r,46,u)],
    aperture:[rx,ry,r*go(F,3737,3750)+1370*go(F,3751,3774)],u}
}
function printSea(c,f){
  const {F,shared}=f,letter=F<3751,q=go(F,3713,3751)
  const g=seaEye(F),{ring:[x,y,k],aperture:[rx,ry,r],u}=g
  const sea=col=>shared.paperboat(c,rx,ry-11-20*Math.sin(pi*q),204,col,0)
  if(F<3774){
    page(c,I,null);below(c,seaLevel,M)
    const ph=(F-3713)*.072
    for(let j=0;j<26;j++){
      const h=x=>seaLevel(x)+22+j*17+(3+j*.93)*Math.sin(x*.012-ph+j*.22)
      curve(c,-8,1608,h,j===15?P:I,j===15?14:j%4?1.25:3.4,10)
    }
    for(let i=0;i<6;i++)line(c,115-i*21,252+i*19,761+i*19,164+i*20,i%2?BLUE:P,2+i*.33)
    clip(c,0,106*go(F,3743,3751),1600,900,()=>{
      for(const j of [3,2,1,0])dot(c,rx,ry,107+(22+14*q)*j,j?P:M,j?1.6:7.5)
    })
    if(letter)sea(P)
  }
  // Reverse the print within the iris, rather than changing every pixel on
  // the word boundary. The inner circumference keeps its exact old centre.
  if(r>0)save(c,()=>{
    c.beginPath();c.arc(rx,ry,r,0,tau);c.clip();page(c,P,null)
    clip(c,0,106,1600,900,()=>{for(const j of [3,2,1]) {
      const sw=2*(1-go(F,3753+4*j,3763+5*j))
      if(sw>0)dot(c,rx,ry,107+36*j,BLUE,sw)
    }})
    dot(c,x,y,k,I,7.5+7.5*go(F,3750,3767)+10*u)
    if(letter)sea(I)
    if(y-k>180)line(c,x,171,x,y-k,I,4)
    if(!letter)fade(c,1-u,()=>curve(c,0,1600,x=>seaLevel(x)+356*u,BLUE,2.2))
  })
  if(letter)return {...g,ink:P,wave:seaLevel,plate:plates.sea,protect:[[1141,151,211,131]]}
  return {...g,ink:I,protect:[[x-k,y-k,2*k,2*k]]}
}
function drop(c,f){
  const {F}=f
  if(F>=3992)return onDeck(c,f)
  if(F>=3919)return printAnchor(c,f)
  page(c,P,null)
  const g=clamp((F-3782)/55),strike=g*g,shock=ring(F-3837,61,32),r=2.16
  const cast=go(F,3891,3919)
  const ax=800+474.376*cast,ay=237+27*strike+r*85+28*shock+113.257*cast
  const a=-.162*Math.sin(pi*g)+.087*ring(F-3837,83,31)
  const stock=[ax,ay,r,a],eye=project(stock,0,-85)
  const expose=go(F,3781,3815)
  // The wave leaves its oscillation in the hawser. At impact its
  // projection becomes concentric ellipses across the paper.
  fade(c,Math.sin(pi*go(F,3782,3858)),()=>{
    for(let j=0;j<3;j++){
      const cy=eye[1]+j*15-51
      arc(c,eye[0],eye[1],89+23*j+26*strike,-pi*.9+g*.72,-.2+g*.32,BLUE,2.2)
      line(c,eye[0]-274+j*32,cy,eye[0]-208+j*22,cy,M,3)
      line(c,eye[0]+274-j*32,cy,eye[0]+208-j*22,cy,M,3)
    }
  })
  if(F>=3837)for(let j=0;j<4;j++){
    const t=go(F,3837+j*5,3897+j*6),rx=45+(474-24*j)*t,ry=rx*(.09+.012*j)
    fade(c,Math.sin(pi*t),()=>{
      c.beginPath();c.ellipse(800,629,rx,ry,0,0,tau)
      c.strokeStyle=j?BLUE:I;c.lineWidth=j?1.75:3;c.stroke()
      dot(c,800+(j%2?-1:1)*rx,629,4.5,M)
    })
  }
  if(F<3808){line(c,eye[0],171,eye[0],eye[1]-22*r,I,4)}
  else line(c,800+474.376*cast,0,eye[0],eye[1]-22*r,I,5)
  if(cast>0){
    save(c,()=>{
      c.moveTo(0,-3);c.lineTo(1604,-3);c.lineTo(1604,-3+210*cast)
      c.quadraticCurveTo(613,-3+50*cast,0,-3+411*cast);c.closePath();c.fillStyle=M;c.fill()
      for(const radius of [322,339])fade(c,.4*cast,()=>arc(c,eye[0],eye[1],radius,-pi*.75,-pi*.75+tau*cast,BLUE,1.5))
    })
    line(c,eye[0],0,eye[0],eye[1]-22*r,I,5)
    fade(c,cast,()=>f.shared.pointer(c,eye[0]-38,eye[1]+216,.94,P,-.25,7))
  }
  clip(c,0,0,1600,eye[1]+74+448*expose,()=>drawAnchor(c,stock,I))
  if(F>=3837){
    const p=go(F,3837,3881)
    for(const d of [-1,1]){
      fade(c,1-cast,()=>line(c,800+d*53,631+28*shock,800+d*(252+285*p),631+28*shock,I,3.5))
      fade(c,1-p,()=>line(c,800+d*(102+136*p),615,800+d*(214+176*p),601-42*p,I,4))
    }
  }
  return {ink:I,stock,ring:[...eye,20*r],protect:[[ax-240,ay-119*r,480,r*201]]}
}
function printAnchor(c,f){
  const {F,shared}=f,plate=plates.anchor
  const [x,y,ro,ri]=plate.hole,off=go(F,3957,3991),k=2.33
  page(c,P,null)
  c.beginPath();c.moveTo(0,-3);c.lineTo(1604,-3);c.lineTo(1604,207);c.quadraticCurveTo(613,47,0,408);c.closePath();c.fillStyle=M;c.fill()
  screen(c,72,555,478,122,I,16)
  for(const [j,r] of [322,339].entries())fade(c,.4,()=>{
    dot(c,x,y,r,BLUE,1.4)
    const a=(F-3919)*.046*(j?1:-1)+j*pi
    arc(c,x,y,r,a,a+.91,BLUE,j?4.4:2.5)
    dot(c,x+r*Math.cos(a),y+r*Math.sin(a),j?4.9:7.8,I)
  })
  for(let j=0;j<3;j++){
    const p=go(F,3918+6*j,3973+9*j)
    if(p>0&&p<1)fade(c,Math.sin(p*pi),()=>{
      const X=226+636*p,Y=622+j*28
      curve(c,X-92,X+98,x=>Y+12*Math.sin((x-X)*.025+p*5),j===1?M:BLUE,j===1?6:2.1)
    })
  }
  line(c,x,-3,x,y-ro,I,6)
  const a=-.037*Math.sin(pi*off)-.038*ring(F-3919,36,33)
  at(c,x,y,a,k,()=>{anchor(c,0,85,1,I,0,{ring:false,arm:39})})
  dot(c,x,y,ro,I);dot(c,x,y,ri,P);dot(c,x,y,18,I)
  line(c,x-101,y,x+101,y,BLUE,1);line(c,x,y-99,x,y+103,BLUE,1)
  shared.pointer(c,x-38-39*off,y+216+34*off,.94,P,-.25,7)
  return {ink:I,plate,ring:[x,y,ro],protect:[[x-ro,y-ro,ro*2,ro*2]]}
}
// The night reaches the sole first. Each piece is printed in both inks along
// exactly the same rising crest, including the paw, stock and the sung line.
export function inkyEdge(x,F){
  const u=go(F,4199,4227)
  return 1020-1190*u+Math.sin(pi*u)*(72*Math.sin(.006*x-.103*F)+.13*(x-800)+16*Math.sin(.012*x+F*.12))
}
function onDeck(c,f){
  const {F}=f,close=F>=4064&&F<4151,printed=F>=4151&&F<4201
  page(c,P,null)
  const a=stateAnchor(F),eye=project(a,0,-85),pt=contact(a)
  path(c,[[0,0],[1600,0],[1600,printed?336:271],[0,printed?437:355]],M)
  if(!close){
    screen(c,46,647,353,124,BLUE,16)
    path(c,[[127,841],[687,742],[536,731],[1576,681],[981,766],[1214,783]],M)
  }
  const near=go(F,4054,4075)-go(F,4135,4151)
  if(F<4008)fade(c,1-go(F,3992,4008),()=>{
    line(c,eye[0],0,eye[0],eye[1]-51,I,5)
    for(let j=1;j<=3;j++)line(c,eye[0]+123,eye[1]+71*j,eye[0]+123+97*j,eye[1]+68*j,BLUE,j===1?5:2)
  })
  const track=planeY+96*near
  line(c,650+67*near,track,1463,track,I,4)
  line(c,710+67*near,track+10,1357,track+10,I,1.5)
  if(F>=4089&&F<4130){
    for(let j=0;j<3;j++){
      const u=go(F,4089+3*j,4110+j*9),r=6+78*u
      fade(c,Math.sin(pi*u),()=>{
        arc(c,pt[0],pt[1],r,-2.5,-.8,BLUE,3.5-j)
        arc(c,pt[0],pt[1],r,1.12,2.1,BLUE,3.5-j)
      })
    }
  }
  const opt=catApproach(F)
  const lay={ink:I,stock:a,ring:[...eye,20*a[2]],contact:pt,protect:[]}
  if(printed)lay.plate=plates.tail
  if(F>=4004)Object.assign(lay,catLayout(f,opt))
  lay.objects=()=>{
    drawAnchor(c,a,I)
    if(F>=4004){
      if(printed){
        const {headD,tailD}=snapshot(f,opt)
        if(tailD)clip(c,964,103,531,309,()=>{c.lineWidth=13;c.strokeStyle=M;c.stroke(new Path2D(tailD))})
        if(headD)clip(c,603,131,394,204,()=>{
          c.lineWidth=12;c.strokeStyle=M;c.stroke(new Path2D(headD))
        })
      }
      drawCat(c,f,opt)
    }
    if(F>=4200){
      const v=x=>inkyEdge(x,F)
      below(c,v,I)
      for(let j=0;j<5;j++)curve(c,-4,1604,x=>v(x)+j*8+10*Math.sin(F*.17+j*.96+.009*x),j===1?P:j===0?M:BLUE,j===0?7.2:j===1?3:1.65,4)
      save(c,()=>{
        below(c,v)
        drawAnchor(c,a,M)
        drawCat(c,f,{...opt,paper:true})
        line(c,650,planeY,1463,planeY,P,3)
        if(F>=4214)f.shared.paperboat(c,801,1180-276*go(F,4214,4225),788,P)
      })
    }
  }
  return lay
}
export function load(F){
  // One downstroke and one critically-damped recovery, with no second bounce.
  const age=F-4289
  return age<=0?0:34*(age/12)*Math.exp(1-age/12)
}
export function deck(F){
  const tight=F>=4312&&F<4386,arrive=go(F,4225,4289),s=load(F)
  const x=801,y=558+346*(1-arrive)+s,w=788
  const z=1+.41*go(F,4297,4326)-.687*go(F,4361,4386),mid=590
  const fy=mix(mid+(y-mid)*z,552,go(F,4361,4386))
  const hull=[x,fy,w*z,0]
  const place=clamp((F-4225)/64)
  const targetX=x+95*z,keel=fy-14*z
  const a0=stateAnchor(4225)
  const stock=[mix(a0[0],x-168*z,arrive),mix(a0[1],fy-68*z,arrive)-83*Math.sin(pi*place),mix(a0[2],.918*z,arrive),mix(a0[3],.017,arrive)+.052*ring(F-4289,39,18)]
  let opt
  if(F===4225)opt=catApproach(F)
  else if(F<4267){
    const lift=go(F,4225,4267)
    opt={pose:'run',pivot:'nose',F,x:mix(695,818,lift),y:mix(525,435,lift)-100*Math.sin(Math.PI*lift),
      scale:mix(.92,.53,lift),angle:mix(.04,.088,lift)}
  }else if(!tight){
    const p=go(F,4267,4289)
    opt={pose:'land',pivot:'sole',F,x:targetX,y:mix(489,keel,p),scale:.536,angle:-.024*(1-p)}
  }else{
    const sit=go(F,4312,4330)
    opt={pose:'sit',pivot:'sole',F,x:targetX+z*(9+32*sit),y:keel+2+12*(1-go(F,4312,4342)),
      scale:(.413+.031*sit)*z,angle:-.15*(1-sit)}
  }
  return {stock,opt:{...opt,paper:true},hull,keel}
}
function landing(c,f){
  const {F,shared}=f
  if(F>=4386)return printWindow(c,f)
  const {stock,opt,hull,keel}=deck(F),[x,y,w,a]=hull
  page(c,I,null)
  if(F<=4238)fade(c,1-go(F,4225,4238),()=>line(c,650,planeY,1463,planeY,P,3))
  const cargo=catLayout(f,opt),eye=project(stock,0,-85)
  const ledge=y+w*.198+10
  const water=x=>mix(ledge,752,go(F,4361,4386))+5*Math.sin(.012*x-.036*F)
  for(let j=0;j<9;j++)curve(c,0,1600,x=>water(x)+j*16,j?BLUE:M,j%4?1.6:3.1)
  if(F>=4289&&F<4386){
    const q=go(F,4289,4385)
    for(const d of [-1,1])fade(c,1-q,()=>line(c,800+d*(309+134*q),water(800)-9,800+d*(434+137*q),water(800)-12,M,4))
  }
  return {...cargo,ink:P,stock,boat:hull,ring:[...eye,stock[2]*20],deck:keel,load:load(F),
   objects(){
    shared.paperboat(c,x,y,w,P,a,0)
    drawAnchor(c,stock,M)
    drawCat(c,f,opt)
    // A short inboard ledge meets the forepaw from below. It cannot fill the gap.
    if(F>=4264){
      const p=go(F,4264,4285),l=x+24,r=x+w*.236
      line(c,l,keel+4,mix(l,r,p),keel+4,I,8)
      line(c,l,keel+8,mix(l,r,p),keel+8,P,6)
    }
   }}
}
function shipStudy(c,f){
 const {F,shared}=f,base=plates.window,g=base.boat
 const handoff=go(F,4431,4463),y=442+14*Math.sin(F*.061)
 const dock=go(F,4386,4409)
 const stock=[mix(680,641,dock),mix(503,493,dock),mix(.664,.81,dock),mix(.017,.076,dock)]
 const opt={pose:'sit',paper:true,pivot:'sole',x:mix(899,906,dock),y:544,F,scale:mix(.321,.285,dock),angle:0}
 const water=x=>752-45*handoff+(1-handoff)*Math.sin(F*.039+x*.012)*8
 fade(c,1-handoff,()=>{
   for(let i=0;i<=10;i++)curve(c,0,1600,x=>water(x)+i*15,i?BLUE:P,i?1.45:4.5)
   shared.paperboat(c,g[0],g[1],g[2],P)
   drawAnchor(c,stock,M)
   drawCat(c,f,opt)
   for(const d of [-1,1])line(c,800+d*333,552,800+d*549,552,P,2)
 })
}
function printWindow(c,f){
 const {F}=f,base=plates.window
 page(c,I,null)
 shipStudy(c,f)
 if(F>=4438)return transcript(c,f)
 const win=leaf(F),[x,y,w,h]=win,fold=go(F,4416,4438)
 const hInk=209-52*fold
 const plate={...base,type:[x+w/2,y+117,w-86,hInk]}
 rect(c,x,y,w,h,P)
 fade(c,1-fold,()=>box(c,...base.box,M,6))
 rect(c,x,y,9*fold,h,BLUE)
 return {stock:[641,493,.81,.076],ink:I,plate,sill:y,boat:base.boat,gap:base.gap,window:win}
}
export const cargo={C18:oldSea,C19:drop,C20:onDeck,C21:landing,C22:(c,f)=>f.F<4464?printWindow(c,f):transcript(c,f),C23:transcript,C24:interior,C25:interior}
