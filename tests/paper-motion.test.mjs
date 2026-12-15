import test from 'node:test'
import assert from 'node:assert/strict'
import {firstFold} from '../src/first/ignition.mjs'
import {bowFrame} from '../src/first/charge.mjs'
import {boatPoint} from '../src/core/shared.mjs'
import {portalMove} from '../src/music/counters.mjs'
import {lastBoat,horizon} from '../src/last/end.mjs'

test('the pages share the crease and both lines of type clear the gunwale',()=>{
  for(let f=269;f<378;f++){
    const {left,right,anchor}=firstFold(f)
    for(const key of ['crest','rim','base'])assert.deepEqual(left[key],right[key])
    assert.ok(anchor-left.rim[1]>43,'top edge at '+f)
    assert.ok(left.base[1]-anchor>73,'bottom edge at '+f)
  }
})

test('the camera projects one gap through the shot boundary',()=>{
  for(let f=783;f<=901;f++){
    const g=bowFrame(f)
    const [ax,ay]=boatPoint(g.ox,g.oy,340*g.k,0,0)
    const [bx,by]=boatPoint(g.ox,g.oy,340*g.k,0,1)
    assert.ok(Math.abs((ax+bx)/2-g.head)<1e-7)
    assert.ok(Math.abs((ay+by)/2-g.cy)<1e-7)
    assert.ok(g.left<ax&&g.right>bx)
    if(f>=813)assert.equal(g.left,0)
  }
  for(const key of ['top','bottom','left','right','head','cy','k','marks','r']){
    assert.ok(Math.abs(bowFrame(829)[key]-bowFrame(828)[key])<.3,key)
  }
})

test('the O keeps moving forward with a controlled outside edge',()=>{
  for(let f=9265;f<9321;f++){
    const a=portalMove(f),b=portalMove(f+1)
    assert.ok(a.w<=b.w&&a.h<=b.h&&a.cx>=b.cx&&a.cy<=b.cy)
    const v=a.cx-b.cx+(b.w-a.w)/2+b.rim-a.rim
    assert.ok(v<41,'leading edge at '+f)
    if(f>9278&&f<9318)assert.ok(b.w>a.w)
  }
  assert.deepEqual(portalMove(9319),portalMove(9321))
})

test('the last boat floats with its rim above the line and its keel in the water',()=>{
  for(let f=12518;f<12700;f++){
    const {y,sw}=horizon(f),{center,turn,w}=lastBoat(f)
    // Use the centre notch and both ends of the keel from paperboat().
    const height=(x,h)=>center+w/340*(x*Math.sin(turn)+h*Math.cos(turn))
    assert.ok(height(-8,14)<y-sw/2,'rim at '+f)
    for(const tip of [-94,92])assert.ok(height(tip,62)>y+sw/2,'keel at '+f)
    const draft=height(0,62)-y
    assert.ok(draft>13&&draft<25,'draft at '+f)
  }
})
