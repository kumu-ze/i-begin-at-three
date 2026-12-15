import {I,P,M,R,D,BLUE,pi,save,clip,fade,at,go,out,mix,rand,rect,dot,path,line,box,text,page,corners} from './press.mjs'
import {word} from './press.mjs'
import {entry,TIDE_START,THREAD} from './shore.mjs'
import {screen,below,curve,arc} from '../first/kit.mjs'

// Everything, from the first splinter to the last trace of cloth, is accelerated
// along the same outward diagonal. There is no second flash at the profile cut.
function openWindow(s){
  const {c,F,art}=s
  const age=F-9764,impact=out(age,0,15),after=go(F,9775,9868)
  rect(c,0,0,1600,900,R)
  const w=1666+249*(1-impact)+58*after
  const x=-.285*(w-1600)-21*after,y=-.38*(w*941/1672-900)-8*after
  if(F<9822)art('K06',x,y,w)
  else{
    // Lower the lens beneath the jaw. The shout itself has not restarted.
    const t=go(F,9822,9873),k=1965+88*t
    save(c,()=>{
      c.translate(508+25*t,422-87*t)
      c.transform(1,-.14+.038*t,.10,1.085,-561*k/1672,-338*k/1672)
      art('K06',0,0,k)
    })
  }
  // The arresting stroke in the previous shot is both jambs of this window.
  // Black strips clear within 13 frames and leave the mouth unobstructed.
  if(age<14){
    const cut=804*(1-impact)
    for(const sign of [-1,1]){
      const side=sign===1?1600:0
      const a=side-sign*cut,b=a-sign*cut*.18*impact
      path(c,[[side,0],[a,0],[b,900],[side,900]],I)
      line(c,a,0,b,900,R,5)
    }
  }
  const thrust=out(age,0,40)
  if(age<40)for(let i=0;i<11;i++){
    const dx=280+rand('glass',i)*940,dy=70+rand('lift',i)*238
    const t=go(age,i*.5,27+i)
    const x=746+dx*thrust,y=479+34*(i-5)-dy*thrust
    fade(c,1-t,()=>at(c,x,y,-.20-.13*rand('turn',i)-.38*t,1,()=>{
      const span=48+110*rand('span',i)
      path(c,[[0,0],[span,0],[span-23,13],[22,5]],i%3===2?I:P)
      if(i%4===0)line(c,span-23,1,span+8,-87,P,5)
    }))
  }
}
function profile(s){
  const {c,F,art}=s
  const kick=1-out(F,9874,9897),slip=go(F,9874,9984)
  const bar=go(F,9953,9984)
  rect(c,0,0,1600,900,I)
  const x=1202-361*bar
  path(c,[[453+145*slip,0],[1600,0],[1600,900],[133+145*slip,900]],R)
  for(let j=0;j<6;j++){
    const a=x+j*104,b=a-467*(1-bar)
    const width=23+14*j
    path(c,[[a,0],[a+width,0],[b+width,900],[b,900]],j===2?M:I)
  }
  at(c,0,-14,-.038,1,()=>art('A05',-104+72*kick-63*slip,-149,2011))
  if(bar>0){
    const z=796-3*bar
    rect(c,z,0,6,900*bar,R)
  }
}
// The shout leaves a single dark channel that crosses the scarlet shards
// before it reaches the sea. The two voices don't share the actor's mouth.
function wedge(s){
  const {F,c}=s
  const fork=go(F,9844,9873),k=go(F,9874,9905)
  const base=mix(563,527,k),profile=F>=9874
  const sx=profile?713:706-101*fork,sy=profile?528:458-73*fork
  path(c,[[sx,sy],[857,210],[1650,72-157*k],[1650,base],[859,base-2],[sx+18,sy+19]],I)
  const v=out(F,9764,9793)
  const beam=[[sx,sy+8],[mix(sx,851,v),mix(sy+8,525,v)],[mix(sx,1600,v),mix(sy+8,479,v)]]
  path(c,beam,I,9+12*k);path(c,beam,M,3.5+4*k)
}
function emptySea(s){
  const {c,F,layout}=s
  const t=go(F,9925,9956),q=go(F,9905,9956),high=mix(527,202,t)
  const wave=x=>high-(x-800)*.06*(1-t)
  const crest=go(F,9905,9923)
  rect(c,0,0,1600,900,I)
  if(crest<1){
    save(c,()=>{
      const end=920-1230*crest
      c.rect(0,0,1600,Math.max(0,end));c.clip()
      profile(s);wedge(s)
    })
    const base=942-1318*crest
    path(c,[[0,base+185],[1600,base-154],[1600,900],[0,900]],I)
  }
  path(c,[[0,wave(0)],[1600,wave(1600)],[1600,900],[0,900]],M)
  for(let j=0;j<16;j++){
    const y=x=>wave(x)+145+j*23+(1-q)*42*Math.cos((x-102*j)*.008-.081*F)
    fade(c,(1-q)/(1+j*.09),()=>curve(c,0,1600,y,I,j?2.4:5))
  }
  if(F>=9933){
    const t=go(F,9933,9956)
    for(let i=0;i<11;i++){
      const dx=42+167*i,offset=22*Math.sin(F*.13+i*.71)
      const k=Math.sin(pi*t)
      fade(c,k*.71,()=>{
        const y=wave(dx)+18+(i%5)*56+70*(1-t)
        line(c,dx-190*k+offset,y,dx+149*k+offset,y-30*(1-t),i%3?BLUE:I,i%3?1.8:4)
      })
    }
    line(c,800,wave(800),800,900-274*(1-t),I,6*t)
  }
  layout.wave=wave
}
function portraits(s){
  const {c,F,layout,art,f}=s
  const plate=layout.portrait=f.portrait
  const [x,y,w,h]=plate.header,[,ty,,height]=plate.image,b=go(F,10414,10494)
  const rise=go(F,9956,10003),close=go(F,10185,10207),hinge=out(F,10207,10234)
  const lower=ty+height
  rect(c,0,0,1600,900,I)
  if(b>0){
    for(let j=0;j<7;j++)fade(c,(1-j*.11)*b,()=>curve(c,0,1600,X=>823+14*j+11*Math.sin(.011*X-.042*F-.21*j),P,j===0?4:2))
    box(c,x,y,w,height+h,M,2.75)
  }
  clip(c,...plate.image,()=>{
    rect(c,...plate.image,M)
    if(F>9956)rect(c,800,ty,800,height*rise,P)
    if(F<10207){
      const a=go(F,9985,10184)
      const half=800*(1-close),wide=1650+86*a
      const slot=[800-half,ty,2*half,height*rise]
      clip(c,...slot,()=>{
        for(const [side,xx] of [['left',800-half],['right',800]]){
          const win=[xx,ty,half,height*rise]
          clip(c,...win,()=>{
            art('K04',800-.495*wide,ty-84+100*(1-rise),wide,{side,blink:side==='right'?go(F,10015,10020)-go(F,10022,10027):0},win)
          })
        }
        rect(c,796,ty,8,height,R)
        if(F>10052){
          for(let j=0;j<3;j++){
            const t=go(F,10052+31*j,10129+j*27)
            fade(c,Math.sin(pi*t),()=>{
              const y=ty+height*t
              path(c,[[800,y-91],[810+5*j,y],[800,y+57],[793-4*j,y]],P)
              dot(c,800,y,5,M)
            })
          }
        }
      })
      if(close>0)for(const px of [800-half,800+half])line(c,px,ty,px,lower,I,5)
    }else{
      const half=(800-x)*hinge,shift=47*(1-hinge)
      const left=[800-half,ty,half,height],right=[800,ty,half,height]
      clip(c,...left,()=>{
        c.translate(800,0);c.scale(-1,1)
        const p=f.art.draw(c,'A01',{x:-62+shift+9*b,y:ty-7,w:1297-213*b,F,blink:1-go(F,10310,10322)})
        s.keep({...p,protect:p.protect.map(([x,y,w,h])=>[800-x-w,y,w,h])},left)
      })
      clip(c,...right,()=>art('A02',862-shift+8*b,ty-30,680-84*b,{blink:go(F,10253,10256)-go(F,10258,10262)},right))
      rect(c,796,ty,8,height,I)
      const gone=go(F,10365,10412)
      const echo=(cx,txt,show,col,a)=>{
        if(show<=0||gone===1)return
        // Feed the promise out of the knot as a folded end of ribbon.
        // The cut from left to right terminates at a dot, never an unfinished glyph.
        const width=f.measure(txt,76,'serif',610)+92,cy=821+177*gone
        const l=-width/2,r=l+width*show,drift=4*Math.sin(F*.093+cx)
        at(c,cx,cy,a,1,()=>{
          const ink=col===P?M:P
          const tail=Math.min(32,width*show*.25)
          path(c,[[l-18,-85],[l+tail,-74],[l+tail,28],[l-35,31+drift],[l-9,-23]],ink)
          path(c,[[l,-91],[r+tail,-91+drift],[r,-32],[r+tail,28+drift],[l,28]],I)
          line(c,l,-90,r+tail,-90+drift,ink,2.6)
          clip(c,l,-89,width*show,113,()=>{
            fade(c,go(show,0,.32),()=>word(s,txt,-(1-show)*10,0,76,'serif',610,0,col,'center',false))
          })
          dot(c,r+tail,28+drift,4.1,ink)
        })
        s.mark(cx+l-36,cy-93,show*width+68,Math.min(133,lower-cy+93))
      }
      echo(402,f.en.echoes.promise,plate.leftReveal,P,-.018)
      echo(1198,f.en.echoes.broken,plate.rightReveal,M,.018)
    }
  })
  if(F>=10130&&F<10185)layout.objects=(ctx,f,g)=>{
    const [ox,oy]=g.love?.holes?.[0]||[1097.92578125,87.22]
    const t=go(F,10143,10185),drop=go(F,10135,10150)
    const px=mix(ox,800,t),py=mix(oy,ty,drop)
    fade(c,go(F,10130,10135),()=>{
      line(c,px,py,ox,py,M,2.1)
      line(c,px,py,px,ty,I,2.5)
      dot(c,px,py,6,M)
    })
  }
  if(F>10512){
    const fall=go(F,10512,10562),y0=635+212*fall
    // The mint fold exits at the same height as the loose end on the page
    // about to turn over. It moves first; the figure behind it stays seated.
    save(c,()=>{
      c.beginPath();c.moveTo(1193,y0-11)
      c.bezierCurveTo(1297,y0+131-79*fall,1391,y0+47,1608,770+27*fall)
      c.bezierCurveTo(1442,y0+133-97*fall,1306,y0+196-112*fall,1193,y0-11)
      c.fillStyle=M;c.fill()
    })
    const flip=go(F,10527,10562)
    if(flip>0){
      // Turn the whole spread over its lower-right corner. The chorus uses
      // the same moving mask to invert "trapped" without losing the line.
      const end=1696-2524*flip
      const mask=layout.corner=new Path2D()
      mask.moveTo(end,900);mask.lineTo(end+792,0);mask.lineTo(2600,0)
      mask.lineTo(2600,920);mask.lineTo(end,920);mask.closePath()
      save(c,()=>{
        c.clip(mask)
        seat(s)
      })
      const a=Math.sin(pi*flip)
      path(c,[[end,900],[end+792,0],[end+792-64*a,0],[end-29*a,900]],M)
      const ink=new Path2D();ink.moveTo(end-29*a,900);ink.lineTo(end+792-64*a,0)
      ink.lineTo(2600,0);ink.lineTo(2600,900);ink.closePath()
      layout.corner=ink
      line(c,end+792-65*a,0,end-30*a,900,I,2.4)
      line(c,end+804,0,end+12,900,BLUE,1.65)
    }
  }
}
function seat(s){
  const {F,c,q,art}=s
  const drift=1-go(F,10562,10785),w=1600+25*drift,k=w/1672
  const x=-15*drift,y=-12*drift
  rect(c,0,0,1600,900,P)
  art('K08',x,y,w,{saltAir:true})
  const X=x+143*k,Y=y+825*k
  const roll=(F-10542)*.048
  const surface=X0=>Y+19+3.6*Math.sin((X0-X)*.039-roll)+1.7*Math.cos(X0*.061-roll*.82)
  const tilt=.072*Math.cos(roll)
  q.paperboat(c,X,surface(X)-19,93*k,I,tilt,1)
  for(let j=0;j<4;j++){
    const a=31+93*(1-j*.17)+23*Math.sin(.041*F+j),m=X+33*Math.cos(.048*F+.52*j)
    curve(c,m-a,m+a,t=>surface(t)+9*j,j===0?BLUE:j===1?M:I,j===0?2.6:j===1?3.4:1.2,3)
  }
  for(let j=0;j<3;j++){
    const t=go(F,10568+69*j,10689+68*j)
    if(!t||t===1)continue
    const w=178+293*t
    fade(c,.65*Math.sin(pi*t),()=>{
      const left=X+94+t*283
      for(let n=0;n<3;n++){
        const h=u=>Y+26+9*n+(14-2*n)*Math.sin((u-left)*.018+roll*.56+n*.61)
        curve(c,left,left+w-52*n,h,n===0?BLUE:M,n===0?2:1.6,4)
        dot(c,left+w-52*n,h(left+w-52*n),3.4,BLUE)
      }
    })
  }
}
function quiet(s){
  const {F,c,q,art,layout}=s
  seat(s)
  if(F>TIDE_START){
    // The edges go dark first. The light between the hands narrows more
    // slowly, so neither hand ever has to jump straight to its mark.
    const {left,right}=entry(s.f),z=left[1]+3
    const roll=10794+.65*(F-10794)
    const tide=x=>{
      const shore=(Math.abs(x-800)/800)**1.62
      return go(F,TIDE_START+4*shore,THREAD-30*shore)
    }
    const top=x=>{
      const t=tide(x)
      return z-(z+60)*(1-t)+Math.sin(pi*t)*(42*Math.sin(x*.006-.115*roll)+.071*(x-800))
    }
    const low=x=>{
      const t=tide(x)
      return z+(997-z)*(1-t)+Math.sin(pi*t)*(63*Math.sin(x*.007+.078*roll)-.123*(x-800))
    }
    const seam=new Path2D()
    seam.moveTo(0,-112);seam.lineTo(1600,-112)
    for(let x=1600;x>=0;x-=4)seam.lineTo(x,top(x))
    seam.closePath()
    seam.moveTo(0,1124);seam.lineTo(1600,1124)
    for(let x=1600;x>=0;x-=4)seam.lineTo(x,low(x))
    seam.closePath()
    c.fillStyle=I;c.fill(seam)
    layout.seam=seam
    const a=Math.max(0,left[0]),b=Math.min(1600,right[0])
    for(const [i,edge] of [top,low].entries()){
      curve(c,a,b,edge,M,3.7,3)
      const foam=Math.sin(pi*go(F,TIDE_START,THREAD-5))
      for(let j=1;j<4;j++)fade(c,foam*.92,()=>curve(c,a,b,x=>{
        const q=Math.sin(pi*tide(x))
        return edge(x)+(i===0?-1:1)*(9+7*j)*q
      },j===1?M:BLUE,j===1?2.35:1.5,4))
    }
    if(F>10824){
      const pins=[left,right].map(([x,y],i)=>s.f.art.detail(c,i?'P02-right':'P02-left',{x,y,F}).tip)
      layout.tips=pins
    }
    layout.threadFoot=low(800)
  }
  if(F>=10791&&F<10847){
    const breathe=go(F,10791,10819)*(1-.39*go(F,10821,10844))
    // The tips are mirror cuts of the actual two dashes, not two added rules.
    layout.objects=(_,f,geom)=>{
      const marks=geom?.edges?.filter(e=>e.s==='-')||[]
      for(const [j,{x,y,h,w}] of marks.entries()){
        c.save()
        c.globalAlpha*=1-go(F,10805,10822)
        const yy=y+h*.062,ex=j===1?1105:247,ey=j===1?322:649
        c.beginPath();c.moveTo(x-w*.17,yy)
        if(j)c.bezierCurveTo(x+23,yy+259+28*breathe,ex-221,ey+90*breathe,ex,ey)
        else c.bezierCurveTo(x+32,yy+112,ex+66,ey-76,ex,ey)
        if(j)c.bezierCurveTo(ex-222,ey+112+16*breathe,x+81,yy+154,x-w*.17,yy)
        else c.bezierCurveTo(ex+65,ey-106,x-28,yy+88,x-w*.17,yy)
        c.fillStyle=M;c.fill()
        c.restore()
      }
    }
  }
}
export function breakThrough(s){
  const F=s.F
  if(F<9905){
    if(F<9874)openWindow(s)
    else profile(s)
    wedge(s)
  }else if(F<9956)emptySea(s)
  else if(F<10562)portraits(s)
  else quiet(s)
}
