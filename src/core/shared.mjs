import {travel} from '../rhythm/travel.mjs'
import {place} from './fonts.mjs'
// One print bed for all 79 actions. Logical units are always 1600 × 900,
// including recordings rendered at a different pixel density. All times below
// are integer *file* frames, without an added first frame or time correction.
export const I='#0B1B21',M='#5CE4BE',P='#FFEDD4',R='#F04338',D='#132D35',BLUE='#277F76'
export const W=1600,H=900,FPS=60,total=12740,SEED=0xC04D3A11
export const colors=Object.freeze({YOU:P,ME:M,DRAFT:M,SYS:P,ink:I,paper:P,mint:M,red:R})
export const strikes=Object.freeze([8878,8933,8988,9044,9099,9155,9210,9265,9321,9376,9432,9487,9542])
export const six=Object.freeze([9542,9570,9598,9625,9653,9681,9708])
export const beat=F=>(F/60-.2608)*130/60
export const musicClock=Object.freeze({fps:60,total,bpm:130,first:.2608,split:6219,strikes,six})
export function rand(tag,index=0){
  let h=(SEED^(index|0))>>>0
  for(const c of String(tag))h=Math.imul(h^c.charCodeAt(0),16777619)
  h=Math.imul(h^(h>>>16),0x7feb352d)
  h=Math.imul(h^(h>>>15),0x846ca68b)
  return ((h^(h>>>16))>>>0)/4294967296
}
export const clamp=x=>Math.max(0,Math.min(1,x))
export const ease=x=>(x=clamp(x),x*x*(3-2*x))
export const mix=(a,b,t)=>a+(b-a)*t
export const go=(F,a,b)=>ease((F-a)/(b-a))
const out=x=>1-(1-clamp(x))**4
function state(c,fn){c.save();c.beginPath();try{return fn()}finally{c.restore();c.beginPath()}}
function stroke(c,path,ink,weight=2){
  c.beginPath();c.moveTo(...path[0])
  for(let i=1;i<path.length;i++)c.lineTo(...path[i])
  c.lineWidth=weight;c.strokeStyle=ink;c.stroke()
}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function circle(c,x,y,r,color,ring=0){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2)
  if(ring){c.strokeStyle=color;c.lineWidth=ring;c.stroke()}else{c.fillStyle=color;c.fill()}
}
function letter(c,full,anchor,baseline,px,mode,weight,ls,color=I,align=0,max=0){
  let loc=place(c,{full,anchor,baseline,px,mode,weight,ls,align})
  if(max&&loc.width>max)loc=place(c,{full,anchor,baseline,px:px*(max-2)/loc.width,mode,weight,ls,align})
  c.fillStyle=color;c.fillText(full,loc.left,baseline)
  return [loc.ink[0],loc.ink[1],loc.ink[2]-loc.ink[0],loc.ink[3]-loc.ink[1]]
}
const fast=(F,a,b)=>1-(1-clamp((F-a)/(b-a)))**3
export function ticks(c,ink=M){
  state(c,()=>{for(const x of [56,1544])for(const y of [51,849]){
    rect(c,x-9,y-.8,18,1.6,ink);rect(c,x-.8,y-9,1.6,18,ink)
  }})
}
// Ink is placed from the inboard notch to the right edge. The *same* endpoint
// is read in reverse by YOU; it is never an independent moving dot.
export function boatPoint(x,y,w,turn=0,joint=0){
  const u=clamp(joint),dx=(90+40*u)*w/340,dy=(4-4*u)*w/340
  return [x+dx*Math.cos(turn)-dy*Math.sin(turn),y+dx*Math.sin(turn)+dy*Math.cos(turn)]
}
// The nib and its later undo both cross one real section of line.
export const fillAt=F=>(.28*go(F,6907,6920)+.45*go(F,6931,6941)+.27*go(F,6959,6971))*
  (1-.53*go(F,11608,11623)-.47*go(F,11635,11665))
export function paperboat(c,x,y,w,col=P,turn=0,joint=0){
  state(c,()=>{
    c.translate(x,y);c.rotate(turn);c.scale(w/340,w/340)
    c.lineJoin='miter';c.miterLimit=5;c.lineCap='butt'
    stroke(c,[[90,4],[-8,14],[-165,-5],[-94,62],[92,62],[165,-5],[130,0]],col,7)
    stroke(c,[[-116,1],[-25,-91],[18,-27],[43,-47],[77,5]],col,7)
    stroke(c,[[-25,-91],[-8,14]],col,7)
    const u=clamp(joint)
    if(u>0){
      // Slight dark keyline on paper only; never a line in an open gap.
      if(col===I)stroke(c,[[90,4],[90+40*u,4-4*u]],BLUE,11)
      stroke(c,[[90,4],[90+40*u,4-4*u]],M,8)
    }
  })
  return boatPoint(x,y,w,turn,joint)
}
export function pointer(c,x,y,k=1,color=P,angle=0,outline=6){
  state(c,()=>{
    c.translate(x,y);c.rotate(angle);c.scale(k,k)
    c.lineJoin='round';c.lineWidth=outline;c.strokeStyle=I;c.fillStyle=color
    c.beginPath();c.moveTo(0,0)
    for(const a of [[6,54],[17,40],[29,65],[39,60],[27,36],[44,35]])c.lineTo(...a)
    c.closePath();c.stroke();c.fill()
  })
}
export function caret(c,x,y,h,color=M,visible=true){
  if(!visible)return
  state(c,()=>{
    const k=clamp(h/50)*.5+.5
    rect(c,x-2*k,y-h/2,4*k,h,color)
    for(const v of [-1,1])rect(c,x-11*k,y+v*h/2-2*k,22*k,4*k,color)
  })
}
export function numeral(c,num,x,y,w,col=P,sw=27,progress=1,gap=133){
  const parts=num===3?[.79,.64,1]:num===2?[.8,1]:[1]
  state(c,()=>parts.forEach((v,i)=>{
    const width=w*v
    rect(c,x-width/2,y+(i-(num-1)/2)*gap-sw/2,width*out(progress*1.55-.24*i),sw,col)
  }))
}
// Same die and file on both impressions. The file has no memory of the promise.
// At the second opening the lyric owns the empty right column until F6470.
export function summary(c,f,start=f.shot.a){
  const F=f.F,opening=start<6219,story=[]
  const w=mix(6,1240,opening?fast(F,start,start+21):travel(F,start,start+30,.18,.32)),x=800-w/2
  const summary=[x,205,w,439],t=f.en.echoes
  state(c,()=>{
    rect(c,0,0,W,H,I)
    c.beginPath();c.rect(...summary);c.clip()
    rect(c,180,205,1240,439,P);rect(c,180,205,1240,78,M)
    story.push(letter(c,t.summaryLabel,239,255,28,'mono',520,0))
    if(!opening){
      // Three sounds before the cut. Silence consumes them from the left,
      // one by one, while the old task remains perfectly legible.
      const t=(F-6453)*.098
      for(let j=0;j<3;j++){
        const onset=[6439,6467,6495][j],cut=[6495,6522,6550][j]
        const rise=go(F,onset-7,onset+2),tail=go(F,cut-6,cut+9)
        const left=mix(243,645,tail),right=mix(244,645,rise)
        if(right-left<2)continue
        const press=(1-go(F,onset,onset+20))+go(F,cut-14,cut)*(1-tail)
        const Y=X=>336+25*j+(6+4*j+10*press)*(1-tail)*Math.sin(X*.021-t-j*.6)
        const pts=[],back=[]
        for(let X=left;X<right;X+=4){
          const u=(X-left)/(right-left)
          pts.push([X,Y(X)])
          back.push([X,Y(X)+(4+6*press)*Math.sin(Math.PI*u)])
        }
        stroke(c,[...pts,[right,Y(right)],...back.reverse()],j===1?BLUE:I)
        c.fillStyle=j===1?BLUE:I;c.fill()
        circle(c,left,Y(left),5.3,BLUE)
      }
      const focus=go(F,6495,6587)
      if(focus>0)state(c,()=>{
        for(let j=0;j<3;j++){
          const p=fast(F,[6495,6522,6550][j],[6540,6570,6597][j])
          if(!p||p===1)continue
          c.globalAlpha=Math.sin(Math.PI*p)*.81
          circle(c,582.3,532.06,16+123*(1-p),BLUE,j===2?5.4:2.8)
        }
      })
    }
    const recoil=opening?0:[6495,6522,6550].reduce((u,a,j)=>{
      const t=Math.max(0,F-a)
      return u+(j===1?-.8:1)*Math.sin(t*.21)*Math.exp(-t/11)
    },0)
    paperboat(c,469-3*recoil,530-12*recoil,350.2,I,.052*recoil)
    rect(c,698.75,325,2.5,275,I)
    if(opening||F>=6470){
      story.push(letter(c,t.summaryFile,771,390,40,'mono',520,0))
      story.push(letter(c,t.summary,766,500,55,'serif',590,-1,I,0,610))
      rect(c,770,543,498,2,BLUE);caret(c,1287,535,52,BLUE)
    }
  })
  return {summary,protect:[[296,430,349,170]],story}
}
export function tableGeometry(f,zoom=1,gap=1,draw=0,pan=0,tilt=0,opt={}){
  const l=opt.gapL??gap,r=opt.gapR??gap
  const drift=Math.sin(f.F*.035)*1.8
  const left=[681-l*88,650-l*87+drift*clamp(l)]
  const right=[894+r*96,650-r*95-drift*clamp(r)]
  const w=213*340/330,boat=[787.5,650+5*w/340]
  const project=([x,y])=>[800+pan+zoom*(Math.cos(tilt)*(x-787)-Math.sin(tilt)*(y-647)),610+zoom*(Math.sin(tilt)*(x-787)+Math.cos(tilt)*(y-647))]
  const [x,y]=project(boat)
  return {left,right,w,boat,world:{x,y,w:w*zoom,turn:tilt,joint:draw,left:project(left),right:project(right),point:boatPoint(x,y,w*zoom,tilt,draw)},
    aL:opt.angleL??(.02-.085*l),aR:opt.angleR??(-.02+.085*r)}
}
export function drawingTable(c,f,zoom=1,gap=1,draw=0,pan=0,tilt=0,opt={}){
  const g=tableGeometry(f,zoom,gap,draw,pan,tilt,opt)
  const protect=[]
  state(c,()=>{
    if(opt.base!==false)rect(c,0,0,W,H,P)
    c.translate(800+pan,610);c.rotate(tilt);c.scale(zoom,zoom);c.translate(-787,-647)
    paperboat(c,...g.boat,g.w,I,0,draw)
    for(const [key,tip,angle] of [['left',g.left,g.aL],['right',g.right,g.aR]]){
      const [x,y]=tip
      const info=state(c,()=>f.art.nib(c,key,{x,y,angle,F:f.F,scale:1}))
      if(Array.isArray(info?.protect))protect.push(...info.protect)
    }
  })
  return {...g.world,protect}
}
// Leave the real word-space alone: it carries the A on the reverse.
// Each centre flies out of the measured original, landing in a distinct leaf.
// No inter-glyph slide until the two strokes have made room for it.
export function promise(c,f){
  const F=f.F,v=go(F,6220,6246),slide=go(F,6226,6247)
  const y=358+298*v,z=87+28*slide,txt=f.en.echoes.promise
  return state(c,()=>{
    if(slide>0)rect(c,0,Math.min(492,y-94-16*slide),1600,117+125*slide,I)
    if(!slide)return [letter(c,txt,800,y,z,'serif',571,0,M,.5)]
    const loc=place(c,{full:txt,anchor:800,align:.5,baseline:y,mode:'serif',px:z,weight:571})
    const points=[],glyph=f.en.foldPanels,open=go(F,6226,6246)
    for(let i=0;i<glyph.length;i++){
      if(glyph[i]===' ')continue
      const w=c.measureText(glyph[i]).width
      const x=loc.left+c.measureText(glyph.slice(0,i+1).join('')).width-w*.5
      points.push(letter(c,glyph[i],mix(x,80+i*160,open),y,z,'serif',571,0,M,.5))
    }
    return points
  })
}
// Paper under pressure: the first count loads the line, the second one
// breaks the reflection. No complete third line is exposed here.
function chargeBar(c,F,i,y,opacity){
  const start=i?6108:5998
  if(F<start||F>=6246)return
  const land=i?[6132]:[6020]
  const dir=i?-1:1
  const feed=go(F,start,land[0]),end=(1-go(F,6200,6238))*opacity
  if(end<=0||feed<=0)return
  state(c,()=>{
    c.globalAlpha*=end
    for(let j=0;j<land.length;j++){
      const age=F-land[j]
      if(age<-5||age>=65)continue
      const t=fast(age,-5,65),r=go(age,-5,2)*(1-go(age,6,65)),q=fast(age,-5,29)
      const dx=266+189*j,xx=468+dx,dy=dir*r
      // Each packet is a piece of the next sheet, still tied to one wire.
      for(const side of [-1,1]){
        const m=xx+side*(147+197*q),a=i?1.1:1
        const h=dy*57*a
        const l=[[xx,y],[m,y+h],[m-side*(59+39*j),y+h*.38]]
        state(c,()=>{
          c.globalAlpha*=r
          c.beginPath();c.moveTo(...l[0]);c.lineTo(...l[1]);c.lineTo(...l[2]);c.closePath()
          c.fillStyle=i?M:BLUE;c.fill()
          stroke(c,[[xx,y+dir*13],[m,y+h+dir*21]],i?P:M,2.25)

        })
      }
    }
  })
}
// A spoken count excites the line that holds it. The two packets travel
// towards their open ends and break into reflections. During the fold both
// packets drain into the centre, leaving no completed third stroke.
function countWave(c,F,i,y,fadeOut){
  const age=F-(i?6108:5998)
  const run=go(age,2,79)
  if(age<0||fadeOut>=1)return
  const take=go(F,6196,6244),pull=go(F,6217,6246)
  const x0=mix(477,1148,run),x=mix(x0,800,take)
  const scale=go(age,2,22)*(1-fadeOut)
  const Y=mix(y+40,502+42*i,pull)
  const a=mix(1.04,.21,go(age,50,82))+.68*pull
  state(c,()=>{
    c.globalAlpha*=scale
    for(let j=0;j<3;j++){
      const pts=[]
      for(let p=0;p<=128;p++){
        const X=467+5.375*p
        const z=(X-x)/(134+j*23)
        const d=27*Math.sin((X-x)*.027-i*.69-j*.45-(F-5998)*.034)*Math.exp(-z*z)
        pts.push([X,Y+(1-pull)*j*9+(1-j*.24)*a*d*Math.sin(p/128*Math.PI)**.36])
      }
      stroke(c,pts,j?BLUE:M,j?1.6:3.8)
    }
    if(run<1){
      const xx=x,yy=y-3
      circle(c,xx,yy,11,M);circle(c,xx,yy,6,I)
      rect(c,xx-46,yy-2,38,4,M)
    }
    const hit=go(age,67,100)
    if(hit>0&&hit<1){
      c.globalAlpha*=Math.sin(Math.PI*hit)
      circle(c,1151,y,16+58*hit,M,2.7)
      circle(c,1151,y,27+86*hit,BLUE,1.7)
    }
  })
}
export function seam(c,f){
  const F=f.F,story=[],protect=[],a=go(F,5998,6030),b=go(F,6108,6142)
  // A two-frame exposure over the D/E handover. No restart of camera, text or ink.
  const breath=go(F,6196,6218),slide=go(F,6226,6247)
  const y1=mix(526,431,b)-13*breath,y2=573-12*breath,slot=go(F,6220,6229)*(1-go(F,6241,6247))
  const capacity=.18+.15*go(F,5998,6020)+.11*go(F,6038,6049)+
    .14*go(F,6108,6132)+.2*go(F,6149,6158)+.1*go(F,6180,6189)+.12*breath
  state(c,()=>{
    rect(c,0,0,W,H,I);c.lineCap='butt'
    if(slide>0)state(c,()=>{
      c.beginPath();c.rect(0,354-354*slide,1600,491*slide);c.clip()
      f.art.detail(c,'P01-gaze',{F,x:-7,y:-6,w:1628})
    })
    state(c,()=>{
      c.globalAlpha*=(1-slide)*(1-go(F,6224,6235))
      chargeBar(c,F,0,y1,1-slide)
      chargeBar(c,F,1,y2,1-slide)
      const sw=mix(14,19,a)
      rect(c,468,y1-sw/2,332-slot*223,sw,P)
      rect(c,800+slot*223,y1-sw/2,332-slot*223,sw,P)
      circle(c,1151,y1,14,M,3)
      if(F>=6108){
        const d=664*(.11+.29*go(F,6108,6116)+.60*go(F,6120,6132))
        rect(c,468,y2-9.5,d,19,P);circle(c,487+d,y2,14,M,3)
      }
      countWave(c,F,0,y1,slide)
      countWave(c,F,1,y2,slide)
      const id=f.card?.key
      if(id==='countOne'||id==='countTwo'){
        const s=f.en.displayCount[id].slice(0,-1)
        story.push(letter(c,s,453,(id==='countOne'?y1:y2)+25,70,'user',730,4,P,1))
      }
    })
    if(F>=6205&&F<6234)story.push(...promise(c,f))
    if(F>6231){
      // The first edges of all ten leaves are already present at handover.
      const transfers=[]
      for(let j=0;j<10;j++){
        const u=go(F,6230+Math.abs(j-4.5)*.56,6247)
        if(u===0)continue
        const x=j*160,dy=j%2?-15.5:15.5
        const lineY=475+146*go(F,6233,6247),top=lineY-145*u,base=lineY+145*u
        const a=dy*u
        c.beginPath();c.moveTo(x,top+a);c.lineTo(x+160,top-a);c.lineTo(x+160,base-a);c.lineTo(x,base+a);c.closePath()
        c.fillStyle=j%2?P:'#c0f1ce';c.fill()
        c.lineWidth=2.4;c.strokeStyle=I;c.stroke()
        const glyph=f.en.foldPanels[j]
        if(glyph!==' '&&F>=6234)transfers.push(()=>state(c,()=>{
          const v=go(F,6234,6246)
          const letterX=x+80
          const w=letterX-800
          const dx=w*(.61+.39*v)
          c.translate(800+dx,lineY-9*(1-v))
          c.transform(1,-a/174,0,1,0,0)
          // The outline remains legible where a moving glyph crosses paper.
          const loc=place(c,{full:glyph,anchor:0,baseline:31,px:111+21*v,mode:'serif',weight:590,ls:0,align:.5})
          c.fillStyle=F>=6237?I:M
          if(F<6244){c.lineWidth=6;c.strokeStyle=F>=6237?P:I;c.strokeText(glyph,loc.left,31)}
          c.fillText(glyph,loc.left,31)
        }))
      }
      transfers.forEach(fn=>fn())
    }
    const z=25-4*slide,txt=f.en.echoes.statusLabel
    story.push(letter(c,txt,90,819+29*slide,z,'mono',530,1.3,M))
    const x=90+c.measureText(txt).width+38,y=811+38*slide,w=1483-x
    rect(c,x,y-1.5,w,3,BLUE);rect(c,x,y-2.5,capacity*w,5,M);circle(c,x+capacity*w,y,7,M)
  })
  return {protect,story,a:5998,b:6247,bar:{y1,y2,slot,capacity}}
}
