// Motion along the three wires, page folds, window and first draft.
// The initial word and count belong to the original locked 13-card score.
import {travel} from '../rhythm/travel.mjs'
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
 const b=go(F,0,15),sw=1-go(F,81,110)
 for(const side of [-1,1]){
   const a=side<0?0:1600,v=side<0?b:go(F,25,42)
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
   const q=side<0?b:go(F,25,42)
   line(c,from,y,mix(from,to,q),y,side<0?M:P,2+6*(1-q))
   if(q>0&&q<1)dot(c,mix(from,to,q),y,8,P)
 }
 for(const [j,n] of [15,42,70].entries()){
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
// The upper corners become the two peaks of the familiar boat. The
// lettering travels with the near paper, below its moving gunwale.
export function origami(c,f,g){
 const {F,shared}=f,{fold,edge,water,off,left:L,right:H,y,keel}=g
 const reach=travel(F,228,253,.46,.45)
 const waterline=keel+15
 if(water>0)fade(c,water*(1-off),()=>{
    for(const d of [-1,1]){
      const x=800+d*291
      line(c,x,waterline,x+d*384*water,waterline,d<0?M:P,3.5)
      line(c,x+d*108,waterline+19,x+d*(108+182*water),waterline+19,d<0?M:P,2.1)
    }
    line(c,619,waterline+33,981,waterline+33,BLUE,2)
 })
 save(c,()=>{
   if(reach<1){c.rect(0,442-342*reach,1600,8+697*reach);c.clip()}
   const u=travel(F,279,335),k=travel(F,270,339)
   const high=[mix(H.shoulder[0],959,k),mix(H.shoulder[1],286+y,k)]
   const dip=[mix(H.crest[0],844,k),mix(H.crest[1],358+y,k)]
   const overlap=[mix(H.rim[0],976,k),H.rim[1]+28*k]
   // The more distant, smaller peak is occluded by the tall one.
   const behind=([x,y])=>[x,y+2]
   path(c,[H.crest,dip,high,H.shoulder,behind(H.outside),behind(H.rim)],M)
   path(c,[L.crest,L.shoulder,behind(L.outside),behind(L.rim)],P)
   if(k>0){
      const reveal=travel(F,299,340)
      const vertex=high.map((v,i)=>mix(v,H.shoulder[i],.25*reveal))
      const foldTip=high.map((v,i)=>mix(v,overlap[i]+(i?0:39),reveal))
      path(c,[high,vertex,foldTip],P)
      path(c,[H.crest,overlap,H.rim],M)
      line(c,...H.crest,...overlap,I,8*k)
      line(c,...L.crest,...L.rim,I,8*k)
      path(c,[L.crest,[L.rim[0]-36*u,L.rim[1]],L.rim],I)
   }
   for(const [d,h] of [[-1,L],[1,H]]){
     const {crest,shoulder,rim,outside,toe,base}=h
     const stock=d<0?P:M,turn=d<0?M:P
     const tab=travel(F,242,267)*(1-travel(F,266,296))
     if(tab>0){
       const A=shoulder.map((p,i)=>mix(p,(d<0?crest:high)[i],.22*tab))
       const B=shoulder.map((p,i)=>mix(p,outside[i],.55*tab))
       path(c,[shoulder,A,B],turn);line(c,...A,...B,I,3*tab)
     }
     // A single V-shaped edge; a thin paper return along each side.
     path(c,[rim,outside,toe,base],stock)
     if(fold>0){
       line(c,...outside,...rim,I,10*fold)
       const Q=[toe[0]-d*58*edge,toe[1]]
       path(c,[outside,toe,Q],turn)
       line(c,...outside,...Q,I,4*edge)
     }
   }
 })
 // The two arrows hand off the crease at different times.
 const grip=travel(F,237,270)
 for(const [d,h] of [[-1,L],[1,H]]){
   const t=travel(F,d<0?264:269,d<0?291:298)
   fade(c,reach*(1-t),()=>{
     const a=h.crest[0]+d*(36+145*t+52*(1-grip))
     const b=h.crest[1]+28+74*t
     shared.pointer(c,a,b,1.15,d<0?M:P,d<0?1.03-.32*t:-.19+.24*t,6)
   })
 }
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
}

// First sight of the incomplete file. The camera follows the blank section,
// enlarging its 40-unit gap to the same 300-unit opening as the next shot.
export function bowFrame(F){
 const d=travel(F,756,829,.43,.47),drift=go(F,878,901)
 const s=Math.pow(7.5/(350.2/340),d),k=s*(350.2/340)
 const head=mix(582.3,800,d)-402*drift,cy=mix(532.06,516,d)-23*drift
 const ox=head-110*k,oy=cy-2*k
 // Use the paper's projected bounds until it has left the camera.
 const left=Math.max(0,ox-289*s,ox-172*k)
 const right=Math.min(1600,ox+951*s,ox-172*k+348*k*out(F,660,723))
 const top=Math.max(351*go(F,807,828),oy-101*k)
 const bottom=645+40*d+215*travel(F,829,853)
 const marks=travel(F,812,842,.35,.43),r=96*go(F,798,829)-11*drift
 const q=clamp((F-829)/72)
 return {head,cy,k,ox,oy,s,top,bottom,left,right,d,r,marks,q}
}
export function focusFile(c,f){
 const {F,en,shared}=f,S=F-649,t=en.echoes
 const settle=go(F,649,677),join=go(F,685,748)
 const aim=go(F,744,794)
 const {head,cy,k,ox,oy,s,top,bottom,left,right,d,r,marks,q}=bowFrame(F)
 const story=[],clipbox=[180,205,1240,439]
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
 // Specify the travelling iris in screen space to avoid two simultaneous zooms.
 const sr=985*travel(F,768,829,.45,.31)/(189*s)
 const [ax,ay]=shared.boatPoint(ox,oy,340*k,0,0),[bx,by]=shared.boatPoint(ox,oy,340*k,0,1)
 clip(c,0,0,1600,Math.round(bottom*f.scale)/f.scale,()=>{
   if(F<829)save(c,()=>{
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
       add(t.summaryLabel,239,255,28,'mono',520,0,930,travel(F,649,670,.19,.37))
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
       if(F>=742&&F<789)fade(c,go(F,742,753)*(1-go(F,775,789)),()=>{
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
   lens(c,f,{head,cy,r,q,ax,ay,bx,by,marks,height:27+109*travel(F,819,881,.35,.39)})
   if(F>829&&F<877){
      const u=go(F,829,877)
      fade(c,sin(pi*u),()=>{
        for(let i=0;i<4;i++){
          const a=pi*(i*.5-u)
          arc(c,head,cy,r+38+i*11,a,a+.82+1.15*u,i===3?P:M,i===0?5:2)
        }
        line(c,head,cy-r-78,head,cy-r-121*u-83,M,3)
        dot(c,head,cy-r-121*u-83,6,P)
      })
   }
   // One draw through the handoff, same paper stroke and same projection.
   clip(c,left,top,right-left,bottom-top,()=>{
      if(F<829)shared.paperboat(c,ox,oy,340*k,I)
      if(sr>0)save(c,()=>{
        if(F<829){c.arc(head,cy,189*sr*s,0,tau);c.clip()}
        shared.paperboat(c,ox,oy,340*k,P)
      })
   })
 })
 fade(c,go(F,887,901),()=>{
   rect(c,0,0,1600,900,I);line(c,0,cy,1600,cy,P,3)
   dot(c,head,cy,r,I);dot(c,head,cy,r+1,M,3)
 })
 if(F>=829)return {ink:P,gap:[[ax,ay],[bx,by]],eye:[head,cy,r],protect:[[ax-17,cy-124,bx-ax+34,248]]}
 return {summary:clipbox,protect:[[ox-172*k,oy-95*k,344*k,165*k]],story,ink:P,focus:[head,cy,k]}
}
function lens(c,f,{head,cy,r,q,ax,ay,bx,by,marks,height}){
   const {F}=f
   if(r>0){
     const z=.733+.058*q
     save(c,()=>{
       c.arc(head,cy,r,0,tau);c.clip()
       stage(c,f,'K01',head-409*z,cy-508*z,1672*z,{F:940})
       dot(c,head-36,cy-34,7,P)
     })
     fade(c,go(F,798,807),()=>dot(c,head,cy,r+9,M,2))
   }
   if(marks>0)fade(c,marks,()=>{
     scaleDial(c,head,cy,r+14,BLUE,1.27*q,60,1)
     for(const [x,y] of [[ax,ay],[bx,by]]){
       const h=height
       line(c,x,y-h,x,y+h,M,3)
       line(c,x-7*marks,y-h,x+7*marks,y-h,M,3)
       line(c,x-7*marks,y+h,x+7*marks,y+h,M,3)
     }
   })
}

// After the compression, the same aperture returns on a stationary sheet.
export function macro(c,f,q){
 const {shared}=f,k=7.5,ox=800-k*110,oy=501,w=340*k
 const [ax,ay]=shared.boatPoint(ox,oy,w,0,0),[bx,by]=shared.boatPoint(ox,oy,w,0,1)
 const head=(ax+bx)/2,cy=(ay+by)/2,r=96
 page(c,I,null)
 lens(c,f,{head,cy,r,q,ax,ay,bx,by,marks:1,height:41+95*go(q,0,.72)})
 clip(c,0,333,1600,567,()=>shared.paperboat(c,ox,oy,w,P,0,0))
 return {ink:P,gap:[[ax,ay],[bx,by]],eye:[head,cy,r],protect:[[ax-17,cy-124,bx-ax+34,248]]}
}
