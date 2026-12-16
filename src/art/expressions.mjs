import {I,M,P,R,sat,smooth,pulse,bell,mix,rad,turn} from './vector.mjs';
import {anchors} from './anchors.mjs';
// Vowel and lip keys for the first promise, measured on the song timeline.
// Jaw opening, rounding and teeth move independently. The final M is a seal.
export function promiseVoice(F){
 const t=(...keys)=>track(F,...keys)
 const mouth=t(5723,0,5734,.08,5742,.56,5756,.63,5765,.31,
   5773,.12,5784,.38,5792,.16,5799,0,5805,0,5814,.87,5820,.72,5826,.31,
   5834,.81,5845,.73,5853,.42,5861,.02,5868,0,
   5879,.39,5887,.29,5899,.76,5907,.48,5915,.09,5920,.10,
   5929,.33,5936,.24,5945,.70,5950,.57,5957,0,5966,0,
   5973,.19,5980,.58,5990,.39,6000,.02)
 const round=t(5726,0,5740,.83,5756,.85,5773,.26,5788,0,5820,0,
   5833,.88,5844,.91,5862,.17,5878,.9,5894,0,5919,0,5929,.89,5940,.05,5968,0,5981,.85,5998,0)
 const teeth=t(5764,0,5773,.91,5787,.72,5798,0,5808,.21,5825,.1,
   5837,0,5866,.08,5879,.16,5890,.47,5901,.54,5916,1,5926,.12,5934,.24,5944,.45,5954,0,5967,.69,5977,0)
 return {mouth,round,teeth}
}
// Key spacing is in 60p file frames. Gaze is signed, blink=1 is closed.
export const track=(t,...a)=>{
 if(t<=a[0])return a[1];
 for(let i=2;i<a.length;i+=2)if(t<=a[i])return mix(a[i-1],a[i+1],smooth(a[i-2],a[i],t));
 return a.at(-1);
}
const bellAt=(f,n)=>bell(n-6,n,n+3,n+12,f);
const defaultFrames={A01:5920,A02:7180,A03:9462,A04:9402,A05:9912,A06:12108,A08:3404,K01:240,K04:10040,K06:9802};
export function acting(id,opt={}){
 const F=opt.F??defaultFrames[id]??0, f=F;
 const go=(a,b)=>smooth(a,b,F),bl=n=>bellAt(f,n),p=(a,b,c)=>pulse(a,b,c,F),t=(...k)=>track(F,...k);
 let gazeX=0,gazeY=0,blink=0,brow=0,mouth=0,smile=0,jaw=0,head=0,nod=0,shoulder=0,hair=0,scarf=0,tail=0,wrist=0,curl=0;
 if(id==='A01'){
   const answer=F>=5700,echo=F>=10000,window=F>=4400&&!answer;
   const start=echo?10207:answer?5776:window?4447:1567;
   const d=F-start;
   const look=smooth(5,19,d),yes=smooth(10,34,d);
   gazeX=-.08-.92*look;
   gazeY=.85*look;
   smile=.02+yes*(answer?1:.75);
   if(window){
    gazeY=.42-.91*go(4512,4624)-.28*go(4680,4799);
    gazeX=-.8+.31*go(4600,4640)-.25*go(4747,4764);
    blink=bl(4554)+bl(4813);smile=.68-.53*go(4634,4743);
    brow=go(4634,4743);head=1.8*go(4580,4810);
   }else if(answer){
    // Four syllables. The echo gets through this sentence; the new face cannot.
    const s=d-(echo?27:24);
    mouth=track(s,-1,0,7,.69,14,.48,23,.04,32,.32,39,.27,46,.10,56,.68,67,.5,73,.14,82,.44,98,.04,106,0);
    if(!echo)mouth=promiseVoice(F).mouth
    blink=echo?smooth(13,23,d):bellAt(d,140);
    gazeY-=.54*smooth(44,70,d);
    brow=.9*yes-.55*smooth(90,139,d);smile-=mouth*.3;
    head=-3.1*pulse(4,36,95,d)+1.5*pulse(40,102,186,d);
    nod=8*pulse(4,37,96,d)-4*pulse(49,101,179,d);
   }else{
    blink=bl(1661);gazeY*=.88;
    head=-2.6*p(1576,1607,1670);nod=6*p(1576,1612,1670);
    mouth=.2*p(1602,1615,1629);
   }
   jaw=mouth*6.5;
   shoulder=-7*pulse(8,33,108,d)+5*smooth(20,106,d);
   hair=-14*pulse(16,46,120,d)+7*pulse(81,139,211,d);
   scarf=24*pulse(12,68,193,d)-12*smooth(86,203,d);
   tail=26*pulse(19,95,212,d)-9*smooth(120,220,d);
 }else if(id==='A02'){
   if(F<7000){
    blink=1-go(6801,6814);
    gazeX=-.86+.26*go(6826,6840);gazeY=.82-1.03*go(6821,6838);
    head=-2.1+2.8*go(6828,6860);nod=15-19*go(6825,6861);
    mouth=.08+.43*go(6807,6832)-.29*go(6842,6881);brow=.74*go(6821,6846);
    shoulder=-10*p(6794,6821,6882);
    hair=12*p(6798,6817,6841)-14*p(6830,6852,6883);
    scarf=15*p(6791,6821,6873);tail=-11*p(6799,6830,6883);
   }else if(F<8000){
    gazeX=t(7105,-.19,7141,-.34,7155,-.89,7173,-.89,7180,-.70,7216,-.70,7230,-.96);
    gazeY=t(7105,.58,7140,.57,7153,-.22,7211,-.24,7232,.08);
    blink=bl(7251);mouth=t(7105,.41,7161,.38,7220,.1,7272,.43);
    brow=.18+.82*go(7161,7228);head=-1.6*go(7150,7215);
    nod=4+5*p(7115,7143,7220);shoulder=-11*go(7182,7270);
    hair=9*p(7155,7193,7255);
   }else if(F<10000){
    gazeX=t(8102,.35,8121,.26,8132,-.88,8174,-.83,8191,-.32,8246,-.52,8263,-.93);
    gazeY=t(8102,.8,8119,.76,8133,-.83,8226,-.75,8273,.14);
    blink=bl(8211);brow=.64;mouth=.36+.14*p(8112,8177,8250);
    nod=10-30*go(8124,8159)+8*go(8258,8296);head=-3.7*go(8129,8193);
    shoulder=-13*p(8114,8166,8319);hair=21*p(8132,8156,8198)-9*p(8161,8191,8241);
    scarf=24*p(8134,8161,8245);tail=28*p(8144,8181,8298);
   }else{
    gazeX=-1.34+.11*go(10317,10377);gazeY=-.08+.49*go(10301,10352);
    head=-1.5*go(10226,10307);blink=bl(10374);brow=.52+.37*go(10244,10344);
    mouth=t(10207,.18,10241,.12,10258,.5,10279,.35,10304,.64,10325,.14,10391,0,10460,0);
    shoulder=-8*p(10242,10299,10377)+9*go(10336,10412);hair=7*p(10335,10380,10422);
   }
   jaw=mouth*9;
 }
 return {F,gazeX,gazeY,blink,brow,mouth,smile,jaw,head,nod,shoulder,hair,scarf,tail,wrist,curl,...opt,F};
}
import {pin} from './clasp.mjs';export {pin};
// Eye drawn in a 116×75 local socket. Right side is its outer lash.
export function eye(p,label,x,y,k,angle,flip,v,aspect=1,reflect=0,laugh=0){
 const open=1-sat(v.blink),gx=v.gazeX*(flip?-1:1),gy=v.gazeY;
 p.g(label,x,y,flip?-k:k,rad(angle),()=>{
   const q=mix(27-45*laugh,-39,open), y0=mix(13,1,open),y1=mix(11,9,open),base=mix(26-43*laugh,36,open);
   const shut=1-open,fan=smooth(.07,.81,open)
   // A01's lashes turn down into the same tapered line as the Echo portrait.
   // Share the moving edge with the iris mask throughout the blink.
   const echo=label==='near-eye', t=(a,b)=>mix(a,b,open)
   const x0=echo?t(-58.278,-58):-58, x1=echo?t(41.091,58):58
   const l=echo?t(-31.534,-27):-27, r=echo?t(5.609,32):32
   const start=echo?t(14.172,1):y0+shut,end=echo?t(21.845,9):y1+5*shut
   const mid=echo?t(34.841,-39):q+10*shut,tip=echo?t(33.622,-42):q-3+14*shut
   const lid=`M${x0} ${start}C${l} ${mid} ${r} ${tip} ${x1} ${end}`
   const loL=mix(mid,base-2,open),loR=mix(tip,base+3,open)
   const floor=`C${r+11*open} ${loR} ${l+open} ${loL} ${x0} ${start}`
   const socket=lid+floor+'Z'
   if(open>.001){
    p.clip('lid-aperture',socket,()=>{
      p.p('sclera',socket,P);
      p.g('gaze',-4+gx*16,2+gy*8,1,0,()=>{
       p.o('limbus',0,0,30,35,I);
       p.o('iris',0,3,27,31,M);
       p.o('pupil',0,-2,5.7,10.6,I);
       if(reflect>0){
        p.p('third-stroke',`M5 -4h${14*reflect}v4H5Z`,P);
       }else{
        p.o('catchlight',11-gx*6,-9-gy*2,5.7,3.3,P);
       }
      });
    });
    p.p('rim',`M${x1} ${end}${floor} C${echo?l+open:-26} ${loL+4*open} ${echo?r+16*open:48} ${loR+open} ${x1} ${end}Z`,I)
    if(echo&&fan>0){
     // Each lower lash is rooted on the moving rim, even halfway through a blink.
     for(const u of [.13,.32]){
      const z=1-u, at=(a,b,c,d)=>z*z*z*a+3*z*z*u*b+3*z*u*u*c+u*u*u*d
      const tangent=(a,b,c,d)=>z*z*(a-b)+2*z*u*(b-c)+u*u*(c-d)
      const angle=Math.atan2(tangent(end,loR,loL,start),tangent(x1,r+11*open,l+open,x0))
      p.g('lower-taper',at(x1,r+11*open,l+open,x0),at(end,loR,loL,start),fan,angle,
        ()=>p.p('lower-lash','M-5 -.7Q-1 6 9 11Q4 5 3 -.7Z',I))
     }
    }else if(fan>0)p.g('lower-taper',35,base-6,fan,0,()=>p.p('lower-lashes','M-17 -1l14 9 -3 -10 13 -2 9 8 -2 -11 11 4 -6 -10Z',I))
   }
   // One contour follows the open and closed poses. The fan turns outward
   // continuously. No frame swaps the lower silhouette for a different lash.
   const d=(closed,raised)=>mix(closed,raised,fan)
   const wing=echo?`
     Q${t(50.999,66)} ${t(25.499,6)} ${t(60.503,75)} ${t(22.488,1)}
     Q${t(54.809,68)} ${t(21.074,1)} ${t(51.021,63)} ${t(17.447,-1)}
     Q${t(68.325,74)} ${t(16.971,-3)} ${t(74.04,82)} ${t(10.333,-10)}
     Q${t(64.962,65)} ${t(11.958,-7)} ${t(58.215,49)} ${t(9.983,-23)}
     Q${t(67.719,55)} ${t(6.973,-27)} ${t(74.285,58)} ${t(-2.438,-36)}
     C${t(34.972,30)} ${t(21.817,-19)} ${t(-24.765,-24)} ${t(28.763,-70)} ${x0} ${start}Z`
     :`L${d(74,75)} ${d(y1-3,y1-8)} ${d(73,63)} ${d(y1-6,y1-10)} ${d(81,82)} ${d(y1-13,y1-18)}
     Q${d(72,66)} ${d(y1-3,y1-16)} ${d(52,49)} ${d(y1+1,q*.6)}
     L${d(62,58)} ${d(y1-5,q*.6-11)}Q${d(53,49)} ${d(y1-3,q*.6-4)} ${d(39,37)} ${d(.61*q+.39*y1-2,q*.6-7)}
     L45 ${d(.61*q+.39*y1-5,q*.6-18)} Q33 ${d(q-5,q*.6-10)} 25 ${d(q-4,q*.6-11)}
     C-4 ${q-13*open} -38 ${q-8*open} -58 ${y0}Z`
   p.p('lash',lid+wing,I)
   if(fan>.001)p.g('fold',-21,q-5,fan,0,()=>p.p('crease','M-30 10Q2 -12 27 -10Q-11 -11 -30 10Z',I))
 },k*aspect);
}
function sungPromise(p,v){
 const {round,teeth}=promiseVoice(v.F),a=sat(v.mouth)
 const w=31-11.7*round+2*a,u=2.2-8.8*a,b=4.6+21.4*a,h=2-3.8*v.smile+round*2
 p.g('sung-response',482,515+1.7*a,1,rad(-21),()=>{
   const contour=`M-${w} 1 C-${w*.62} ${u+1} ${w*.65} ${u} ${w} ${h}
    C${w*.77} ${b} -${w*.58} ${b} -${w} 1Z`
   p.p('lips',contour,I)
   if(a>.001)p.clip('inside',contour,()=>{
     const edge=.48*u+1.4,show=teeth*(2.4+3.1*a)*smooth(0,.2,a)
     if(show>0)p.p('teeth',`M-${w*.69} ${edge+1} Q-1 ${edge-1} ${w*.69} ${edge-1}
       Q0 ${edge+show*2} -${w*.69} ${edge+1}Z`,P)
     if(a>.30){
       const y=.76*b+2-5*smooth(.3,.81,a)
       p.p('tongue',`M${-w*.72} ${y+4} Q-1 ${y-7} ${w*.63} ${y+3}L6 36H-13Z`,R)
     }
   })
 })
}
function smileMouth(p,v){
 if(v.F>=5720&&v.F<5998){sungPromise(p,v);return}
 const m=sat(v.mouth),s=v.smile;
 p.g('lips',483,515,1,rad(-21),()=>{
   p.p('corner',`M-32 2Q-4 ${2+4*s} 35 ${2-6*s}Q31 ${2+16*m} 0 ${5+3*s+13*m}Q-26 ${6+10*m} -32 2`,I);
   if(m>.20)p.p('breath',`M-19 ${3+4*s}Q-1 ${5+4*s} 22 ${2+1*s}Q7 ${6+4*s+8*m} -19 ${3+4*s}Z`,P);
 },1);
}
function blankMouth(p,v){
 const z=sat(v.mouth),k=.82+.28*z;
 p.g('lips',562,706,k,0,()=>{
  p.p('mouth',`M-34 6Q-26 ${-1-17*z} -6 ${-1-15*z}Q23 ${-2-16*z} 34 6Q1 ${5+30*z} -34 6`,I);
  if(z>.08)p.p('lower-lip',`M-21 5Q1 ${-1-3*z} 21 5Q-1 ${4+3*z} -21 5Z`,P);
 });
}
export function faces(p,id,opt){
 const v=acting(id,opt),a=anchors[id].points,[nx,ny]=a.clavicle,A=id==='A01';
 const r=rad(v.head),j=v.jaw,h=v.hair;
 const [cx,cy]=a.jaw;
 function flex(x,y,g,c){
   let X=x,Y=y;
   const body=A?smooth(570,672,y):smooth(780,891,y),weight=1-body;
   const [u,w]=turn(x,y,nx,ny,r*weight);
   X=u;Y=w+v.nod*weight;
   const lower=smooth(cy-127,cy-10,y)*(1-smooth(cy+5,cy+40,y))*(1-smooth(74,178,Math.abs(cx-x)));
   Y+=lower*j;
   const brow=A?(1-smooth(7,22,Math.abs(y-308)))*smooth(387,455,x)*(1-smooth(541,618,x)):
    (1-smooth(9,30,Math.abs(y-431)))*smooth(343,427,x)*(1-smooth(661,764,x));
   Y-=brow*v.brow*(A?10:15);
   let ends=(A?Math.max(smooth(360,160,x),smooth(692,871,x)):Math.max(smooth(401,169,x),smooth(694,883,x)))*smooth(208,530,y)*(1-body);
   X+=h*ends;
   Y+=h*.27*ends;
   if(y<159){const fringe=smooth(152,21,y);X+=h*.64*fringe;Y+=h*.35*fringe}
   const cloth=A?smooth(795,1161,x)*smooth(379,478,y):smooth(1060,1380,y)*smooth(473,581,x)*smooth(899,779,x);
   if(A){
    const upper=smooth(793,610,y);
    Y+=cloth*mix(v.tail,v.scarf,upper);
    X-=Math.abs(v.scarf)*.18*cloth;
   }else X+=cloth*mix(v.scarf,v.tail,smooth(621,773,x));
   Y+=body*v.shoulder*smooth(A?1038:1425,A?763:1092,y);
   return [X,Y];
 }
 // Keep only the paint that belongs to the drawing. The old traces
 // included flecks on the ears, lashes, collar and around the old hairpin.
 const tint=A?[0,1,2,13,32,44,45,46,47]:[0,1,2,3,19,71,72,77,78]
 const erase=A?[1,3,4,5,6,8,10,12,21,22,23,24,26,27,29]:[1,4,8,16,17,24,29]
 p.plate(id,flex,(g,c)=>g==='mint'?tint.includes(c.id):g!=='paper'||!erase.includes(c.id),{},id,{ink:A?2.8:3.75});
 p.around('neck',nx,ny,r,0,v.nod,()=>{
   if(A){
    p.p('temple-glint','M572 199Q616 218 633 246Q603 219 572 199Z',M)
    p.p('ear-sweep','M573 281Q624 303 673 322Q629 318 573 281Z',P)
    p.p('upper-orbit','M437 384Q443 326 456 292L518 275 586 324 613 343 572 366 581 390 490 423 443 401Z',P);
    p.p('temple-clear','M493 300L518 275 530 254C548 277 577 293 592 323L615 346 609 358Q604 373 638 398L648 403 660 407 665 418 607 435 571 491 540 480 490 423Z',P);
    p.g('brow',0,-6*v.brow,1,0,()=>p.p('worry','M435 338Q471 282 580 307Q501 292 438 325Z',I));
    p.p('lock-under','M503 255Q530 306 553 320Q540 304 532 253L514 250Q511 255 512 260Z',I);
    eye(p,'near-eye',521,373,.88,-22,false,v,.76);
    p.p('side-lock','M593 306C625 371 624 427 563 478C610 429 616 368 581 306Z',I);
    p.p('wind-tip','M598 334C618 374 632 395 663 411C630 401 613 380 598 334Z',I);
    p.p('far-orbit','M358 401Q368 390 384 394L386 418Q404 407 427 429L433 448 393 475Q371 453 358 401Z',P);
    eye(p,'far-eye',401,441,.41,-32,true,v,1.32);
    p.p('bang','M382 374Q388 411 365 432L354 456Q384 440 389 401Z',I);
    smileMouth(p,v);
    pin(p,688,262,51,-12,!!opt.mirror);
   }else{
    p.p('right-cheek','M595 466L722 459 737 498 759 515 780 558 749 560 748 596 611 603Z',P);
    p.p('left-cheek','M352 528L366 509 391 480 427 462 469 457 501 480 509 529 529 556 510 600 381 599 357 560 343 553Z',P);
    eye(p,'left-eye',446,542,.99,-2,true,v,1,1);
    eye(p,'right-eye',680,542,.99,2,false,v,1,1);
    p.p('fringe-left','M405 434L430 427 390 503Z M470 416Q473 478 452 509Q480 479 486 403Z M498 441Q498 508 507 528L496 551 484 563Q521 530 527 476Z',I);
    p.p('fringe-right','M681 348Q710 436 735 512L765 535 746 506 704 392Z',I);
    blankMouth(p,v);
    pin(p,809,389,69,5);
   }
 });
 return {flex};
}
