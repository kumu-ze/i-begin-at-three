import {I,P,M,R,D,BLUE,pi,clamp,mix,go,out,pulse,ring,save,at,clip,fade,rect,page,dot,line,text,path,curve,cropped,stage,voice} from './kit.mjs'

// Screen space first. Each nib actually touches its own upper corner;
// the invitation and both sides of the hull share the same hinge.
export function hull(F){
 const lift=go(F,5416,5448),open=out(F,5446,5487),turn=go(F,5479,5514)
 const k=.32+.68*lift,y=635-201*lift
 const m=760,top=428+2.55*Math.sin((F-5468)*.048),deck=top+149-19*turn
 const tipL=[229,top-57],tipR=[1394,top-71]
 const translate=([x,h])=>[800+k*(x-800),y+k*(h-434)]
 const brow=[756-123*turn,top-286-36*open]
 const spine=[m,top]
 const wingL=[450,top-33],wingR=[1145,top-40]
 const valley=[814,top-139],cap=[927,top-228-32*turn]
 const l=[tipL,spine,[m,deck],[355,deck-28]],r=[spine,tipR,[1296,deck-43],[m,deck]]
 return {lift,y,k,top,turn,open,deck,m,translate,spine,brow,wingL,wingR,valley,cap,l,r,
  left:translate(tipL),right:translate(tipR),faces:[l.map(translate),r.map(translate)]}
}
export function nibPlan(F){
  const g=hull(F),tap=pulse(F,5367,5388,5407)
  const atL=go(F,5312,5346),atR=go(F,5317,5351)
  const up=go(F,5407,5419),delay=go(F,5421,5453)
  const touch=go(F,5440,5453)
  const settleL=pulse(F,5505,5521,5547),settleR=pulse(F,5525,5543,5571)
  const nodL=pulse(F,5559,5574,5599),nodR=pulse(F,5606,5620,5647)
  const [lx,ly]=g.left,[rx,ry]=g.right
  const hover=1-go(F,5361,5417)
  const L={F,x:lx-706*(1-atL)-44*hover+8*settleL,y:ly-161*(1-atL)-36*hover+15*tap-7+7*settleL+7*nodL,
    angle:.009-.06*hover+.041*tap+.05*g.lift+.042*nodL+.012*ring(F-5446,22,21),scale:1.012}
  const R={F,x:rx+688*(1-atR)+64*hover+27*(1-touch)*up,y:ry-125*(1-atR)-65*hover-9-35*up*(1-delay)+8*settleR+9*nodR,
    angle:.042*hover-.064*g.lift-.048*nodR-.012*ring(F-5451,24,20),scale:1.012}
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
  const [x,y,u,v]=[350,g.top+46,808,g.top+38]
  const tl=.077,tr=-.096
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
    const cy=-4+43*reach
    if(reach>0)line(c,cx,-1,cx,cy-4,I,1.7)
    dot(c,cx,cy,5.2,I)
    story.push(bounds(u,v,tr,{box:[l,-sz*.75,w,sz*.75+cy+6]}))
    return project(u,v,tr,cx,cy)
  })
}
function spread(c,f,g,story){
  const {F}=f
  const {k,y,spine,brow,wingL,wingR,valley,cap,l,r}=g
  if(F<5325)return null
  return at(c,800,y,0,k*out(F,5324,5349),()=>{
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
   const t=go(F,5311,5333)
   return {x:800-352*t,y:481+290*t,px:84,anchor:.5,width:721,ink:I}
 }
 const u=go(F,5721,5798),p=go(F,5956,5998)
 return {x:mix(800-590*u,800,p),y:mix(812-552*u,216,p),anchor:.5*(1-u+p),px:83-14*u+32*p,width:644+400*p,ink:P}
}
export function desk(c,f){
 const {F,art}=f,g=hull(F),n=nibPlan(F),story=[],protect=[]
 page(c,P,null)
 const question=spread(c,f,g,story)
 if(F>=5474){
   const a=go(F,5474,5555)
   for(let j=0;j<4;j++){
     const y=g.top+178+j*12
     curve(c,800-350*a,800+350*a,x=>y+6*Math.sin((x-800)*.013-F*.09+j*.38),j===0?BLUE:j===1?M:I,j===0?3:1.25)
   }
 }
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
 const p=go(F,5940,5997),r=go(F,5770,5828)
 return [mix(220,468,p),mix(574,526,p),mix(220+480*r,1132,p),4+10*p]
}
function reply(c,f){
 const {F}=f,prev=F<5798?desk(c,f):{}
 const sweep=go(F,5721,5798),ebb=go(F,5940,5997)
 const [u,y,v,sw]=answerLine(F)
 const elevation=F===5723?691:691-758*sweep
 const paper=x=>elevation+18-.063125*x
 const story=prev.story||[]
 const layout={...prev,story,lyric:deskLine(F),ink:P,flip:[paper(0),paper(1600)],protect:[]}
 save(c,()=>{
   path(c,[[0,paper(0)],[1600,paper(1600)],[1600,901],[0,901]],I)
   c.clip()
   page(c,I,null)
   const info=fade(c,1-ebb,()=>stage(c,f,'A01',730+266*(1-sweep)+94*ebb,13,1477))
   layout.protect.push(...cropped(info))
   if(F<5797)line(c,0,paper(0)+2,1600,paper(1600)+2,M,5)
   if(F>=5800&&F<5964){
     const full=f.en.by.promise.en.slice(0,-1),shown=f.shown.replace(/\.$/,'')
     const run=voice(c,f,full,shown,220,509,'serif',112,610,0,M)
     story.push(run.box)
     if(F<5828)f.shared.caret(c,run.end+10,472,104,M)
     else{
       const nx=go(F,5828,5894)
       const x=run.end+f.measure('.',112,'serif',610,0)*.5
       const dx=mix(x,v+19*ebb,nx),dy=mix(499,y,nx)-13*Math.sin(nx*pi)
       const rad=mix(9,11,nx)
       layout.period=[dx,dy,rad]
     }
   }
   if(F>=5770){
     const lift=go(F,5894,5997),sep=19*lift
     layout.underline=[u,y,v,sw]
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
function table(c,f){return f.F<5723?desk(c,f):reply(c,f)}
function count(c,f){return f.shared.seam(c,f)}
export const pledge={C26:table,C27:table,C28:reply,C29:count,C30:count}
