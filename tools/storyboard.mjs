// Regenerate the GitHub reading copy and edit list from the live JSON clock.
import {readFile,writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {SONG,OUTRO,TOTAL} from '../src/core/edition.mjs'

const read=async name=>JSON.parse(await readFile(new URL('../src/core/data/'+name+'.json',import.meta.url)))
const [{cuts},shots,chapters,details,story]=await Promise.all(['panels','shots','chapters','details','story'].map(read))
const pad=(x,n=2)=>String(x).padStart(n,'0')
const clock=F=>[pad(Math.floor(F/3600)),pad(Math.floor(F/60)%60),pad(F%60)].join(':')
const overlap=(x,y)=>x.a<y.b&&x.b>y.a
const quote=s=>'"'+String(s).replaceAll('"','""')+'"'
const row=fields=>fields.map(quote).join(',')
const source=F=>F<1761?'first/opening':F<3561?'first/water':F<5333?'first/cargo':F<6219?'first/pledge':
  F<7715?'last/fold':F<8878?'last/doubt':F<9764?'last/peak':F<10857?'last/break':F<SONG?'last/end':'core/credits'
const movement=[
  [0,389,'first/ignition'],[228,902,'first/charge'],[143,228,'art/eyelid'],[143,902,'music/moves'],[902,1210,'first/title'],[1210,1761,'first/draft'],
  [1761,2500,'first/resonance'],[2500,3079,'first/polarity'],[3079,3339,'first/tide'],
  [3339,3561,'art/laugh'],[3514,3561,'first/cloth'],[3514,3713,'first/surf'],
  [3556,3670,'art/headwind'],[3782,4386,'first/impact'],[3992,4447,'art/stride'],[3992,5100,'art/cat'],[4438,5344,'first/window'],
  [4447,5333,'first/dispatch'],[5311,5344,'first/pledge'],[5311,5998,'first/vow'],[5998,6247,'core/shared'],
  [6247,6429,'integration/language'],[6429,6609,'core/shared'],[6884,7105,'last/press'],
  [6971,7715,'last/absence'],[9265,9376,'music/counters'],[9265,9376,'music/peak'],[9764,10428,'last/rift'],[10512,10795,'last/tidepool'],
  [10794,10871,'last/shore'],[10847,11068,'integration/poem-geometry'],
  [11536,11685,'last/press'],[11613,12028,'integration/poem-geometry']
]
const link=s=>'['+s.split('/').at(-1)+'](../src/'+s+'.mjs)'
const csv=[row(['chapter','shot','panel','in_frame','out_exclusive','duration_frames','tc_in','tc_out_exclusive',
  'still','name','action','asset','details','story_cards','source'])]
const book=[
  '# I Begin at Three · R14.2 分镜', '',
  '[返回首页](../README.md) · [下载镜表 CSV](storyboard.csv) · [英文叙事诗](poem.md) · [镜内动作](#details)', '',
  '79 个主镜分为 127 个动作段，另有片尾。图取自运行中的剧情层，保留画内叙事诗。时码按 60 fps 写作 §分:秒:帧§，出点属于下一段。点击图可查看剧照，点击代码名可读对应的绘制函数。', '',
  '本地启动后，用 §?cut=C17c§ 跳到动作起点，用 §?frame=3504§ 看同一张剧照。', '',
  '| 章节 | 主镜 | 起点 |', '|---|---|---|'
]
const groups=chapters.map(ch=>({...ch,items:cuts.filter(t=>overlap(t,ch))}))
for(const ch of groups){
  book.push('| ['+ch.id.slice(1)+'　'+ch.title+'](#'+ch.id.toLowerCase()+') | '+ch.items[0].C+' – '+ch.items.at(-1).C+' | '+clock(ch.a)+' |')
}
book.push('| [片尾](#end) | END | '+clock(SONG)+' |','')
groups.push({id:'END',title:'片尾',description:'月亮从瞳孔的圆里升起。海上还有那艘缺一笔的船。',items:[
  {n:'END',C:'END',name:'原曲与制作署名',action:'海面起伏，依次排出原曲、演唱者、版权与制作署名，随浪入黑。',a:SONG,b:TOTAL,still:SONG+175,asset:'程序'}
]})
for(const ch of groups){
  book.push('<a id="'+ch.id.toLowerCase()+'"></a>','', '## '+(ch.id==='END'?'':ch.id.slice(1)+'　')+ch.title,'',ch.description,'',
    '| 剧照 | 镜头与时码 | 动作和接点 |','|:---|:---|:---|')
  for(const panel of ch.items){
    const {n,C,name,action,asset,a,b,still}=panel
    const frames='frames/'+n+'.jpg'
    const paths=[...new Set([source(a),source(b-1),
      ...movement.filter(([start,stop])=>start<b&&stop>a).map(([, ,module])=>module)])]
    const ids=details.filter(t=>overlap(t,panel)).map(t=>t.id)
    const lines=story.cards.filter(t=>overlap(t,panel)).map(t=>t.key)
    const markers=ids.map(id=>'['+id+'](#'+id.toLowerCase()+')').join(' ')
    const head='**'+n+'**<br>§'+clock(a)+'§<br>§'+clock(b)+'§<br>'+paths.map(link).join(' · ')
    const body='**'+name+'**　'+markers+'<br>'+action+'<br><sub>'+asset+'　·　'+(b-a)+' 帧　·　取景 F'+still+'</sub>'
    book.push('| [<img src="'+frames+'" alt="'+n+' '+name+'" width="280">]('+frames+') | '+head+' | '+body+' |')
    csv.push(row([ch.id,C,n,a,b,b-a,clock(a),clock(b),still,name,action,asset,ids.join(' '),lines.join(' '),
      paths.map(p=>'src/'+p+'.mjs').join(' ')]))
  }
  book.push('')
}
book.push('<a id="details"></a>','','## 十二个镜内动作','',
  '这些动作可以跨越镜号，共用整片的时间轴。播放器的「范围」菜单可单独播放。','')
for(const d of details){
  const ids=cuts.filter(c=>overlap(c,d)).map(c=>c.n)
  book.push('<a id="'+d.id.toLowerCase()+'"></a>','','### '+d.id+'　'+d.title,'',
    '§'+clock(d.a)+' – '+clock(d.b)+'§　'+ids.join(' · ')+'　/　§?detail='+d.id+'§','',d.brief+' '+d.motion,'','> '+d.check,'')
}
book.push('[回到首页](../README.md) · [查看分镜数据](../src/core/data/panels.json)','')
if(csv.length!==129||shots.length!==79||TOTAL!==SONG+OUTRO)throw Error('Invalid release timebase')
const outputs={'storyboard.md':book.join('\n').replaceAll('§',String.fromCharCode(96)),
  'storyboard.csv':'\uFEFF'+csv.join('\n')+'\n'}
for(const [name,text] of Object.entries(outputs)){
  const dest=new URL('../docs/'+name,import.meta.url)
  if(process.argv.includes('--check')){
    if(await readFile(dest,'utf8')!==text)throw Error('Regenerate '+name+' with node tools/storyboard.mjs')
  }else await writeFile(dest,text)
  console.log('OK · '+fileURLToPath(dest).split(/[\\/]/).at(-1))
}
