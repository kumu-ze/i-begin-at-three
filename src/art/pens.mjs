// K05. Original silhouettes and pencils rebuilt by hand, not a masked photograph.
// Left: hot paper hand, paper clip. Right: mint cuff and synthetic nib.
// Order: sleeve, knuckles, then rigid pencil, then the pads covering its grip.
import {I,P,M,mix,rad,sat,smooth,pulse,bell,turn} from './vector.mjs';
export const NIB={left:[713,683],right:[934,683]};
function human(p,b){
 const {g,around,p:path}=p;
 around('wrist-L',598,517,rad(b*1.8),-2*b,0,()=>{
  path('sleeve-L','M-640 148L-128 245 149 306 184 383 91 642-640 808Z',I);
  path('cuff-L','M16 625Q57 442 127 331L180 339Q110 428 81 636Z',P,I,6);
  path('cotton-L','M-225 224L142 306 151 316-230 233Z',P);
  path('palm-L','M105 534Q112 458 155 385L295 322 399 290Q451 268 475 282L597 339Q620 347 629 364L657 456Q662 488 671 551C674 568 646 578 627 558L597 478 559 409Q518 402 469 367L490 472 589 561Q541 601 456 580Q378 529 321 566L242 590Q214 595 193 583Z',P,I,6);
  path('knuckle-L','M302 324L388 293Q384 332 465 361L519 399 550 475 504 475 408 445Q421 385 392 368Q350 328 302 324Z',I);
  path('crease-L','M355 407Q374 413 393 435L365 426Z M311 492Q366 509 378 522Q328 520 311 492Z',I);
  path('index-shadow-L','M469 348Q494 371 559 397L566 384Q571 417 595 453L608 518Q551 448 531 438Z',I);
  around('curl-L',555,558,rad(-6*b),0,0,()=>{
   path('ring-L','M485 577Q531 588 510 625C498 649 460 689 436 665Q416 626 485 577Z',P,I,6);
   path('middle-L','M528 584Q580 575 574 623L522 666C490 691 476 627 528 584Z',P,I,6);
   path('nail-L','M502 649Q499 628 514 620L524 616Q502 611 499 640Z',I);
  });
 });
 path('pencil-L','M268 224Q249 200 285 181Q298 175 310 188L668 594 698 656 713 683 686 662 632 628Z',P,I,5);
 path('ferrule-L','M297 220L310 208 395 302 385 313Z M633 626L666 593 697 654 686 661Z',I);
 path('nib-L','M687 658L697 654 713 683Z',I);
 path('nib-glint-L','M662 612L671 604 690 645Z',P);
 around('thumb-L',435,490,rad(-b*1.9),0,b*2,()=>{
   path('thumb-pad-L','M405 440Q442 456 503 466Q558 484 605 511C649 531 627 588 570 582Q522 577 482 556Q433 540 352 544L344 490Z',P);
   path('thumb-edge-L','M408 439Q440 453 504 464Q547 475 609 510C653 539 630 589 568 583Q514 576 478 557Q436 542 346 545Q425 535 482 552Q565 585 593 574C626 567 637 533 603 516Q543 483 502 471Q443 460 408 439Z',I);
   path('thumbnail-L','M551 554Q550 533 566 513Q555 536 554 555L577 568Z M570 512L594 517 586 518Z',I);
 });
}
function codex(p,b){
 const {p:path,around}=p;
 around('wrist-R',1097,541,rad(-2.4*b),3*b,0,()=>{
  path('sleeve-R','M2304 172L1714 279Q1620 291 1606 324L1568 383 1414 426 1379 607 1478 703 1590 674 1818 778 2304 883Z',P,I,10);
  path('dart-R','M1581 407Q1660 384 1710 415L1831 482Q1736 423 1581 407Z M1600 661L1889 572 1637 677Z',I);
  path('cuff-R','M1415 424L1487 403Q1600 527 1550 685L1483 701Q1474 543 1415 424Z',I);
  path('linen-R','M1430 429L1460 420Q1554 518 1529 685L1493 692Q1488 517 1430 429Z',P);
  path('cuff-thread-R','M1485 411L1500 407Q1591 510 1568 677L1554 681Q1574 510 1485 411Z',M);
  path('palm-R','M1479 591Q1479 513 1451 465Q1392 472 1279 377L1210 335Q1188 325 1172 331L1051 363Q1036 367 1028 395L989 484 968 598 991 595Q1026 576 1044 517L1116 456 1157 459Q1116 498 1091 507L1066 570 1113 609Q1160 590 1238 602L1292 616Q1329 627 1405 602Z',P,I,6);
  path('index-shadow-R','M1000 565Q1029 544 1033 484L1077 409 1083 418 1154 396 1172 414 1147 442 1115 440 1054 485 1031 553Z',I);
  path('fold-R','M975 587Q987 577 992 540Q992 565 975 587Z M1202 468L1228 459 1182 491Z',I);
  around('curl-R',1076,572,rad(b*7),0,0,()=>{
    path('middle-R','M1023 589L1072 590Q1091 658 1059 676C1055 651 1031 622 1023 589Z',P,I,5);
    path('ring-R','M1080 602Q1095 584 1111 602C1120 622 1162 645 1140 697L1086 653Z',P,I,5);
    path('fold2-R','M1104 658Q1112 649 1125 669Q1114 658 1104 658Z M1040 618Q1059 635 1065 669Q1053 645 1040 618Z',I);
  });
 });
 path('pencil-R','M1320 259Q1309 257 1301 270L969 618 934 683 993 644 1343 292Z',I);
 path('pen-cap-R','M1316 263L1347 234Q1364 237 1372 253L1340 288Z',M,I,4);
 path('pen-clip-R','M1238 369L1314 290 1320 297 1246 374Z',P);
 path('ferrule-R','M974 619L992 640 956 665 949 658Z',M);
 path('nib-R','M949 657L957 665 934 683Z',I);
 around('thumb-R',1159,513,rad(b*1.6),0,0,()=>{
   path('thumb-pad-R','M1256 430L1196 471Q1167 490 1095 503L976 585C996 604 1056 598 1104 576Q1174 539 1254 599L1308 539Z',P);
   path('thumb-edge-R','M1228 458Q1189 491 1096 505L980 586Q1027 610 1105 573Q1181 533 1265 603Q1173 546 1107 580Q1036 611 971 594L975 584 1091 499Q1187 482 1228 458Z',I);
   path('thumbnail-R','M1042 544Q1057 536 1059 566Q1059 578 1036 584Q1057 574 1056 562Q1051 543 1042 544Z',I);
 });
}
// Deliberately no boat, guide line, diagonal plate or trail. A owns the stage prop.
export function penBody(p,side,opt){
 const {F=0}=opt, right=side==='right';
 const hold=right?(pulse(5609,5638,5720,F)+pulse(7367,7438,7537,F)-.7*smooth(11810,11940,F)):
  (.82*pulse(5579,5608,5679,F)-.85*pulse(7327,7390,7520,F)-.42*smooth(11758,11834,F));
 const b=opt.grip??hold;
 p.g(side,0,0,1,0,()=>right?codex(p,b):human(p,b));
}
export function fingerBody(p,opt){
 const {F=0,press=0}=opt,v=sat(press),a=opt.wrist??v,b=opt.curl??v;
 const push=opt.push??0;
 const flex=(x,y)=>{
   const lead=smooth(196,386,x),reach=smooth(370,547,x),palm=smooth(472,877,x);
   let X=x+push*reach*19-14*reach*a,Y=y+(12*lead-26*reach+75*palm)*a;
   if(y<420&&x<580){const m=smooth(422,305,y);X+=18*b*m;Y-=25*b*m}
   if(y>473&&x<775){
    const m=smooth(474,668,y)*(1-smooth(595,775,x));
    const [a,c]=turn(x,y,502,486,rad(-9*b*m));
    X+=a-x;Y+=c-y;
   }
   if(x>1003){const m=smooth(1003,1613,x);Y-=76*a*m;X-=9*b*m}
   return [X,Y];
 };
 p.plate('A07',flex,(g,c)=>g!=='mint'||c.id===12,{},'point',{ink:5,paper:2.7});
 return {flex};
}
