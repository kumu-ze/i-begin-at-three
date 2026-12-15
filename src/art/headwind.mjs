// K07. Separate the supplied portrait from the painted whitecaps.
// The plate is never sampled as a bitmap. The neck carries the head, the knot
// holds both tails, and the gust travels all the way to their free ends.
import {I,M,P,smooth,pulse,rad,turn} from './vector.mjs'
import {pin,track} from './expressions.mjs'
import {attack,key} from '../rhythm/time.mjs'
const solid=new Set([13,15,16,17,18,19,20,21,23,25,26,27,28,29,31,32,33,34,35,37,38,39,40,41,44,47,60,64,70,75,76,80,93,94])
const mint=new Set([37,38,39,41,43,45,46,47,48,49,51,52,53,54,56,60,61,63,64,65,66,68,69,70,71,72,73,74,76,77,79,80,81,82,85,86,87,88,89,90,92,94,96,99,100,103,107,108,110,111,112,113,114,115,116,119,123,126,133,135,137,140,141,146,149,152,153,154,155,156,157,158,159,160,161,162,165,172,179,180,183,184,187,189,191,192,197,198,200,201,202,204,205])
// The two pupils and their lights keep their sizes during the blink.
// Both masks collapse on the lash curve, including its perspective tilt.
function look(p,o,F){
  const light=attack(F,3562,8,24)
  const eye=(far=false)=>{
    const top=`M-44 2 C-23 ${11-42*o} 9 ${15-33*o} 26 10`
    const opening=top+' C9 15 -23 11 -44 2Z'
    if(o>.002)p.clip('open',opening,()=>{
      p.p('paper','M-50-35H34V24H-50Z',P)
      p.o('iris',-1,-2,16.8,20,M)
      p.o('pupil',4,-3,6.2,10,I)
      if(!far){
        p.o('glint',-9,-6,4.2,3.8,P)
        p.g('catoptric',-9,-6,.4+.54*light,0,()=>p.p('ray','M-15 0Q-1 -1 0 -14Q1 -1 13 0Q1 1 0 14Q-1 1 -15 0Z',P))
      }else p.o('glint',-7,-4,4,3,P)
    })
    p.p('lower',`M-44 2C-23 11 9 15 26 10Q${28+5*o} ${11+4*o} 17 ${12+1.3*o}C-7 ${14+1.8*o} -28 ${10+1.3*o} -44 2Z`,I)
    p.p('upper',top+` C16 ${12-46*o} -14 ${6-53*o} -46 ${-1-8*o} Q-56 ${-6-11*o} -63 ${-9-20*o} Q-57 ${5-2*o} -44 2Z`,I)
    p.p('fan',`M-43 2L-58 ${-4-4*o}Q-51 4 -32 ${6-7*o}ZM-36 ${2-11*o}Q-46 ${-5-7*o} -51 ${-14-12*o}Q-41 ${-6-16*o} -26 ${-4-13*o}Z`,I)
    if(!far)p.p('tear',`M-22 9Q-30 ${9+5*o} -35 ${8+8*o} Q-28 ${10+o} -14 11Z`,I)
  }
  // Original underdrawing extends into the side lock. The cheek follows
  // the diagonal cut of the hair and leaves the line of the nose untouched.
  p.p('temple','M-55 -30Q-26 -42 8 -38L30 -29L31 -5L30 21L-40 22L-46 13L-60 11L-57 -2L-62 -10L-57 -16Z',P)
  p.p('brow','M-41 -18Q-12 -42 21 -24Q-6 -35 -41 -18Z',I)
  p.p('outer-lock','M-61 -10Q-54 -17 -55 -34Q-50 -23 -60 -5L-62 3Q-63 -2 -61 -10Z',I)
  eye()
  p.p('far-cheek','M74 -6L87 -11L99 -10L105 -2L105 13L92 18L74 17Z',P)
  p.p('far-brow','M78 -1Q87 -12 96 -3Q86 -8 78 -1Z',I)
  p.g('far',98,11,.354,-.09,()=>eye(true),.363)
}
export function headwind(p,opt){
 const F=opt.F,t=F-3559;
 // Head picks up on the first accent. Jaw, crown, flyaways and the two
 // free ends of the scarf all have different travel times.
 const lift=key(F,[[3523,-.35],[3540,-.32],[3559,.57],[3573,.94],[3596,.90],[3655,.84]])
 const catchWind=smooth(3549,3578,F)-smooth(3579,3636,F)
 const angle=rad(3.4-8.6*lift),root=(x,y)=>turn(x,y,445,671,angle)
 const shut=1-smooth(3548,3561,F)
 // The far end of the cloth has not caught the wind yet when the eye opens.
 const fling=windF=>smooth(3552,3585,windF)-smooth(3585,3646,windF)
 function flex(x,y,g,c){
   const isCloth=g==='mint'&&(c?.id===157||c?.id===187);
   const tail=smooth(633,1197,x),s=c?.id===187?1:0;
   if(isCloth){
     const a=t*.062-(x-633)*.0075-s*.79,local=F-19*tail-7*s;
     const wind=39*Math.sin(a)+12*Math.sin(.56*a+1.8)+(-42-32*lift)*(1-s*.64)
        -(96-s*46)*fling(local);
     return [x+tail*(24*lift+8*Math.cos(a)+30*fling(local)),y+tail*wind];
   }
   const head=smooth(708,581,y)*smooth(163,233,y)
   const [u,w]=root(x,y)
   const fringe=smooth(580,766,x)*smooth(275,461,y)*smooth(692,541,y);
   const curl=smooth(385,174,x)*smooth(341,563,y)*smooth(703,605,y);
   const crown=smooth(391,550,x)*smooth(326,249,y);
   const air=8*Math.sin(t*.061-(x-180)*.011)+6*Math.sin(t*.035-y*.009)
      -24*fling(F-9*fringe);
   const ctr=smooth(850,703,y)*smooth(577,673,y)
   return [x+head*(u-x+8*lift)+fringe*(29*lift+air)+curl*air*.77+crown*air*.45,
           y+head*(w-y-12*lift)+fringe*(air*1.13-26*lift)-curl*(15*lift-.68*air)+crown*air-(6*lift+13*catchWind)*ctr];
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
   const a=t*.066-.78*j,k=14*Math.sin(a)+22*lift+32*fling(F-5*j);
   const X=787+53*j+17*Math.sin(a-.6),Y=475+73*j-k;
   p.p('windlock',`M${head(492,350+21*j)}C${head(641,420+14*j)} ${X+18} ${Y-81} ${X+26} ${Y+31}Q${X+60} ${Y-62} ${head(654,409+15*j)}Q${head(575,394+19*j)} ${head(492,350+21*j)}Z`,j?M:P);
 }
 p.plate('K07',flex,(g,c)=>g==='paper'?solid.has(c.id):g==='mint'?mint.has(c.id):false,{},'portrait')
 const [px,py]=flex(298,435);pin(p,px,py,43,8+angle*57.2958,true);
 const [ex,ey]=flex(469,449);
 p.g('seaward',ex,ey,1,angle+.026,()=>look(p,1-shut,F))
 return {flex}
}
