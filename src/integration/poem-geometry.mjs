// Layout-only API, no DOM imports. Absolute file frames at 60 Hz.
// measure(text, size, mode, weight, spacing) must report advance in 1600 x 900 units.
import {travel} from '../rhythm/travel.mjs'
import {key,spring} from '../rhythm/time.mjs'
const {min,max,PI,sin,cos,atan2}=Math
const t=(f,a,b)=>max(0,min(1,(f-a)/(b-a)))
const go=(f,a,b)=>{const u=t(f,a,b);return u*u*(3-2*u)}
const fast=(f,a,b)=>1-(1-t(f,a,b))**3
const mix=(a,b,r)=>a+(b-a)*r
function check(v,msg){if(!v)throw new Error(msg)}
export function poseAt(f,en,measure) {
  check(Number.isInteger(f)&&f>=0&&f<12740,'Story: frame out of range')
  check(typeof measure==='function','Story: provide a loaded-font measure function')
  const enCard=key=>en.by[key]
  const width=(s,z,m='serif',w=590,ls=0)=>measure(s,z,m,w,ls)
  if(f>=6247&&f<=6428)return {kind:'fold',...en.fold(f)}
  if(f>=7715&&f<7872||f>=9542&&f<9708) {
    const row=en.erase(f),txt=row?row.after:en.display(f,enCard('draft'))
    const x=228,y=448,sz=93
    const advance=s=>width(s,sz,'serif',590,-2)
    const len=advance(txt),old=row?advance(row.before):len
    const down=row?13*go(f,9542,9570)*(1-go(f,9631,9653)):go(f,7741,7783)*25*(1-go(f,7815,7868))
    const cursor=row?mix(x+old+9,x+len+9,row.p):x+len+9
    const surface=u=>down*sin(len*u*.0105-f*.042)*sin(u*PI)
    return {kind:'draft',txt,removed:row?.remove||'',x,y,len,old,baseline:surface,waterY:u=>y+31+surface(u),
       caretX:row&&row.a===9681?mix(cursor,800,go(f,9681,9708)):cursor}
  }
  if(f>=10847&&f<=11068){
    const all=enCard('sent').en,z=92,w=593,l=-1.7
    const tw=width(all,z,'serif',w,l),qw=width('?',z,'serif',w,l)
    const gather=go(f,10944,10997),enter=fast(f,10847,10871)
    const rise=go(f,10916,10957)
    const x=800-tw/2,end=x+tw
    const dist=(tw/2+23)*(1-gather)+88*(1-enter)
    const ty=407+6*(1-enter)
    const pluck=12*spring(f,10869,41,22)
    const arch=102*rise+7*sin((f-10867)*.045)*(1-rise)+pluck
    const y=ty-27-123*rise-54*go(f,11012,11032)
    const profile=u=>-arch*sin(PI*u)
    const pull=travel(f,11005,11062,.35,.46)*857
    const qx=end-qw/2,u=(qx-x)/tw,qy=y+profile(u),angle=atan2(-arch*PI*cos(PI*u),tw)
    const wt=s=>width(s,174,'user',904,-5)
    const lyric='LO-O-OVE',loveY=813-393*go(f,11023,11068)
    const holes=[1,3,5].map(i=>[800-wt(lyric)/2+wt(lyric.slice(0,i))+wt('O')/2+2.5,loveY-174*.365])
    const fly=go(f,10968,10999),drop=go(f,11013,11030)
    const dotX=mix(mix(qx+8*sin(angle),800,fly),holes[1][0],drop)
    const dotY=mix(mix(qy-8*cos(angle),407,fly)-26*sin(fly*PI),holes[1][1],drop)
    return {kind:'touch',x,y,end,profile,whole:all,shown:en.display(f,enCard('sent')),
      left:[796-dist-pull,ty],right:[805+dist+pull,ty],holes,loveY,
      dot:f>=10912?[dotX,dotY]:null,dotRadius:mix(7.7,12,fly),questionAngle:angle,secondaries:fast(f,11031,11052)}
  }
  if(f>=11613&&f<11685){
    const q=go(f,11608,11665),p=travel(f,11640,11685,.4,.32)
    return {kind:'retract',gap:q,edge:mix(-22,2018,travel(f,11623,11685,.38,.32)),
      dot:[mix(800+2.38*(85+32*(1-q)),572,p),mix(467-2.38*(40+4*(1-q)),569,p)-158*sin(PI*p)]}
  }
  if(f>=11685&&f<12028){
    const left=681,wt=s=>width(s,117,'user',588,-4)
    const stop=left+wt('My first line')+28,second=stop-wt('is still wet')-42
    const p=go(f,11776,11825),down=go(f,11825,11838)
    const endX=mix(572,stop,p),swell=6*sin(PI*p)
    const eye=travel(f,11959,12027,.42,.25),track=travel(f,11959,12026,.41,.46)
    const dot=[endX+9*sin(down*PI),569+162*down+swell*sin(PI*1.8)]
    const s=en.display(f,enCard('mercy'))
    return {kind:'wet',nib:[548,551],start:[572,569],end:[endX,569+swell*sin(PI*1.8)],dot,
      first:[left,483,s.slice(0,13)],second:[second,748,s.slice(14).replace(/\.$/,'')],
      eye:eye>0?[mix(dot[0],708,track),mix(dot[1],410,track),29+eye*1190]:null}
  }
  return null
}
// Place each glyph along a curve. The profile receives normalized arc x, not the character index.
export function onCurve(text,x,y,profile,measure){
  const chars=Array.from(text),n=measure(text)
  if(!n)return []
  return chars.map((glyph,i)=>{
    const px=measure(chars.slice(0,i+1).join(''))-measure(glyph)*.5,u=px/n
    return {i,glyph,x:x+px,y:y+profile(u),angle:atan2(profile(u+.003)-profile(u-.003),n*.006)}
  })
}
// Normalise the public style arguments once at the host boundary.
export function canvasAdvance(ctx,type){
  return (text,size,mode,weight,spacing=0)=>type.measure(ctx,text,mode,size,weight,spacing)
}
