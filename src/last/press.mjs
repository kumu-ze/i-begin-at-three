// The back of the manuscript uses the same ruler, forms and ink as the front.
// Story text survives the clean render. The sung layer is always printed by B.
import {I,P,M,D,BLUE,save,clip,rect,text,stage,cropped} from '../first/kit.mjs'
export * from '../first/kit.mjs'
import {curve,go,line,fade,dot,pi} from '../first/kit.mjs'
import {onCurve} from '../integration/poem-geometry.mjs'
// Until the plate is clipped, all measurements are in 1600 × 900 logical units.
export function word(s,txt,x,y,z,mode='serif',weight=590,ls=0,ink=M,align='left',mark=true){
  const {c,f}=s
  return save(c,()=>{
    f.type.font(c,mode,z,weight,ls)
    c.textAlign=align;c.fillStyle=ink
    const m=c.measureText(txt)
    c.fillText(txt,x,y)
    if(mark)s.mark(x-m.actualBoundingBoxLeft,y-m.actualBoundingBoxAscent,m.actualBoundingBoxLeft+m.actualBoundingBoxRight,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)
    return m.width
  })
}
export function lettering(s,text,x,y,profile,z,mode='serif',weight=590,ls=0,ink=M,{prefix=text,sy=1,question=false,inkAt=null}={}){
  const {c,f}=s
  const slots=onCurve(text,x,y,profile,t=>f.measure(t,z,mode,weight,ls))
  let lo=2000,hi=-100,l=2000,r=-100
  for(const p of slots.slice(0,[...prefix].length)){
    if(p.glyph===' ')continue
    save(c,()=>{
      if(inkAt)c.globalAlpha*=inkAt(p.i)
      c.translate(p.x,p.y);c.rotate(p.angle);c.scale(1,Math.max(.0001,sy))
      if(question&&p.glyph==='?'){c.rect(-z,-1.25*z,2*z,1.051*z);c.clip()}
      const w=word(s,p.glyph,0,0,z,mode,weight,0,ink,'center',false)*.5
      l=Math.min(l,p.x-w);r=Math.max(r,p.x+w)
      lo=Math.min(lo,p.y-z*sy*.82);hi=Math.max(hi,p.y+z*sy*.21)
    })
  }
  if(r>l)s.mark(l,lo,r-l,hi-lo)
  return slots
}
export function detail(s,key,opt,window){
  const {c,f}=s
  return s.keep(save(c,()=>f.art.detail(c,key,{F:f.F,...opt})),window)
}
export const edge=(a,b,F)=>Math.min(1,Math.max(0,(F-a)/(b-a)))
export function press(c,f){
  const {F,shared:q}=f, protect=[],story=[],layout={protect,story}
  const mark=(x,y,w,h)=>{if(c.globalAlpha>.04 && w>1 && h>1)story.push([x,y,w,h])}
  const keep=(res,window=[0,0,1600,900])=>{protect.push(...cropped(res,...window));return res}
  const art=(key,x,y,w,opts={},window)=>keep(stage(c,f,key,x,y,w,opts),window)
  const table=(zoom,gap,joint,pan,tilt,opt)=>keep(q.drawingTable(c,f,zoom,gap,joint,pan,tilt,opt))
  const label=(str,x,y,w,col=P,bg=I,size=23)=>{
    rect(c,x,y,w,42,col);text(c,str,x+w/2,y+21,size,bg)
    mark(x,y,w,42)
  }
  const finger=opt=>keep(save(c,()=>f.art.finger(c,{F,...opt})))
  return {c,f,F,q,protect,story,mark,keep,art,table,label,finger,layout}
}
// In both shots the right-hand endpoint is computed in the print bed. Neither
// slot may animate by itself. One stylus pulls, the other stays out of its way.
export function jointAt(f){
  const {F,shared:q}=f,wide=F>=7004&&F<7105
  const zoom=wide?q.go(F,7004,7047):0,drop=wide?q.go(F,7047,7105):0
  const x=752+34*zoom,y=441+31*zoom-14*Math.sin(pi*drop),w=818-395*zoom,joint=q.fillAt(F)
  const end=q.boatPoint(x,y,w,0,joint),undo=F>=11536
  if(wide)return {x,y,w,joint,end,arrow:[334+231*zoom,407+47*zoom-14*Math.sin(pi*drop),1.35-.62*zoom,-.24],pen:[end[0],end[1]-22+11*zoom]}
  if(!undo)return {x,y,w,joint,end,arrow:[334,407,1.35,-.24],pen:[end[0],end[1]-22]}
  if(F>=11685)return {x:-25,y:501,w:2550,joint:0,end:q.boatPoint(-25,501,2550,0,0),other:q.boatPoint(-25,501,2550,0,1),arrow:null,pen:null}
  const t=q.go(F,11549,11601),up=q.go(F,11673,11693)
  const [ex,ey]=end
  // Lift from the horizontal, then arc *around* the keel. This narrow route
  // uses the dark band between the underside of the boat and the print.
  const lift=q.go(F,11536,11549)
  const ax=q.mix(885,ex,t)+97*up+258*Math.sin(Math.PI*t),ay=q.mix(750-83*lift,ey,t)-14*Math.sin(Math.PI*t)-94*up
  return {x,y,w,joint,end,arrow:[ax,ay,1.26-.47*lift+.56*t,3.54-3.67*q.go(F,11543,11587)+.18*up],pen:[935,361]}
}
export function jointFrame(s){
  const {q,c,F,f,protect}=s, {x,y,w,joint,end,arrow,pen}=jointAt(f)
  rect(c,0,0,1600,900,I)
  q.paperboat(c,x,y,w,P,0,joint)
  // The caret touches the nib only in the first pass. It does not tug backward.
  q.caret(c,pen[0],pen[1],w*75/818,M)
  q.pointer(c,arrow[0],arrow[1],arrow[2],P,arrow[3],10)
  protect.push([arrow[0]-9,arrow[1]-7,79,106],[pen[0]-15,pen[1]-45,30,90],[x+.25*w,y-22,w*.16,56])
  if(F>=7005&&F<7105){
    const u=go(F,7005,7061),sw=go(F,7079,7105)
    for(let j=0;j<3;j++){
      const d=go(F,7005+j*6,7088+j*8),r=154+551*d
      fade(c,(1-sw)*Math.sin(pi*d)*(.83-j*.19),()=>{
        c.beginPath();c.ellipse(x,y+w*.204+28*d,r,16+36*d,0,0,2*pi)
        c.lineWidth=2.7-.52*j;c.strokeStyle=j?BLUE:M;c.stroke()
      })
    }
  }
  if(F>=6971&&F<7032)save(c,()=>{
    const t=(F-6971)/61
    c.globalAlpha*=.75*(1-t)**2
    c.beginPath();c.arc(...end,14+65*t,0,Math.PI*2);c.strokeStyle=M;c.lineWidth=4;c.stroke()
  })
}







// The initial draft and its recall both advance along this baseline.
// The composing measure is fixed at the left; the actual water is not.
export function draftSea(s,returning=false){
  const {F,c,f,layout}=s,p=f.pose,{x,y,len,txt,baseline,waterY}=p
  const lift=returning?go(F,9681,9708):0
  const head=returning?1-go(F,9681,9708):1
  fade(c,1-lift,()=>{
    fade(c,head,()=>word(s,f.en.echoes.draftLabel,x,259,26,'mono',530,1.4,M))
    if(!returning&&F<7723)fade(c,1-go(F,7715,7723),()=>dot(c,x-30,286,8.7,M))
    const far=x-30+1168*head
    line(c,x-30,286,far,286,'#315657',2);line(c,x-30,515,far,515,'#315657',2)
    line(c,x-30,286,x-30,515,M,7)
  })
  for(let i=2;i>=0;i--){
    const pad=7*i
    if(len>2*pad)fade(c,i?.31:.84,()=>curve(c,x+pad,x+len-pad,X=>waterY((X-x)/len)+i*(9-.5*i),M,i?1.5:3.5,4))
  }
  if(txt)lettering(s,txt,x,y,baseline,93,'serif',590,-2,M)
  layout.waterline=[x,x+len,waterY(0),waterY(1)]
  layout.caret=[p.caretX,y,93]
  s.q.caret(c,p.caretX,y,93,M)
}
