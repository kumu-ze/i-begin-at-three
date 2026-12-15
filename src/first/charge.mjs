// Motion along the three wires, page folds, window and first draft.
// The initial word and count belong to the original locked 13-card score.
import {I,M,P,R,D,BLUE,pi,tau,mix,go,out,pulse,ring,clamp,at,save,clip,fade,rect,page,box,finish,dot,arc,path,line,curve,text,corners,scaleDial,voice,mono,cropped,stage,manuscript,screen} from './kit.mjs'
const {sin,cos}=Math
export function current(c,F,x,y,r){
 const power=out(F,0,16),end=1-go(F,92,115)
 fade(c,end,()=>{
   for(const side of [-1,1]){
     const a=side<0?124:1476,b=side<0?380:1220
     const Y=119,base=side<0?329:521
     const u=go(F,3,42)
     path(c,[[a,Y],[a+side*0,Y+(base-Y)*u],[mix(a,b,go(F,39,71)),Y+(base-Y)*u]],BLUE,2)
     const z=go(F,14,49)
     dot(c,a,Y+(base-Y)*z,7*power,side<0?P:M)
     for(let j=0;j<3;j++){
       const p=go(F,15+j*12,39+j*12)
       if(p>0)line(c,a-7*side,Y+29+18*j,a-7*side-52*side*p,Y+29+18*j,M,2.5)
     }
   }
 })
 // The terminals travel the same return path as the bookend split. Each
 // passing crest drops a short echo below the cable before Three appears.
 const b=go(F,0,32),sw=1-go(F,81,110)
 for(const side of [-1,1]){
   const a=side<0?0:1600,v=side<0?b:go(F,14,44)
   const head=mix(a,side<0?x-r:x+r,v)
   const rise=Math.sin(pi*v)
   if(rise>.001)for(let j=1;j<=3;j++){
     const l=107+j*66
     fade(c,rise*(1-.16*j),()=>{
       const h=X=>y+j*8+rise*(29-5*j)*sin(pi*(X-head)/l)*sin(2*pi*(X-head)/l+F*.14)
       curve(c,side<0?head-l:head,side<0?head:head+l,h,j===1?M:BLUE,j===1?2.7:1.6,3)
     })
   }
 }
 for(const side of [-1,1]){
   const from=side<0?0:1600,to=side<0?x-r:x+r
   const q=side<0?b:go(F,14,44)
   line(c,from,y,mix(from,to,q),y,side<0?M:P,2+6*(1-q))
   if(q>0&&q<1)dot(c,mix(from,to,q),y,8,P)
 }
 for(const [j,n] of [21,43,71].entries()){
   const u=go(F,n-3,n+30),k=sin(pi*u)
   if(k>.001){
     const tx=488+625*[.68,.84,1][j]+(j===2?23:22),ty=[329,424,521][j]
     const rad=13+u*(55+j*15)
     fade(c,k*sw,()=>{
       dot(c,tx,ty,rad,M,2.8)
       arc(c,tx,ty,rad+11,u*5,u*5+pi*.82,P,4)
       line(c,tx+23,ty,tx+23+u*(185-j*55),ty,M,2.5)
     })
   }
 }
 if(F>=84){
   const k=pulse(F,84,118,143),u=go(F,84,143)
   fade(c,k,()=>{
     for(let i=1;i<4;i++)arc(c,x,y,r+13+i*14,pi*(u*2+.51*i),pi*(u*2+.51*i+1.36),i===2?P:M,i===2?3:2)
     scaleDial(c,x,y,r+67,BLUE,-u*1.6,42,.93)
   })
 }
}
export function hinge(c,F,mat,d){
 const [[nx,ny],[fx,fy],[rx,ry],[mx,my]]=mat
 const u=go(F,232,294),lift=go(F,289,357),collapse=go(F,341,389)
 const y=mix(fy,ry,.5),x=nx+d*(Math.abs(fx-nx)*(.19+.63*u))
 save(c,()=>{
   c.moveTo(nx,ny);for(let i=1;i<4;i++)c.lineTo(...mat[i]);c.closePath();c.clip()
   const l=177+282*lift,corner=fx-d*l
   path(c,[[fx,fy],[corner,fy],[fx,fy+143+84*lift]],d<0?M:P)
   path(c,[[fx,fy+143+84*lift],[corner,fy],[fx-d*(78+92*lift),fy+128]],I)
   const down=out(F,d<0?252:263,326),w=482*down
   path(c,[[nx,my],[nx+d*w,my],[nx+d*w*.71,my-92*down]],d<0?M:P)
   for(let j=0;j<5;j++)line(c,nx,my-2*j,nx+d*w,my-(22+20*j)*down,I,1.45)
   const open=go(F,274,318)
   for(const a of [0,1]){
     const X=x+d*(63*a-17),y0=ny+(fy-ny)*u+13+a*12
     line(c,nx,y0,X,y0,I,2.6)
     dot(c,X,y0,5*open,I)
   }
   if(collapse>0){
     path(c,[[fx,fy],[fx,ry],[fx-d*387*collapse,ry],[fx-d*115*collapse,fy]],I)
     line(c,fx-d*132*collapse,fy,fx-d*412*collapse,ry,BLUE,3)
   }
 })
}

// View from the room. Scale around the head, pass three receding sheets,
// then let a close foreground edge wipe to the over-shoulder drawing.
export function colonnade(c,f,heroX,heroY,z,over){
 const F=f.F,dist=go(F,392,561),slide=go(F,561,638)
 const left=heroX-401*z,right=heroX+1081*z,top=heroY-236*z,bottom=heroY+141*z
 const x=heroX+88*z
 clip(c,left+2,top+2,right-left-4,bottom-top-4,()=>{
   // The letterpress walk is confined to the distant wall.
   const offset=(F-389)*3.2
   fade(c,.15,()=>manuscript(c,Math.max(106,left+15),top,Math.min(278,heroX-left-91),560,offset,I,1))
   if(!over){
     for(let j=0;j<4;j++){
       const v=(j*.255+.34+dist*.83)%1,p=v*v
       const a=left+237-339*p,b=right-251+417*p
       const lo=bottom-11-95*p,hi=top+44*p
       fade(c,sin(pi*v)*.73,()=>{
         path(c,[[a,hi],[a+53*p,hi+102*p],[a+53*p,lo-74*p],[a,lo]],M)
         line(c,a+54*p,hi+105*p,a+54*p,lo-74*p,I,1.7)
         line(c,b,hi,b,lo,BLUE,2.7)
       })
     }
   }
   const a=over?812:659
   const sy=over?568:523
   const q=go(F,438,553)
   for(let j=0;j<4;j++){
      const u=out(F,(over?559:432)+14*j,(over?591:473)+14*j)
      const w=over?487:655,b=a+w*u
      if(!u)continue
      const yy=sy+14*j
      if(!over)line(c,a,yy,b,yy,j?BLUE:I,j?1:3.2)
      if(j===0&&!over)dot(c,b,yy,6.5,BLUE)
   }
   if(!over)fade(c,q*.81,()=>{
     const p=(F-456)/75
     for(let j=0;j<3;j++){
        const x=701+j*122+162*q,y=525+14*j
        path(c,[[x,y],[x+69,y],[x+51,y-11]],j===0?I:BLUE)
     }
   })
 })
 if(!over){
   for(let i=0;i<8;i++){
     const v=((F-388)*.0043+i*.125)%1
     const y=bottom+(850-bottom)*v*v
     if(y>=680+119*dist||y<bottom+6)continue
     fade(c,(1-v)*.85,()=>line(c,left-76,y,right+60,y,BLUE,1.5))
   }
 }
}
export function jamb(c,F){
 if(F<531||F>=579)return
 const p=go(F,531,579),x=1767-2306*p
 path(c,[[x+27,197],[x+252,197],[x+79,857],[x-104,857]],I)
 line(c,x+46,197,x-85,857,M,4)
 line(c,x+71,197,x-60,857,P,2)
}

// First sight of the incomplete file. The camera follows the blank section,
// enlarging its 40-unit gap to the same 300-unit opening as the next shot.
export function focusFile(c,f){
 const {F,en,shared}=f,S=F-649,t=en.echoes
 const settle=go(F,649,677),join=go(F,685,748)
 const aim=go(F,744,794),sr=go(F,799,827),d=go(F,782,829),pulse=sin(pi*go(F,742,802))
 const k=(350.2/340)*Math.exp(Math.log(7.5/(350.2/340))*d)
 const head=mix(582.3,800,d),cy=mix(532.06,516,d)
 const ox=head-110*k,oy=cy-2*k,draw=out(F,660,723)
 const story=[],clipbox=[180+617*(1-settle),205,6+1234*settle,439]
 page(c,I,null)
 // Old pages pulled in from the edge. Only one sheet survives the fold.
 const recollect=1-go(F,690,777)
 fade(c,recollect*settle,()=>{
   for(let j=3;j>0;j--){
     const n=go(F,654+14*j,706+14*j),a=j*30*(1-n)
     const top=138-23*j+54*n,l=155-a*1.05,r=1445+a
     path(c,[[l,top+a],[r,top-a],[r,529],[l,591]],D)
     line(c,l,top+a,r,top-a,j===1?M:BLUE,j===1?4:2)
     line(c,l,top+a,l,584,BLUE,1.5)
     for(let i=0;i<3;i++)line(c,l+22+i*78,top+a+13,l+69+i*78,top+a+13,M,3.8)
   }
 })
 const s=k/(350.2/340)
 const clipY=645+40*d
 clip(c,0,0,1600,clipY,()=>{
   save(c,()=>{
     c.translate(ox,oy);c.scale(s,s);c.translate(-469,-530)
     clip(c,...clipbox,()=>{
       rect(c,180,205,1240,439,P)
       rect(c,180,205,1240,78,M)
       const add=(full,x,y,size,mode='mono',wt=520,sp=0,width=1e5,m=1)=>{
          const shown=full.slice(0,Math.ceil(m*full.length))
          const l=voice(c,f,full,shown,x,y,mode,size,wt,sp,I,width)
          if(shown)story.push(l.box)
          return l
       }
       add(t.summaryLabel,239,255,28)
       const v=out(F,654,692)
       line(c,700,325,700,325+275*v,I,2.5)
       add(t.summaryFile,771,390,40,'mono',520,0,597,out(F,662,706))
       const speech=add(t.summary,766,500,55,'serif',590,-1,610,go(F,672,709))
       if(speech.end>766)line(c,770,543,Math.min(1365,speech.end),543,BLUE,2.5)
       const dash=go(F,733,749)
       if(F<754)shared.caret(c,speech.end+13,484+51*dash,52,BLUE,true)
       // A compressed spring of lines under the small craft. Its last
       // wavelet lands precisely on the absent section of the hull.
       fade(c,Math.sin(pi*go(F,680,780)),()=>{
        for(let j=0;j<3;j++){
          const span=(174-26*j)*Math.sin(pi*go(F,681+j*5,774))
          curve(c,466-span,466+span,x=>606+j*10+(4-j)*sin(x*.043-S*.118+j*.45),BLUE,j===0?2.4:1.45,3)
        }
        const target=582.3,cy=532.06
        for(const j of [0,1]){
          const q=go(F,694+j*13,733+j*13)
          fade(c,sin(pi*q)*.9,()=>dot(c,target,cy,12+q*57,BLUE,1.75))
        }
       })
       fade(c,Math.sin(pi*join)*.55,()=>{
          for(let j=0;j<3;j++)curve(c,232,648,z=>409-14*j-34*sin(z*.014-S*.06)-36*join,BLUE,j===0?3:1.5)
       })
       // File selection moves from the end of the sentence to the missing
       // line. A writing hand does not get to close the gap in this scene.
       const sweep=go(F,742,781),a=mix(1287,582.3,sweep),b=mix(545,532,sweep)+36*sin(pi*sweep)
       if(F>=742&&F<806)fade(c,go(F,742,753)*(1-go(F,782,806)),()=>{
         shared.pointer(c,a,b,.96,P,-.23+.31*sweep,4.6)
       })
       if(aim>0)fade(c,go(F,762,783),()=>{
         const r=19+17*aim,ry=532
         dot(c,582.3,ry,r,BLUE,1.8)
         for(let j=0;j<3;j++)arc(c,582.3,ry,r+5+8*j,aim*tau+.93*j,aim*tau+.93*j+pi*.6,BLUE,1.4)
       })
       if(sr>0){
         const radius=189*sr
         dot(c,582.3,532.06,radius,I)
       }
     })
   })
   const left=Math.max(clipbox[0],ox-172*k),right=Math.min(clipbox[0]+clipbox[2],ox-172*k+348*k*draw)
   const base=333*go(F,807,828)
   clip(c,left,Math.max(base,oy-101*k),right-left,175*k,()=>{
      shared.paperboat(c,ox,oy,340*k,I)
      if(sr>0)save(c,()=>{
        c.arc(head,cy,189*sr*s,0,tau);c.clip()
        shared.paperboat(c,ox,oy,340*k,P)
      })
   })
   if(F>=801){
     const r=mix(10,96,go(F,801,829))
     save(c,()=>{
       c.arc(head,cy,r,0,tau);c.clip()
       const z=.733
       stage(c,f,'K01',head-409*z,cy-508*z,1672*z,{F:940})
     })
     dot(c,head,cy,r+9,M,2)
   }
 })
 return {summary:clipbox,protect:[[ox-172*k,oy-95*k,344*k,165*k]],story,ink:P,focus:[head,cy,k]}
}
