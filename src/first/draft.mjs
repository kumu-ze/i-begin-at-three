// The instrument break. A folded file becomes a set of editable points.
import {I,M,P,D,BLUE,pi,tau,mix,go,out,pulse,clamp,at,save,clip,fade,rect,page,box,dot,arc,path,line,curve,text,corners,screen,below} from './kit.mjs'
const {sin,cos}=Math
// Use the same drawing for the two folded faces and the original open hull.
export function fold(c,f,x,y,size,a,amount,ink){
 const k=size/340,F=f.F
 at(c,x,y,a,k,()=>{
   const top=-91-81*(1-amount),corner=-5+104*(1-amount)
   path(c,[[-164,corner],[-25,top],[-8,13]],M)
   path(c,[[-8,13],[-25,top],[18,-27],[43,-47],[77,4]],ink)
   path(c,[[-164,corner],[-8,14],[92,62],[-94,62]],M)
   path(c,[[-164,corner],[-25,top],[-8,13],[91,62]],I,2.6)
   line(c,-94,62,-8,14,BLUE,1.8)
 })
}
export function archive(c,f,t=(f.F-1210)/98){
 const F=f.F
 if(F<1308){
   // Three sides of the old window recede on a single axis.
   const punch=go(F,1212,1234)*(1-go(F,1283,1308))
   for(let j=0;j<3;j++){
     const u=(j*.333333+.72*t)%1,s=.5+1.37*(1-u)**2
     fade(c,sin(pi*u)*punch,()=>at(c,800,447,0,s,()=>{
       for(const d of [-1,1]){
         const col=d===-1?M:P
         const x=486*d
         path(c,[[x,-257],[x+d*87,-315],[x+d*87,315],[x,257]],j===1?D:col)
         line(c,x,-257,x,257,I,3)
         line(c,x,-257,x-d*165,-257,col,3)
         line(c,x,257,x-d*107,257,col,2)
         if(j===1)for(let i=0;i<3;i++)line(c,x+14*d,-214+22*i,x+66*d,-242+22*i,M,5)
       }
     }))
   }
 }
}
export function send(c,f,x,y,a,w,p){
 const F=f.F,t=go(F,1484,1540)
 const wind=go(F,1484,1495)*(1-go(F,1533,1566))
 const edge=go(F,1511,1567)
 fade(c,wind,()=>{
   // The paper leaves three fading ink swaths from its own creases.
   for(let j=0;j<3;j++){
     const sy=y+62*j+27,xx=x-95-31*j
     const q=z=>sy-198*(1-z/(xx+17))+37*sin(z*.007-3*t+j*.37)
     const a=[],b=[]
     for(let i=0;i<=64;i++){
       const v=i/64,z=mix(93,xx,v),d=Math.pow(sin(v*pi),1.2)
       a.push([z,q(z)+d*(44-13*j)]);b.push([z,q(z)])
     }
     path(c,[...a,...b.reverse()],j===0?M:j===1?I:BLUE)
   }
 })
 fade(c,go(F,1484,1500)*(1-go(F,1526,1554)),()=>fold(c,f,x,y,w,a,1,P))
 // A large diagonal fold anticipates the backlight behind A01.
 if(edge>0)path(c,[[65,818],[65+890*edge,818-63*edge],[65+563*edge,818-742*edge],[65+374*edge,818-712*edge],[65+582*edge,818-35*edge]],M)
}
export function preview(c,f){
 const F=f.F,left=137,y=328,h=210,w=398
 const ready=go(F,1373,1415),scan=go(F,1390,1441),send=go(F,1445,1484)
 const l=left-w*(.5-.5*ready),right=left+w
 const e=277+58*ready,d=557+58*send,rot=-.08
 fade(c,ready,()=>{
   const rise=169*send
   path(c,[[left-15,y-26],[right+26,y-26-rise*.18],[right+26,y+h+21],[left-15,y+h+21+rise*.23]],D)
   for(let j=0;j<4;j++){
     const top=303-27*j*scan,bottom=left+49*j
     path(c,[[left,top],[right-47*j,top],[right-47*j,top+5],[left,top+5]],j%2?BLUE:M)
     line(c,left-25,top,left-25,y+h,BLUE,1.4)
   }
   clip(c,left,y,w*scan,h,()=>fold(c,f,336,439,291,rot,go(F,1389,1445),I))
   if(scan>0&&scan<1)line(c,left+w*scan,y-20,left+w*scan,y+h+19,M,4)
   const p=go(F,1427,1470),start=552
   for(let j=0;j<3;j++){
     const z=609+14*j,b=start+(788-j*134)*p
     line(c,start,z,b,z,j===1?P:BLUE,2)
     dot(c,b,z,4*p,j===1?P:M)
   }
 })
}

export function reply(c,F,x,y,right){
 const aim=go(F,1570,1622),foldIn=go(F,1623,1677),out=go(F,1675,1708)
 const wid=(right-x)*.82
 if(wid<=0)return
 const h=z=>y+(15+29*foldIn)*sin(pi*2*(z-x)/wid)*sin(pi*foldIn)
 fade(c,aim,()=>{
   const k=sin(pi*foldIn)
   if(k>0){
     for(let i=0;i<6;i++)curve(c,x,right-20,z=>h(z)+k*(11+10*i),i%2?BLUE:M,i%3?1.8:5,4)
   }
   curve(c,x,right,h,I,4,4)
   dot(c,x,y,7+117*out,BLUE,2)
   if(out>0){
     for(let i=0;i<3;i++){
       const rad=(61+i*28)*out
       arc(c,x,y,rad,-out*pi+i,-out*pi+i+pi*out,i===1?M:I,i===1?8:2)
     }
   }
 })
}
// The cursor follows one curve and its construction lines visibly turn the
// straight page into an oscillation. The endpoint never detaches from it.
export function construction(c,F,tip,fn){
 const p=go(F,1709,1761),off=1-go(F,1926,1956)
 if(!p||!off)return
 const first=209,last=1382
 fade(c,Math.min(1,p*3)*Math.min(1,off*3),()=>{
   const a=go(F,1734,1814),b=go(F,1876,1956)
   const base=731+51*sin(pi*a)
   // Ruled drawing sheet becomes a set of raised triangular folds.
   const depth=go(F,1761,1930)
   const low=z=>645+(fn(z)-456)*(.13+.58*depth)+58*(1-a)+355*(1-p*off)
   const low2=z=>low(z)+158-89*depth
   const left=-10,right=1610
   below(c,low,M,left,right)
   below(c,low2,I,left,right)
   for(let j=0;j<6;j++){
     curve(c,left,right,z=>low2(z)+14+20*j+26*b,j===0?M:BLUE,j%3?1.8:3.3,7)
   }
   for(let i=0;i<=16;i++){
     const z=first+i*(last-first)/16,lo=low(z),hi=mix(455,fn(z),go(F,1754+6*i,1793+i*6))
     const l=i%4?6:14
     line(c,z,lo,z,lo+l,I,2.4)
     if(i===4||i===8||i===12){
       const near=go(F,1748+i*5,1780+i*5)
       if(near>0)fade(c,.76*near,()=>{
         line(c,z,lo+12,z,hi,BLUE,1.6)
         dot(c,z,lo+15,7,I);dot(c,z,lo+15,3.1,P)
       })
     }
   }
   if(F>=1761){
     const x=tip,y=fn(x),m=(fn(x+2)-fn(x-2))/4
     const size=out(F,1768,1800)*(1-go(F,1916,1945))
     if(size>0){
       const a=x-145*size,b=x+145*size
       line(c,a,y+(a-x)*m,b,y+(b-x)*m,BLUE,2)
       for(const z of [a,b]){
         dot(c,z,y+(z-x)*m,8*size,I);dot(c,z,y+(z-x)*m,4.4*size,P)
       }
       dot(c,x,y,14,I);dot(c,x,y,8,M)
       const d=.57*size,sw=(F-1761)*.048
       arc(c,x,y,34,sw,sw+pi*d,BLUE,2.7)
     }
   }
 })
}
