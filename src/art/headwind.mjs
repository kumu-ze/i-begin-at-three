// K07. Separate the supplied portrait from the painted whitecaps.
// The plate is never sampled as a bitmap. The neck carries the head, the knot
// holds both tails, and the gust travels all the way to their free ends.
import {I,M,P,smooth,pulse,rad,turn} from './vector.mjs'
import {pin,track} from './expressions.mjs'
const solid=new Set([13,15,16,17,18,19,20,21,23,25,26,27,28,29,31,32,33,34,35,37,38,39,40,41,44,47,60,64,70,75,76,80,93,94])
const mint=new Set([37,38,39,41,43,45,46,47,48,49,51,52,53,54,56,60,61,63,64,65,66,68,69,70,71,72,73,74,76,77,79,80,81,82,85,86,87,88,89,90,92,94,96,99,100,103,107,108,110,111,112,113,114,115,116,119,123,126,133,135,137,140,141,146,149,152,153,154,155,156,157,158,159,160,161,162,165,172,179,180,183,184,187,189,191,192,197,198,200,201,202,204,205])
export function headwind(p,opt){
 const F=opt.F,t=F-3561;
 const lift=track(F,3561,0,3588,.17,3616,.87,3628,1,3643,.88,3671,.36,3691,.72)
 const angle=rad(4-8.6*lift),root=(x,y)=>turn(x,y,445,671,angle)
 function flex(x,y,g,c){
   const isCloth=g==='mint'&&(c?.id===157||c?.id===187);
   const tail=smooth(633,1197,x),s=c?.id===187?1:0;
   if(isCloth){
     const a=t*.105-(x-633)*.0095-s*.65;
     const wind=49*Math.sin(a)+19*Math.sin(.56*a+1.8)+(-33-47*lift)*(1-s*.63);
     return [x+tail*(20*lift+12*Math.cos(a)),y+tail*wind];
   }
   const head=smooth(708,581,y)*smooth(163,233,y)
   const [u,w]=root(x,y)
   const fringe=smooth(580,766,x)*smooth(275,461,y)*smooth(692,541,y);
   const curl=smooth(385,174,x)*smooth(341,563,y)*smooth(703,605,y);
   const crown=smooth(391,550,x)*smooth(326,249,y);
   const air=11*Math.sin(t*.111-(x-180)*.013)+10*Math.sin(t*.05-y*.009);
   const ctr=smooth(850,703,y)*smooth(577,673,y)
   return [x+head*(u-x+8*lift)+fringe*(29*lift+air)+curl*air*.77+crown*air*.45,
           y+head*(w-y-11*lift)+fringe*(air*1.24-26*lift)-curl*(15*lift-.8*air)+crown*air-6*lift*ctr];
 }
 // Reserve an ink silhouette for gaps between the hair contours and for
 // the coat cutouts. It also hides the far swell as the camera passes her.
 p.p('undercoat','M72 950L185 820Q202 789 276 779L256 742 343 692 374 572 610 570 528 694 520 722 659 792 733 965Z',I);
 const head=(x,y)=>flex(x,y,'hair').join(' ');
 p.p('underhair',`M${head(163,624)}Q${head(236,338)} ${head(366,329)}Q${head(485,281)} ${head(654,422)}
  Q${head(761,487)} ${head(694,527)}L${head(644,499)}Q${head(726,606)} ${head(633,665)}
  Q${head(570,705)} ${head(348,701)}Q${head(206,715)} ${head(163,624)}Z`,I);
 // Two tapering ink locks have a longer response time than the skull.
 for(let j=0;j<2;j++){
   const a=t*.106-.78*j,k=18*Math.sin(a)+23*lift;
   const X=787+53*j+17*Math.sin(a-.6),Y=475+73*j-k;
   p.p('windlock',`M${head(492,350+21*j)}C${head(641,420+14*j)} ${X+18} ${Y-81} ${X+26} ${Y+31}Q${X+60} ${Y-62} ${head(654,409+15*j)}Q${head(575,394+19*j)} ${head(492,350+21*j)}Z`,j?M:P);
 }
 p.plate('K07',flex,(g,c)=>g==='paper'?solid.has(c.id):g==='mint'?mint.has(c.id):false,{},'portrait')
 const [px,py]=flex(298,435);pin(p,px,py,43,8+angle*57.2958,true);
 const [ex,ey]=flex(469,449);
 p.g('seaward',ex,ey,1,angle,()=>{
   p.o('pupil',5,-3,4.8,8,I);p.o('glint',-5,-6,4,3,P);
   p.p('lash-tip','M-30 8 Q-14 13 12 11 Q-20 9 -30 8Z',I);
 })
 return {flex}
}
