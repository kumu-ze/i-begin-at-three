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
 p.plate('K01',flex);
 // Iris, pupil, two rings and the insertion point are clipped independently
 // of the lids. Keep the diagonal fringe above the glint.
 p.clip('orbital','M202 475Q249 314 427 308Q553 291 597 471L633 579Q577 706 385 710Q224 667 202 581Z',()=>{
   p.o('orbital-paper',406,503,212,205,P);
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
    const diameter=post?track(F,9487,66,9503,87,9522,68):track(F,143,72,196,66,226,77,268,71);
    p.o('pupil',0,0,diameter,diameter,I);
    p.g('reflection',-gaze*.47,-y*.34,1,0,()=>{
     p.p('star','M-53 -140L-45 -74 8 -67 -45 -61 -53 21 -58 -61 -126 -67 -59 -72Z',P);
     p.p('third','M16 -11H61V8H16Z',P);
    });
   });
 });
 if(close>0){
   const T=295+213*close,B=719-211*close;
   p.p('upper-lid',`M184 487Q227 349 309 298L439 282 575 301 696 357 722 451 685 ${T+30*(1-close)}Q438 ${T-62*(1-close)} 184 ${T+70*(1-close)}Z`,P);
   p.p('lower-lid',`M172 ${B}Q432 ${B-29*(1-close)} 715 ${B-61*(1-close)}L771 584 747 674 596 787 316 788 153 744Z`,P);
   p.p('upper-lashes',`M157 ${T+75*(1-close)}Q362 ${T-69*(1-close)-28} 699 ${T-9}L776 ${T-26} 728 ${T+6} 771 ${T+19} 637 ${T+11}Q370 ${T-46*(1-close)+5} 157 ${T+75*(1-close)}Z`,I);
   p.p('lower-lashes',`M225 ${B}Q404 ${B-7*(1-close)} 692 ${B-91*(1-close)}Q549 ${B-19*(1-close)+8} 225 ${B}Z`,I);
 }
 p.p('front-lock','M395 275Q324 422 161 631Q265 491 332 315Z',I);
 pin(p,1019,15,156,2);
 return {flex};
}
// The active eye closes once *after* it recognises the echo in C66. The old
// witness remains on her closed master. A sweep of paper covers the green iris.
function blinkEcho(p,flex,amount){
 const k=sat(amount), [x,y]=flex(1139,308);
 const l=mix(323,385,k),a=mix(291,377,k),b=mix(286,346,k),r=mix(305,313,k);
 p.g('blink-alive',x-1139,y-308,1,0,()=>{
   p.p('upper-fold',`M1041 294Q1096 253 1168 262L1194 291 1195 ${r}C1163 ${b} 1101 ${a} 1070 ${l}L1040 ${l+15}Z`,P);
   p.p('outer-lash',`M1042 ${l+9}L1060 ${l-11} 1044 ${l-21}Q1071 ${l-19} 1081 ${a-16}L1083 ${a-9}C1110 ${a-25+21*k} 1175 ${b-11} 1194 ${r-7}L1198 ${r+2}C1168 ${b+2} 1101 ${a+3} 1074 ${l+5}L1078 ${l+12} 1066 ${l+5}Z`,I);
 });
}
// K04: old self remains asleep. The live eye tracks a face, never a camera.
export function twins(p,opt){
 const F=opt.F??10009,hit=F<9985;
 const tension=hit?smooth(9321,9359,F):pulse(9985,10014,10104,F);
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
    if(!left&&opt.blink>0)blinkEcho(p,flex,opt.blink);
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
    const p=(F-10562)*.048+(x-1125)*.009;
    const gust=opt.saltAir?reach*(Math.sin(p)*31+Math.sin(p*.54+.6)*15):0;
    const soft=opt.saltAir?shoulder*(4.3*Math.sin(.046*(F-10586))-3):0;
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
 p.plate(id,flex);
 if(lake){
  p.p('plate-without-boat','M1389 594H1526L1529 664 1455 664 1413 662Z',I);
  p.p('wake','M1300 667L1499 655 1404 667Z',M);
  pin(p,...flex(298,437),43,8,true);
 }
 if(quiet){
  p.p('plate-without-boat','M82 788H196L194 830 171 838 174 854H80Z',P);
  pin(p,...flex(1321,255),17,3);
 }
 return {flex};
}
