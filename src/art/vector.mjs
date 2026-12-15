// Local vector press. Native Canvas paths on stage; same records to editable SVG.
// Potrace compound paths are even-odd. Do not fill their negative contours separately.
import {plates} from './plates.mjs';
export {plates};
export const I='#0B1B21',P='#FFEDD4',M='#5CE4BE',R='#F04338';
export const sat=x=>Math.max(0,Math.min(1,x)), mix=(a,b,t)=>a+(b-a)*t,
  smooth=(a,b,t)=>{const u=sat((t-a)/(b-a));return u*u*(3-2*u)},
  bell=(a,b,c,d,t)=>smooth(a,b,t)-smooth(c,d,t),
  pulse=(a,b,c,t)=>bell(a,b,b,c,t),
  rad=deg=>deg*Math.PI/180,fix=x=>Math.round(x*100)/100;
const prep=new Map(), originals=new Map();
function geometry(key){
 if(prep.has(key))return prep.get(key);
 const list=plates[key].paths.map(([name,color,ds])=>{
  const list=ds.map((d,id)=>{
   if(d.includes('H'))return {id,d};
   // Consecutive coordinate pairs after L and M must survive every rig.
   // The first missing pair would otherwise displace all later cubic handles.
   const nums=[],ops=[];
   for(const part of d.matchAll(/([MLC])([^MLC]+)/g)){
     const values=part[2].trim().split(/\s+/).map(Number),arity=part[1]==='C'?6:2;
     if(!values.length||values.length%arity||values.some(x=>!Number.isFinite(x)))throw Error('Invalid contour '+key+' '+name+' '+id);
     nums.push(...values);
     for(let j=0;j<values.length;j+=arity)ops.push(j&&part[1]==='M'?'L':part[1]);
   }
   const pts=[];
   let a=Infinity,b=a,c=-a,e=c,j=0;
   for(const op of ops){
     let p=[];
     for(let n=0;n<(op==='C'?3:1);n++){
       const x=nums[j++],y=nums[j++];a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);e=Math.max(e,y);p.push(x,y);
     }
     pts.push([op,...p]);
   }
   // Omit incidental flecks from the trace while preserving IDs for named rig filters.
   const dim=Math.max(c-a,e-b),box=(c-a)*(e-b);
   const lint=(dim<=4.7||box<5.5||(name==='mint'&&dim<=8&&box<40));
   return {id,d,pts,lint,a,b,c,e,x:(a+c)/2,y:(b+e)/2,w:c-a,h:e-b};
  });
  const kept=list.filter(part=>!part.lint);
  return {name,color,raw:kept.map(part=>part.d).join(' '),list:kept};
 });
 prep.set(key,list);return list;
}
const mat=(x,y,k,r,sy=k)=>[k*Math.cos(r),k*Math.sin(r),-sy*Math.sin(r),sy*Math.cos(r),x,y];
const mul=([a,b,c,d,e,f],[g,h,j,k,x,y])=>[a*g+c*h,b*g+d*h,a*j+c*k,b*j+d*k,a*x+c*y+e,b*x+d*y+f];
const pt=([a,b,c,d,e,f],x,y)=>[a*x+c*y+e,b*x+d*y+f];
function rect(m,x,y,w,h){
 const pts=[pt(m,x,y),pt(m,x+w,y),pt(m,x,y+h),pt(m,x+w,y+h)],xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 return [Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)].map(fix);
}
export function press(ctx,id){
 let tr=[1,0,0,1,0,0],ratio=(ctx?.canvas?.width||1600)/1600;
 if(ctx?.getTransform){const {a,b,c,d,e,f}=ctx.getTransform();tr=[a,b,c,d,e,f].map(v=>v/ratio)}
 let s='',n=0;
 const name=label=>id+'-'+label+'-'+(++n);
 const api={
  // Paint a path with an optional key line. Fresh path data is never executed.
  p(label,d,color=I,key=null,width=1,cache=false){
   if(ctx){
    let path;
    if(typeof d==='string'){
      if(cache){path=originals.get(d);if(!path)originals.set(d,path=new Path2D(d))}
      else path=new Path2D(d);
    }else path=d;
    if(color){ctx.fillStyle=color;ctx.fill(path,'evenodd')}
    if(key){ctx.strokeStyle=key;ctx.lineWidth=width;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke(path)}
   }else s+='<path id="'+name(label)+'" fill="'+(color||'none')+'" fill-rule="evenodd" '+(key?'stroke="'+key+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" ':'')+'d="'+d+'"/>\n';
  },
  o(label,x,y,w,h,color=I){
   api.p(label,'M'+(x-w)+' '+y+'a'+w+' '+h+' 0 1 1 '+2*w+' 0a'+w+' '+h+' 0 1 1 '+(-2*w)+' 0z',color);
  },
  g(label,x,y,k,r,fn,sy=k){
   const prior=tr,m=mat(x,y,k,r,sy);tr=mul(tr,m);
   if(ctx){ctx.save();ctx.transform(...m)}
   else s+='<g id="'+name(label)+'" transform="matrix('+m.join(' ')+')">\n';
   fn();
   if(ctx)ctx.restore();else s+='</g>\n';tr=prior;
  },
  around(label,x,y,r,dx,dy,fn,k=1,sy=k){
   api.g(label,x+dx,y+dy,k,r,()=>api.g('base',-x,-y,1,0,fn),sy);
  },
  clip(label,d,fn){
   if(ctx){ctx.save();ctx.clip(new Path2D(d),'evenodd')}
   else{const ref=name(label);s+='<defs><clipPath id="'+ref+'"><path d="'+d+'"/></clipPath></defs><g clip-path="url(#'+ref+')">\n'}
   fn();
   if(ctx)ctx.restore();else s+='</g>\n';
  },
  // Warp only the points of the selected vector detail, never a raster grid.
  plate(key,warp=null,filter=null,colors={},label=key,rim={}){
    for(const {name,color,raw,list} of geometry(key)){
      const col=colors[name]??color;
      if(!warp&&!filter){api.p(label+'-'+name,raw,col,null,1,true);continue}
      let d=ctx?new Path2D():'';
      for(const a of list){
       if(filter&&!filter(name,a))continue;
       if(!a.pts||!warp){if(ctx){
          let p=originals.get(a.d);if(!p)originals.set(a.d,p=new Path2D(a.d));d.addPath(p)
         }else d+=a.d;continue}
       for(const p of a.pts){
        const [x,y]=warp(p[1],p[2],name,a);
        if(p[0]==='C'){
         const [u,v]=warp(p[3],p[4],name,a),[m,n]=warp(p[5],p[6],name,a);
         if(ctx)d.bezierCurveTo(x,y,u,v,m,n);else d+='C'+[x,y,u,v,m,n].map(fix).join(' ');
        }else if(ctx){if(p[0]==='M')d.moveTo(x,y);else d.lineTo(x,y)}
        else d+=p[0]+fix(x)+' '+fix(y);
       }
       if(ctx)d.closePath();else d+='Z';
      }
      api.p(label+'-'+name,d,col,rim[name]?I:null,rim[name]||1);
    }
  },
  point:(x,y)=>pt(tr,x,y).map(fix),box:(...args)=>rect(tr,...args),
  svg:()=>s,ctx
 };
 return api;
}
export function turn(x,y,a,b,r){
 const dx=x-a,dy=y-b;
 return [a+dx*Math.cos(r)-dy*Math.sin(r),b+dy*Math.cos(r)+dx*Math.sin(r)];
}
