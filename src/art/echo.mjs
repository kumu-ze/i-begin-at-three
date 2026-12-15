import {lidShape,inkLids,fringe} from './eyelid.mjs'
import {I,P,M,R,sat,smooth,pulse,bell,rad,mix,turn} from './vector.mjs';
import {headwind} from './headwind.mjs';
import {pin,track} from './expressions.mjs';
// The third horizontal is an optical reflection, not three new story strokes.
export function retina(p,opt){
 const F=opt.F??195,post=F>=9487;
 const close=sat(opt.blink??(post?smooth(9504,9533,F):bell(251,257,264,273,F)));
 const gaze=opt.gazeX??(post?track(F,9487,0,9503,-22,9533,0):-11*smooth(201,303,F));
 const y=opt.gazeY??(post?6:-7*pulse(176,201,244,F));
 const lift=opt.hair??(post?-10:5)*pulse(post?9487:148,post?9508:208,post?9539:322,F);
 const flex=(x,Y,g,c)=>{
  const rim=smooth(990,1448,x)*smooth(625,793,Y);
  return [x,Y+lift*rim];
 };
 // Lift out the traced lower lash, old iris and catchlight so that a blink
 // never reveals a second contour underneath the animated one.
 p.plate('K01',flex,(layer,n)=>{
   if(layer==='paper')return ![93,131].includes(n.id)
   if(layer==='vermilion')return n.id!==3
   return layer!=='mint'||!(n.a>188&&n.c<720&&n.b>300&&n.e<792)
 })
 const lids=lidShape(close)
 p.p('skin','M154 538 Q193 370 326 319 Q406 288 507 309 Q610 335 652 407 L676 384 Q714 414 706 509 Q677 635 574 697 L393 732 Q239 694 211 600 L193 564 Z',P)
 if(lids.open>0)p.clip('orbital',lids.aperture,()=>{
    p.g('iris',409+gaze,508+y,1,0,()=>{
    p.o('mint',-7,-3,193,197,M);
    for(const r of [116,157]){
     let d='';
     for(let i=0;i<60;i++){
      const a=(i+.07)*Math.PI/30;
      d+='M'+(r*Math.cos(a)-2.2)+' '+(r*Math.sin(a))+'a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0z';
     }
     p.p('discrete-arc',d,P);
    }
    const diameter=opt.pupil??(post?track(F,9487,66,9503,87,9522,68):track(F,143,72,196,66,226,77,268,71));
    p.o('pupil',0,0,diameter,diameter,I);
    p.g('reflection',-gaze*.47,-y*.34,1,0,()=>{
     p.p('star','M-53 -140L-45 -74 8 -67 -45 -61 -53 21 -58 -61 -126 -67 -59 -72Z',P);
     p.p('third','M16 -11H61V8H16Z',P);
    });
   });
 });
 inkLids(p,lids,I,R)
 p.p('front-lock',fringe,I);
 pin(p,1019,15,156,2);
 return {flex};
}
// The active eye closes once *after* it recognises the echo in C66. The old
// witness remains on her closed master. A sweep of paper covers the green iris.
function blinkEcho(p,flex,amount){
 const k=sat(amount||0),[x,y]=flex(1139,308);
 // Keep the traced iris fixed below a single, continuous upper fold. Use
 // the identical stroke at either end of the blink to avoid a lash swap.
 const l=mix(321,386,k),a=mix(288,373,k),b=mix(284,360,k),r=304+3*k
 const m=`M1081 ${l} C1101 ${a} 1164 ${b} 1182 ${r}`
 p.g('blink-alive',x-1139,y-308,1,0,()=>{
   p.p('upper-fold',`M1044 290 Q1102 262 1168 269L1184 302L1182 304C1164 ${b} 1101 ${a} 1081 ${l}L1061 ${l+20}L1043 342Z`,P)
   p.p('crease','M1055 286Q1082 256 1124 264Q1073 264 1055 286Z',I)
   p.p('lash-hairline',m,null,I,1.8)
   p.p('outer-lash',m+` Q1194 284 1215 282Q1190 286 1180 282C1154 ${b-18+13*k} 1107 ${a-19+14*k} 1071 ${l-18+13*k}Q1058 ${l-14+12*k} 1043 ${l-21+14*k}Q1050 ${l-16+18*k} 1070 ${l-14+15*k}Q1061 ${l-1+6*k} 1046 ${l+9}Q1062 ${l+9} 1074 ${l-5+6*k}L1068 ${l+6}Z`,I)
   p.p('lash',`M1090 ${l-20+13*k}Q1074 ${l-21+16*k} 1076 ${l-34+22*k}Q1085 ${l-22+13*k} 1105 ${l-27+18*k}Z`,I)
 })
}
// K04: old self remains asleep. The live eye tracks a face, never a camera.
export function twins(p,opt){
 const F=opt.F??10009,hit=F<9753;
 const tension=hit?smooth(9321,9359,F):pulse(9966,10024,10104,F);
 const breath=hit?0:smooth(10020,10151,F);
 const pale=hit?0:smooth(10010,10123,F);
 const eye=opt.gazeX??(hit?-4*tension:track(F,9985,3,10011,-4,10087,-6,10162,-2));
 const cloth=opt.scarf??(hit?pulse(9324,9348,9376,F)*31:track(F,9985,-24,10035,8,10143,17,10207,9));
 const lip=opt.mouth??(hit?0:track(F,9985,0,10027,.2,10058,.6,10099,.18,10155,0));
 function flex(x,y,g,c){
  if(x<815){
   const leave=smooth(785,176,x);
   return [x-pale*leave*35,y+(9*tension+8*pale)*leave*smooth(676,437,y)*smooth(0,203,y)];
  }
  const w=smooth(916,1018,x)*smooth(660,483,y)*smooth(0,195,y);
  const iris=smooth(31,18,Math.abs(x-1098))*smooth(60,26,Math.abs(y-338));
  const root=smooth(1381,1668,x)*smooth(570,748,y)*smooth(937,870,y);
  const lower=smooth(436,602,y)*smooth(734,654,y)*smooth(1244,1082,x)*smooth(915,981,x);
  return [x+(12*tension-6*breath)*w+eye*iris,
    y+cloth*root+lower*12*lip-7*tension*w+breath*7*w+breath*smooth(1153,1468,x)*smooth(706,810,y)*smooth(935,822,y)*13];
 }
 const half=side=>{
   const left=side==='left';
   p.clip(side,left?'M0 0H828V941H0Z':'M828 0H1672V941H828Z',()=>{
    p.plate('K04',flex,(g,c)=>g!=='vermilion'&&!(g==='paper'&&[6,9,24].includes(c.id)),{},side);
    if(!left&&!hit)blinkEcho(p,flex,opt.blink);
    if(!left)pin(p,...flex(1402,183),83,-14);
   });
 };
 if(opt.side)half(opt.side);
 else{half('left');half('right');p.p('divider','M828 406L837 489 828 581 820 489Z',R)}
 return {flex};
}
export function distant(p,id,opt){
 if(id==='K07'&&opt.wind)return headwind(p,opt);
 const F=opt.F??0,quiet=id==='K08',lake=id==='K07',late=F>=9155;
 const breath=quiet?smooth(10562,10648,F):lake?(late?pulse(9155,9187,9258,F):pulse(3561,3649,3782,F)):
  (F>11000?pulse(11066,11123,11264,F):F>4700?smooth(4908,5106,F):pulse(389,454,546,F));
 const impulse=quiet?pulse(10562,10628,10763,F):lake?(late?pulse(9160,9200,9265,F):pulse(3572,3684,3782,F)):
 (F>11000?pulse(11102,11173,11286,F):F>4700?pulse(4952,5099,5327,F):pulse(396,466,629,F));
 function flex(x,y,g,c){
  if(quiet){
    const scarf=smooth(1130,676,x)*smooth(167,552,x)*smooth(301,534,y);
    const shoulder=smooth(1002,1213,x)*smooth(561,308,y)*smooth(103,211,y);
    // The last curl is tied to the paper bow. A delayed crest travels from
    // neck to tip, damping out at the boat. Neither shoe slides on the shadow.
    const reach=smooth(1142,734,x)*smooth(166,339,x)*smooth(268,553,y);
    const p=(F-10562)*.032+(x-1125)*.008;
    const gust=opt.saltAir?reach*(Math.sin(p)*17+Math.sin(p*.54+.6)*9):0;
    const soft=opt.saltAir?shoulder*(2.4*Math.sin(.028*(F-10586))-1.3):0;
    if(opt.sea){
      if(y>895)return [x,y]
      const {body,push,jets}=opt.sea
      const lag=19.99*sat((1166-x)/1000)
      const j=Math.floor(lag)
      const snap=reach*mix(jets[j],jets[j+1],lag-j)*mix(.75,1.26,smooth(420,760,y))
      const atRest=smooth(135,225,y)*smooth(471,327,y)*smooth(1091,1204,x)
      const sleeve=smooth(259,353,y)*smooth(461,356,y)*smooth(1026,1190,x)
      const cuff=1-smooth(1,92,Math.abs(x-1330))
      return [x+scarf*11*impulse+gust*.25+.27*snap-4*atRest*body-8*cuff*sleeve*body,
        y+scarf*mix(13,23,smooth(412,637,y))*impulse+shoulder*6*breath+gust+soft+snap+
          7.9*atRest*body-4.2*sleeve*push-4*cuff*sleeve*body]
    }
    return [x+scarf*11*impulse+gust*.25,y+scarf*mix(13,23,smooth(412,637,y))*impulse+shoulder*6*breath+gust+soft];
  }else if(lake){
    const scarf=smooth(637,1130,x)*smooth(656,717,y)*smooth(935,887,y);
    const face=smooth(714,563,x)*smooth(141,397,y)*smooth(691,567,y);
    const wave=smooth(703,881,x)*smooth(555,646,y)*smooth(930,858,y);
    return [x+face*breath*4+wave*smooth(1672,1474,x)*impulse*15,y-5*face*breath-scarf*impulse*(late?27:16)-3*wave*breath];
  }
  const head=smooth(351,423,y)*smooth(553,447,y)*smooth(420,499,x)*smooth(578,511,x);
  const scarf=smooth(529,694,x)*smooth(402,466,y)*smooth(577,505,y);
  if(opt.draftWind){
    const gust=smooth(526,714,x)*smooth(591,537,y)*smooth(399,436,y)
    const a=.078*(F-386)-.026*(x-526)
    const joy=smooth(380,437,F)-smooth(530,620,F)
    return [x+3*head*breath+6*gust*Math.sin(a*.83),y-head*(6*breath+3*joy)+gust*(22*Math.sin(a)+10*Math.cos(a*.57)-14*joy)]
  }
  return [x+3*head*breath,y-4*head*breath-scarf*(late?8:17)*impulse];
 }
 if(id==='K02'&&opt.draftWind){
   // One floor vanishing point. The two cast shadows share the feet with
   // the character and move under the same projection as the window.
   p.plate(id,flex,(g,n)=>g==='paper'?n.id<20:g!=='mint'||n.id<81)
   const project=(x,y)=>754+(x-754)*(y-435)/(697-435)
   const strip=(a,b,z=941)=>'M'+a+' 697H'+b+'L'+project(b,z)+' '+z+'H'+project(a,z)+'Z'
   p.p('light-from-page',strip(383,1180),P)
   p.p('shadow-left',strip(467,498),I)
   p.p('shadow-right',strip(505,529),I)
   p.p('page-edge',strip(378,381),M)
   p.p('quiet-edge',strip(1182,1184.3),M)
   p.p('shoe-key','M485 671L485 682 471 694 481 694 488 682 488 671Z M517 670L518 685 526 694 521 694 515 686Z',M)
   const run=smooth(375,475,F),stop=1-smooth(488,530,F)
   if(stop>0){
     const y=618+68*run
     const x=61+1124*(1-stop)
     p.p('horizon-left','M0 '+y+'H'+Math.min(458,462*stop)+'L0 '+(y+1.9)+'Z',M)
     p.p('horizon-right','M'+(548+x-61)+' '+y+'H1672V'+(y+2.1)+'Z',M)
   }
 }else p.plate(id,flex);
 if(lake){
  p.p('plate-without-boat','M1389 594H1526L1529 664 1455 664 1413 662Z',I);
  p.p('wake','M1300 667L1499 655 1404 667Z',M);
  pin(p,...flex(298,437),43,8,true);
 }
 if(quiet){
  p.p('plate-without-boat','M82 788H196L194 830 171 838 174 854H80Z',P);
  if(opt.water && p.ctx){
    opt.water(p.ctx,F)
    p.plate(id,flex,(name,a)=>name==='mint'&&a.id===32,{},'streamers')
  }
  pin(p,...flex(1321,255),17,3);
 }
 return {flex};
}
