import {I,M,P,R,sat,smooth,pulse,bell,mix,rad,turn} from './vector.mjs';
import {pin,track} from './expressions.mjs';
// The fingertip stops squeezing before the wrist travels down. The coat cuff
// has its own length so no forearm stump appears at the bottom of the frame.
function releaseHand(p,v){
 const r=v.curl;
 const tween=(a,b)=>mix(a,b,r),i=v.index;
 p.g('lift-wrist',v.dx,v.dy,1,0,()=>{
  p.around('wrist',513,1018,rad(v.rot),0,0,()=>{
    p.p('palm','M478 1055L514 944 542 852Q547 835 570 825L635 828 674 851 693 911Q672 914 652 949L584 1040 590 1060Z',P,I,7);
    p.g('little',0,0,1,0,()=>{
      p.p('fifth',`M587 918L658 887 704 887Q732 903 ${732+16*r} ${919-15*r}L${716+45*r} ${954-38*r}Q${698+31*r} ${962-22*r} ${695+34*r} ${923-2*r}L665 945 606 1018 556 985Z`,P,I,5);
    });
    p.p('ring',`M574 889Q600 872 617 872L700 ${tween(856,858)}Q715 855 726 869L${752+16*r} ${tween(891,872)}Q${759+21*r} ${tween(914,883)} ${734+30*r} ${tween(931,893)}L${706+6*r} ${tween(886,887)}Q653 885 626 903L600 939Z`,P,I,5);
    p.p('middle',`M555 869Q560 837 589 831L670 ${tween(802,813)}Q683 ${tween(798,808)} 697 ${tween(806,815)}L${738+18*r} ${tween(826,835)}Q${748+24*r} ${tween(838,839)} ${752+31*r} ${tween(878,856)}Q${752+24*r} ${tween(891,868)} ${737+17*r} ${tween(873,864)}L${708+9*r} ${tween(840,847)} 675 840 610 870 589 918Z`,P,I,5);
    p.p('palm-plane','M514 950L544 849 582 837 642 846 642 943 605 1019 569 1063 502 1031Z',P);
    p.p('index',`M549 840L624 ${775-7*i}Q636 ${754-3*i} 662 ${763+4*i}L700 ${768+7*i} 742 ${796-4*i}Q749 ${811-4*i} 722 ${810-3*i}L686 ${796-3*i} 650 797Q620 826 588 836L566 860`,P);
    p.p('index-line',`M543 850L624 ${775-7*i}Q636 ${754-3*i} 662 ${763+4*i}L700 ${768+7*i} 742 ${796-4*i}Q749 ${811-4*i} 722 ${810-3*i}L686 ${796-3*i} 650 797Q620 826 588 836`,null,I,4);
    p.p('joints','M559 868Q562 841 582 839Q569 850 559 868 M597 885Q606 851 627 852Q610 862 597 885Z M639 889Q651 883 666 883L646 889Z',I);
    p.p('cuff','M391 1110L439 1023Q498 977 590 1052L526 1214 303 1206Z',P,I,6);
    p.p('edge','M430 1036Q485 1014 579 1075L592 1049Q500 975 440 1021Z',I);
  });
 });
}
// Same iris size in depth, foreshortened sockets. The fringe hides only the
// temple corner of the far eye. Both lids come to rest on the same arc.
export function listeningEye(p,v,far){
 const a=sat((1-v.blink)/.81),d=1-a
 const k=far ? .75 :.92,sign=far?-1:1
 const left=8+4*d,right=4+5*d,up=mix(25,-30,a),low=up+49*a
 const top=`M-54 ${left} C-29 ${up} 26 ${up-4*a} 54 ${right}`
 const back=`C26 ${low-4*a} -29 ${low} -54 ${left}Z`
 const hole=top+back
 p.g(far?'listening-far':'listening-near',far?428:586,far?561:486,sign*k,rad(far?-28:-19),()=>{
    if(a>.001){
      p.clip('listening-open',hole,()=>{
        p.p('paper',hole,P)
        const x=sign*(v.gazeX*14-(far?0:2)),y=2+v.gazeY*6
        p.g('look',x,y,sign,0,()=>{
          p.o('limbus',0,0,far?27:26,29,I)
          p.o('iris',0,1,far?25:24,27,M)
          const shade=()=>p.p('shade','M-28 -2Q0 -16 28 -4V-32H-28Z',I)
          if(v.portrait){
            const r=far?25:24
            p.clip('iris-shade',`M-${r} 1a${r} 27 0 1 1 ${r*2} 0a${r} 27 0 1 1 -${r*2} 0Z`,shade)
          }else shade()
          p.o('pupil',0,-2,6.5,11.5,I)
          p.o('catchlight',-5,-9,4.8,5.1,P)
          p.o('glint',8,-3,1.7,1.7,P)
          p.p('water','M-19 5 Q-16 13 -6 16 Q-18 16 -19 5Z',P)
        },1)
      })
      p.p('edge',`M54 ${right} C26 ${low-4*a} -29 ${low} -54 ${left} C-29 ${low+.45*a} 27 ${low-.8*a} 54 ${right}Z`,I)
      for(const t of [.62,.78,.9]){
        const q=1-t,x=-54*q**3-87*q*q*t+78*q*t*t+54*t**3,y=left*q**3+3*q*t*(low-4*a*t)+right*t**3
        p.p('fine-lash',`M${x-2*a} ${y} l${6*a} ${6*a} -${2*a} -${7*a}Z`,I)
      }
    }
    const edge=right-d*4
    p.p('upper',top+` Q64 ${edge-1} 71 ${edge-9} L58 ${edge-6} Q63 ${edge-7} 67 ${edge-16} L52 ${edge-12} Q56 ${edge-16} 58 ${edge-22} Q49 ${edge-14} 39 ${edge-16} C18 ${up-10} -25 ${up-12} -54 ${left} Z`,I)
    p.p('outer-taper',`M48 ${edge-7} Q52 ${edge-1} 68 ${edge+2} Q53 ${edge+5} 44 ${edge-1}Z`,I)
    if(a>.001)p.p('crease',`M-48 ${up+16} Q-31 ${up-3} -7 ${up-5} Q-30 ${up-3-3*a} -48 ${up+16}Z`,I)
 },far ? .83 : .87)
}
export function breathe(p,opt){
 const F=opt.F??12108,t=(...k)=>track(F,...k);
 const soft=smooth(12040,12116,F);
 const v={
  dx:-48*smooth(12061,12118,F),dy:74*smooth(12055,12121,F),
  rot:t(12016,-2,12048,-3,12097,5,12135,4),
  gazeX:-.92,gazeY:.28,
  index:smooth(12037,12073,F),curl:smooth(12046,12091,F),
  smile:smooth(12049,12115,F),blink:.44+.56*smooth(12028,12054,F),
  shoulder:t(12016,-10,12032,-15,12083,17,12119,20),
  nod:t(12016,-5,12031,-9,12110,6),hair:t(12016,-6,12054,-10,12093,18,12134,4),
  scarf:t(12016,-6,12063,0,12120,18),tail:t(12016,-7,12068,-4,12135,27),
  ...opt
 };
 const a=rad(4.3*(1-soft)-.85*soft),nx=687,ny=720;
 const flex=(x,y,g,c)=>{
  if(['wrist','index','middle','ring','little'].includes(g)){
    const [u,w]=turn(x,y,513,1018,rad(v.rot));
    return [u+v.dx+({middle:31,ring:30,little:45}[g]||0)*v.curl,w+v.dy-({index:4,middle:26,ring:38,little:38}[g]||0)*v.curl];
  }
  const head=smooth(753,665,y);
  const [u,w]=turn(x,y,nx,ny,a*head);
  const tips=Math.max(smooth(408,238,x),smooth(738,934,x))*smooth(207,596,y);
  let X=u+tips*head*v.hair,Y=w+head*v.nod;
  Y+=smooth(634,863,y)*smooth(1101,969,y)*v.shoulder;
  if(x>712&&x<1112&&y>842)X+=smooth(861,1075,y)*mix(v.scarf,v.tail,smooth(895,1038,x));
  return [X,Y];
 };
 p.plate('A06',flex,(g,c)=>g==='mint'?[1,12,59,60,61,62,65,66].includes(c.id):!(g==='paper'&&[2,22,23].includes(c.id)),{},'rest',{ink:3.35});
 p.around('chin',nx,ny,a,0,v.nod,()=>{
   p.p('far-temple','M398 555Q431 551 459 535L476 563 422 603Z',P);
   p.p('near-temple','M503 518L517 459 589 437 619 456 650 436 636 462 671 491 627 513 536 559Z',P);
   // At avatar scale, cover the last ink chips of the original printed
   // lashes before placing the two live eyes and the foreground fringe.
   if(v.portrait){
     p.p('far-corner','M390 566 L402 550 L438 558 L426 613 L402 594Z',P)
     p.p('near-corner','M612 433 L641 428 655 441 648 453 640 459 613 457Z',P)
   }
   listeningEye(p,v,true)
   listeningEye(p,v,false)
   const fringe=v.portrait
     ? 'M358 526 Q393 538 398.5 569 C402 586 406 597 415.5 610.7 L374 614Z'
     : 'M365 527 Q392 554 402 587 Q388 574 381 566 L365 578Z'
   p.p('fringe-left',fringe,I)
   const stray=v.portrait
     ? 'M568 392Q620 482 684 489Q656 484 632 453Q607 426 582 388Z'
     : 'M568 392Q620 482 684 489Q655 486 629 455Q607 430 582 388Z'
   p.p('stray',stray,I)
   p.p('mouth-cover','M525 640L612 612 625 633 577 675 528 672Z',P);
   p.p('smile',`M538 655Q563 ${648+16*v.smile} 612 ${643-18*v.smile}Q576 ${657+10*v.smile} 538 660Z`,I);
   pin(p,736,284,62,7);
 });
 // Reconstruct the sweater and scarf hidden under the illustrated hand.
 p.p('knit','M421 1083L487 992 513 776 558 744 701 752 784 784 778 967 696 1083Z',I);
 p.g('scarf-root',0,v.shoulder,1,0,()=>{
   p.p('cloth','M563 803Q620 858 683 853L810 820 807 847Q730 878 684 887C638 889 594 856 563 803Z',M);
   p.p('fold','M597 749Q703 802 781 805L806 818Q669 848 597 781Q585 772 597 749Z',M);
   p.p('knot','M777 808Q806 762 840 806Q873 790 886 815Q894 856 853 870L864 850Q832 879 802 863Q826 836 800 814Z',M);
   p.p('seam','M820 793Q846 801 846 822Q839 807 820 793Z',I);
 });
 releaseHand(p,v);return {flex};
}
