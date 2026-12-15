import {detail,detailOrigins,pupil} from "./detail.mjs";export {detail,detailOrigins,pupil};
import {cat,catPoses} from "./cat.mjs"; export {cat,catPoses};
import {press,plates,I,M,P,fix} from './vector.mjs';
import {penBody,fingerBody,NIB} from './pens.mjs';
import {perform} from './acting.mjs';
import {anchors,boxes,zones} from './anchors.mjs';
export {anchors,boxes,zones};
function details(p,id,opt={},map=(x,y)=>[x,y]){
 const {side}=opt,protect=[],points={};
 for(const [k,[x,y,w,h]] of Object.entries(boxes[id])){
  if(id==='K04'&&side&&(side==='left')!==k.startsWith('old'))continue;
  if(id==='K05'&&side&&!k.startsWith(side))continue;
  const pts=[[x,y],[x+w,y],[x,y+h],[x+w,y+h]].map(([x,y])=>p.point(...map(x,y,k))),xs=pts.map(a=>a[0]),ys=pts.map(a=>a[1]);
  protect.push([Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)].map(fix));
 }
 for(const [k,z] of Object.entries(anchors[id].points))if(z)points[k]=p.point(...map(...z,k));
 return {protect,points};
}
export function draw(ctx,id,opt={}){
 const a=anchors[id];if(!a)throw Error('No art: '+id);
 const {x=0,y=0,w=a.w*(opt.scale??1600/a.w),h,angle=0}=opt;
 const p=press(ctx,id);let info;
 p.g('plate',x,y,w/a.w,angle,()=>{
  let model;
  if(id==='K05'){for(const side of ['left','right'])if(!opt.side||opt.side===side)penBody(p,side,opt)}
  else if(id==='A07')model=fingerBody(p,opt);
  else model=perform(p,id,opt);
  info=details(p,id,opt,model?.flex);
  if(id==='K07'&&opt.wind)delete info.points.boat;
 },h?h/a.h:w/a.w);
 if(!ctx)info.svg=p.svg();
 return info;
}
export function nib(ctx,side,opt={}){
 const [ax,ay]=NIB[side],{x=side==='left'?681:894,y=650,scale=1,angle=0}=opt;
 const p=press(ctx,'K05'),k=scale*1600/1672;
 let info;
 p.g(side+'-pen',x,y,k,angle,()=>p.g('pivot',-ax,-ay,1,0,()=>{
   penBody(p,side,opt);info=details(p,'K05',{side});info.tip=p.point(ax,ay);
 }));
 if(!ctx)info.svg=p.svg();
 return info;
}
export function finger(ctx,opt={}){
 const {x=0,y=0,scale=1,angle=0}=opt,[ax,ay]=anchors.A07.points.index;
 const p=press(ctx,'A07');let info;
 p.g('wrist',x,y,scale*1270/1672,angle,()=>p.g('finger-tip',-ax,-ay,1,0,()=>{
  const model=fingerBody(p,opt);info=details(p,'A07',opt,model.flex);info.tip=p.point(ax,ay);
 }));
 if(!ctx)info.svg=p.svg();
 return info;
}
export function makeSVG(id,opt={}){
 const {w,h}=anchors[id];const {svg}=draw(null,id,{w,...opt});
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><title>I Begin at Three / '+id+' / '+(opt.F??0)+'</title>\n'+svg+'</svg>\n';
}
export async function loadArt(){
 return {ready:true,detail,detailOrigins,pupil,cat,catPoses,draw,nib,finger,anchors,zones,makeSVG};
}
