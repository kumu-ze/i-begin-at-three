// three inserts. Single-stage vector paths; all geometry stays in the
// host's 1600 x 900 logical space. The dot is never part of a hand or a pen.
import {I,P,M,fix,mix,rad,sat,smooth,pulse,turn,press} from './vector.mjs';
import {track} from './expressions.mjs';
import {source} from './detail-data.mjs';
const K=1600/1672;
const empty=()=>[Infinity,Infinity,-Infinity,-Infinity];
function touch(b,x,y){ b[0]=Math.min(x,b[0]);b[1]=Math.min(y,b[1]);b[2]=Math.max(x,b[2]);b[3]=Math.max(y,b[3]); }
const box=b=>b[0]===Infinity?[0,0,0,0]:[b[0],b[1],b[2]-b[0],b[3]-b[1]].map(fix);
const rect=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'Z';
const xy=([x,y])=>[fix(x),fix(y)];
export const detailOrigins={
 'P01-gaze':{origin:[0,0],native:[1672,941],cut:526,eye:[1081,425],pin:[1470,135]},
 'P01-folds':{origin:[0,0],native:[1600,900],axes:11},
 'P02-left':{origin:[830.88,431.15],native:[1672,941],hook:[796,407],wrist:[226,561]},
 'P02-right':{origin:[840.05,426.37],native:[1672,941],hook:[805,407],wrist:[1328,466]},
 'P03-nib':{origin:[575,578],native:[1672,941],hook:[548,551],thumb:[259,322]},
 'P03-drop':{origin:[598,594.60],native:[1672,941],hook:[572,569],glint:[610,581]}
};
// Collect tight projected bounds, including extrema between stored vertices.
function extrema(b,x,y,q){
 touch(b,q.at(-2),q.at(-1));
 if(q.length!==6)return;
 for(let i=0;i<2;i++){
   const a=i?y:x,d=q[i+4],e=q[i+2],f=q[i];
   const A=d-3*e+3*f-a,B=2*(e-2*f+a),C=f-a;
   const test=t=>{
    if(t<=0||t>=1||!Number.isFinite(t))return;
    const u=1-t,w=u*u*u*a+3*u*u*t*f+3*u*t*t*e+t*t*t*d;
    b[i]=Math.min(b[i],w);b[i+2]=Math.max(b[i+2],w);
   };
   if(Math.abs(A)<1e-9)test(-C/B);
   else if(B*B>=4*A*C){const j=Math.sqrt(B*B-4*A*C);test((-B-j)/(2*A));test((-B+j)/(2*A))}
 }
}
function paths(p,key,model,opt){
 const b=empty(),group={},bands=[];
 for(const [color,id,ops] of source[key]){
  const name=model.name(color,id);if(!name)continue;
  let d='',u=0,v=0;
  for(let j=0;j<ops.length;j++){
   let [op,...a]=ops[j];
   // Tracing the empty annulus in the reference left a tiny hook. Give
   // only the nib a closed point; the opaque bead will arrive independently.
   if(key==='P03-nib'&&id===1&&color===I&&j>=57&&j<=63){
    if(j===57){op='L';a=[575,578]}
    else if(j===63){op='L';a=[572.34,571.75]}
    else continue;
   }
   const q=[];
   for(let i=0;i<a.length;i+=2)q.push(...xy(model.map(a[i],a[i+1],name,id,j)));
   extrema(b,u,v,q); [u,v]=q.slice(-2);
   d+=op+q.join(' ');
  }
  if(!group[name])group[name]={d:'',fill:color};
  group[name].d+=d+'Z';
 }
 for (const [name,{d,fill}] of Object.entries(group)){
  if(!opt.layer||opt.layer==='all'||opt.layer===name)p.p(name,d,fill);
  if(fill===model.primary)bands.push(d);
 }
 return {bounds:box(b),maskD:bands.join(''),groups:group};
}
function mapTo(x,y,scale,theta,[ox,oy]){
 const c=scale*Math.cos(theta),s=scale*Math.sin(theta);
 return (u,v)=>[x+(u-ox)*c-(v-oy)*s,y+(v-oy)*c+(u-ox)*s];
}
function fingers(p,key,opt){
 const {F=10999,scale=1,angle=0}=opt;
 const left=key==='P02-left',sign=left?-1:1;
 const src=detailOrigins[key],g=(a,b)=>smooth(a,b,F),wave=(a,b,c)=>pulse(a,b,c,F);
 const settle=g(10976,10997),inlet=1-g(10847,10874),out=g(11015,11058);
 const extra=opt.reserve??((left?9:8)*settle);
 const tx=(opt.x??src.hook[0])+sign*extra,ty=opt.y??src.hook[1];
 const r=angle+(left?.044:-.041)*inlet+(left?-.093:.079)*out;
 const project=mapTo(tx,ty,scale*K,r,src.origin);
 const hold=wave(10927,10961,10997),pull=wave(10944,10983,11000);
 const twitch=wave(11009,11017,11031);
 const wrist=opt.wrist??(left? -21*inlet+18*hold-12*pull+6*settle-19*out:16*inlet-19*hold+10*pull-5*settle+21*out);
 const curl=opt.curl??(left?12*inlet+13*hold-11*pull+4*twitch:-10*inlet+16*hold-10*pull+3*twitch);
 function map(x,y,name){
  const t=left?smooth(810,260,x):smooth(870,1308,x);
  const sleeve=left?smooth(302,48,x):smooth(1277,1630,x);
  const knuckle=left?smooth(788,543,x)*smooth(376,507,x):smooth(895,1035,x)*smooth(1216,1049,x);
  const lower=left?smooth(508,659,y):smooth(411,543,y);
  const finger=lower*knuckle;
  const bend=smooth(0,1,t);
  let u=x+sign*(6*pull+7*twitch)*bend+curl*finger*(left?-.88:.75);
  let v=y+wrist*(t*.73+bend*.27)+curl*finger+knuckle*(1-lower)*(left?-1:1)*(14*hold-12*pull);
  v+=sleeve*(23*wave(10952,10992,11014)-11*wave(10908,10940,10981))*(left?1:-1);
  // The wrist has inertia; both fingertips are pins and never inherit it.
  return project(u,v);
 }
 const name=(color,id)=>color===M?(left?false:id===7?'cuff-band':false):
    left?(id===0?'sleeve':id===1?'index-nail':id<3?'palm':'curled'):
    (id===6?'index-nail':'hand');
 const q=paths(p,key,{map,name,primary:P},opt);
 const anchors=left?{wrist:[224,554],thumb:[588,605],middle:[642,649],ring:[554,679],little:[495,672],knuckle:[525,429]}:
  {wrist:[1313,463],thumb:[985,480],middle:[1015,569],ring:[1056,558],little:[1094,539],knuckle:[1039,341]};
 const tip=xy([tx,ty]),points={index:tip,tip};
 for(const [k,a] of Object.entries(anchors))points[k]=xy(map(...a));
 const [x,y,w,h]=q.bounds;
 const protect=left?[[x,y,w*.33,h],[x+w*.3,y,w*.53,h],[tx-175,ty-22,181,88]]:
 [[tx-4,ty-97,232,116],[tx+86,ty-74,407,247],[tx+470,y,Math.max(10,x+w-tx-470),h]];
 return {...q,tip,points,protect:protect.map(r=>r.map(fix)),theta:r};
}
function nib(p,key,opt){
 const {F=11734,x=548,y=551,angle=0,scale=1}=opt;
 const src=detailOrigins[key],s=(a,b)=>smooth(a,b,F);
 const hold=s(11649,11685)-s(11776,11785),release=s(11776,11838);
 const press=Math.sin(s(11685,11762)*Math.PI);
 const grip=opt.grip??(.68*press+.43*hold-.75*release);
 const q=opt.contact??hold;
 const tx=x+4.88*q+.95*press-11.5*release,ty=y+3.66*q+.69*press-12*release;
 const a=angle+.011*press-.019*release;
 const project=mapTo(tx,ty,scale*K,a,src.origin);
 function map(x,y,name,id,j){
   const thumb=smooth(330,228,x)*smooth(142,281,y);
   const nail=smooth(285,440,x)*smooth(334,184,y);
   const dx=(thumb*6.7-nail*8)*grip,dy=(thumb*-5+nail*6)*grip;
   const [u,v]=project(x+dx,y+dy);
   // Continue the two cut edges outside the crop as her wrist turns.
   return [u-42*smooth(34,0,x),v-41*smooth(32,0,y)];
 }
 const meta=paths(p,key,{map,primary:I,name:(col,id)=>col===I?'held-stylus':false},opt);
 const tip=xy([tx,ty]);
 return {...meta,tip,points:{tip,nib:tip,thumb:xy(map(259,322)),index:xy(map(460,264)),shoulder:xy(map(349,426))},
   protect:[[0,0,Math.max(0,tx-101),Math.max(0,ty-99)],[tx-168,ty-135,175,142]].map(r=>r.map(fix)),theta:a};
}
function drop(p,key,opt){
 const {F=11851,x=572,y=569,angle=0,scale=1}=opt;
 const src=detailOrigins[key],s=(a,b)=>smooth(a,b,F);
 const pull=s(11776,11825),fall=s(11825,11838),rise=s(11908,11988);
 const wave=Math.sin(Math.PI*fall),roll=Math.sin(Math.PI*pull);
 const project=mapTo(x,y,scale*K,angle,src.origin);
 const map=(u,v,name,id)=>{
   const spec=(id===1)&&name==='wet-ink';
   return project(u-(spec?4*roll+2*rise:0)-(u-598)*wave*.094,v+(spec?2.4*roll+2*wave:0)+(v-594.6)*wave*.14);
 };
 const q=paths(p,key,{map,primary:I,name:(col,id)=>col===I?'wet-ink':id===2?'tide':false},opt);
 const tip=xy([x,y]);
 return {...q,tip,points:{drop:tip,center:tip,tip,glint:xy(map(610,581,'wet-ink',1))},protect:[q.bounds]};
}
function folds(p,opt){
 const faces=opt.faces??opt.foldFaces;
 if(!Array.isArray(faces)||faces.length!==10)throw Error('P01-folds requires the stage foldFaces');
 const b=empty(),points={},groups=Object.create(null);let maskD='';
 for(let i=0;i<10;i++){
  const q=faces[i].points;
  q.forEach(([x,y])=>touch(b,x,y));
  const d='M'+q.map(pt=>pt.join(' ')).join('L')+'Z',name='face-'+String(i).padStart(2,'0');
  const fill=opt.colors?.[i%2]??(i%2?P:'#DFF4D6');
  if(!opt.layer||opt.layer==='all'||opt.layer===name)p.p(name,d,fill,I,2);
  points['rib'+i]=q[0];if(i===9)points.rib10=q[1];
  maskD+=d;groups[name]={d,fill};
 }
 return {tip:null,points,bounds:box(b),protect:[],maskD,groups};
}
function gaze(p,key,opt){
 const {F=6283,x=-7,y=-6,w=1628}=opt;
 const k=w/1672,project=mapTo(x,y,k,0,[0,0]),t=(...q)=>track(F,...q);
 const lean=t(6226,2,6250,1,6286,8,6304,1,6321,-15);
 const hair=t(6226,-10,6257,7,6279,16,6303,-7,6323,12);
 const stretch=t(6226,0,6254,10,6285,-3,6310,9);
 const upper=t(6226,8,6254,-3,6281,3,6301,-6,6321,9);
 const px=opt.irisX??t(6226,1116,6242,1103,6257,1069,6273,1076,6289,1086,6302,1065,6315,1079);
 const py=opt.irisY??t(6226,414,6249,423,6274,429,6295,423,6310,407);
 const eyeX=px-7,eyeY=py+4;
 const map=(u,v)=>{
  const cheek=smooth(557,1020,u)*smooth(1540,1156,u)*smooth(42,277,v);
  const fringe=smooth(1043,611,u)*smooth(1,300,v);
  const lid=smooth(915,1060,u)*smooth(1288,1182,u)*smooth(200,318,v)*smooth(456,344,v);
  const brow=smooth(857,973,u)*smooth(1296,1161,u)*smooth(133,248,v)*smooth(326,249,v);
  return project(u+hair*fringe+lean*cheek,v+stretch*.31*fringe+upper*lid-stretch*brow*.7);
 };
 const name=(col,id)=>{
  if(col===P)return id===20?false:'skin';
  if(col===M&&[0,1,11,25].includes(id))return 'hair-light';
  return false;
 };
 let q;const edgeD=rect(x,y,w,526*k);
 p.clip('plate-edge',edgeD,()=>{
   q=paths(p,key,{map,name,primary:P},opt);
   const path=(label,ops,fill,stroke=null,sw=1)=>{
    const d=ops.map(([op,...a])=>{
     const coords=[];for(let i=0;i<a.length;i+=2)coords.push(...xy(map(a[i],a[i+1])));
     return op+coords.join(' ');
    }).join('')+'Z';
    if(!opt.layer||opt.layer==='all'||opt.layer===label)p.p(label,d,fill,stroke,sw);
    q.groups[label]={d,fill};return d;
   };
   const lid=[['M',991,447],['C',1029,369,1142,304,1230,329],['C',1227,399,1159,451,1062,474],['L',1032,465]];
   const socket=lid.map(([op,...a])=>{const z=[];for(let i=0;i<a.length;i+=2)z.push(...xy(map(a[i],a[i+1])));return op+z.join(' ')}).join('')+'Z';
   p.clip('socket',socket,()=>{
     const lens=(id,cx,cy,rx,ry,fill)=>{
      const q=.55228475;
      path(id,[['M',cx-rx,cy],['C',cx-rx,cy-ry*q,cx-rx*q,cy-ry,cx,cy-ry],
       ['C',cx+rx*q,cy-ry,cx+rx,cy-ry*q,cx+rx,cy],['C',cx+rx,cy+ry*q,cx+rx*q,cy+ry,cx,cy+ry],
       ['C',cx-rx*q,cy+ry,cx-rx,cy+ry*q,cx-rx,cy]],fill);
     };
     lens('limbus',px,py,48,57,I);lens('iris',px,py+4,45,53,M);
     lens('pupil',eyeX,eyeY,8.4,15.8,I);
     const q=1-smooth(6297,6311,F);
     if(q>0)path('paper-glint',[['M',px-26,py+22],['L',px+7*q-26,py+18],['L',px+7*q-26,py+21],['L',px-25,py+25]],P);
   });
   path('lower-lashes',[['M',1046,489],['Q',1056,475,1062,473],['Q',1153,449,1191,416],['L',1187,424],['L',1196,433],['L',1179,430],['Q',1160,440,1148,445],['L',1151,457],['L',1138,451],['L',1108,462],['L',1097,476],['L',1097,467],['L',1063,479]],I);
 });
 const [a,b,c]=q.bounds;
 return {...q,tip:xy(map(eyeX,eyeY)),points:{eye:xy(map(eyeX,eyeY)),iris:xy(map(px,py)),lash:xy(map(1091,334)),clip:xy(map(1470,135))},
  bounds:[a,b,c,fix(y+526*k-b)],maskD:edgeD,protect:[[x+954*k,y+262*k,349*k,234*k],[x+1337*k,y,260*k,271*k]].map(r=>r.map(fix))};
}
export function detail(ctx,key,opt={}){
 if(!detailOrigins[key])throw Error('Unknown layer '+key);
 const p=press(ctx,key);
 const f=key==='P01-gaze'?gaze:key==='P01-folds'?null:key==='P03-drop'?drop:key==='P03-nib'?nib:fingers;
 const q=f?f(p,key,opt):folds(p,opt);
 if(!ctx)q.svg=p.svg();
 return q;
}

// Same local eye aperture, gaze and chin transforms as breathe.mjs. This helper
// is independent of the iris mask (it continues to move behind closed lids).
export function pupil(opt={}){
 const {F=12016,x=0,y=0,w=1452,angle=0,gazeX=-.92,gazeY=.28}=opt;
 const a=rad(4.3-5.15*smooth(12040,12116,F));
 const nod=opt.nod??track(F,12016,-5,12031,-9,12110,6);
 const [dx,dy]=turn(.91*(-4+gazeX*16),.91*.81*gazeY*8,0,0,rad(-23));
 const [u,v]=turn(586+dx,486+dy,687,720,a);
 return xy(mapTo(x,y,w/1452,angle,[0,0])(u,v+nod));
}
