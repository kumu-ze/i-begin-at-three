// C17 • portrait in a 1672 × 941 drawing. Eyeline and lips share the same
// perspective. Only the eyelids crop the irises. A second smile never fires.
import {I,M,P,smooth,rad} from './vector.mjs'
function eye(p,v,far){
 const a=v.open, d=1-a, s=v.lift
 const side=far?-1:1, k=far?.96:1
 const X=far?409:599,Y=far?404:348
 const h=54, l=11-4*d, r=9-4*d-s*3
 const high=-28+11*d-1.2*s, low=-30+12*d-s
 const over=`M-${h} ${l}C-30 ${high} 23 ${low} ${h} ${r}`
 const under=`C32 ${low+51*a} -23 ${high+54*a} -${h} ${l}`
 const mask=over+under+'Z'
 p.g(far?'far-eye':'near-eye',X,Y,side*k,rad(far?-20:-9),()=>{
  if(a>.001){
   p.clip('eye-open',mask,()=>{
    p.p('sclera',mask,P)
    p.g('look',side*v.gaze*(far?.76:1)+(far?-7:0),v.down+3,side,0,()=>{
     p.o('iris-stroke',0,0,26.4,28,I)
     p.o('iris',0,1,24.7,27,M)
     p.p('shade','M-30 9Q-30 -39 0 -35T30 6L20 -1 21 3Q14 -5 4 -3L6 0 -6 -3 -4 1 -15 -1 -14 1 -21 0 -20 4Z',I)
     p.o('pupil',0,-3.5,6.2,11,I)
     p.o('light',-2,-8.6,4.4,5.1,P)
     p.o('faint',6,-6,1.6,1.7,P)
     p.p('foil','M-18 6Q-17 15 -5 18L-2 21Q-14 19 -18 6ZM23 3Q23 10 15 12Q19 6 19 1Z',P)
     p.p('noise','M-22 0L-19 7 -19 1Z M-16 -4L-13 2 -14 -4Z M14 -4L17 3 19 -1Z M7 -5L13 0 10 -6Z',I)
    },1)
   })
   // Lower rim is a fine taper. The outer corner meets the top lashes.
   p.p('lower',`M54 ${r}${under}C-23 ${high+54*a+.45} 31 ${low+51*a+3.2} 54 ${r}Z`,I)
   const B=(x1,x2,x3,x4,z)=>x1*(1-z)**3+3*x2*z*(1-z)**2+3*x3*z*z*(1-z)+x4*z**3
   for(const z of [.31,.55,.68,.84,.93]){
    const x=B(-54,-23,32,54,z),y=B(l,high+54*a,low+51*a,r,z)
    p.p('lower-lash',`M${x-1} ${y-1}l${(1+z*6)*a} ${(z===.84?7:5.5)*a} ${(2-z*6)*a} -${(z===.84?7:5.5)*a}Z`,I)
   }
  }
  p.p('eyelash',over+`Q59 ${r-1} 69 ${r-6} Q60 ${r-5} 54 ${r-10}
    Q62 ${r-11} 67 ${r-16} Q57 ${r-13} 47 ${r-17}
    Q57 ${r-21} 59 ${r-26} Q49 ${r-19} 38 ${r-22}
    C15 ${low-13.5} -22 ${high-14} -${h} ${l}Z`,I)
  p.p('lash-tips',`M34 ${r-16}Q39 ${r-23} 40 ${r-30}Q34 ${r-21} 27 ${r-21}Z
   M19 ${low+2}L24 ${low-12} 14 ${low+1}Z M-7 ${high+7}L-15 ${high-5} -10 ${high+8}Z
   M-25 ${high+12}L-36 ${high+1} -31 ${high+12}Z
   M-33 ${high+17}L-48 ${high+10} -36 ${high+21}Z`,I)
  p.p('crease',`M-60 ${high+25}Q-33 ${high-15} 26 ${low-2}Q-33 ${high-18} -60 ${high+25}Z
   M-52 ${high+5} Q-48 ${high-8} -32 ${high-11} Q-47 ${high-6} -52 ${high+5}Z`,I)
 },far?.96:1)
}
function mouth(p,v){
 const w=v.width*.5, s=v.lift, b=v.part, r=-4.0*s
 p.g('lips',542,512+v.jaw*.54,1,rad(-15.2),()=>{
   // The teeth are a single crescent behind a wider tapered ink silhouette.
   const top=`M-${w} -1 C${-w*.8} ${2*s} ${-w*.56} ${-4.2*s} 0 ${-3.8*s}
     C${w*.66} ${-4.3*s} ${w*.72} ${1.5*s} ${w} ${r}`
   const open=top+`C${w*.57} ${1+b*1.1} -${w*.52} ${2+b*1.41} -${w} -1Z`
   p.p('meeting',open,I,I,1.5)
   if(b>5){
    const t=smooth(5,16,b)
    p.clip('lip-edge',open,()=>{
     p.p('teeth',`M-${w*.72*t} 3Q${-w*.37*t} -4.1 ${w*.34*t} -1.6
        Q${w*.88*t} 1 ${w*.68*t} 2.6Q${w*.05*t} ${.145*b} -${w*.68*t} ${.31*b}Z`,P)
     if(b>10)p.g('tongue',0,0,smooth(10,18,b),0,()=>p.p('breath',`M-${.62*w*t} ${b*.86}C-${.53*w*t} ${b*.43} ${.53*w*t} ${.34*b} ${.58*w*t} ${b*.72}
      Q${w*.1*t} ${b*1.2} -${.62*w*t} ${b*.86}Z`,P),1)
    })
   }
   p.o('corner',-w,-.7,1.3+s*.82,1.5+s*.96,I)
   p.o('corner',w,r+.15,1.35+s*.97,1.7+s*.85,I)
   p.p('lip-shadow',`M-10 ${11+b}Q-3 ${12+b} 6 ${10+b}Q-3 ${12.6+b} -10 ${11+b}Z`,I)
 })
}
export function expression(p,v){
 const j=v.jaw,b=v.brow,s=v.lift
 p.p('jaw-shadow',`M428 539Q490 ${580+j} 671 535 Q584 ${657+j} 556 ${649+j}Q490 ${620+j} 428 539Z`,I)
 p.p('skin',`M309 365L344 226 480 128 Q663 157 703 391
  Q720 309 750 331C790 364 768 439 731 461Q718 469 706 458
  C695 523 663 ${547+j*.46} 605 ${599+j}
  C570 ${629+j} 567 ${638+j} 541 ${627+j}
  C501 ${609+j} ${438-4*s} ${589+j} 407 ${554+.6*j}
  L391 541 Q374 553 353 521 Q329 484 343 448Z`,P)
 p.p('ear','M704 406Q714 356 732 344C750 332 760 369 759 379Q742 319 725 376Q761 377 742 412Q738 419 728 420L712 433Q716 414 722 408Q728 406 724 399Q711 384 734 379L721 375Z',I)
 p.p('ear-light','M732 383C748 387 756 418 728 416Q737 413 727 399Q715 382 732 383Z',P)
 p.p('ear-lobe','M727 367Q741 361 743 366L734 369Z M746 418Q745 421 735 429Q741 425 746 418Z M341 455Q343 493 383 520L365 495Q349 479 341 455Z M352 481Q367 480 371 498Z',I)
 p.p('jaw-key',`M376 517Q408 ${573+j} 479 ${601+j}Q392 ${564+j} 363 470Z
   M714 415Q708 509 673 539Q698 497 707 437Z`,I)
 p.p('nose','M495 412Q500 430 497 440Q496 427 495 412ZM496 447Q501 457 510 471Q498 460 496 447Z',I)
 p.p('brow',`M506 ${306+b}C523 ${271+b} 597 ${267+b} 647 ${286+b}
     Q564 ${272+b} 516 ${304+b}L526 ${294+b} 510 ${305+b} 517 ${296+b}Z
     M348 ${365+b}Q368 ${313+b} 434 ${324+b}L420 ${330+b}Q375 ${331+b} 348 ${365+b}Z`,I)
 eye(p,v,true);eye(p,v,false)
 // Fine lines follow the cheeks. Only their length and height respond to the smile.
 for(const [x,y] of [[381,476],[574,411]]){
   for(let i=0;i<7;i++){
    const k=(1-Math.abs(i-3)/5)*(.35+.65*s), h=(i%2?24:20)*k
    const X=x+i*9.7,Y=y-i*2.2-3*s+Math.sin(i)*3
    p.p('cheek',`M${X} ${Y} q${.22*h} -${h*.68} ${.5*h} -${h} q-${.27*h} ${h*.66} -${.5*h} ${h}Z`,I)
   }
 }
 mouth(p,v)
}
