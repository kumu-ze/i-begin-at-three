import test from 'node:test'
import assert from 'node:assert/strict'
import {events} from '../src/rhythm/events.mjs'
import {hit,band,key,attack,spring,catchUp} from '../src/rhythm/time.mjs'
import {charge} from '../src/first/polarity.mjs'
import {rising} from '../src/first/surf.mjs'
import {hullState} from '../src/first/water.mjs'
import {liftAt} from '../src/first/vow.mjs'
import {fillAt,strikes,six} from '../src/core/shared.mjs'
import {away} from '../src/last/absence.mjs'
import {hover,pushKey,capAt} from '../src/last/doubt.mjs'
import {seamPose,printPose,undertow,openPage} from '../src/last/undertow.mjs'
import {gully} from '../src/last/peak.mjs'
import {portal} from '../src/music/counters.mjs'
import {lidShape} from '../src/art/eyelid.mjs'
import {rift} from '../src/last/rift.mjs'
import {gusts,tideState} from '../src/last/tidepool.mjs'
import {horizon} from '../src/last/end.mjs'

test('onsets stay ordered, voiced or silent, with independent envelopes',()=>{
  assert.equal(events.length,918)
  for(const [i,frame,...amp] of events){
    assert.equal(amp.length,4)
    assert.ok(amp.every(v=>Number.isFinite(v)&&v>=0&&v<=1.33))
    if(i>0)assert.ok(frame>events[i-1][1])
    assert.equal(hit(frame),frame)
    for(const [k,group] of ['bass','attack','treble','side'].entries()){
      assert.equal(band(frame,group,1,3,1),amp[k])
    }
  }
  assert.equal(hit(3559),3559)
  assert.equal(hit(10731),10731)
  assert.ok(catchUp(3565,3556,9,1.52)>1)
  assert.equal(spring(3555,3556),0)
  assert.equal(key(3,[[0,0],[4,1,'hold']]),0)
  assert.equal(key(4,[[0,0],[4,1,'hold']]),1)
})
test('aperture covers every vertical sample of the iris at full closure',()=>{
  for(let i=0;i<=50;i++){
    const t=i/50
    const closed=lidShape(1)
    assert.deepEqual(closed.topAt(t),closed.bottomAt(t))
    continuous(0,60,f=>lidShape(f/60).bottomAt(t)[1]-lidShape(f/60).topAt(t)[1],9,-1)
  }
})
test('the press and the characters share a path through the seams',()=>{
  continuous(8916,8952,f=>Math.log(seamPose(f).w),.096,1)
  continuous(8967,8995,openPage,.061,1)
  for(let x=207;x<1530;x+=120){
    for(let f=8934;f<9194;f++){
      const sample=f=>printPose(f).cell({x,y:0})
      const a=sample(f-1),b=sample(f)
      assert.ok(Math.abs(a.y-b.y)<31,'vertical snap '+f)
      assert.ok(Math.abs(a.x-b.x)<2.6,'lateral snap '+f)
      assert.ok(Math.abs(a.a-b.a)<.053,'rotation snap '+f)
    }
    assert.ok(undertow(9080).horizon(x)>900&&undertow(9105).horizon(x)<0)
  }
  globalThis.Path2D=class { roundRect(){} addPath(){} }
  const before=portal(9320),after=gully(9321)
  delete globalThis.Path2D
  for(const prop of ['cx','cy','w','h','width','height'])assert.equal(before[prop],after[prop])
})
function continuous(a,b,sample,limit,sign=0){
  for(let i=a;i<b;i++){
    const delta=sample(i+1)-sample(i)
    assert.ok(Math.abs(delta)<=limit, 'too fast at '+i+' ('+delta+')')
    assert.ok(sign*delta>=-1e-8, 'unexpected reversal at '+i)
  }
}

test('a phrase has continuous velocity through its keys and a real pause at a hold',()=>{
  const p=[[0,0],[23,14,'rush'],[51,19],[83,47,'snap'],[92,47],[131,28]]
  const k=f=>key(f,p)
  continuous(0,83,k,1.7,1)
  continuous(83,92,k,0)
  continuous(92,131,k,1,-1)
  const e=1e-4
  for(const [t] of p){
    assert.ok(Math.abs((k(t+e)+k(t-e)-2*k(t))/e)<.001)
  }
  assert.equal(attack(34,34,9,26),1)
  continuous(25,34,f=>attack(f,34,9,26),.17,1)
  continuous(34,60,f=>attack(f,34,9,26),.09,-1)
  const cloth=Array.from({length:80},(_,f)=>spring(f,3,26,12))
  assert.equal(cloth[0],0)
  assert.equal(cloth.at(-1),0)
  assert.equal(cloth.filter((v,i)=>v>cloth[i-1]&&v>cloth[i+1]).length,1)
  assert.ok(cloth.every(v=>v>=0))
})

test('the signal crosses the hull before the first chorus, then the boat lifts',()=>{
  assert.equal(charge(2770).dc,0)
  assert.equal(charge(2824).dc,1)
  assert.equal(charge(2874).dc,0)
  for(let i=3540;i<=3713;i++){
    const {x,y,w,h,a}=rising(i)
    assert.ok([x,y,w,h(x),a].every(Number.isFinite))
    assert.ok(w>0&&x>0&&x<1600&&y>0&&y<900)
  }
  continuous(2660,3078,f=>hullState(f).x,4.8)
  continuous(2660,3078,f=>hullState(f).y,7.6)
  continuous(2660,3078,f=>hullState(f).a,.031)
  assert.equal(rising(3604).pan,0)
  assert.equal(rising(3675).pan,1)
  continuous(3604,3675,f=>rising(f).pan,.022,1)
  continuous(3650,3703,f=>rising(f).y,15.6,-1)
  assert.ok(rising(3703).y<rising(3650).y-285)
  assert.equal(rising(3703).y,229)
  assert.equal(rising(3713).x,1246)
})
test('two pens alternate, the gap is repaired, the sheet recedes, and the gap returns',()=>{
  assert.equal(liftAt(5637).l,1)
  assert.equal(liftAt(5664).r,1)
  assert.equal(fillAt(6906),0)
  for(let f=6906;f<6971;f++)assert.ok(fillAt(f+1)>=fillAt(f))
  assert.equal(fillAt(6971),1)
  assert.equal(away(6971).w,818)
  assert.equal(away(7085).w,137)
  continuous(6971,7085,f=>away(f).w,15,-1)
  continuous(7085,7105,f=>away(f).w,0)
  const widths=[6971,6991,7021,7048,7076].map(f=>away(f).w)
  assert.ok(widths.slice(1).every((w,i)=>w<widths[i]))
  for(let f=11607;f<11666;f++)assert.ok(fillAt(f+1)<=fillAt(f))
  assert.equal(fillAt(11666),0)
})
test('one deliberate key press meets resistance and leaves the draft intact',()=>{
  continuous(7872,7986,f=>hover(f).h,4.3,-1)
  continuous(7986,8000,f=>hover(f).h,0)
  continuous(8000,8018,f=>hover(f).h,7,-1)
  continuous(8018,8028,f=>hover(f).h,0)
  continuous(8028,8101,f=>hover(f).h,8,1)
  assert.equal(hover(7991).h,65)
  assert.equal(hover(8018).h,16)
  assert.equal(hover(8101).h,271)
  continuous(8008,8018,f=>pushKey(f).depth,12,1)
  continuous(8018,8027,f=>pushKey(f).depth,0)
  continuous(8027,8046,f=>pushKey(f).depth,7,-1)
  const base=capAt(8000).y+capAt(8000).depth
  for(let f=7990;f<=8080;f++){
    const cap=capAt(f)
    assert.ok(Math.abs(cap.y+cap.depth-base)<.01)
    assert.ok(cap.h.h>=16&&cap.h.button.depth>=0&&cap.h.button.depth<=72)
    if(f>=8018&&f<=8027)assert.equal(cap.h.button.depth,72)
  }
  assert.equal(pushKey(8015).red,0)
  assert.equal(pushKey(8025).red,1)
  assert.equal(pushKey(8040).block,1)
  assert.equal(pushKey(8076).red,0)
})
test('the repeated erasures retain their original timing',()=>{
  assert.equal(strikes.length-1,12)
  assert.equal(six.length-1,6)
  assert.equal(strikes.at(-1),six[0])
  assert.equal(six.at(-1),9708)
})
test('one seam opens, a shadow moves toward the boat and the single bar becomes water',()=>{
  assert.equal(rift(10100).gap,0)
  continuous(10100,10135,f=>rift(f).gap,6.3,1)
  assert.equal(rift(10135).gap,144)
  continuous(10135,10152,f=>rift(f).gap,0)
  continuous(10152,10190,f=>rift(f).gap,6,-1)
  assert.equal(rift(10190).gap,0)
  continuous(10552,10796,f=>tideState(f).edge,12,-1)
  continuous(10558,10731,f=>tideState(f).full,.012,1)
  continuous(10731,10850,f=>tideState(f).full,.012,-1)
  assert.equal(tideState(10731).full,1)
  assert.ok(gusts(10731).body>gusts(10676).body)
  assert.equal(gusts(10846).body,0)
  assert.equal(horizon(12351).w,0)
  assert.equal(horizon(12401).w,630)
  assert.ok(horizon(12610).w>=1600)
  assert.equal(horizon(12700).black,1)
})
