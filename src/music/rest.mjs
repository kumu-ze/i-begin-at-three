import {impression,accents} from './lead.mjs'
// Four imprints of one sung spelling. Keep the matrices on the edges so that
// the actor can hit the two dashes or see through each O, also in story mode.
import {I,P,M,R,BLUE,go,mix,clamp} from '../core/shared.mjs'
import {region,below,poly,inverse} from './paper.mjs'
import {travel} from '../rhythm/travel.mjs'
import {cast} from './press.mjs'
const pi=Math.PI
// Pass the same curved edge through the italic line and the incoming
// lettering. It starts at the free end and runs back towards the knot.
function hem(F,x){
  const t=travel(F,10768+.013*x,10796+.013*x,.36,.36)
  return mix(505-.089*x,66-.034*x,t)-46*Math.sin(Math.PI*t)*Math.cos((x-263)*.005)
}
function study(b){
  const {F,n,rows,text}=b
  const words=rows[117].s.split(' ')
  const u=travel(F,10684,10705,.35,.45),lift=travel(F,10769,10797)
  const clip=F>=10768?inverse(below(x=>hem(F,x)-14,4)):null
  const clear=1-travel(F,10786,10794)
  const fixed={align:'left',clip,decor:n!==118,alpha:clear}
  const prefix=words.slice(0,2).join(' ')
  const m=b.metric(prefix,81)
  text(m,137,189-33*lift,0,0,I,fixed)
  text(' '+words[2],137+m.w,189-33*lift+10*(1-u),81,441,I,{...fixed,alpha:u*clear})
  const tail=travel(F,10686,10711,.34,.48)
  text(words.slice(3).join(' '),300,313+26*(1-tail)-26*lift,104,560,I,
    {...fixed,alpha:tail*(1-travel(F,10783,10794)),mode:'italic',a:-.106*go(F,10728,10776)-.048*lift})
}
function threadStroke(b){
  const {F}=b
  if(F<10768||F>10820)return
  const flow=travel(F,10768,10796,.3,.4),trail=travel(F,10791,10811,.39,.41)
  const start=109+863*trail,end=109+863*flow
  if(end-start<.5)return
  const shape=new Path2D()
  const side=(x,h)=>{
    const u=(x-start)/(end-start),z=Math.sin(Math.PI*u)
    const align=travel(F,10795,10817,.29,.45)
    const y=mix(hem(F,x),310-(x-502)*.185,align)
    return y+h*z*(17+11*Math.sin(3*u))*(flow-trail)
  }
  shape.moveTo(start,side(start,1))
  for(let x=start;x<end;x+=4)shape.lineTo(x,side(x,1))
  shape.lineTo(end,side(end,0))
  for(let x=end;x>start;x-=4)shape.lineTo(x,side(x,-1))
  shape.closePath()
  b.shape(shape,M,{alpha:1-travel(F,10796,10809)})
}
function love(b){
 const {F,n,layout:l,word,info}=b
 const pre=n===118,opening=n===119||pre,s=pre?b.rows[118].s:b.s,p=pre?0:b.p
 const part=go(F,10802,10843),a=opening?-.185*(1-part):0
 const leave=n===119?go(F,10837,10847):0
 const u=go(p,.26,.58),relax=go(p,.59,.87)
 const drift=go(F,11504,11536)
 const [x,y,w,h,color]=opening?[502+298*part,310-107*part-12*leave,816+43*part,182-26*part,I]:[800,742+16*drift,966,161,P]
 info.style='handoff-'+n
 // Extend the connecting strokes; the second one is the arrow’s contact point.
 const marks=opening?[30+55*u-21*relax,36+70*u-26*relax]:[37+121*u,31+46*u]
 const baseWidth=w-marks[0]-marks[1],run=cast(s,h,1e6,1.5),scale=baseWidth/run.advance
 const d=run.cells[4],end=(d.x+d.w/2)*scale+marks[0]+marks[1]-(w-baseWidth)/2
 const cx=n===128?932-26*drift-end:x
 const clip=opening&&F<10811?below(x=>hem(F,x)+10,4):null
 word(s,cx,y,baseWidth,h,color,{a,clip,decor:pre,alpha:1-leave,cell:g=>{
  const k=g.i,extend=k===2?marks[0]:k===4?marks[1]:0
  const dx=(k>2?marks[0]:0)+(k>4?marks[1]:0)+extend/2-(w-baseWidth)/2
  return {...g,x:g.x+dx*Math.cos(a),y:g.y+dx*Math.sin(a),w:g.w+extend}
 }})
 if(pre)return
 if(n===119&&l.seam)for(const e of b.edges)b.shape(e.path,P,{clip:l.seam,stroke:I,sw:3.25,alpha:1-leave})
 info.advance=w
 info.dashes=b.edges.filter(e=>e.s==='-').map(e=>[e.x,e.y,e.w,e.a].map(x=>+x.toFixed(2)))
}
function finalPrint(b){
 const {F,s,text,info}=b
 info.style='last-impression'
 const p=go(F,12524,12584),y=615+77*go(F,12486,12610)
 // Once the paper has passed the tallest part of the letter, leave it blank.
 const v=b.metric(s,63,{mode:'user',wt:680,ls:6+p*12})
 const clip=region(0,y+v.top-1,1600,4+(v.bot-v.top-1)*(1-p))
 text(v,800,y,0,0,P,{base:true,clip})
}
function waiting(b){
 const {F,f,s,n,info,text,pin,phrase,line}=b
 info.style='answer-thread'
 const y=738+14*(1-go(F,10847,10865)),ty=b.layout.tips?.[0][1]??f.pose?.left?.[1]??407
 // Both consecutive lines start with the same two words. Move them
 // onto the next bearing before revealing the rest of the sentence.
 if(n===120){
  const enter=go(F,10845,10857),spread=go(F,10847,10866)
  const carry=go(F,10891,10910)
  const face={base:true,wt:590+10*carry,ls:-1.9*(1-carry)}
  const m=b.metric(s,111-15*carry,face)
  const next=b.rows[b.r.n].s,k=next.indexOf('answer')
  const wide=b.metric(next.slice(0,k),96).w+b.metric('answer',96,{mode:'italic'}).w+b.metric(next.slice(k+6),96).w
  const left=800-mix(m.w,wide,carry)/2,mid=left+m.w/2
  text(m,mid,y,0,0,P,{...face,alpha:.18+.82*enter})
  const root=(b.layout.threadFoot??ty+3)+12,stop=mix(root,y-126,go(F,10845,10860))
  line(800,root,800,stop,'#36615F',1.9,{alpha:enter})
  pin(800,stop,4.5,M,{alpha:enter})
  const half=m.w*.5*(.12+.88*spread)
  line(mid-half,y+40,mid+half,y+40,M,2.25,{alpha:enter})
 }else{
  const base=y+27*go(F,10945,10998),lock=go(F,10972,10997)
  const t=go(F,10909,10922),join=go(F,10910,10928)
  let first,mid,last
  if(F<10922){
    const lead=b.rows[b.r.n-2].s
    const [prefix,accent,after]=accents(b,'answer')
    const tail={alpha:.12+.88*t,dy:8*(1-t)}
    ;[first,,mid,last]=phrase([lead,{s:prefix.slice(lead.length),...tail},{...accent,...tail},{s:after,...tail}],800,base,96,1398,P)
  }else{
    ;[first,mid,last]=phrase(accents(b,'answer'),800,base,96,1398,P)
  }
  const from=mix(800,mid.x+mid.w/2,join)
  const edge=first.x+b.metric(b.rows[b.r.n-2].s,96).w
  const x=mix(first.x,mid.x,lock),u=mix(mix(edge,last.r,join),mid.r,lock),v=base+40+26*join
  line(x,v,u,v,M,2.25+.75*join);pin(x,v,4.9*join,M);pin(u,v,4.9*join,M)
  const hook=base-126+14*join
  line(800,ty+15-3*join,800,hook,'#36615F',1.85)
  line(800,hook,from,hook,'#36615F',1.85)
  pin(from,hook,4.5+.5*join,M)
  info.answer=[mid.x,mid.r,base,from]
 }
}
function algebra(b){
 const {F,layout:l,text,phrase,info}=b
 const sheet=go(F,11068,11090),hold=go(F,11068,11095)
 const x=1055-255*(1-clamp((F-11068)/23))**3,y=448-43*hold
 const w=1412*sheet
 const clip=l.paperClip||region(800-w/2,0,w,900)
 const opts={invert:clip,inverted:I,base:true}
 const parts=accents(b,'algebraic').slice(0,2)
 parts[1].inverted='#24796B'
 const a=phrase(parts,x,y+57,103,832,P,opts)
 const z=text(b.s.slice(b.s.indexOf('expression')),x,y+187,126,763,P,{...opts,wt:718,ls:-4})
 info.style='same-sheet'
 info.lines=[a.filter(q=>q.s.trim()).map(q=>q.s).join(''),z.s]
}
function answer(b){
 const {F,s,n,info,layout:l,text,fit,metric,f,phrase}=b
 info.style='empty-room'
 if(n===117)text(s,137,189,81,725,I,{align:'left'})
 else if(n===118||n===119){
   if(n===118||F<10803)study(b)
   threadStroke(b)
   if(F>10774)love(b)
 }else if(n===128)love(b)
 else if(n===120||n===121)waiting(b)
 else if(n===122||n===124){
   info.style=n===122?'question-dot':'typing-dots'
   impression(b,800,n===122?f.pose.loveY:274,174,-5,n===122?M:P)
 }else if(n===123)algebra(b)
 else if(n===125)text(s,800,671,93,1100,M,{base:true,wt:555,ls:-2,invert:l.paperClip,inverted:I})
 else if(n===126||n===127){
  // The first word and comma leave; the carried word does not shift a pixel.
  const face={wt:555,ls:-2,base:true},z=93
  const m=metric('trapped',z,face),before=metric('I am ',z,face),after=metric(',',z,face)
  const x=800-(m.w+after.w-before.w)/2
  if(n===126)text(before,x,671,0,0,M,{...face,align:'right'})
  text(m,x,671,0,0,M,{...face,align:'left'})
  text(n===126?',':' in',x+m.w,671,z,200,M,{...face,align:'left'})
 }else if(n===129)finalPrint(b)
 if(n>=125&&n<=127){
  const tether=(fg,opt)=>{b.line(800,449,800,543,fg,2,opt);b.pin(800,543,6,fg,opt)}
  tether(M)
  if(n===125&&l.paperClip)tether(I,{clip:l.paperClip})
 }
}

function twoDesks(b){
 const {F,n,s,p,layout:l,info,text,fit,word,line,edges}=b
 info.style='question'
 if(n===79){
   const i=s.indexOf(' all')
   text(s.slice(0,i),140,624,76,609,P,{align:'left'})
   text(s.slice(i+1),140,729,71,623,P,{align:'left'})
 }else if(n===80){
   const t=go(F,7277,7297),d=below(x=>670+.12*(x-407)),r=region(0,0,1600,900)
   r.addPath(d)
   word(s,416,669,707,129,M,{clip:r})
   if(t===0)for(const e of edges)b.shape(e.path,M,{clip:d})
   else for(const e of edges){
    const path=new Path2D()
    path.addPath(e.path,new DOMMatrix().translate(28*t,13*t))
    b.shape(path,M,{clip:d})
   }
 }else if(n===81){
   const day=F>=7327
   // Both words are registered to one baseline, not opposite tracking curves.
   const t=go(F,7311,7327),x=mix(404,800,t),clip=l.tableMask
   const parts=accents(b,'maybe',day?'#20695D':M)
   parts[1].inverted='#20695D'
   b.phrase(parts,x,160-12*t,83,450,day?I:P,{invert:clip,inverted:I,stroke:F>=7303&&F<7323?I:null,sw:4})
 }else if(n===82){
   const words=s.split(' '),gap=go(F,7380,7488)*35,k=go(F,7364,7432)
   const x=800-15*go(F,7365,7436)
   text(words.slice(0,3).join(' '),x,106-gap*.42,70,467+91*k,I)
   text(words.slice(3).join(' '),x,185+gap*.58,75,478+85*k,I)
 }else if(n===83){
   const t=go(F,7518,7535),seam=l.shadeEdge??311*t,shade=region(0,0,1600,seam)
   word(s,800,144-50*t,931,137-22*t,I,{cell:g=>{
    const p=(g.i/(s.length-1)-.5)*2
    return {...g,y:g.y+8*p*p*p}
   }})
   if(t>0)for(const e of edges)b.shape(e.path,P,{clip:shade})
 }else if(n===84){
   const m=fit(s,75,877),page=region(0,0,1600,l.shadeEdge??(377+523*go(F,7683,7714)))
   const clear=1-go(F,7698,7715)
   text(m,800,787+18*(1-clear),0,0,I,{invert:page,inverted:P,alpha:clear})
   line(800-m.w/2,845,800-m.w/2+m.w*clear,845,I,2.4,{alpha:clear})
   line(800-m.w/2,845,800-m.w/2+m.w*clear,845,P,2.4,{clip:page,alpha:clear})
 }else if(n===85){
    const rise=go(F,7715,7729),up=go(F,7850,7869)
    text(s,228,135+26*(1-rise)-29*up,73,887,P,{align:'left',base:true,alpha:rise*(1-up)})
  }
 else if(n===86){
   const v=go(F,8066,8101),k=go(F,7870,7978)*(1-go(F,7996,8079))
   const focus=l.macro||0
   const [x,y,w,h]=l.type||[845+283*v-64*focus,98+43*v-8*focus,1195-491*v-68*focus,119-51*v-9*focus]
   const strike=l.rejected
   if(strike?.red){
     const yy=y+h*.7+8
     line(x+w*.5,yy,x+w*(.5-strike.block),yy,R,5,{alpha:strike.red})
   }
   word(s,x,y,w,h,M,{stroke:I,sw:4,alpha:go(F,7869,7882)*(1-go(F,8092,8109)),cell:g=>{
    if(g.i===0||g.i===s.length-1)return {...g,shear:(g.i===0?.18:-.18)*k}
    return g
   }})
 }else return false
}
export function rest(b){
 if(b.n>=117)return answer(b)
 if(b.n>=79&&b.n<=86)return twoDesks(b)
 return false
}
