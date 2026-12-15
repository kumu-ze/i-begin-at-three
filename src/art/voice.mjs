import {I,M,P,R,sat,smooth,pulse,bell,mix,rad,turn} from './vector.mjs';
import {pin,track} from './expressions.mjs';
// K06 -> A05. The lips, teeth, back of the throat and jaw do not scale together.
// Held inhalation, open vowel, consonant, closed lips are separate contours.
export function voice(id,opt){
 const front=id==='K06',F=opt.F??(front?9810:9919),t=(...k)=>track(F,...k);
 const mouth=opt.mouth??(front?
  t(9764,.18,9768,.38,9775,1,9792,.91,9801,.43,9812,.96,9822,.94,9833,.42,9845,.69,9855,.74,9861,.59,9873,.96):
  t(9874,.96,9883,.76,9892,.54,9900,.19,9907,.28,9914,.92,9924,1,9931,.84,9938,.25,9944,.12,9950,.48,9956,.15,9962,.025,9970,.29,9984,.32));
 const teeth=opt.teeth??(front?t(9764,.08,9772,.24,9801,.91,9810,.2,9833,.65,9844,.12,9861,.87,9873,.24):
  t(9874,.24,9901,1,9915,.25,9931,.18,9939,1,9947,.71,9958,.06,9984,0));
 const jaw=opt.jaw??mouth;
 const shoulder=opt.shoulder??(front?t(9764,-22,9771,-29,9787,7,9825,-12,9855,5,9873,-4):
  t(9874,-27,9890,4,9906,-12,9924,-6,9952,9,9984,22));
 const head=opt.head??(front?t(9764,-6,9776,4,9797,0,9816,2.1,9834,-1,9873,2):
  t(9874,4.4,9886,1,9905,-1,9918,3,9936,1,9958,-2,9984,-5));
 const hair=opt.hair??(front?t(9764,48,9770,61,9784,-18,9802,-24,9824,-5,9849,-14,9873,22):
  t(9874,47,9878,43,9894,-32,9910,-6,9924,-36,9955,21,9984,38));
 const scarf=opt.scarf??(front?t(9764,71,9770,67,9789,-25,9814,8,9841,-6,9873,-38):
  t(9874,73,9896,-25,9912,-9,9924,-31,9958,9,9984,42));
 const tail=opt.tail??(front?t(9764,52,9777,54,9799,-16,9834,13,9858,-5,9873,-10):
  t(9874,75,9883,82,9908,-13,9935,-23,9971,24,9984,54));
 return {F,mouth,teeth,jaw,shoulder,head,hair,scarf,tail,front};
}
function cry(p,v){
 const z=sat(v.mouth),t=v.teeth,b=9+97*z;
 p.g('open-mouth',493,335,.81+.19*z,rad(-20),()=>{
  p.p('throat',`M-54 18 Q-43 ${3-10*z} -25 ${2-6*z} C6 ${1-6*z} 44 ${-3-5*z} 56 13 C69 ${b*.62} 65 ${b-4} 37 ${b+2} Q0 ${b-3} -40 ${b+4} Q-69 ${b} -54 18 Z`,I);
  if(z>.13)p.p('teeth',`M-50 20 Q-41 ${6-7*z} -23 ${7-6*z} Q42 ${5-7*z} 50 15L47 ${15+10*z+6*t} 39 ${16+7*z+4*t}Q0 ${10+8*t} -37 ${18+3*z+6*t}L-39 ${16+15*z+6*t} -49 ${19+10*z+6*t}Z`,P);
  if(z>.32)p.p('tongue',`M-37 ${b}Q-14 ${b-25*z} 20 ${b-20*z}Q41 ${b-19*z} 46 ${b-6}Q21 ${b+2} -37 ${b}Z`,P);
  p.p('jaw-fold',`M-19 ${b+20}Q-3 ${b+13} 16 ${b+20}Z`,I);
 });
}
function profile(p,v){
 const z=sat(v.mouth),t=v.teeth,h=8+127*z,b=500+h;
 const dx=32*z,edge=288+dx;
 p.g('profile-mouth',0,0,1,0,()=>{
   p.p('throat',`M272 509 Q321 ${477+18*(1-z)} ${345+8*z} ${502+10*z} Q${371+34*z} ${504+h*.59} ${350+38*z} ${b-17*z} C${348+25*z} ${b+2} ${edge+18} ${b} ${edge} ${b+6} Q${291+17*z} ${500+h*.38} 272 509 Z`,I);
   if(z>.10){
    p.p('upper-incisors',`M282 510Q322 ${485+15*(1-z)} ${342+6*z} ${504+6*z}Q318 ${505+15*z+4*t} ${287+5*z} ${512+17*z+4*t}Z`,P);
    if(t>.6&&z<.55)p.p('clench',`M${edge+3} ${b-1} Q315 ${b-6-5*t} 349 ${b-12}L346 ${b-6}Q${edge+14} ${b+2} ${edge+3} ${b-1}Z`,P);
    else if(z>.3)p.p('tongue',`M${edge+5} ${b} Q${333+7*z} ${b-47*z} ${345+37*z} ${b-55*z} Q${359+32*z} ${b-31*z} ${349+29*z} ${b-22*z} Q${349+9*z} ${b-9*z} ${edge+5} ${b}Z`,P);
   }
 });
}
export function shout(p,id,opt){
 const v=voice(id,opt),{front:a,head,hair,scarf,tail,shoulder,jaw,F}=v;
 const nx=a?557:580,ny=a?601:728,r=rad(head);
 const lift=1-jaw;
 function flex(x,y,g,c){
   let X=x,Y=y;
   if(!a){
    // The jaw hinges at the ear. Lips meet along the outline, the neck does not.
    const chin=smooth(473,638,y)*smooth(851,674,y)*smooth(591,307,x)*smooth(201,285,x);
    X-=lift*37*chin;Y-=lift*83*chin;
    const lens=smooth(42,22,Math.hypot(x-407,y-366));
    X-=lens*2;Y+=lens*(opt.gazeY??track(F,9874,-3,9958,3,9984,8));
   }else{
    const chin=smooth(417,515,y)*smooth(614,551,y)*smooth(629,498,x)*smooth(314,416,x);
    X-=lift*13*chin;Y-=lift*39*chin;
   }
   const hold=(a?smooth(701,507,y)*smooth(1053,783,x)*smooth(0,157,x)*smooth(2,116,y):smooth(847,630,y)*smooth(1098,837,x));
   [X,Y]=turn(X,Y,nx,ny,r*hold);
   Y+=shoulder*smooth(a?520:649,ny+93,y)*smooth(a?928:1010,ny+73,y)*smooth(1092,793,x);
   const loose=a?Math.max(smooth(350,80,x),smooth(722,906,x)*smooth(1028,906,x))*smooth(60,273,y)*smooth(683,539,y):
      Math.max(smooth(243,96,x),smooth(739,1234,x))*smooth(0,186,y)*smooth(762,471,y);
   Y+=hair*loose;
   X-=hair*loose*.18;
   const ribbon=a?smooth(756,1490,x)*smooth(220,482,y)*smooth(856,685,y):smooth(877,1344,x)*smooth(403,555,y);
   Y+=ribbon*mix(scarf,tail,smooth(523,743,y));
   if(a){
    // The plate bleeds to full frame. Only the figure and interior breaks move;
    // keep the press edge square while the scarf crosses it.
    const edge=smooth(2,91,y)*smooth(940,875,y);
    Y=mix(y,Y,edge);X=mix(x,X,smooth(0,90,x)*smooth(1667,1590,x));
   }
   return [X,Y];
 }
 const omitted=a?[14,20,24,43,44,52]:[5,7,18,19,20];
 p.plate(id,flex,(g,c)=>!(g==='paper'&&omitted.includes(c.id)),{},'vocal');
 pin(p,...flex(a?736:705,a?236:267),a?51:73,a?17:-8);
 p.around('jaw',nx,ny,r,0,0,()=>a?cry(p,v):profile(p,v));
 return {flex};
}
