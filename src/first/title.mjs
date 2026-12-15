// A single held title in three measures, not an overlay over a still.
// The line through "at" and the liquid cut in "Three" inherit the same swell
// seen in the pupil. The rewind mark is already inside that pupil at the cut.
import {I,M,P,R,D,BLUE,pi,tau,mix,go,out,pulse,ring,clamp,at,save,clip,fade,rect,page,box,finish,dot,arc,path,line,curve,text,corners,scaleDial,voice,cropped,stage,below} from './kit.mjs'
import {key,band,attack,quick,spring} from '../rhythm/time.mjs'
import {signature} from '../core/credits.mjs'
const {sin,cos,exp}=Math
export function title(c,f){
 const {F,en,shared}=f
 const open=go(F,902,947),breath=go(F,995,1076)
 const rush=go(F,1062,1156),snap=go(F,1145,1209)
 const close=go(F,1181,1209),ebb=go(F,1151,1187)
 const hit=.47*attack(F,1010,37,53)
 const bite=.48*band(F,'treble',5,15),pulseX=.55*go(F,1028,1104)
 const ex=398-43*breath+22*rush+404*snap,ey=493-91*breath+16*rush+29*snap
 const portrait=1570+161*(1-open)+355*breath+1298*rush+1890*snap
 const z=portrait/1672,offset=887-26*breath+17*ebb
 const edge=875+8*go(F,946,997)-61*breath+30*rush
 const story=[],title=[offset,780,650,67]
 const move=go(F,1004,1040)-go(F,1095,1136)
 const gx=24*move,gy=-7*move+6*hit
 const bx=ex+gx*z,by=ey+gy*z
 page(c,I,null)
 const info=clip(c,0,ey-538*open,1600,1076*open,()=>{
   const q=stage(c,f,'K01',ex-409*z,ey-508*z,portrait,{gazeX:gx,gazeY:gy,hair:14*hit})
   const movement=go(F,950,1182)
   const d=go(F,994,1063),e=go(F,1065,1151)
   // The three marks first reflect the open file, then clear into the sea.
   fade(c,go(F,950,968),()=>{
     at(c,bx,by,0,z,()=>{
       const a=movement*pi*1.16+pi*.18*(quick(F,955,978)+quick(F,1012,1044)+quick(F,1067,1105))
       for(let i=0;i<3;i++){
         const spin=i%2?1:-1,b=2*pi*i/3+a*spin
         arc(c,0,0,126+i*19,b,b+.72+2.41*d,i===0?I:P,i===1?5:2.4)
         dot(c,(126+i*19)*cos(b),(126+i*19)*sin(b),i===0?4:2.4,i===0?I:P)
       }
       const k=68-17*hit+45*d+51*e+67*snap+3.2*bite
       dot(c,0,0,k,I)
       save(c,()=>{
         c.arc(0,0,k,0,tau);c.clip()
         if(d<1)for(let j=0;j<3;j++){
            const len=[45,67,89][j]*out(F,948+j*13,971+j*13)
            const y=-18+j*18
            line(c,-len/2-125*d,y,len/2-125*d,y,j===2?M:P,5)
         }
         // The shared unfinished paper boat crosses the eye once.
         const travel=go(F,1014,1154)
         const shipX=mix(-177,216,travel),ph=(F-1000)*.073
         const h=x=>27+(11+7*pulseX)*sin(.021*x-ph)+6*sin(.041*x-.68*ph)-6*attack(F,1094,23,42)
         fade(c,go(F,1013,1046)*(1-ebb),()=>{
           curve(c,-220,220,h,P,2.8,3)
           for(let j=1;j<13;j++){
             const h1=x=>h(x-j*3)+j*9+2*sin(j*.8+ph)
             curve(c,-220,220,h1,j%3?BLUE:M,j%4?1.05:2.3,3)
           }
           const a= Math.atan((h(shipX+4)-h(shipX-4))/8)
           shared.paperboat(c,shipX,h(shipX)-18,89,P,a)
           for(let j=0;j<3;j++)line(c,shipX-37-j*15,h(shipX)+6+j*5,shipX-13,h(shipX)+5+j*5,M,1.5)
         })
       })
       const glow=pulse(F,953,985,1027)+pulse(F,1036,1068,1108)
       at(c,-65+42*e,-66-34*e,-.1+sin(movement*pi)*.2,(1+.51*glow+.46*bite)*(1-ebb),()=>{
          path(c,[[-40,0],[-4,-3],[0,-43],[3,-3],[33,0],[3,3],[0,47],[-3,3]],P)
       })
     })
   })
   const lip=edge+710*go(F,1169,1209)
   path(c,[[lip,0],[1670,0],[1670,900],[lip-156,900]],I)
   line(c,lip-27,155,1510+70*snap,155,R,3)
   line(c,lip-145,837,lip-28,166,M,2)
   if(F>=954)for(let i=0;i<3;i++){
     const k=out(F,954+i*27,982+i*27),y=166+(670-40*i)*k,x=lip-29-(y-166)*.174
     if(k>0&&k<1)line(c,x,y,x+9,y-51,P,5)
   }
   return q
 })
 if(open<1)fade(c,1-open,()=>{line(c,0,ey,1600,ey,P,3);dot(c,ex,ey,85,I);dot(c,ex,ey,86,M,3)})

 const [a,b,d]=en.titleIn.map((at,i)=>go(F,at+(i?0:2),at+[20,23,28][i]))
 const [first,prep,end]=en.titleParts
 const phase=(F-1013)*.064
 const exit=go(F,1160,1192)
 const wave=x=>490+27*(breath-.96*ebb)*sin((x-1070)*.017-phase)
 const surf=x=>809-254*go(F,1033,1149)+(35+11*pulseX)*sin(.013*x-phase)+16*sin(.021*x-.4*phase)-15*hit
 fade(c,a*(1-snap),()=>{
   const shift=670*go(F,1154,1191)
   story.push(voice(c,f,first,first,offset+48*(1-a)+shift,388-9*breath,'serif',197,605,-5,P,652).box)
 })
 fade(c,b*(1-snap),()=>{
   const xx=offset+6+622*go(F,1161,1197)
   story.push(voice(c,f,prep,prep,xx,539,'italic',153,530,-3,M).box)
   const x=xx+184+405*b
   curve(c,xx+175,x,wave,P,2.4,4)
   if(b>.98){
      const chase=x-398*breath+396*rush
      dot(c,chase,wave(chase),8,P)
      dot(c,chase,wave(chase),19+4*hit,M,2.2)
   }
 })
 fade(c,d*(1-snap),()=>{
   const x=offset-6+853*go(F,1166,1200),y=742+55*(1-d)+8*hit
   const draw=col=>voice(c,f,end,end,x,y,'serif',252,815,-8,col,650)
   story.push(draw(P).box)
   if(F>1033){
     save(c,()=>{below(c,surf);draw(M)})
     fade(c,go(F,1040,1084)*(1-go(F,1138,1155)),()=>{
       curve(c,x-37,x+687,surf,P,2.8,4)
       for(let j=1;j<4;j++){
         const b=x+60+158*j+65*sin(phase+2*j)
         curve(c,b-104,b+58,z=>surf(z-3*j)+13*j,BLUE,1.7,5)
       }
     })
   }
 })
 if(F>=956){
   fade(c,1-go(F,1151,1179),()=>{
     const spread=out(F,955,987),x=offset+5
     fade(c,spread,()=>{
       signature(c,x+142+40*(1-spread),117,.31)
       const w=voice(c,f,en.credit,en.credit,x,823,'mono',29,504,-.5,P,550).width
       const k=out(F,965,1024)
       line(c,x+w+31,815,x+w+31+93*k,815,BLUE,2)
       dot(c,x+w+31+93*k,815,4.4,M)
     })
   })
 }
 // Closing eyelids seed the first nested frame of the rewind.
 if(close>0){
   rect(c,0,0,1600,451*close,I);rect(c,0,900-451*close,1600,451*close,I)
   fade(c,sin(pi*close),()=>box(c,800-677*(1-close),447-365*(1-close),1354*(1-close),730*(1-close),M,2.6))
 }
 if(ebb>0)fade(c,ebb,()=>{
    const u=go(F,1178,1209),w=mix(z*37,154,u)
    for(let j=0;j<2;j++){
       const x=mix(bx+(-39+j*42)*z,702+j*158,u),y=mix(by,441,u)
       path(c,[[x,y],[x+w,y-.61*w],[x+w,y+.61*w]],j?P:M)
    }
 })
 return {title,story,ink:P,eye:[ex,ey,85],protect:[...cropped(info),...story]}
}
