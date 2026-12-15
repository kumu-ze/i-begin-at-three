import {I,P,M,R,D,BLUE,pi,save,clip,fade,at,go,out,mix,rand,rect,dot,path,line,box,text,page,corners,manuscript,draftSea} from './press.mjs'
import {three} from '../first/opening.mjs'
export function hover(F){
  const fall=go(F,7881,7966),recoil=go(F,8005,8096)
  const squeeze=go(F,7925,7988)*(1-go(F,7996,8036))
  const macro=F>=7960,side=F>=7852,tilt=go(F,7852,7880)
  const edge=macro?578:side?594:588
  const x=macro?845-89*squeeze+523*recoil:
    F>=7881?1041-338*fall:side?1151-166*tilt:739
  const angle=macro?.027+.018*fall+.11*recoil:side?.011+.044*tilt:.046
  const h=macro?151-78*squeeze+143*recoil:
    F>=7881?150-73*fall:side?159-64*tilt:46
  if(F>=7881){
    const t=go(F,7942,7978),X=mix(1041-338*fall,845-89*squeeze+523*recoil,t)
    const H=mix(150-73*fall,151-78*squeeze+143*recoil,t),E=594-16*t
    return {x:X,y:E-H,edge:E,h:H,k:1.31+1.24*t,angle:mix(.055,.027+.018*fall+.11*recoil,t),press:squeeze*.55}
  }
  return {x,y:edge-h,edge,h,k:side?1.31:.95,angle,press:squeeze*.55}
}
function draft(s){
  const {c,q,F}=s
  rect(c,0,0,1600,900,I)
  if(F>=7872){keyside(s);return}
  draftSea(s)
  // Nothing flashes beneath this key. Its bevel continues into the next
  // angle, where the finger will recoil. Keep the complete draft until 7871.
  const p=go(F,7780,7869),x=1159,y=575
  box(c,x,y,207,82,BLUE,2)
  text(c,'ENTER',x+103,y+43,32,P)
  q.pointer(c,1496-166*p,756-113*p,.9,P,-.06,5)
  s.layout.enter=[x,y,207,82]
}
function keyside(s){
  const {c,F,q}=s
  const h=hover(F),macro=F>=7960,low=F<7881
  const lift=go(F,8005,8096),push=go(F,7852,7881)
  const shadow=go(F,7852,7868)
  const y=h.edge
  const scale=go(F,7942,7978)
  const x0=low?164:270-506*scale,x1=low?1027:858+86*scale
  const thick=low?133:76+145*scale
  // Top plane, bevel and shield are in the same space as the incoming digit.
  const skew=low?121:70+106*scale
  path(c,[[x0,y],[x1,y],[x1+skew,y+thick],[x0-skew*.28,y+thick]],P)
  path(c,[[x0-skew*.28,y+thick],[x1+skew,y+thick],[x1+skew,y+thick+172],[x0-skew*.28,y+thick+172]],D)
  const tip=x1+skew
  line(c,x0-skew*.28,y+thick+6,tip,y+thick+6,BLUE,5)
  for(let i=0;i<5;i++)line(c,tip+14*i,y+thick+12,tip+25*i,y+thick+160,BLUE,1.6)
  const shade=macro?1-h.h/330:go(F,7881,7959)*.7
  const span=(macro?425:315)*(1-.47*shade)
  const left=Math.min(x1-span-28,h.x-51-214*(1-shadow))
  fade(c,shadow*(1-lift)*(.49+.44*shade),()=>{
    path(c,[[left,y],[left+span,y],[left+span+56,y+15],[left+25,y+15]],BLUE)
    for(let j=0;j<4;j++)line(c,left+26+19*j,y+21+6*j,left+span+43-13*j,y+21+6*j,BLUE,1.6)
  })
  const l=low?0:scale
  text(c,'ENTER',mix(low?x0+183:453,266,l),y+thick*.53,low?75:57+81*l,I)
  const ox=mix(x0+571,930,l),ah=mix(8,22,l),tipX=mix(x0+396,588,l)
  path(c,[[ox,y+thick*.26],[ox+16+36*l,y+thick*.69],[tipX+13+8*l,y+thick*.69]],I,ah)
  path(c,[[tipX,y+thick*.69],[tipX+48+52*l,y+thick*.44],[tipX+48+62*l,y+thick*.9]],I)
  // Keep the dark seam near screen centre, not at the bottom of a wide UI.
  // Finger and unpressed key never touch; the retreat belongs to the hand.
  const p=s.finger({x:h.x,y:h.y,scale:h.k,angle:h.angle,press:h.press})
  s.layout.pad=[...p.tip,y]
  // The cream cap under the finger stretches into the first search slot.
  if(F>=8078){
    const t=go(F,8078,8102),x=707*t
    save(c,()=>{
      c.rect(0,0,x,900);c.clip()
      rect(c,0,0,707,900,M)
      s.art('A02',346-1093*.5-149*(1-t),389-1093*.484,1093,{},[0,0,x,900])
    })
    clip(c,x,900*(1-t),1600-x,900*t,()=>{
      rect(c,0,0,1600,900,I)
      clip(c,783,211,633,509,()=>{
        for(let i=-2;i<=3;i++){
          const ty=345+164*i+193*(1-t),px=831+157*(1-t)
          rect(c,px,ty,557,120,P);rect(c,px,ty+119,557,17,BLUE)
          rect(c,px+61,ty+25,425,66,I)
          rect(c,px+62,ty+91,425,5,M)
        }
      })
    })
    line(c,x,0,x,900,M,3*Math.sin(pi*t))
  }
}
function look(s){
  const {c,q,F}=s
  if(F>=8240){through(s);return}
  const gaze=go(F,8125,8139),scroll=go(F,8132,8239),exit=go(F,8211,8305)
  const view=[0,0,707,900]
  rect(c,0,0,1600,900,I)
  clip(c,...view,()=>{
    rect(c,...view,M)
    const w=1093-83*gaze
    s.art('A02',346-w*.50,389+78*gaze-w*.484,w,{},view)
  })
  if(F<8109)s.layout.type=[1128,141,704,68]
  const paper=[783,211,633,509]
  clip(c,...paper,()=>{
    const cx=1106
    for(let i=-3;i<=3;i++){
      const y=345+164*i+418*scroll
      rect(c,cx-275,y,557,120,P)
      rect(c,cx-275,y+119,557,17,BLUE)
      path(c,[[cx+282,y],[cx+300,y+16],[cx+300,y+137],[cx+282,y+137]],M)
      rect(c,cx-214,y+25,425,66,I)
      rect(c,cx-213,y+91,425,5,M)
      if(i===-2)rect(c,cx-155,y+49,304,12,M)
    }
  })
  corners(c,...paper,BLUE,20,3)
  rect(c,1468,107,2,611,BLUE)
  rect(c,1461,572-406*gaze,16,100,P)
  const track=go(F,8204,8239)
  fade(c,go(F,8202,8213),()=>q.pointer(c,1441-177*track,198+282*track,1.22,P,-.14))
  if(F>=8215){
    const u=go(F,8215,8240)
    const w=555+1128*u,h=122+956*u,x=1108-105*u,y=476-21*u
    clip(c,x-w/2,y-h/2,w,h,()=>through(s,u))
  }
}
// Cut to the opposite end of the same die-cut hole. Broad deckle layers
// have no labels, so the only live mark the camera can acquire is the tip.
function through(s,enter=1){
  const {F,c,q}=s
  rect(c,0,0,1600,900,I)
  const p=go(F,8240,8323),d=Math.max(0,F-8240)/84
  const fly=go(F,8298,8324)
  const x=1003-204*p,y=455-43*p
  for(let i=2;i>=0;i--){
    const k=Math.pow(5.2,d-.7*i)*(.388+.612*enter)*(1+4.65*fly)
    const u=x-73*i*(1-p)+105*(1-enter),v=y+36*i*(1-p)+21*(1-enter)
    const w=1154*k,h=267*k
    const depth=Math.min(118,49*k)
    const a=i===0?P:i===1?M:BLUE
    path(c,[[u-w*.5,v-h*.5],[u+w*.5,v-h*.5],[u+w*.5-depth,v-h*.5+depth],[u-w*.5+depth,v-h*.5+depth]],i===0?BLUE:D)
    path(c,[[u-w*.5,v-h*.5],[u-w*.5+depth,v-h*.5+depth],[u-w*.5+depth,v+h*.5-depth],[u-w*.5,v+h*.5]],i===0?M:BLUE)
    const sw=116*k
    box(c,u-w*.5-sw*.5,v-h*.5-sw*.5,w+sw,h+sw,a,sw)
  }
  const z=go(F,8276,8324)
  if(fly>0)fade(c,fly,()=>{
     const x=473,y=420,h=457
     clip(c,x,y-h/2,1440-x,h,()=>{
       fade(c,.31,()=>manuscript(c,x+12,y-h/2+7,1407-x,h,0,M,.88))
       rect(c,x,y-74,1442-x,148,I)
     })
     corners(c,x,y-h/2,1440-x,h,M,43,4)
     q.caret(c,1154,420,88,M)
  })
  rect(c,813-324*z,420-17*z,648*z,34*z,M)
  if(enter===1)q.pointer(c,1266-148*go(F,8240,8278)+67*z,480-53*p,1.22-.29*Math.sin(p*pi),P,-.14)
  else q.pointer(c,1441-177*go(F,8204,8239),198+282*go(F,8204,8239),1.22,P,-.14)
}
function searchOne(s){
  const {F,c,q}=s
  if(F>=8464){reverse(s);return}
  page(c,I,BLUE)
  const take=out(F,8324,8389),miss=go(F,8380,8463),away=go(F,8497,8544)
  // General position and width also index the tape in the following search.
  const x=mix(473,151,take),y=420-155*away,h=457-302*away
  const win=[x,y-h/2,1440-x,h]
  clip(c,...win,()=>{
    fade(c,.31,()=>manuscript(c,x+12,y-h/2+7,1407-x,h,377*miss,M,.88))
    rect(c,x,y-74,1442-x,148,I)
    const pos=807-1116*miss
    rect(c,pos-324,y-17,648,34,M)
    q.caret(c,pos+347,y,88,M)
  })
  corners(c,...win,M,43,4)
  s.label('01',x,108,94,M)
  const chase=go(F,8403,8482)
  q.pointer(c,1185-1011*chase,427-156*away+34*Math.sin(pi*chase),1.22,P,-.14+.49*chase)

}
function reverse(s){
  const {c,F}=s
  rect(c,0,0,1600,900,I)
  const u=out(F,8464,8497),t=go(F,8491,8544)
  const left=90-91*u,right=1491+118*u
  const top=217+145*u-97*t,bottom=627-100*u+32*t
  // Only the paper section fills the field. No answer is hidden behind it.
  for(const j of [-1,1]){
    const h=mix(64+76*u,156,t),y=j<0?top:bottom
    const x0=left+(j<0?278:2)*t
    const span=right-x0-(j<0?0:276)*t
    rect(c,x0,y-h/2,span,h,P)
    rect(c,x0,y-h/2-j*4,span,10,BLUE)
    const infill=go(F,8525,8545),cx=x0+span/2,count=j<0?664:803
    for(let i=0;i<3;i++)fade(c,1-infill,()=>line(c,x0+(j>0?1-t:t)*322,y-j*(39+15*i),x0+span,y-j*(39+15*i),M,3))
    if(infill>0){
      rect(c,cx-count/2,y-17,count*infill,34,I)
      fade(c,infill,()=>text(c,j<0?'01':'02',cx-591,y,25,I))
    }
  }
}
function searchTwo(s){
  const {F,c,q,f}=s,p=f.u
  page(c,I,BLUE)
  const slip=go(F,8564,8671),turn=go(F,8650,8699)
  const amount=go(F,8545,8566)*(1-turn)
  const aperture=147+63*Math.sin(pi*p)
  const xx=1125-861*go(F,8566,8624)+545*turn
  const yy=412-aperture+2*aperture*go(F,8625,8651)-147*turn
  for(const k of [-1,1]){
    const y=412+k*aperture
    const x=800+k*(1620*slip-136)
    clip(c,0,y-78,1600,156,()=>{
      rect(c,0,y-78,1600,156,D)
      fade(c,.33,()=>manuscript(c,83,y-64,1450,126,118*p,M,.82))
      rect(c,x-662,y-78,1324,156,P)
      text(c,k===-1?'01':'02',x-591,y,25,I)
      const w=k===1?803:664
      rect(c,x-w/2,y-17,w,34,I)
    })
  }
  box(c,800-158*amount,357,316*amount,109,BLUE,3)
  fade(c,amount,()=>text(c,'0 / 2',800,410,49,P))
  fade(c,turn,()=>q.caret(c,800,412,109,M))
  if(F<8688)fade(c,1-go(F,8668,8688),()=>q.pointer(c,xx,yy,1.16,P,.09+.31*go(F,8625,8657)))
}
function searchThree(s){
  const {F,c,q}=s
  if(F>=8820){iris(s);return}
  page(c,I,BLUE)
  const trace=out(F,8701,8738),recover=0
  const returnToWidth=go(F,8700,8729)
  fade(c,.45*(1-returnToWidth),()=>{
    for(const i of [-1,1]){
      const w=mix(1528,385,trace),y=mix(i<0?272:567,402+97*i,trace)
      rect(c,800-w/2,y-17,w,34,BLUE)
    }
  })
  const x=800,w=294+442*trace+428*recover
  const H=229+247*trace+132*recover
  fade(c,1-recover,()=>{
    corners(c,x-w/2,415-H/2,w,H,M,40,4)
    text(c,'YOU',x-w/2+77,415-H/2+51,27,M)
    // Restore the surviving THIRD receipt, not a free-standing ideogram.
    clip(c,x-w/2,415-H/2,w,H,()=>{
      at(c,1039,504,0,.64,()=>{
        c.translate(-1136,-521)
        three(c,s.f,F-8697,{base:false,cursors:false,label:false})
      })
      if(F>=8710)q.caret(c,x+299,496,75,M)
    })
  })
  const arrow=go(F,8763,8819)
  q.pointer(c,1165-862*arrow,538+45*arrow-59*Math.sin(pi*arrow),1.13,P,-.22)
}
function iris(s){
  const {F,c,q}=s
  rect(c,0,0,1600,900,I)
  const t=go(F,8820,8868),k=go(F,8832,8868)
  const x=mix(1039,1246,t),y=mix(504,422,t)
  const r=14+88*out(F,8820,8847)+156*Math.sin(pi*t)-44*k
  save(c,()=>{
    c.beginPath();c.ellipse(x,y,r,r*(1+.448*k),0,0,2*pi);c.clip()
    const w=3890-3075*k
    clip(c,x-r,y-w*.058,r*2,w*.116,()=>q.paperboat(c,x-w*110/340,y-w*2/340,w,P,0,1))
  })
  {
    c.beginPath();c.ellipse(x,y,r,r*(1+.448*k),0,0,2*pi)
    c.lineWidth=7+7*k;c.strokeStyle=t<.015?P:M;c.stroke()
  }
  q.pointer(c,303,583,1.13,P,-.22)
}
export function doubt(s){
  if(s.F<8102)draft(s)
  else if(s.F<8324)look(s)
  else if(s.F<8545)searchOne(s)
  else if(s.F<8700)searchTwo(s)
  else searchThree(s)
}
