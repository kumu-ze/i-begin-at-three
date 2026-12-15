import test from 'node:test'
import assert from 'node:assert/strict'
import {travel} from '../src/rhythm/travel.mjs'
import {cat} from '../src/art/cat.mjs'
import {capAt} from '../src/last/doubt.mjs'
import {paper} from '../src/first/window.mjs'
import {catApproach,deck,seaEye,inkyEdge} from '../src/first/cargo.mjs'
import {hullState} from '../src/first/water.mjs'

const gap=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
const maxStep=(a,b,fn)=>{
  let hi=0,prev=fn(a)
  for(let i=a+1;i<=b;i++){
    const next=fn(i)
    hi=Math.max(hi,gap(next,prev));prev=next
  }
  return hi
}
test('camera motion keeps position, velocity and acceleration at both joins',()=>{
  for(const [up,down] of [[.21,.31],[.28,.42],[.40,.6]]){
    const y=f=>travel(f,0,1,up,down)
    assert.equal(y(-.5),0)
    assert.equal(y(1.4),1)
    const h=1e-5
    for(const t of [0,up,1-down,1]){
      const velocity=(y(t+h)-y(t-h))/(2*h)
      const nominal=t===0||t===1?0:1/(1-(up+down)/2)
      assert.ok(Math.abs(velocity-nominal)<1e-6)
      assert.ok(Math.abs((y(t+h)+y(t-h)-2*y(t))/(h*h))<.0015)
    }
    for(let f=0;f<1000;f++)assert.ok(y(f/1000)<=y((f+1)/1000))
  }
  assert.throws(()=>travel(.5,0,1,.7,.6))
})
test('boat draws back on the swell, and the iris meets the anchor ring',()=>{
  assert.ok(maxStep(2500,2661,f=>[hullState(f).x])<5.6)
  assert.ok(maxStep(2500,2661,f=>[hullState(f).size])<5.1)
  const {ring,aperture}=seaEye(3782)
  assert.deepEqual(ring.slice(0,2),[800,237])
  assert.ok(Math.abs(ring[2]-43.2)<1e-6)
  for(const x of [0,1600])for(const y of [0,900]){
    assert.ok(gap([x,y],aperture.slice(0,2))<aperture[2])
  }
})
test('the cat lands feet first, keeps its outline through a change of ink and sits down',()=>{
  const cache=new Map()
  function sample(f){
    if(!cache.has(f)){
      const opts=f<4225?catApproach(f):deck(f).opt
      const actual=cat(null,{...opts,svg:true})
      for(const part of actual.glyphs)assert.doesNotMatch(part.d,/NaN|Infinity|undefined/)
      cache.set(f,actual)
    }
    return cache.get(f)
  }
  const pt=name=>f=>sample(f).points[name]
  assert.ok(maxStep(4023,4064,pt('tailTip'))<39)
  assert.ok(maxStep(4046,4153,pt('nose'))<7)
  for(let f=4064;f<4152;f++){
    const [x,,w]=sample(f).bounds
    assert.ok(x+w<1570,'cropped tail at '+f)
  }
  assert.ok(gap(pt('sole')(4034),pt('sole')(4035))<3.5)
  assert.ok(gap(pt('nose')(4150),pt('nose')(4151))<1)
  for(const name of ['nose','eye','sole','tail','tailTip','raisedPaw']){
    assert.ok(maxStep(4224,4226,pt(name))<2)
    assert.ok(maxStep(4256,4338,pt(name))<15)
  }
  for(let f=4188;f<=4225;f++){
    for(let x=0;x<=1600;x+=50){
      assert.ok(inkyEdge(x,f+1)<=inkyEdge(x,f)+1e-4)
    }
  }
  assert.ok(Math.abs(sample(4278).points.sole[1]-deck(4278).keel)<.06)
  assert.equal(sample(4334).pose,'sit')
})
test('both sides of the desk transition have the same destination',()=>{
  assert.deepEqual(paper(5344),[0,0,1600,900])
  assert.ok(maxStep(5304,5344,paper)<48)
  assert.ok(gap(paper(5332),paper(5333))<37)
})
test('one key moves left and gains depth while the finger clears the top face',()=>{
  const initial=capAt(7834)
  assert.deepEqual([initial.x0,initial.x1,initial.y,initial.thick,initial.depth],[1159,1366,575,82,0])
  let last=initial
  for(let f=7835;f<=7884;f++){
    const a=capAt(f)
    assert.ok(a.y-a.h.y>140)
    assert.ok(a.x1>a.x0&&a.thick>0)
    assert.ok((a.x0+a.x1)-(last.x0+last.x1)<.25)
    assert.ok(a.depth>=last.depth)
    assert.ok(Math.abs(a.x0-last.x0)<31)
    last=a
  }
  assert.equal(capAt(7887).depth,172)
})
