import {I,M,P,BLUE,D,pi,tau,clamp,mix,go,out,pulse,ring,at,save,clip,fade,rect,page,box,dot,arc,path,line,curve,text,corners,cropped,stage,screen,finish} from './kit.mjs'
import {desk,deskLine} from './pledge.mjs'

// F4416: hold the left margin, pull in the right edge, then open the same
// page downwards. The old messages and the active face have separate clips.
const history=[['YOU','/ paper.svg'],['CODEX','+ path'],['YOU','anchor'],['CODEX','sin(t)'],
  ['YOU','+'],['CODEX','sin(2t)'],['YOU','~'],['CODEX','+ path'],['YOU','/ paper.svg']]
// L047’s measured Inter centres in a 955-wide leaf, before its own
// lyric layer enters. Switch to the live metric at F4613; never sample L046.
const seedRegister=[186.557072,294.192928,398.854839,502.525434,574.969603,643.944169,747.119107,854.259305,958.921216]
const pushes=[[4518,4542,116],[4604,4628,58],[4648,4674,58],[4746,4769,58],[4811,4850,119]]
export const carried=F=>pushes.reduce((v,[a,b,d])=>v+d*go(F,a,b),0)
export function leaf(F){
  const q=go(F,4416,4438)
  return [158-64*q,115+118*q,1284-329*q,245-32*q+172*go(F,4428,4438)]
}
export function paper(F){
  if(F<4438)return leaf(F)
  const open=go(F,4438,4463),split=go(F,4819,4855)
  const narrow=go(F,5089,5121)
  const tuck=go(F,5271,5311),flat=go(F,5311,5333)
  return [(94+230*tuck)*(1-flat),
   (233-100*split+102*narrow+30*tuck)*(1-flat),
   mix(955+457*split-460*tuck,1600,flat),
   mix(385+81*open+169*split-204*narrow-51*tuck,900,flat)]
}
export const sill=F=>paper(F)[1]
export function messageAt(F){
  const win=paper(F),[x,y,w,h]=win,stem=x+62
  const split=go(F,4819,4855)
  const m={clip:win,base1:[stem,y+162],base2:[stem-2,y+280],base3:[stem,y+396],width:504,sz:[91,112,93],fruit:null,nose:null}
  if(F<4833){
    const aub=F<4650,first=F<4521||F>=4650&&F<4749
    const push=aub?go(F,4521,4544):go(F,4749,4771)
    const feed=out(F,aub?4438:4650,aub?4460:4670),drop=0
    const x0=stem,y0=y+199-drop+(!first?28-47*push:0)
    const y1=Math.min(y+h-28,y0+(first?119:109))
    const turn=go(F,4794,4833)
    const dx=x+738+127*split,dy=y+227+10*Math.sin((F-4438)*.041)
    return {...m,base1:[x0,y0],base2:[x0-2,y1],
     fruit:[dx-(aub?143:127)-33*turn,dy+(aub?65:17)],heart:[dx,dy],
     sz:[first?92:85,first?117:89,82],seeds:Array.from({length:9},(_,j)=>[x+seedRegister[j]-94,y+90+9*Math.sin(j*1.14)])}
  }
  if(F<4965)return {...m,base1:[x+61,y+151],base2:[x+57,y+277],width:544,sz:[98,124,88]}
  if(F<5052)return {...m,base1:[x+62,y+143],base2:[x+62,y+283],base3:[x+99,y+438],width:541,sz:[99,146,91]}
  if(F<5100)return m
  if(F<5188)return {...m,width:851,base1:[x+458,y+h*.564],sz:[99,91,64]}
  return {...m,width:773,base1:[x+500,y+h*.449],base2:[x+500,y+h*.71],sz:[91,103,70]}
}
function ledger(c,F,win){
  const [x,y,w]=win,ctrl=go(F,4438,4463),sc=carried(F)
  const cap=.48+.44*sc/409
  const top=106,rr=Math.min(1,1-go(F,5111,5157))
  const sk=1-go(F,4819,4855)
  fade(c,ctrl*rr,()=>{
    text(c,'CONTEXT',x,77,25,M,'left')
    line(c,x+156,77,x+w,77,D,4)
    line(c,x+156,77,x+156+(w-156)*cap,77,M,4)
    if(sk>0)clip(c,x,top,w,y-top-8,()=>{
      for(let j=0;j<history.length;j++){
        const [role,s]=history[j],cy=141+58*j-sc
        if(cy<top-35||cy>y+33)continue
        const ink=role==='YOU'?P:M
        text(c,role,x+2,cy,21,ink,'left')
        text(c,s,x+155,cy,28,ink,'left')
        line(c,x,cy+28,x+w-6,cy+28,D,1.6)
      }
    })
  })
  return {scroll:sc,capacity:cap,ledger:[x,top,w,Math.max(0,y-top-8)]}
}
function leafBody(c,F,win){
  const [x,y,w,h]=win
  rect(c,x,y,w,h,P)
  const k=1-go(F,4817,4841)
  rect(c,x,y,9*k,h,BLUE)
  if(k>0){
    text(c,'CODEX',x+62,y+55,22,BLUE,'left')
    line(c,x+5,y+h,x+5,y+h+42*k,M,2)
    dot(c,x+5,y+h+42*k,5*k,M)
  }
}
function cloud(c,path,fill,stroke=0){
 const p=new Path2D(path)
 if(stroke){c.strokeStyle=fill;c.lineWidth=stroke;c.stroke(p)}
 else {c.fillStyle=fill;c.fill(p)}
}
function sprig(c,x,y,r,k){
 at(c,x,y,r,k,()=>{
  path(c,[[0,20],[-57,-18],[-21,-9],[-47,-39],[-3,-21],[12,-58],[17,-22],[56,-44],[33,-8],[80,-22],[39,0],[65,23],[23,10],[2,48]],BLUE)
  cloud(c,'M8 -14 Q10 -60 68 -65 L70 -51 Q35 -51 23 -14Z',BLUE)
 })
}
function egg(c,F,m){
 const [x,y]=m.heart,g=out(F,4457,4495),q=go(F,4518,4556),breakup=go(F,4599,4613)
 if(g>0)at(c,x+34*(1-g),y+32*(1-g),-.3*(1-g)+.07*q,g*(1-.24*breakup),()=>{
  fade(c,1-breakup,()=>{
   cloud(c,'M97 -106 C143 -73 142 -5 84 60 C20 128 -87 149 -133 99 C-178 53 -129 -1 -65 -15 C4 -31 4 -121 97 -106Z',I)
   cloud(c,'M-122 58 Q-100 116 -28 72 Q-112 104 -122 42Z',M)
   for(let j=0;j<5;j++)dot(c,-67+16*j,35-10*j-4*Math.sin(.97*j),2.4,M)
   sprig(c,75,-82,.18,1.03)
  })
 })
}
function globe(c,F,m){
 const [x,y]=m.heart,g=out(F,4658,4703),cut=go(F,4730,4776),open=go(F,4814,4833)
 if(!g)return
 at(c,x,y,-.08*(1-g),g,()=>{
  for(const side of [-1,1]){
   at(c,side*(8+21*cut+82*open),0,-side*(.052*cut+.22*open),1,()=>{
    c.scale(side*(1-.8*open),1)
    cloud(c,'M0 -84 Q68 -151 127 -59 C174 31 83 151 0 138Z',I)
    cloud(c,'M14 -59 Q69 -82 100 -44 Q110 -17 46 -21 Q26 -20 14 -59Z',M)
    cloud(c,'M105 -7 Q79 15 57 17 Q69 88 105 -7Z',M)
    cloud(c,'M10 45 L52 103 Q22 115 10 108Z',M)
    for(let j=0;j<3;j++)dot(c,37+j*12,-49+8*j,4,P)
    for(let j=0;j<3;j++)dot(c,70+6*j,28-7*j,3.3,P)
   })
  }
  fade(c,1-open,()=>sprig(c,-3,-93,0,1.05))
 })
}
const earMap=F=>{
 const q=go(F,4858,4889),y=641-503*q
 return {F,pose:'sniff',pivot:'nose',scale:1.028,angle:.173,x:874,y:y+185}
}
function seeds(c,F,m,geom){
 const [x,y]=m.heart
 const [rx,ry,rw,rh]=m.clip
 if(F>=4593&&F<4650){
  for(let j=0;j<9;j++){
    const t=go(F,4603+Math.abs(4-j),4619+Math.abs(4-j))
    const [fixedX,v0]=m.seeds[j],v=v0+18*pulse(F,4613+j*2,4621+j*2,4632+j*2),u=F<4613?fixedX:(geom?.edges?.[j]?.x??fixedX),a=mix(x-66+13*j,u,t),b=mix(y+34-10*j,v,t)-110*Math.sin(pi*t)
    if(F>=4613&&t>.69)line(c,a,b+16,a,b+42*t,BLUE,2)
    dot(c,a,b,7.2*out(F,4593+j,4607+j)+2*t,t<.33?M:BLUE)
  }
  if(F>=4613)line(c,rx+48,ry+rh-56,rx+rw-48,ry+rh-56,BLUE,2)
 }
 if(F>=4808&&F<4833)kernel(c,F,x,y)
}
function kernel(c,F,x=949,y=381){
  const settle=go(F,4833,4857)
  for(let j=0;j<12;j++){
    const k=go(F,4808+j*.91,4837+j*.87)
    const xx=mix(x+56*Math.sin(j*3),143+(1314/11)*j,k)
    const yy=mix(y-23*Math.cos(j*2.5),181,k)-89*Math.sin(pi*k)
    const alive=1-go(F,4840+j*.3,4855+j*.25)
    dot(c,xx,yy,(4.5+3.4*k)*alive,BLUE)
  }
}
// L045 exists nine frames before C22. The same renderer owns both sides.
export function transcript(c,f){
 const {F}=f
 if(F>=4833)return ears(c,f)
 const win=paper(F),[x,y,w,h]=win,m=messageAt(F)
 if(F>=4464)page(c,I,null)
 const reveal=go(F,4447,4493),off=go(F,4785,4846)
 let info={}
 if(reveal>0&&off<1){
   const tx=935+526*(1-reveal)+705*off+28*go(F,4654,4682)
   info=stage(c,f,'A01',tx,69-15*go(F,4668,4732),1400)
 }
 const meta=ledger(c,F,win)
 leafBody(c,F,win)
 if(F<4650)clip(c,...win,()=>egg(c,F,m))
 else clip(c,...win,()=>globe(c,F,m))
 const plate=F>=4613&&F<4650?{type:[x+w/2,y+240,w-84,150]}:null
 return {...meta,ink:I,window:win,sill:y,message:m,plate,protect:cropped(info,x+w,0,1600-x-w,900),
  objects(c,f,geom){clip(c,...win,()=>seeds(c,F,m,geom))}}
}
function mounted(c,F){
 const win=paper(F),[x,y,w,h]=win
 page(c,I,null)
 const stats=ledger(c,F,win)
 rect(c,x,y,w,h,P)
 line(c,x,y-8,x+w,y-8,M,3);line(c,x,y+h+8,x+w,y+h+8,M,3)
 return stats
}
function ears(c,f){
 const {F}=f,win=paper(F),[x,y,w,h]=win,m=messageAt(F)
 const meta=mounted(c,F),t=go(F,4833,4858),a=go(F,4867,4890)
 const layout={...meta,window:win,sill:y,ink:I,message:m,
  plate:{type:[x+w/2,y+.575*h,w-86,Math.min(168,.294*h)]}}
 clip(c,...win,()=>{
   const notch=110+54*a
   path(c,[[x,y],[x+w,y],[x+w,y+notch],[x,y+notch+69*a]],M)
   screen(c,x+29,y+h-109,295,91,BLUE)
   if(F<4860)kernel(c,F)
   if(F>=4858&&f.art.cat){
      const opt=earMap(F),ears=f.art.cat(null,opt),cy=opt.y-185,border=ears.earBox[1]+78
      const reveal=()=>clip(c,...win,()=>clip(c,757,cy-37,412,border-cy+37,()=>{
        const e=new Path2D(ears.headD)
        c.fillStyle=F<4877?P:I;c.fill(e)
        if(F<4877){c.strokeStyle=P;c.lineWidth=10;c.stroke(e);c.strokeStyle=BLUE;c.lineWidth=3.5;c.stroke(e)}
        else f.art.cat(c,{...opt,layer:'head'})
      }))
      if(F<4877)layout.objects=reveal;else {reveal();m.nose=ears.points.nose}
   }
 })
 return layout
}
export function windowCat(F,f){
  const rise=go(F,4982,5053),near=go(F,4890,4912),drop=go(F,4993,5052)
  const sniff=pulse(F,4911,4936,4968)
 const opt={F,pivot:'nose',x:874-67*near-47*sniff+38*rise-33*pulse(F,5002,5024,5050),y:323+16*near-192*rise+26*sniff,scale:1.028-.164*rise,angle:.173-.18*rise-.055*sniff,pose:'sniff',tailDrop:drop,head:2.3*sniff}
  if(F<5052)return opt
  return {...opt,pivot:'bands',x:1123+56*go(F,5052,5098),y:355-302*go(F,5052,5100),scale:1.63,angle:-.074,tailDrop:1}
}
function encounter(c,f){
 const {F}=f,p=windowCat(F,f),win=paper(F),m=messageAt(F),[x,y,w,h]=win
 const meta=mounted(c,F),contract=go(F,5089,5121)
 clip(c,...win,()=>{
   const rise=go(F,4890,4910),t=1-contract
   path(c,[[x,y],[x+w,y],[x+w,y+mix(164,101,rise)*t],[x,y+mix(233,269,rise)*t]],M)
   if(F<4965||F>=5052)screen(c,x+29,y+h-109,295,91,BLUE)
   if(F<4965){
     const u=813-49*go(F,4890,4950)-42*pulse(F,4911,4936,4968),v=593-85*go(F,4890,4950)-52*pulse(F,4911,4936,4968)
     f.shared.pointer(c,u,v,1.04,I,.117,2)
   }
 })
 const info=F<5100?f.art.cat(null,p):null
 const start=go(F,4986,5106)
 const point=[1499-171*start-126*go(F,5074,5106)+456*go(F,5106,5126),815-682*start+62*pulse(F,5021,5050,5085)+y-133]
 const hand={x:point[0],y:point[1],F,press:go(F,5106,5112),scale:.87,angle:1.04+.11*start}
 if(info)m.nose=info.points.nose
 const center=Math.min(y+h*.62,537)
 return {...meta,window:win,message:m,sill:y,ink:I,tail:info?.points||{},finger:point,
   plate:{type:[x+530,center,956,149]},protect:cropped(info,...win),cat:info?{opt:p,bounds:info.bounds}:null,
   objects(){
      clip(c,...win,()=>{
        if(info){
          const peek=go(F,4889,4907)
          clip(c,x,y,w,142+peek*(h-142),()=>f.art.cat(c,p))
        }
        if(F>=4980&&F<=5126)save(c,()=>f.art.finger(c,hand))
      })
   }}
}
export function interior(c,f){
 const {F,shared}=f
 if(F<5112)return encounter(c,f)
 if(F>=5333)return desk(c,f)
 const win=paper(F),[x,y,w,h]=win,m=messageAt(F)
 const meta=mounted(c,F),q=go(F,5112,5209),z=1.14+.029*go(F,5112,5269)
 const info=clip(c,...win,()=>{
    if(F<5271){
      const px=1216-39*q,py=309-95*q
      shared.pointer(c,px,py,1.01,P,-.08)
      const seen=go(F,5112,5140),wind=go(F,5156,5232)
      const hero=stage(c,f,'K02',331+34*seen-497*z+18*wind,400-444*z-7*wind,1672*z,{draftWind:true})
      // A receding stack of panes closes on the last untouched piece of sky.
      const tuck=go(F,5232,5271)
      for(let j=0;j<3;j++){
        const t=go(F,5131+22*j,5230+18*j)
        if(t===0||t===1)continue
        const e=Math.sin(pi*t),dx=(x+w*.32-26*j)*t
        fade(c,.62*e,()=>{
          const sx=x+26+dx,top=y+h*.80+14*j
          curve(c,sx,sx+293+94*t,u=>top+7*Math.sin((u-sx)*.021-.087*F+.74*j),j===1?M:BLUE,j===1?4:2)
          dot(c,sx+293+94*t,top,4.7,BLUE)
        })
      }
      if(tuck>0){
        const slip=mix(x-58,x+514,tuck)
        path(c,[[x,y],[slip,y],[slip-51,y+h],[x,y+h]],P)
        line(c,slip,y,slip-51,y+h,M,8*Math.sin(pi*tuck))
      }
      return hero
    }
    if(F>=5311)return desk(c,f)
 })
 if(F<5271)corners(c,x-9,y-9,w+18,h+18,M,41,3)
 if(F>=5311)return {...info,lyric:deskLine(F),window:win,ink:I}
 const result={...meta,message:m,ink:I,protect:cropped(info,...win),window:win,sill:y,plate:{type:[x+w/2,y+.5*h,w-83,160]}}
 if(F<=5126){
   const point=[1202+456*go(F,5106,5126),y]
   result.finger=point
   result.objects=()=>clip(c,...win,()=>f.art.finger(c,{x:point[0],y:point[1],F,press:1,scale:.87,angle:1.15}))
 }
 return result
}
