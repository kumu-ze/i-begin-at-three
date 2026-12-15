import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFile,readdir,stat} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve,relative,dirname,sep} from 'node:path'
import {execFileSync} from 'node:child_process'
import {SONG,OUTRO,TOTAL} from '../src/core/edition.mjs'
import {musicClock} from '../src/core/shared.mjs'
import {createEnglish} from '../src/integration/language.mjs'
import {poseAt} from '../src/integration/poem-geometry.mjs'
import {bindLyrics,lyricsLetters} from '../src/core/lyrics.mjs'
import {loadMusic} from '../src/music/index.mjs'
import {ids as first} from '../src/first/index.mjs'
import {ids as last} from '../src/last/index.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const file=name=>readFile(resolve(root,name))
const json=async name=>JSON.parse(await file(name))
const data=name=>json('src/core/data/'+name+'.json')
const [{cuts},shots,details,chapters,story,cues,contacts]=await Promise.all(
  ['panels','shots','details','chapters','story','cues','contacts'].map(data))
const sha=bytes=>createHash('sha256').update(bytes).digest('hex')

function sequence(rows,limit){
  let end=0
  for(const {a,b} of rows){
    assert.equal(a,end)
    assert.ok(Number.isInteger(b)&&b>a)
    end=b
  }
  assert.equal(end,limit)
}
test('79 shots, 127 panels and 11 chapters cover the song once',()=>{
  assert.deepEqual([SONG,OUTRO,TOTAL],[12740,408,13148])
  assert.deepEqual([shots.length,cuts.length,chapters.length,details.length],[79,127,11,12])
  for(const rows of [shots,cuts,chapters])sequence(rows,SONG)
  assert.deepEqual([...first,...last],shots.map(t=>t.id))
  assert.equal(shots[30].a,musicClock.split)
  assert.deepEqual(shots.slice(44,57).map(x=>x.a),musicClock.strikes)
  assert.deepEqual(shots.slice(56,63).map(x=>x.a),musicClock.six)
  assert.equal(new Set(cuts.map(c=>c.n)).size,127)
  for(const c of cuts){
    const shot=shots.find(t=>t.id===c.C)
    assert.ok(shot.a<=c.a&&c.b<=shot.b&&shot.owner===c.who&&c.n.startsWith(c.C))
    assert.ok(c.a<=c.still&&c.still<c.b)
  }
  for(const d of details){
    assert.ok(d.a<=d.f&&d.f<d.b)
    assert.deepEqual(d.shots,cuts.filter(r=>r.a<d.b&&d.a<r.b).map(r=>r.n))
    assert.deepEqual(d.lyrics,cues.filter(r=>r.a<d.b&&d.a<r.b).map(r=>r.id))
  }
})
test('poem, ten fold faces, six erasures and the question mark',async()=>{
  const en=createEnglish({...story,foldBack:Array(10).fill(' ')})
  assert.equal(en.cards.length,13)
  for(const c of en.cards)assert.equal(en.display(c.b-1),c.en)
  assert.equal(en.fold(6372).faces.map(f=>f.glyph).join(''),en.by.promise.en)
  assert.equal(en.fold(6373).ribs.length,11)
  assert.deepEqual(story.deletions.map(d=>d.remove.trim()),['.','sea','whole','the','remember','I'])
  assert.equal(en.erase(9680).after,'I')
  assert.equal(en.erase(9707).after,'')
  assert.equal(en.erase(9708),null)
  const measure=s=>s.length*45
  assert.equal(poseAt(9707,en,measure).len,0)
  const touch=poseAt(11030,en,measure)
  assert.deepEqual(touch.dot,touch.holes[1])
  for(const ext of ['srt','vtt']){
    const text=String(await file('docs/story.en.'+ext))
    const rows=text.split('\n').filter(t=>t.includes('-->'))
    assert.equal(rows.length,story.cards.length)
    const ms=s=>s.replace(',','.').split(':').reduce((t,x)=>t*60+Number(x),0)*1000
    rows.forEach((row,i)=>{
      const [a,b]=row.split(' --> ').map(ms),card=en.cards[i]
      assert.equal(Math.round(a*60/1000),card.a)
      assert.equal(Math.round(b*60/1000),card.b)
      assert.ok(text.includes(card.en))
    })
  }
})
test('no embedded lyric strings, silent cue lookup, strict local import',async()=>{
  assert.equal(cues.length,129)
  assert.equal(cues.filter(t=>t.kind==='song').length,128)
  assert.equal(new Set(cues.map(t=>t.u)).size,124)
  assert.ok(cues.every(c=>!('s' in c)&&!('zh' in c)&&/^[aA ,.'-]*$/.test(c.pattern)))
  const rows=await bindLyrics(cues)
  const music=await loadMusic({timing:rows,contacts})
  for(let i=0;i<SONG;i++){
    const t=music.at(i)
    if(t)assert.ok(t.a<=i&&i<t.b&&t.s==='')
  }
  assert.equal(lyricsLetters("WEBVTT\n\n1\n00:01.20 --> 00:03.20\n<i>Hi!</i>"),'hi')
  await assert.rejects(bindLyrics(cues,'incomplete'))
  await assert.rejects(bindLyrics(cues,'x'.repeat(1590)))
})
test('four font files and their OFL notices match the manifest',async()=>{
  const fonts=await json('src/fonts/manifest.json')
  assert.equal(fonts.length,4)
  for(const entry of fonts){
    const bytes=await file('src/fonts/'+entry.file)
    assert.equal(bytes.length,entry.bytes)
    assert.equal(sha(bytes),entry.sha256)
    assert.equal(sha(await file('src/fonts/'+entry.license)),entry.licenseSHA256)
  }
})
test('vector plates are self-contained and all six portraits retain the hair clip',async()=>{
  const poses=(await readdir(resolve(root,'src/art/poses'))).filter(x=>x.endsWith('.svg'))
  assert.equal(poses.length,61)
  const check=src=>assert.doesNotMatch(src,/<(?:script|image|foreignObject)\b|NaN|Infinity|undefined|\bhref\s*=\s*["']https?:/i)
  for(const name of poses)check(String(await file('src/art/poses/'+name)))
  const path='character/clasp/'
  for(const folder of ['Transparent','Background']){
    const names=await readdir(resolve(root,path+'SVG/'+folder))
    assert.equal(names.length,6)
    for(const name of names){
      const source=String(await file(path+'SVG/'+folder+'/'+name))
      check(source)
      assert.match(source,/<g id="A\d+-clasp-\d+"/,name)
      assert.match(source,/<path id="A\d+-blossom-\d+"/,name)
      const bytes=await file(path+folder+'/'+name.replace('.svg','.png'))
      assert.equal(bytes.readUInt32BE(16),2048)
      assert.equal(bytes.readUInt32BE(20),2048)
    }
  }
})
test('all local documentation links, images and the generated edit list resolve',async()=>{
  execFileSync(process.execPath,['tools/storyboard.mjs','--check'],{cwd:root})
  const docs=['README.md','CREDITS.md','character/README.md','prompts/art/README.md']
  for(const dir of ['docs','prompts']){
    for(const name of await readdir(resolve(root,dir)))if(name.endsWith('.md'))docs.push(dir+'/'+name)
  }
  for(const name of docs){
    const text=String(await file(name))
    for(const match of text.matchAll(/\]\(([^)\n]+)\)|(?:src|href)="([^"]+)"/g)){
      const url=match[1]||match[2]
      if(/^(?:https?:|#)/.test(url))continue
      const dest=resolve(root,dirname(name),decodeURIComponent(url.split('#')[0]))
      assert.ok(!relative(root,dest).startsWith('..'+sep),url)
      assert.ok(await stat(dest),name+' '+url)
    }
  }
})
