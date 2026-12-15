import {I,P,M,BLUE,save,fade,at,go,mix,rect,curve,line,path} from './press.mjs'
import {anchor} from '../first/cargo.mjs'
import {openPage,tips,undertow,seamPose} from './undertow.mjs'
import {travel} from '../rhythm/travel.mjs'
import {key} from '../rhythm/time.mjs'

// C46–49. One continuous sheet, from the cut in the hull to the crest.
// Frame ranges overlap so changing the sung stamp never resets a gesture.
function pens(s){
  const {c,f,F}=s
  if(F>=9059)return
  const {d,y,angle,scale}=tips(F)
  s.layout.tips=[800-d,y,800+d,y]
  for(const [i,side] of ['left','right'].entries()){
    const sign=2*i-1
    const p=f.art.nib(c,side,{x:800+sign*d,y,F,scale,angle:sign*angle})
    if(F>8994&&F<9044)s.keep(p)
  }
}

// C49–51. Expose the first full breath by peeling back the engraved wave.
// The spar that survived the seam is the same height and location as the caret.
function wake(c,u,v,k,angle,alpha){
  if(alpha<=0)return
  fade(c,alpha,()=>at(c,u,v,angle,k,()=>{
    for(let j=0;j<4;j++){
      const reach=216-j*36
      c.beginPath()
      c.moveTo(-66-9*j,32+14*j)
      c.quadraticCurveTo(-135-30*j,43+6*j,-reach-90,80+16*j)
      c.quadraticCurveTo(-160-10*j,48+6*j,-66-9*j,36+17*j)
      c.fillStyle=j===0?P:M;c.fill()
    }
  }))
}
function skiff(s,caret){
  const {F,c,q}=s
  if(F<=9150||F>=9240)return
  const flying=travel(F,9150,9168),turn=travel(F,9183,9226,.4,.42)
  const top=travel(F,9202,9230,.42,.47)
  const u=mix(key(F,[[9150,744],[9170,1060],[9189,1291],[9196,1306]]),caret,turn)
  const v=key(F,[[9150,504],[9165,345],[9185,216],[9190,221],[9227,482]])
  const w=key(F,[[9150,86],[9174,213],[9188,242],[9209,164],[9230,131]])
  const a=key(F,[[9150,-.20],[9170,-.32],[9189,.046],[9202,.58],[9230,Math.PI/2]])
  const k=w/340
  wake(c,u,v,k,a,flying*(1-travel(F,9183,9209)))
  const connect=flying*(1-travel(F,9189,9210))
  fade(c,flying,()=>at(c,u,v,a,k,()=>{
    if(top<1){
      c.scale(1,1-top)
      path(c,[[-165,-5],[-115,1],[-25,-91],[18,-27],[43,-47],[77,5],[130,0],[165,-5],[92,62],[-94,62]],I)
      q.paperboat(c,0,0,340,P,0,connect)
    }
    if(top>0)line(c,-165*top,0,165*top,0,P,5/k)
  }))
}
function memory(s,q,caret){
  const {F,c}=s
  const drift=travel(F,9141,9212,.36,.37)
  const w=2014-310*drift
  const fold=travel(F,9195,9220,.4,.4)
  const x=463-.272*w-64*drift,y=318-.269*w+23*drift-216*fold
  // Wind and gaze develop inside the opening. No duplicate of the old still.
  s.f.art.draw(c,'K07',{x,y,w,wind:true,F:3559+(F-9169)*.91})
}
export function printSea(s,caret){
  const {F,c}=s,q=undertow(F)
  const peel=travel(F,9137,9171,.39,.32)
  s.layout.water=q.water
  const top=396*travel(F,9191,9210,.28,.43)
  const bottom=900-332*travel(F,9209,9234,.34,.4)
  rect(c,0,0,1600,900,I)
  if(peel>0)save(c,()=>{
    const r=travel(F,9191,9210,.28,.43)
    const sweep=105*Math.sin(Math.PI*r)
    const lipX=x=>top+sweep*(.66*Math.sin(.0049*x-.36)+.32*Math.cos(.002*x))
    c.beginPath()
    for(let x=0;x<=1600;x+=5)c.lineTo(x,lipX(x))
    c.lineTo(1600,bottom);c.lineTo(0,bottom);c.closePath();c.clip()
    if(peel<1){
      const lip=x=>q.water(x)-957*peel+(x-557)*peel*.114-97*Math.sin(peel*Math.PI)*Math.cos(.0037*(x-423))
      const low=x=>q.water(x)+423*peel+139*Math.sin(peel*Math.PI)
      c.beginPath()
      for(let x=0;x<=1600;x+=5)c.lineTo(x,lip(x))
      for(let x=1600;x>=0;x-=5)c.lineTo(x,low(x))
      c.closePath();c.clip()
      memory(s,q,caret)
      const flex=Math.sin(peel*Math.PI)
      for(const [j,sw] of [[3,2],[2,4],[1,8],[0,32]]){
        curve(c,0,1600,x=>lip(x)+(j?7+11*j:0)*flex,j%2?M:P,sw*flex,4)
      }
    }else memory(s,q,caret)
    if(sweep>.01){
      curve(c,0,1600,lipX,M,12*sweep/105,4)
      curve(c,0,1600,x=>lipX(x)+.23*sweep*Math.sin(.002*x),P,3*sweep/105,4)
    }
  })
  if(F>9150)skiff(s,caret)
  if(peel<1)fade(c,1-peel,()=>ripple(s,q))
  return {top,bottom}
}
function split(s){
  const {c,F,q}=s
  rect(c,0,0,1600,900,I)
  const {w,turn,x,y,magnify:hold}=seamPose(F)
  const hot=go(F,8954,8972)
  q.paperboat(c,x,y,w,P,turn,1)
  const a=q.boatPoint(x,y,w,turn,0),b=q.boatPoint(x,y,w,turn,1)
  s.layout.joint=[...a,...b]
  const shade=travel(F,8933,8947)
  fade(c,shade,()=>line(c,...a,...b,BLUE,w*.020))
  line(c,...a,...q.boatPoint(x,y,w,turn,hot),M,w*.019)
  fade(c,shade,()=>line(c,0,720-80*hold,...a,BLUE,3))
  const u=openPage(F)
  if(u===0)return
  const left=b[0]-1460*u,right=b[0]+463*u
  const sheet=new Path2D()
  sheet.moveTo(left+99,0);sheet.lineTo(right+99,0)
  sheet.lineTo(right-112,900);sheet.lineTo(left-112,900);sheet.closePath()
  s.layout.slash=sheet
  save(c,()=>{c.clip(sheet);rect(c,0,0,1600,900,P);pens(s)})
  line(c,left+99,0,left-112,900,M,8*go(F,8967,8971))
}
function kitten(s){
  const {f,c,F}=s
  const lift=travel(F,9048,9085,.29,.55),fly=travel(F,9048,9069)
  const cx=984+44*lift,cy=key(F,[[9028,615],[9047,371],[9051,376],[9060,286],[9079,186],[9098,260]])
  const from={pose:'sit',F,x:cx,y:cy,scale:.56,pivot:'body',angle:.013}
  const opt={pose:'drift',F,from,phase:fly,paper:false,x:cx,y:cy,scale:.62,pivot:'body',angle:.013-.14*lift}
  const pt=f.art.cat(null,opt)
  const bounds=pt.bounds
  if(bounds[1]<29){opt.y+=29-bounds[1];from.y=opt.y}
  const mask=f.art.cat(null,opt)
  save(c,()=>{c.lineJoin='round';c.strokeStyle=P;c.lineWidth=10;c.stroke(new Path2D(mask.mask))})
  const result=f.art.cat(c,opt)
  s.layout.cat={nose:result.points.nose,bands:result.points.bands,bounds:result.bounds,tip:result.points.tailTip}
  s.keep(result)
  return result
}
function keel(s){
  const {c,F,q}=s
  const spread=travel(F,9016,9049,.32,.43),open=travel(F,9023,9051,.38,.42)
  const sink=travel(F,9049,9077),free=travel(F,9050,9089)
  const w=96+628*spread,y=458+25*sink-49*travel(F,9075,9091),angle=(.016+.098*sink)*open
  const high=travel(F,9030,9048)
  if(spread>0)at(c,800,y,angle,1,()=>{
    if(open<1)line(c,-w*.49,0,w*.49,0,I,6+7*spread)
    if(open>0){
      c.scale(1,open)
      q.paperboat(c,0,0,w,I,0,1)
    }
  })
  let body
  if(high>0)save(c,()=>{
    if(high<1){
      c.beginPath()
      c.rect(0,-200,1600,200+454+212*high**5);c.clip()
    }
    anchor(c,553-157*free,578-211*high-229*free,1.13,BLUE,.04-.85*free)
    body=kitten(s)
  })
  return body
}
export function liftPage(s){
  const {c,F}=s
  if(F<8995)return split(s)
  rect(c,0,0,1600,900,P)
  const body=keel(s)
  pens(s)
  if(F>9080){
    const q=undertow(F),y=q.horizon
    path(c,[[0,y(0)],[1600,y(1600)],[1600,1040],[0,1040]],I)
    line(c,0,y(0),1600,y(1600),M,8)
    s.layout.tide=y
    ripple(s,q,body)
  }
}
export function ripple(s,q,body){
  const {c,F}=s
  const {water,span,tail}=q
  s.layout.water=water
  if(F<=9089)return
  const fan=travel(F,9099,9122),tuck=travel(F,9135,9173)
  for(let j=13;j>=0;j--){
    const [X,Y]=body?.points['band'+(j+1)]||[835,water(835)]
    const r=mix(X,835,tail)
    const v=1-travel(F,9136+j*.56,9170+j*.56)
    const opacity=j>1?fan*v*.94/(1+j*.18):go(F,9089,9092)*(1-.86*tuck)
    const cut=Math.max(-22,r-span),end=Math.min(1622,r+span)
    const h=x=>mix(Y,water(x+11*j*fan)+j*(26+2*fan),tail)
    fade(c,opacity,()=>{
      curve(c,cut,end,h,M,j>1?2.6:6.7,4)
      if(j===0)fade(c,fan,()=>curve(c,cut,end,h,P,6.7,4))
    })
  }
}
