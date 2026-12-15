import {travel} from '../rhythm/travel.mjs'
import {key,quick,attack,band,spring} from '../rhythm/time.mjs'
import {weight,skid,displacement} from './impact.mjs'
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
const closeUp=F=>travel(F,4054,4084,.38,.32)-travel(F,4114,4151,.31,.43)
const takeDeck=F=>travel(F,3991,4028,.24,.48)
const between=(from,to,phase)=>phase<=0?from:phase>=1?to:{...to,from,phase}
function stateAnchor(F){
  if(F<4028){
    const n=takeDeck(F)
    return [mix(1274.376,455,n),mix(558.3,508,n)-38*Math.sin(pi*n),mix(2.33,1.65,n),-.117*Math.sin(pi*n)]
  }
  const near=closeUp(F),leave=travel(F,4114,4151,.31,.43)
  const t=pulse(F,4092,4108,4152)
  return [455+(89-53*t)*near,508-8*(1-t)*near+11*leave,1.65+.588*near-.025*leave,
    (-.142*t+.016*ring(F-4108,37,22))*near-.062*leave]
}
const planeY=654
export function catApproach(F){
  // Airborne, weight-bearing and reaching poses share a path through space.
  // Interpolate the individual outlines only after the pivots are registered.
  const ax=key(F,[[3987,2220],[4004,1629],[4024,974],[4036,794]])
  const ay=key(F,[[3994,650],[4004,456],[4016,386],[4026,438],[4031,508],[4034,538]])
  if(F<4044){
    const run={pose:'run',pivot:'nose',F,x:ax,y:ay,scale:.976,angle:-.015-.13*go(F,4000,4035)}
    return {...between(run,land(),travel(F,4022,4044,.38,.43)),tailTime:travel(F,4022,4044,.28,.19)}
  }
  function land(){
    const t=travel(F,4040,4055)
    return {pose:'land',pivot:'sole',F,x:936+ax-794,y:653+Math.min(0,ay-538),scale:.97,angle:0,head:5+9*t,extend:11*t}
  }
  if(F<4151){
    const [a,b]=contact(stateAnchor(4090))
    const push=travel(F,4054,4084,.38,.32),reach=travel(F,4062,4090,.34,.37)
    const back=travel(F,4093,4113),release=travel(F,4114,4151,.31,.43)
    const x=mix(781,a+2.1,reach)+24*pulse(F,4051,4069,4090)+32*back
    const y=mix(planeY-144*.982,b,push)-8*pulse(F,4093,4108,4129)
    const sniff={pose:'sniff',pivot:'nose',F,x:mix(x,690.46,release),y:mix(y,521.67,release),
      scale:mix(.982+.226*push-.047*back,.912,release),angle:.006*back*(1-release),extend:-11*(1-go(F,4054,4063))}
    return between(land(),sniff,travel(F,4044,4063,.38,.37))
  }
  const q=travel(F,4162,4185),end=travel(F,4189,4212),crouch=go(F,4215,4224)
  return {pose:'sniff',pivot:'sole',F,x:861-6*q+11*end,y:653,
    scale:.912+.225*q-.221*end,angle:0,head:-2*crouch}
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
  const u=travel(F,3751,3782,.28,.42)
  const circle=[mix(rx,800,u),mix(ry,237,u),mix(r,43.2,u)]
  const aperture=key(F,[[3737,0],[3750,124],[3761,401],[3774,854],[3782,1115]])
  return {ring:circle,aperture:[circle[0],circle[1],aperture],u}
}
function printSea(c,f){
  const {F,shared}=f,letter=F<3751,q=go(F,3713,3751)
  const g=seaEye(F),{ring:[x,y,k],aperture:[,,r],u}=g
  const [rx,ry]=plates.sea.ring
  const fold=travel(F,3740,3758)
  const sea=col=>shared.paperboat(c,x,y-11*(1-fold)-20*Math.sin(pi*q),204*(1-fold),col,0)
  if(F<3782){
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
    c.beginPath();c.arc(x,y,r,0,tau);c.clip();page(c,P,null)
    clip(c,0,106,1600,900,()=>{for(const j of [3,2,1]) {
      const sw=2*(1-go(F,3753+4*j,3763+5*j))
      if(sw>0)dot(c,rx,ry,107+36*j,BLUE,sw)
    }})
    dot(c,x,y,k,I,7.5+7.5*go(F,3750,3767)+10*u)
    if(fold<1)sea(I)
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
  const g=clamp((F-3782)/54),strike=g*g,shock=.54*spring(F,3836,46,26)
  const haul=key(F,[[3782,0],[3810,-46],[3836,9],[3872,0]])
  const cast=key(F,[[3885,0],[3891,.16,'rush'],[3908,.84,'drift'],[3919,1]])
  const r=2.16+.069*attack(F,3836,13,33)+.17*cast
  const ax=800+474.376*cast,ay=237+27*strike+r*85+haul+32*shock+96.257*cast
  const a=-.228*Math.sin(pi*g)+.124*spring(F,3836,57,35)*(1-cast)
  const stock=[ax,ay,r,a],eye=project(stock,0,-85)
  const expose=go(F,3781,3815)
  weight(c,F)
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
    fade(c,cast,()=>{screen(c,72,555,478,122,I,16);f.shared.pointer(c,eye[0]-38,eye[1]+216,.94,P,-.25,7)})
  }
  clip(c,0,0,1600,eye[1]+74+448*expose,()=>{
    anchor(c,ax,ay,r,I,a,{arm:57-18*cast,ring:false})
    dot(c,...eye,mix(25.5*r,73,cast),I)
    dot(c,...eye,mix(14.5*r,43,cast),P)
    if(cast>0)dot(c,...eye,18*cast,I)
  })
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
  const u=travel(F,4188,4226,.29,.27)
  return 954-1027*u+Math.sin(pi*u)*(55*Math.sin(.006*x-.056*F)+.13*(x-800)+12*Math.sin(.012*x+F*.08))
}
function onDeck(c,f){
  const {F}=f,printed=F>=4151&&F<4201
  page(c,P,null)
  const a=stateAnchor(F),eye=project(a,0,-85),pt=contact(a)
  const near=closeUp(F),carry=takeDeck(F),height=travel(F,4124,4158)
  const right=mix(207,271,carry)+65*height,left=mix(408,355,carry)+82*height
  c.beginPath();c.moveTo(0,-3);c.lineTo(1604,-3);c.lineTo(1604,right)
  c.quadraticCurveTo(mix(613,802,carry),mix(47,(left+right)/2,carry),0,left)
  c.closePath();c.fillStyle=M;c.fill()
  fade(c,(1-near)*carry,()=>{
    screen(c,46,647,353,124,BLUE,16)
    path(c,[[127,841],[687,742],[536,731],[1576,681],[981,766],[1214,783]],M)
  })
  if(F<4028)fade(c,1-carry,()=>{
    screen(c,72,555,478,122,I,16)
    line(c,eye[0],0,eye[0],eye[1]-51,I,5)
    for(const r of [322,339])fade(c,.4,()=>dot(c,...eye,r*a[2]/2.33,BLUE,1.4))
    f.shared.pointer(c,eye[0]-77-63*carry,eye[1]+250+86*carry,.94,P,-.25,7)
  })
  const opt=catApproach(F)
  const pose=F>=4004?catLayout(f,opt):null
  const track=F>=4034&&F<4151&&pose?.cat.sole?pose.cat.sole[1]+1:planeY
  fade(c,carry,()=>{
    line(c,650+67*near,track,1463,track,I,4)
    line(c,710+67*near,track+10,1357,track+10,I,1.5)
  })
  if(F>=4089&&F<4130){
    for(let j=0;j<3;j++){
      const u=go(F,4089+3*j,4110+j*9),r=6+78*u
      fade(c,Math.sin(pi*u),()=>{
        arc(c,pt[0],pt[1],r,-2.5,-.8,BLUE,3.5-j)
        arc(c,pt[0],pt[1],r,1.12,2.1,BLUE,3.5-j)
      })
    }
  }
  skid(c,F,opt)
  const lay={ink:I,stock:a,ring:[...eye,20*a[2]],contact:pt,protect:[]}
  if(printed)lay.plate=plates.tail
  if(pose)Object.assign(lay,pose)
  lay.objects=()=>{
    anchor(c,a[0],a[1],a[2],I,a[3],{arm:39+18*carry,ring:false})
    const [,,ro,ri]=plates.anchor.hole
    dot(c,...eye,mix(ro/2.33,25.5,carry)*a[2],I)
    dot(c,...eye,mix(ri/2.33,14.5,carry)*a[2],P)
    if(carry<1)dot(c,...eye,18*(1-carry),I)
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
    if(F>=4188){
      const v=x=>inkyEdge(x,F)
      below(c,v,I)
      for(let j=0;j<5;j++)curve(c,-4,1604,x=>v(x)+j*8+10*Math.sin(F*.17+j*.96+.009*x),j===1?P:j===0?M:BLUE,j===0?7.2:j===1?3:1.65,4)
      save(c,()=>{
        below(c,v)
        drawAnchor(c,a,M)
        drawCat(c,f,{...opt,paper:true})
        line(c,650,planeY,1463,planeY,P,3)
        if(F>=4214)f.shared.paperboat(c,801,boatY(F),788,P)
      })
    }
  }
  return lay
}
export function load(F){
  // One downstroke and one critically-damped recovery, with no second bounce.
  const age=F-4278
  return age<=0?0:34*attack(age,12,12,43,1.62)
}
const boatY=F=>key(F,[[4204,1450],[4214,1179],[4225,904],[4247,651],[4278,558]])
export function deck(F){
  const arrive=travel(F,4225,4278,.24,.41)
  const x=801,y=boatY(F)+load(F),w=788
  const back=travel(F,4338,4386,.37,.35)
  const z=1+.315*travel(F,4289,4332,.33,.49)-.592*back,mid=590
  const fy=mix(mid+(y-mid)*z,552,back)
  const hull=[x,fy,w*z,0]
  const targetX=x+95*z,keel=fy-14*z
  const a0=stateAnchor(4225)
  const stock=[mix(a0[0],x-168*z,arrive),mix(a0[1],fy-68*z,arrive)-83*Math.sin(pi*arrive),
    mix(a0[2],.918*z,arrive),mix(a0[3],.017,arrive)+.018*attack(F,4296,15,22)]
  const jump=travel(F,4225,4268,.35,.47)
  const run={pose:'run',pivot:'nose',F,x:695+123*jump,
    y:key(F,[[4225,525],[4248,359],[4266,432],[4278,488]]),scale:.92-.39*jump,angle:.04+.048*jump}
  const foot=key(F,[[4248,414],[4266,488],[4278,544]])
  const land={pose:'land',pivot:'sole',F,x:targetX,y:F<4278?foot:keel,
    scale:.536*(1+.25*(z-1)),angle:-.024*(1-go(F,4267,4278))}
  const settle=travel(F,4299,4332,.38,.44)
  const sit={pose:'sit',pivot:'sole',F,x:targetX+z*(9+32*settle),y:keel+2+12*(1-go(F,4300,4342)),
    scale:(.413+.031*settle)*z,angle:-.15*(1-settle)}
  const opt=F<4242?between(catApproach(F),run,travel(F,4225,4242)):
    F<4280?between(run,land,travel(F,4256,4277)):between(land,sit,settle)
  return {stock,opt:{...opt,paper:true},hull,keel}
}
// The fold runs directly below the cat. A small knockout keeps its jaw
// and forelegs distinct from the pale diagonal behind them.
function seatedCat(c,f,opt,x,y,w){
  const {F}=f
  const cat=snapshot(f,opt)
  if(cat.mask){
    save(c,()=>{
      const keyline=new Path2D(cat.mask)
      c.lineJoin='round';c.strokeStyle=I;c.lineWidth=w*.022
      c.stroke(keyline)
    })
  }
  if(F>4262&&cat.bounds?.length){
    const u=travel(F,4262,4280,.36,.32),k=w/788
    const fold=cat.bounds[1]+cat.bounds[3]
    const Y=mix(y-14*k,fold,travel(F,4275,4281))+2.4*k
    const l=x+13*k,r=x+w*.241
    line(c,l,Y,mix(l,r,u),Y,I,10*k)
    line(c,l,Y,mix(l,r,u),Y,P,6*k)
  }
  drawCat(c,f,opt)
}
function landing(c,f){
  const {F,shared}=f
  if(F>=4386)return printWindow(c,f)
  const {stock,opt,hull,keel}=deck(F),[x,y,w,a]=hull
  page(c,I,null)
  if(F<=4238)fade(c,1-go(F,4225,4238),()=>line(c,650,planeY,1463,planeY,P,3))
  const cargo=catLayout(f,opt),eye=project(stock,0,-85)
  const ledge=y+w*.198+10
  const water=X=>mix(ledge,752,go(F,4361,4386))+5*Math.sin(.012*X-.036*F)+
     24*spring(F-Math.abs(X-x)/21,4278,38,27)
  displacement(c,F,x,water)
  if(F>4351)windowFrame(c,F)
  for(let j=0;j<9;j++)curve(c,0,1600,x=>water(x)+j*16,j?BLUE:M,j%4?1.6:3.1)
  if(F>=4289&&F<4386){
    const q=go(F,4289,4385)
    for(const d of [-1,1])fade(c,1-q,()=>line(c,800+d*(309+134*q),water(800)-9,800+d*(434+137*q),water(800)-12,M,4))
  }
  return {...cargo,ink:P,stock,boat:hull,ring:[...eye,stock[2]*20],deck:keel,load:load(F),
   objects(){
    shared.paperboat(c,x,y,w,P,a,0)
    drawAnchor(c,stock,M)
    seatedCat(c,f,opt,x,y,w)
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
   seatedCat(c,f,opt,g[0],g[1],g[2])
   for(const d of [-1,1])line(c,800+d*333,552,800+d*549,552,P,2)
 })
}
// The lower edge of the next page grows from the receding sea.
function windowFrame(c,F){
 const [x,y,w,h]=plates.window.box
 const lift=go(F,4351,4398),join=go(F,4397,4407)
 for(const i of [0,1]){
   const px=x+i*w,dir=i?-1:1
   line(c,px,y+h,px,y+h-lift*h,M,5.6)
   line(c,px,y+h,px+dir*w*.5*lift,y+h,M,5.6)
   if(join>0)line(c,px,y,px+dir*join*w*.5,y,M,5.6)
 }
}
function printWindow(c,f){
 const {F}=f,base=plates.window
 page(c,I,null)
 shipStudy(c,f)
 if(F>=4438)return transcript(c,f)
 const win=leaf(F),[x,y,w,h]=win,fold=go(F,4416,4438)
 const hInk=209-52*fold
 const plate={...base,type:[x+w/2,y+117,w-86,hInk]}
 const lift=go(F,4386,4408)
 const cap=y+h*(1-lift)
 rect(c,x,cap,w,h*lift,P)
 plate.cap=cap
 fade(c,1-fold,()=>windowFrame(c,F))
 rect(c,x,y,9*fold,h,BLUE)
 return {stock:[641,493,.81,.076],ink:I,plate,sill:y,boat:base.boat,gap:base.gap,window:win}
}
export const cargo={C18:oldSea,C19:drop,C20:onDeck,C21:landing,C22:(c,f)=>f.F<4464?printWindow(c,f):transcript(c,f),C23:transcript,C24:interior,C25:interior}
