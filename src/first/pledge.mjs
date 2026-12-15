import {I,P,M,R,D,BLUE,pi,clamp,mix,go,out,pulse,ring,save,at,clip,fade,rect,page,dot,line,text,path,curve,cropped,stage,voice} from './kit.mjs'

import {liftAt,crease,tidePrint,yes,catchInk} from './vow.mjs'
import {travel} from '../rhythm/travel.mjs'
import {key,attack,spring} from '../rhythm/time.mjs'
// Screen space first. Each nib actually touches its own upper corner;
// the invitation and both sides of the hull share the same hinge.
export function hull(F){
 const {lift,k,lean,heave,l:lPress,r:rPress}=liftAt(F)
 const open=out(F,5446,5487),turn=go(F,5479,5514)
 const y=635-201*lift
 const m=760,top=428+2.55*Math.sin((F-5468)*.048)+heave,deck=top+149-19*turn
 const tipL=[229+31*lean,top-57+36*lean+13*lPress],tipR=[1394+27*lean,top-71-38*lean+13*rPress]
 const translate=([x,h])=>[800+k*(x-800),y+k*(h-434)]
 const brow=[756-123*turn+24*lean,top-286-36*open-16*lPress]
 const spine=[m,top]
 const wingL=[450,top-33+18*lean],wingR=[1145,top-40-19*lean]
 const valley=[814,top-139],cap=[927,top-228-32*turn]
 const l=[tipL,spine,[m,deck],[355+22*lean,deck-28+22*lean]],r=[spine,tipR,[1296+23*lean,deck-43-27*lean],[m,deck]]
 return {lift,y,k,top,turn,open,deck,m,lean,lPress,rPress,translate,spine,brow,wingL,wingR,valley,cap,l,r,
  left:translate(tipL),right:translate(tipR),faces:[l.map(translate),r.map(translate)]}
}
export function nibPlan(F){
  const g=hull(F),tap=attack(F,5383,19,29)
  const atL=travel(F,5305,5357,.38,.49),atR=travel(F,5310,5362,.36,.46)
  const up=go(F,5407,5419),delay=go(F,5421,5453)
  const touch=go(F,5440,5453)
  const settleL=pulse(F,5462,5518,5570),settleR=pulse(F,5490,5549,5602)
  const nodL=pulse(F,5588,5637,5691),nodR=pulse(F,5618,5664,5718)
  const [lx,ly]=g.left,[rx,ry]=g.right
  const hover=1-go(F,5361,5417)
  const lPull=9*pulse(F,5576,5609,5637)
  const rPull=9*pulse(F,5608,5639,5664)
  const L={F,x:lx-706*(1-atL)-44*hover+8*settleL,y:ly-161*(1-atL)-36*hover+15*tap-7+7*settleL+7*nodL-lPull+7*g.lPress,
    angle:.009-.06*hover+.041*tap+.05*g.lift+.042*nodL+.072*g.lean-.035*lPull/26,scale:1.012}
  const R={F,x:rx+688*(1-atR)+64*hover+27*(1-touch)*up,y:ry-125*(1-atR)-65*hover-9-35*up*(1-delay)+8*settleR+9*nodR-rPull+9*g.rPress,
    angle:.042*hover-.064*g.lift-.048*nodR+.068*g.lean+.035*rPull/26,scale:1.012}
  return {left:L,right:R}
}
const project=(x,y,a,u,v)=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)]
function bounds(x,y,a,run){
  const [u,v,w,h]=run.box
  const q=[[u,v],[u+w,v],[u+w,v+h],[u,v+h]].map(([j,k])=>project(x,y,a,j,k))
  const xs=q.map(([x])=>x),ys=q.map(([,y])=>y)
  return [Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)]
}
function invitation(c,f,g,story){
  const {F,shown,en}=f
  const [left,right]=en.lineBreaks.invitation
  const a=shown.slice(0,left.length)
  const b=shown.slice(left.length).trimStart().replace(/\?$/,'')
  const [x,y,u,v]=[350+.7*31*g.lean,g.top+46+23*g.lean,808,g.top+38-4*g.lean]
  const tl=.077-.052*g.lean,tr=-.096-.047*g.lean
  if(a)at(c,x,y,tl,1,()=>{
    const m=voice(c,f,left,a,0,0,'user',52,591,-1.35,P,381)
    story.push(bounds(x,y,tl,m))
  })
  if(b)return at(c,u,v,tr,1,()=>{
    const body=right.slice(0,-1)
    const sz=Math.min(54,54*470/f.measure(right,54,'user',590,-1.2))
    const m=voice(c,f,body,b,0,0,'user',sz,590,-1.2,I)
    story.push(bounds(u,v,tr,m))
    if(!shown.endsWith('?'))return null
    // Keep the hook. The dot is an independent piece of ink which dips
    // toward the shoreline. No second dot remains in the printed glyph.
    const w=f.measure('?',sz,'user',590,-1.2),l=m.end+1
    const reach=go(F,5511,5534),cx=l+w/2
    const h=clip(c,l-1,-sz,2+w,.775*sz,()=>voice(c,f,'?','?',l,0,'user',sz,590,-1.2,I))
    const cy=-4+43*reach+14*spring(F,5530,26,17)+6*spring(F,5638,34,20)
    if(reach>0)line(c,cx,-1,cx,cy-4,I,1.7)
    dot(c,cx,cy,5.2,I)
    story.push(bounds(u,v,tr,{box:[l,-sz*.75,w,sz*.75+cy+6]}))
    return project(u,v,tr,cx,cy)
  })
}
function spread(c,f,g,story){
  const {F}=f
  const {k,y,spine,brow,wingL,wingR,valley,cap,l,r}=g
  if(F<5329)return null
  return at(c,800,y,0,k*travel(F,5328,5364,.19,.58),()=>{
    c.translate(-800,-434)
    const sails=[wingL,brow,valley,cap,wingR,spine]
    path(c,sails,P);path(c,[...sails,wingL],I,5.5)
    path(c,[brow,spine,wingL],I)
    path(c,[[brow[0]+12,brow[1]+33],[g.m-6,g.top-4],[489,g.top-41]],P)
    path(c,[valley,cap,spine],BLUE);path(c,[cap,wingR,spine],M)
    line(c,810,g.top-137,...spine,I,4)
    path(c,l,I);path(c,r,M);path(c,[...r,spine],I,5)
    const question=F>=5446&&F<5759?invitation(c,f,g,story):null
    line(c,g.m,g.top+9,g.m,g.deck-7,P,2)
    return question
  })
}
export function deskLine(F){
 if(F<5723){
   const t=travel(F,5311,5343,.3,.47)
   return {x:800-352*t,y:481+290*t,px:84,anchor:.5,width:721,ink:I}
 }
 const u=go(F,5721,5798),p=go(F,5956,5998)
 return {x:mix(800-590*u,800,p),y:mix(812-552*u,216,p),anchor:.5*(1-u+p),px:83-14*u+32*p,width:644+400*p,ink:P}
}
export function desk(c,f){
 const {F,art}=f,g=hull(F),n=nibPlan(F),story=[],protect=[]
 page(c,P,null)
 const question=spread(c,f,g,story)
 tidePrint(c,F,g)
 crease(c,F,g)
 // Five frames separate the edges of the sheets. Neither owner draws the
 // final stroke; each pen holds its own end of the conversation instead.
 for(const key of ['left','right']){
   const info=save(c,()=>art.nib(c,key,n[key]))
   protect.push(...cropped(info))
 }
 return {ink:I,lyric:deskLine(F),tips:[[n.left.x,n.left.y],[n.right.x,n.right.y]],hull:g.faces,question,
   story,protect:[...protect,...story],joint:0}
}
export function answerLine(F){
 const p=go(F,5940,5997),r=key(F,[[5770,0],[5783,.08],[5802,.664],[5816,.722,'drift'],[5828,1]])
 return [mix(220,468,p),mix(574,526,p),mix(220+480*r,1132,p),4+10*p]
}
function reply(c,f){
 const {F}=f,prev=F<5798?desk(c,f):{}
 const sweep=go(F,5721,5798),ebb=go(F,5940,5997),face=yes(F)
 const [u,y,v,sw]=answerLine(F)
 const elevation=key(F,[[5720,995],[5740,608],[5778,110],[5798,-67]])
 const paper=x=>elevation+18-.063125*x
 const story=prev.story||[]
 const layout={...prev,story,lyric:deskLine(F),ink:P,flip:[paper(0),paper(1600)],protect:[]}
 save(c,()=>{
   path(c,[[0,paper(0)],[1600,paper(1600)],[1600,901],[0,901]],I)
   c.clip()
   page(c,I,null)
   // On this side of the page the portrait sits alone on solid ink. Fade
   // one complete exposure, including her irises, rather than each vector.
   const info=ebb<1?stage(c,f,'A01',730+266*(1-sweep)+94*ebb+face.x,face.y,face.w,face.opt):null
   if(ebb>0)fade(c,ebb,()=>rect(c,0,0,1600,900,I))
   layout.protect.push(...cropped(info))
   if(F<5797)line(c,0,paper(0)+2,1600,paper(1600)+2,M,5)
   if(F>=5800&&F<5964){
     const full=f.en.by.promise.en.slice(0,-1),shown=f.shown.replace(/\.$/,'')
     const run=fade(c,1-go(F,5942,5964),()=>voice(c,f,full,shown,220,509,'serif',112,610,0,M))
     story.push(run.box)
     if(F<5828)f.shared.caret(c,run.end+10,472,104,M)
     else{
       const nx=key(F,[[5828,0],[5843,.32,'start'],[5854,.42,'drop'],[5871,1],[5894,1]])
       const x=run.end+f.measure('.',112,'serif',610,0)*.5
       const dx=mix(x,v+19*ebb,nx),dy=mix(499,y,nx)-28*Math.sin(nx*pi)-16*spring(F,5871,22,11)*(1-go(F,5884,5894))
       const rad=mix(9,11,nx)
       layout.period=[dx,dy,rad]
     }
   }
   if(F>=5770){
     const lift=go(F,5894,5997),sep=19*lift
     layout.underline=[u,y,v,sw]
     catchInk(c,F,v+sep,y)
     line(c,u,y,v,y,M,sw)
     if(F>=5828&&F<5894)dot(c,...layout.period,M)
     if(F>=5894){
       const x=v+sep,r=11+3*lift
       dot(c,x,y,r,I)
       if(lift<.38)dot(c,x,y,r,M)
       if(lift>=.38)dot(c,x,y,r,M,3.5)
       layout.period=[x,y,r]
     }
   }
 })
 // Only visible story ink is protected. The part hidden by the turning
 // desk cannot cause a false collision with the word printed on its back.
 layout.story=story.flatMap(([x,y,w,h])=>{
   const edge=paper(x+w)
   return y<edge?[[x,y,w,Math.min(h,edge-y)]]:[]
 })
 if(F>=5800&&F<5964)layout.story=story
 layout.protect.push(...layout.story)
 return layout
}
function table(c,f){return f.F<5720?desk(c,f):reply(c,f)}
function count(c,f){return f.shared.seam(c,f)}
export const pledge={C26:table,C27:table,C28:reply,C29:count,C30:count}
