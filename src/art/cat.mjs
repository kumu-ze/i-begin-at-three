// One tabby. Coordinates in the root space of the ten provided SVGs.
// The old kitten never appears underneath. One opaque contour is chosen per frame.
import {stride} from './stride.mjs'
import {tabby} from './tabby-data.mjs';
import {I,P,M,rad,turn,fix,smooth,pulse,sat,mix} from './vector.mjs';
import {track} from './expressions.mjs';
const pins={
 run:{band1:[570,85],band2:[597,71],sole:[110,390]},
 sniff:{band1:[544,72],band2:[562,55],sole:[230,449]},
 land:{band1:[456,68],band2:[473,53],sole:[187,449]},
 sit:{band1:[98,522],band2:[121,533],sole:[158,565]},
 drift:{band1:[478,596],band2:[470,626],sole:[223,555]}
};
export const catPoses=Object.fromEntries(Object.keys(tabby).map(id=>{
 const {pins:source,headScale}=tabby[id],{band1:a,band2:b}=pins[id];
 return [id,{...source,...pins[id],bands:[(a[0]+b[0])/2,(a[1]+b[1])/2],scale:1/headScale}];
}));
const choose=F=>F>=9044&&F<9052?'sit':F>=9052?'drift':F>=4833?'sniff':F>=4312?'sit':F>=4267?'land':F>=4226?'run':F>=4054?'sniff':F>=4034?'land':'run';
// At the window the curl unwinds, so the tip stays down after the second stripe
// disappears. Match the topology of the supplied sniff contour, no second cat.
const down={
 '484,263':[536,200], '595,241':[619,193], '671,76':[747,275], '587,74':[726,450],
 '550,73':[723,503], '559,132':[703,566], '524,122':[666,545],
 '482,109':[642,523], '524,24':[660,492], '591,24':[667,448],
 '726,24':[676,373], '681,225':[642,256], '552,293':[509,254],
 '523,58':[700,526], '555,57':[677,533], '568,83':[654,517],
 '561,93':[657,505], '546,68':[678,520], '516,69':[705,514],
 '544,39':[714,504], '574,43':[687,510], '588,74':[660,495],
 '576,76':[663,483], '566,53':[690,499], '534,47':[718,492],
 '533,103':[674,542], '544,72':[680,519], '562,55':[690,495], '553,63.5':[685,507]
};
const liftTip={
 '484,263':[515,200], '595,241':[654,249], '671,76':[672,342], '587,74':[724,279],
 '550,73':[750,248], '559,132':[708,217], '524,122':[728,201],
 '482,109':[755,185], '524,24':[812,256], '591,24':[768,317],
 '726,24':[709,400], '681,225':[600,331], '552,293':[504,263],
 '523,58':[772,237], '555,57':[744,232], '568,83':[731,246],
 '561,93':[727,234], '546,68':[747,220], '516,69':[766,224],
 '544,39':[780,261], '574,43':[748,252], '588,74':[730,272],
 '576,76':[733,259], '566,53':[750,244], '534,47':[779,249],
 '533,103':[745,215], '544,72':[747,233], '562,55':[753,257], '553,63.5':[750,245]
};
const carry={
 '484,263':[520,194], '595,241':[607,203], '671,76':[634,356], '587,74':[719,356],
 '550,73':[751,356], '559,132':[795,340], '524,122':[792,369],
 '482,109':[788,421], '524,24':[729,415], '591,24':[700,409],
 '726,24':[604,396], '681,225':[565,294], '552,293':[504,244],
 '523,58':[759,352], '555,57':[765,374], '568,83':[760,409],
 '561,93':[748,411], '546,68':[753,377], '516,69':[747,353],
 '544,39':[735,355], '574,43':[741,379], '588,74':[736,413],
 '576,76':[724,413], '566,53':[732,379], '534,47':[723,356],
 '533,103':[779,380], '544,72':[754,383], '562,55':[730,384], '553,63.5':[742,383.5]
};
const near=new Set(['face','eye','cheek','nose','brow','ear-near','ear-far','head']);
const paw=g=>g.startsWith('hind-')||g.startsWith('fore-');
function poseFlex(F,id,opt,src){
 const t=(...a)=>track(F,...a),go=(a,b)=>smooth(a,b,F),p=(a,b,c)=>pulse(a,b,c,F);
 const [hx,hy]=src.head,[tx,ty]=src.tail;
 const flight=id==='run',landing=id==='land',hook=id==='sniff',drift=id==='drift',sit=id==='sit',second=F>4201;
 const hit=second?4278:4034;
 const purr=hook?p(4978,4992,5006):0;
 const nose=hook?(go(4078,4090)-go(4093,4101)):0;
 const shy=hook?p(4093,4105,4128):0;
 const load=landing?pulse(hit-2,hit+7,hit+23,F):0;
 const landingLift=landing?1-go(hit+1,hit+9):0;
 const gait=flight?pulse(0,13,second?41:30,F-(second?4226:4004)):0;
 const lag=flight?pulse(0,15,second?41:30,F-6-(second?4226:4004)):0;
 const lift=drift?p(9051,9076,9099):0;
 const ear=(opt.ear??(hook?(-9*p(4063,4078,4094)+5*shy):flight?6*gait:drift?7*lift:sit?-3*p(4312,4324,4350):2*load));
 const tilt=opt.head??(hook?(-2.4*nose+3*shy):drift?(-8*lift):flight?-2.7*gait:sit?-1.8*p(4312,4336,4375):-2*load);
 const tail=opt.tail??(hook?t(4054,8,4082,0,4101,-4,4124,6,4151,-9,4172,0,4195,0,4215,16,4224,12,4225,12,4833,0):
  flight?13*lag-4:landing?-6+12*pulse(hit+1,hit+12,hit+29,F):drift?(-11*lift+5*go(9080,9098)):0);
 const coil=hook?t(4108,0,4132,-17,4151,-32,4177,0,4195,0,4224,14,4225,14,4833,0):0;
 const drop=hook?sat(opt.tailDrop??go(5010,5063)):0;
 const arm=hook?5*p(4054,4075,4106)-11*go(4108,4145)+6*go(4202,4224)+5*go(4810,4833):0;
 const reach=(opt.extend??(11*nose-7*shy));
 const driftLate=drift?p(9059,9083,9106):0;
 const sitRest=sit?1-go(4312,4348):0;
 function move(g,x,y){
   let u=x,v=y;
   if(g==='tail'||g==='tail-bands'){
     if(hook&&drop>0){
       // Swing around the tail root. The two coloured cuts always use this
       // same mapping, including the downward acceleration as the panel goes.
       const a=rad(69*sat(drop*2.0)),d=1+drop*.09;
       [u,v]=turn(x,y,tx,ty,a);
       u+=drop*55*smooth(0,117,Math.hypot(x-tx,y-ty));
       v=ty+(v-ty)*d;
       const key=[x,y],q=down[key],h=carry[key],l=liftTip[key];
       const f=smooth(.23,.51,drop),j=smooth(.51,.73,drop),g=smooth(.73,1,drop);
       if(q){u=mix(mix(mix(u,l[0],f),h[0],j),q[0],g);v=mix(mix(mix(v,l[1],f),h[1],j),q[1],g)}
     }else if(sit){
       const k=smooth(298,108,x);
       v-=k*34*sitRest;u-=k*13*sitRest;
     }else{
       const w=smooth(24,133,Math.hypot(x-tx,y-ty));
       [u,v]=turn(x,y,tx,ty,rad(tail*(.57+.43*w)));
       u+=w*coil;
       if(drift){v+=23*w*driftLate;u-=w*21*driftLate}

       if(landing)v+=5*load;
     }
     return [u,v];
   }
   if(near.has(g)){
     if(g.startsWith('ear')){
       const [ax,ay]=src.nose;
       [u,v]=turn(x,y,ax+(g==='ear-near'?124:55),ay-93,rad(ear*(g==='ear-near'?1:.72)));
     }
     [u,v]=turn(u,v,hx,hy,rad(tilt));u-=reach;

     v+=10*load+5*shy;
   }else if(paw(g)){
     if(hook&&g==='fore-far')[u,v]=turn(x,y,236,319,rad(arm));
     if(flight){
       if(g.startsWith('fore'))[u,v]=turn(x,y,247,275,rad((g==='fore-far'?9:-9)*gait));
       else [u,v]=turn(x,y,421,257,rad((g==='hind-far'?12:-13)*lag));
     }
     if(landing){
       const weight=smooth(262,436,y);
       v+=10*load*(1-weight);
       if(g.startsWith('hind')){v-=28*weight*landingLift;u+=13*weight*landingLift}
     }
     if(drift){
       const fore=g.startsWith('fore');
       [u,v]=turn(x,y,fore?221:302,fore?297:405,rad((g==='fore-near'?-4:g==='fore-far'?8:g==='hind-near'?-6:10)*lift));
       if(!fore){const bend=smooth(382,487,y);u+=(g==='hind-near'?7:-22)*bend}
       else{u+=(g==='fore-near'?6:-3)*smooth(295,345,y)}
     }
   }else{
     const chest=smooth(381,175,x)*smooth(405,306,y);
     u-=chest*reach*.7;v-=purr*(g==='bib'?7:3*chest);
     v+=load*(9-17*smooth(314,188,y)*smooth(195,299,x));
     if(g==='bib')v+=4*shy;
     if(sit)v+=7*eat(y)*sitRest;
   }
   return [u,v];
 }
 const eat=y=>smooth(469,352,y);
 return move;
}
const bucket=()=>[Infinity,Infinity,-Infinity,-Infinity];
function include(box,x,y){
 box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);
}
function merge(box,item){
 if(Number.isFinite(item[0])){include(box,item[0],item[1]);include(box,item[2],item[3])}
}
const rect=(box,pad=0)=>Number.isFinite(box[0])?[box[0]-pad,box[1]-pad,box[2]-box[0]+2*pad,box[3]-box[1]+2*pad].map(fix):[0,0,0,0];
// Bound every quadratic and cubic at its derivative roots, not the atlas edges.
function trace(box,x,y,pts){
 const n=pts.length;
 include(box,pts[n-2],pts[n-1]);
 if(n===2)return;
 for(let j=0;j<2;j++){
  const a=j?y:x,b=pts[j],c=pts[2+j],d=pts[4+j];
  const test=t=>{
   if(!(t>0&&t<1))return;
   const s=1-t;
   const z=n===4?a*s*s+2*s*t*b+t*t*c:a*s*s*s+3*s*s*t*b+3*s*t*t*c+t*t*t*d;
   box[j]=Math.min(box[j],z);box[j+2]=Math.max(box[j+2],z);
  };
  if(n===4)test((a-b)/(a-2*b+c));
  else{
   const A=d-3*c+3*b-a,B=2*(c-2*b+a),C=b-a;
   if(Math.abs(A)<1e-9){test(-C/B);continue}
   const q=B*B-4*A*C;
   if(q>=0){const root=Math.sqrt(q);test((-B+root)/(2*A));test((-B-root)/(2*A))}
  }
 }
}
function poseFrame(opt){
 const {F=4064,pose=choose(F),x=0,y=0,angle=0,paper=false,scale=1,pivot='body'}=opt;
 const src=catPoses[pose];if(!src)throw Error('Bad kitten pose '+pose);
 const move=poseFlex(F,pose,opt,src),at={};
 for(const [name,group] of Object.entries({nose:'nose',eye:'eye',head:'head',tail:'tail',tailTip:'tail',bands:'tail',band1:'tail',band2:'tail',body:'body',sole:'fore-near',raisedPaw:'fore-far'}))
    at[name]=move(group,...src[name]);
 const [a,b]=Array.isArray(pivot)?pivot:at[pivot];
 const k=scale*src.scale,cs=k*Math.cos(angle),sn=k*Math.sin(angle);
 const map=([u,v])=>[x+(u-a)*cs-(v-b)*sn,y+(u-a)*sn+(v-b)*cs];
 const points=Object.fromEntries(Object.entries(at).map(([key,pos])=>[key,map(pos).map(fix)]));
 const shapes=tabby[pose][paper?'paper':'ink'].map(([g,col,pad,ops])=>
   [g,col,pad,ops.map(([op,...nums])=>{
     const coords=[]
     for(let i=0;i<nums.length;i+=2)coords.push(...map(move(g,nums[i],nums[i+1])).map(fix))
     return [op,...coords]
   })])
 return {points,k,src,pose,shapes}
}
export function cat(ctx,opt={}){
 const {layer='all',paper=false}=opt
 const base=poseFrame(opt)
 const {pose,k,src}=base
 const {points,shapes}=opt.from&&opt.phase<1?stride(poseFrame({...opt.from,paper}),base,opt.phase,pose,opt.tailTime):base
 const sections={all:bucket(),tail:bucket(),head:bucket(),body:bucket(),arms:bucket(),paws:bucket(),bands:bucket(),ear:bucket(),band1:bucket(),band2:bucket()};
 let bandsD='',tailD='',headD='',mask='',glyphs=[];
 const small=opt.small??((src.view[2]-56)*k<112);
 for(const [g,col,toes,ops] of shapes){
   if(small&&toes&&col!==(paper?P:I))continue;
   const band=g==='tail-bands',tail=g==='tail'||band,head=near.has(g),arm=paw(g);
   const box=bucket();
   let d='',last=[0,0],unit=0;
   for(const [op,...nums] of ops){
    d+=op;
    if(op==='Z')continue;
    if(op==='M')unit++;
    const pts=nums.map(fix);
    trace(box,...last,pts);if(band)trace(sections['band'+unit],...last,pts);
    d+=pts.join(' ');last=pts.slice(-2);
   }
   merge(sections.all,box);
   merge(sections[tail?'tail':head?'head':arm?'arms':'body'],box);
   if(toes)merge(sections.paws,box);
   if(g.startsWith('ear'))merge(sections.ear,box);
   if(band){bandsD+=d;merge(sections.bands,box)}
   if(g==='tail')tailD+=d;
   if(g==='face'||g.startsWith('ear')&&col===(paper?P:I))headD+=d;
   if(col===(paper?P:I))mask+=d;
   if(layer==='all'||layer==='tail'&&tail||layer==='bands'&&band||layer==='body'&&!tail||layer==='head'&&head||layer===g){
      const color=band?(opt.color??M):col;
      if(ctx){
        const path=new Path2D(d);
        if(band){ctx.save();ctx.clip(new Path2D(tailD))}
        ctx.fillStyle=color;ctx.fill(path);
        if(band)ctx.restore();
      }
      if(opt.svg)glyphs.push({name:g,fill:color,d});
   }
 }
 const bounds=rect(sections.all),tailBox=rect(sections.tail),pawBox=rect(sections.paws);
 const protect=['head','body','arms','tail'].map(s=>rect(sections[s],3));
 const bandBoxes=[rect(sections.band1),rect(sections.band2)];
 const middle=([u,v,w,h])=>[fix(u+w/2),fix(v+h/2)];
 points.band1=middle(bandBoxes[0]);points.band2=middle(bandBoxes[1]);
 return {pose,points,bounds,protect,tailBox,pawBox,headBox:rect(sections.head),earBox:rect(sections.ear),bandBoxes,bandsBox:rect(sections.bands),tailD,bandsD,headD,mask,glyphs};
}
