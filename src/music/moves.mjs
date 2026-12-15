// Opening: one wire, two lids, the same eye twice. All geometry is measured
// in the actor's coordinate system, never against the browser viewport.
import {I,P,M,BLUE,go,mix,clamp} from '../core/shared.mjs'
import {cast} from './press.mjs'
import {region,below,inverse} from './paper.mjs'
import {counter,capsule} from './counters.mjs'
const π=Math.PI
function protect(b){
 const {F,s,layout:l,word,windowO}=b
 const [x,y,r]=l.eye||[406,454,127]
 const z=counter(x,y,2*r+8,2*r+8,2*r+99,2*r+99),dx=z.width/2+19
 const w=x-dx-44,v=1552-x-dx,k=s.indexOf('O')
 const [u,d]=l.slit||[0,900],inset=4*go(F,206,227)
 const clip=region(0,u+inset,1600,d-u-2*inset)
 word(s.slice(0,k),44+w/2,y,w,182,M,{stroke:I,sw:8,clip})
 windowO(z,M,{stroke:I,sw:7,clip:l.socket?[clip,l.socket,inverse(l.lock)]:clip})
 word(s.slice(k+1),1552-v/2,y,v,182,P,{stroke:I,sw:12,clip})
}
function simulation(b){
 const {F,s,layout:l,word,windowO,info,cap,line}=b
 const t=go(F,901,936),z=cast(s,173,1e6,1.5),scale=1200/z.advance
 const k=s.lastIndexOf('O'),o=z.cells[k]
 const [cx,cy,r]=F<902?[398,493,85]:(l.eye||[398,493,85])
 const x=mix(800+o.x*scale,cx,go(F,901,928)),y=mix(180,cy,go(F,918,936)),gw=mix(o.w*scale,2*r+85,t),gh=mix(173,2*r+85,t)
 const keep=F<902?null:inverse(capsule(cx,cy,r*2+9,r*2+9))
 // The raised blind takes the outer letters. Only the counter stays on
 // the iris when the title arrives. Do not fade or print a second O.
 const gate=F<902?null:region(0,0,1600,449*(1-go(F,914,935)))
 for(const g of z.cells){
  const h=173+64*t,dx=(g.x-o.x)*scale
  const v=g.i===k?0:g.i<k?-1:1
  if(!v){
   const ring=counter(x,y,mix(o.w*scale*.29,r*2+10,t),mix(117,r*2+10,t),gw,gh)
   windowO(ring,M,{stroke:I,sw:4,clip:keep})
  }else{
   const u=x+dx*(1+.19*t)+v*(gw-o.w*scale)*.5
   const d=y-.09*dx*t
   cap(g.c,u,d,g.w*scale*(1+.15*t),h,M,{a:-.08*t,stroke:I,sw:5,clip:gate})
  }
 }
}
function fileWindow(b){
 const {F,n,s,layout:l,text,word,fit,edges,metric,line,shape,info}=b
 const [x,y]=l.dot||[1111,590]
 if(n===1){
   // The foot of line meets the third wire. Its endpoint is also the
   // pupil, so never put a second dot on top of D's little hollow terminal.
   const m=fit(s,77,982),reach=go(F,7,29),cx=1136,base=682
   text(m,cx,base,0,0,P,{base:true,align:'right'})
   const start=cx-b.metric('line',77).w
   const lead=mix(start,cx,reach)
   line(start,base+23,lead,base+23,M,3.7)
   const u=go(F,22,44)
   if(u>0){
     const wire=new Path2D()
     wire.moveTo(cx,base+23)
     wire.bezierCurveTo(cx+84*u,base+23,cx+64*u,base-70*u,mix(cx,x,u),mix(base+23,y+(l.dot?.[2]||13),u))
     shape(wire,null,{stroke:M,sw:4})
   }
 }else if(n===2){
   const m=fit(s,77,991),chase=go(F,100,140)
   const right=1136+123*chase
   text(m,right,682+170*go(F,100,160),0,0,P,{align:'right',base:true})
 }else if(n===3)protect(b)
 else if(n===4){
   const cut=s.indexOf('your'),a=metric(s.slice(0,cut).trim(),88),d=metric(s.slice(cut),88)
   const [left,right]=l.pages||[610,990]
   const x=800,y=l.baseline??458,alpha=go(F,229,238)
   text(a,Math.min(left,x)-11,y,0,0,I,{align:'right',alpha})
   text(d,Math.max(right,x)+11,y,0,0,I,{align:'left',alpha})
 }else if(n===5){
   const a=fit(s,103,784),y=l.baseline??614
   text(a,800,y,0,0,I)
 }else if(n===6){
   const [a,d]=s.split(' '),lift=1-go(F,378,409)
    const center=190-52*lift
   word(a,394,center,584,153,P,{a:.041*lift,stroke:I,sw:9})
   word(d,1096,center,762,153,P,{a:-.041*lift,stroke:I,sw:9})
 }else if(n===7){
   const parts=s.split(' '),slide=go(F,558,574),right=1314
   const w=616-98*slide,front={base:true,align:'right',stroke:P,sw:6}
   text(parts.slice(0,3).join(' '),right,390,79,w,I,front)
   text(parts.slice(3).join(' '),right,489+47*slide,90,w,I,front)
 }else if(n===8){
   const y=129,q=go(F,618,648)
   word(s,800,y,1176,133,P,{stroke:I,sw:4})
   const slice=below(x=>y+4+.044*(x-800))
   for(const e of edges)shape(e.path,M,{clip:slice})
   const bars=edges.filter(e=>e.s==='I')
   for(const [j,e] of [bars[0],bars.at(-1)].entries()){
    const d=go(F,623+j*8,649+j*5),x=mix(e.x,j?1388:212,d)
    if(d)line(x,212,x,212+20*d,M,4)
   }
 }else if(n===9||n===10){
   const m=fit(s,91,1007),previous=fit(b.rows[8].s,91,1007),start=800-previous.w/2
   text(m,start,798,0,0,P,{align:'left',base:true})
   if(n===10){
    const u=go(F,780,811)*(1-go(F,814,828)),te=start+m.w-b.metric('the',m.z).w*.5
    line(te,700,te,700-44*u,M,2.6)
    if(u>0)b.pin(te,700-44*u,4.6*go(u,0,.38),M)
   }
 }else if(n===11)simulation(b)
}
export function opening(b){
 const {F,s,n,info,text,layout:l}=b
 info.style='wire'
 if(n<=11)fileWindow(b)
 else if(n===13){
   const k=s.indexOf('points'),[x,y]=l.points?.[2]||[1112,347]
   const a=b.metric(s.slice(0,k),84),p=b.metric(s.slice(k),84)
   const t=go(F,1834,1854),tail=b.metric('s',84).w*.5
   text(a,x+tail-p.w,y-41,0,0,I,{base:true,align:'right'})
   text(p,x+tail,y-41+4*t,0,0,t>.5?BLUE:I,{base:true,align:'right'})
   if(t>0)b.line(x,y-29,x,y-29+19*t,BLUE,2.4)
 }else if(n===14){
   const k=s.indexOf('you'),p=s.lastIndexOf(' '),a=s.slice(0,k).trim()
   const [px,py]=l.points?.[2]||[1112,347]
   text(a,384,332,79,529,I)
   text(s.slice(k,p),768,325,91,191,I)
   text(s.slice(p+1),px+51,py+174,91,195,BLUE,{mode:'italic'})
 }else return false
}
