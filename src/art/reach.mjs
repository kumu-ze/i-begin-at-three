import {I,P,M,rad,smooth,sat,pulse,bell,mix,turn} from './vector.mjs';
import {pin,track} from './expressions.mjs';
import {anchors} from './anchors.mjs';
// Reach: shoulder leads, then elbow, then wrist; each phalanx has its own timing.
// The four bottom contact coordinates are not obtained by scaling the entire plate.
export function reach(p,opt){
 const f=opt.F??9463,t=(...k)=>track(f,...k);
 const claw=opt.curl??t(9432,1,9442,.81,9456,0,9468,0,9486,.76);
 const shoulder=opt.shoulder??t(9432,31,9438,-10,9449,5,9463,0,9486,26);
 const elbow=opt.elbow??t(9432,56,9440,39,9450,-10,9463,0,9486,30);
 const hand=opt.wrist??t(9432,134,9435,134,9454,9,9461,0,9466,0,9486,102);
 const dip=t(9432,-51,9435,-51,9446,-15,9458,0,9465,0,9486,45);
 const index=opt.index??t(9432,0,9441,0,9457,.87,9463,1,9466,.993,9483,.06);
 const look=opt.gazeX??t(9432,.4,9435,-1,9473,-1,9486,-.48);
 const lock=opt.hair??t(9432,22,9442,41,9459,-31,9476,0,9486,15);
 const swing=opt.scarf??t(9432,49,9444,94,9468,-9,9486,37);
 const tail=opt.tail??t(9432,64,9448,128,9473,-18,9486,-32);
 function flex(x,y,g,c){
  const fingers=smooth(363,126,x),near=smooth(673,821,y)*fingers;
  const handW=smooth(966,544,x)*smooth(287,398,y)+smooth(641,509,x)*(1-smooth(287,398,y));
  const forearm=smooth(1087,794,x)*smooth(393,565,y);
  const elbowW=forearm*(1-handW);
  let X=x+hand*handW+elbow*elbowW+shoulder*smooth(583,863,x)*smooth(1200,952,x);
  let Y=y+dip*handW-.37*elbow*elbowW;
  const away=smooth(731,592,y);
  const fingertips=(1-away)*fingers;
  const middle=smooth(516,653,y)*smooth(772,688,y)*fingers;
  const ring=smooth(565,420,y)*smooth(396,174,x);
  const little=smooth(486,373,y)*smooth(345,417,x)*smooth(605,501,x);
  X+=-51*near*index+19*middle+claw*(19*fingertips+27*middle+23*ring-14*little);
  Y+=-40*near*index+claw*(-22*fingertips+32*ring+13*little)-11*index*middle;
  const thumb=smooth(608,734,x)*smooth(756,913,y);
  X-=claw*47*thumb;Y-=claw*26*thumb;
  const bob=smooth(765,568,x)*smooth(490,275,y);
  X+=lock*bob;Y-=lock*bob*.45;
  const end=smooth(1300,1571,x)*smooth(528,207,y);
  Y+=end*mix(tail,swing,smooth(215,110,y));
  X-=Math.abs(swing)*.28*end;
  const iris=smooth(37,16,Math.hypot(x-1070,y-309))+smooth(30,14,Math.hypot(x-951,y-362));
  X+=look*3*iris;Y+=2*iris;
  return [X,Y];
 }
 p.plate('A03',flex,(g,c)=>!(g==='paper'&&c.id===1),{},'reach',{paper:2.3});
 const [endX,endY]=flex(451,409);
 p.g('little-tip',endX,endY,1,rad(2*claw),()=>{
  p.p('pad','M-39 11Q-63 -35 -37 -49Q-6 -67 41 -18Q60 -2 64 24L66 50 58 42 53 25Q21 65 -20 32Z',P,I,4);
  p.p('joint','M-21 37Q19 61 51 26L56 48Q30 65 8 60Z',I);
 });
 pin(p,...flex(1182,181),44,-11);
 return {flex};
}
// Fall: two bent-leg transition drawings; preserve calf, stance and shoe lengths.
export function fall(p,opt){
 const f=opt.F??9406,t=(...k)=>track(f,...k);
 const shoulder=opt.shoulder??t(9376,23,9385,-21,9398,0,9414,17,9431,31);
 const upper=opt.upperArm??t(9376,-17,9382,-19,9397,-2,9410,4,9431,-2);
 const fore=opt.elbow??t(9376,-4,9387,-8,9406,6,9419,-4,9431,-10);
 const reach=opt.wrist??t(9376,-13,9390,-9,9409,6,9427,-18,9431,-17);
 const d=opt.freeArm??t(9376,12,9389,15,9403,1,9428,-21);
 const knee=opt.knee??t(9376,-18,9389,-17,9407,-2,9421,12,9431,12);
 const shoe=opt.shoe??t(9376,5,9399,-9,9412,2,9431,10);
 const back=opt.backKnee??t(9376,-9,9395,-14,9408,1,9422,-3,9431,-13);
 const flutter=opt.hair??t(9376,-2,9390,22,9410,-24,9429,-9);
 const upperTail=opt.scarf??t(9376,85,9390,38,9406,4,9416,-13,9431,8);
 const lowerTail=opt.tail??t(9376,90,9398,74,9411,-18,9415,-16,9431,-54);
 function flex(x,y,g,c){
  const raise=smooth(492,285,y)*smooth(540,410,x);
  let X=x,Y=y;
  if(raise>0){
    [X,Y]=turn(X,Y,354,160,rad(reach*smooth(196,105,y)*raise));
    [X,Y]=turn(X,Y,374,292,rad(fore*smooth(348,200,y)*raise));
    [X,Y]=turn(X,Y,500,393,rad(upper*raise));
  }
  const arm=smooth(461,704,y)*smooth(563,695,x-.365*(y-525))*smooth(944,907,y);
  if(arm>0)[X,Y]=turn(X,Y,636,434,rad(d*arm));
  if(y>782&&x>380){
    [X,Y]=turn(X,Y,653,1231,rad(shoe*smooth(1102,1230,y)));
    [X,Y]=turn(X,Y,482,984,rad(knee*smooth(917,1094,y)));
  }else if(x<320&&y>504){
    [X,Y]=turn(X,Y,148,655,rad(back*smooth(600,814,y)*smooth(291,141,x)));
  }
  const head=smooth(366,186,y)*smooth(488,598,x)*smooth(854,734,x);
  const hair=smooth(634,796,x)*smooth(435,350,y)*smooth(870,782,x);
  Y+=shoulder*smooth(641,316,y)*smooth(880,519,x)-.56*shoulder*head+hair*flutter;
  X-=head*11*shoulder/31;
  const zone=smooth(773,985,x)*smooth(454,305,y);
  Y+=zone*mix(lowerTail,upperTail,smooth(211,91,y));
  X-=.37*zone*upperTail;
  return [X,Y];
 }
 p.plate('A04',flex,(g,c)=>!(g==='paper'&&[9,10,14].includes(c.id)),{},'fall');
 pin(p,...flex(666,257),19,-21);
 return {flex};
}
