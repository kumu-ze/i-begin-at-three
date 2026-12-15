export function mount(m,q){
  const by=id=>document.getElementById(id)
  const {sourceTotal,total:n,width,height,cuts}=m.report
  const all={id:'all',a:0,b:n}
  const ranges=[...cuts,...m.details]
  const pad=(i,k=2)=>String(i).padStart(k,'0')
  const tc=f=>pad(Math.floor(f/3600))+':'+pad(Math.floor(f/60)%60)+'.'+pad(Math.floor(f%60*100/60))
  const limit=i=>Math.max(0,Math.min(n-1,Math.trunc(Number(i)||0)))
  const on=(id,fn)=>{by(id).onclick=fn;by(id).disabled=false}
  let ac,buffer,source,origin=0,playing=false,sequence=0,raf=0
  let range=all,F=-1,clean=true,ended=false,panel=-1
  by('size').textContent=width+' × '+height
  for(const row of m.shots)by('scene').add(new Option(row.id+'　'+row.title,row.id))
  for(const row of m.panels)by('panel').add(new Option(row.n+'　'+row.name,row.n))
  for(const [label,rows] of [['章节',cuts],['镜内动作',m.details]]){
    const group=document.createElement('optgroup')
    group.label=label
    for(const row of rows)group.append(new Option(tc(row.a)+'　'+row.title,row.id))
    by('segment').append(group)
  }
  function notice(message=''){
    by('notice').textContent=message
    by('notice').hidden=!message
  }
  function status(){
    by('status').textContent=(buffer?'本地原声':'静音')+' · '+(clean?'剧情版':'歌词版')
    by('sound').textContent=buffer?'更换音乐':'载入音乐'
    by('words').textContent=m.hasLyrics()?'更换歌词':'载入歌词'
    by('mode').disabled=!m.hasLyrics()
    by('mode').textContent=clean?'显示歌词':'只看剧情'
  }
  function draw(i,force=false){
    const f=limit(i)
    if(f===F&&!force)return
    F=f
    const r=m.drawFrame(f,{clean})
    if(r.error)notice(r.error)
    by('bar').value=F
    if(document.activeElement!==by('frame'))by('frame').value=F
    by('tc').textContent=tc(F)
    if(m.panels[panel]?.n===r.cut&&!force)return
    panel=m.panels.findIndex(t=>t.n===r.cut)
    const row=m.panels[panel]
    by('scene').value=r.shot
    by('panel').value=r.cut
    by('position').textContent=panel===m.panels.length-1?'END':pad(panel+1,3)+' / '+m.inner.panels.length
    by('sceneTitle').textContent=row.name
    by('act').textContent=row.n+'   F'+row.a+' – '+(row.b-1)
    by('summary').textContent=row.action||'纸船还缺一笔。月亮从同一个圆孔里升起，浪潮退下，留下原曲和创作者的名字。'
    by('earlier').disabled=panel===0
    by('later').disabled=panel===m.panels.length-1
  }
  function pause(){
    playing=false;sequence++
    if(source){source.stop();source.disconnect();source=null}
    by('play').textContent='播放'
    cancelAnimationFrame(raf)
  }
  function seek(i,reset=false){
    by('poster').hidden=true
    pause();ended=false
    const f=limit(i)
    if(reset||f<range.a||f>=range.b){range=all;by('segment').value='all'}
    draw(f,true)
  }
  const clock=()=>buffer?ac.currentTime:performance.now()/1000
  function tick(){
    if(!playing)return
    const next=Math.floor((clock()-origin)*60+.00001)
    if(next>=range.b){pause();draw(range.b-1);ended=true;return}
    draw(Math.max(range.a,F,next))
    raf=requestAnimationFrame(tick)
  }
  async function play(){
    by('poster').hidden=true
    if(playing){pause();return}
    if(ended||F===range.b-1)seek(range.a)
    const id=++sequence
    playing=true
    by('play').textContent='暂停'
    try{
      if(buffer)await ac.resume()
      if(id!==sequence)return
      origin=clock()+(buffer ? .038 : 0)-F/60
      if(buffer){
        const to=Math.min(range.b,sourceTotal,buffer.duration*60)
        if(to>F){
          source=ac.createBufferSource();source.buffer=buffer;source.connect(ac.destination)
          source.start(origin+F/60,F/60,(to-F)/60)
        }
      }
      tick()
    }catch(e){pause();notice('播放失败　'+e.message)}
  }
  function choose(id){
    range=ranges.find(t=>t.id===id)||all
    by('segment').value=range.id
    seek(range.a)
  }
  function step(delta){
    const i=Math.max(0,Math.min(m.panels.length-1,panel+delta))
    seek(m.panels[i].a,true)
  }
  function full(){
    if(!document.fullscreenElement)by('screen').requestFullscreen?.()
    else document.exitFullscreen?.()
  }
  function loadFile(button,input,load){
    on(button,()=>by(input).click())
    by(input).onchange=async e=>{
      const file=e.target.files[0]
      if(!file)return
      pause();notice();by(button).disabled=true
      try{
        await load(file)
        pause();status();draw(F,true)
      }catch(err){notice(err.message)}
      finally{by(button).disabled=false;e.target.value=''}
    }
  }
  loadFile('sound','audio',async file=>{
    ac??=new AudioContext({latencyHint:'interactive'})
    const next=await ac.decodeAudioData(await file.arrayBuffer())
    if(Math.abs(next.duration-sourceTotal/60)>1)notice('音频时长与画面不同，请检查文件的起点和版本。')
    buffer=next
  })
  loadFile('words','lyrics',async file=>{
    if(file.size>1024*1024)throw Error('请选择小于 1 MB 的 UTF-8 唱词文件。')
    const text=await file.text()
    if(!text.trim())throw Error('这个歌词文件是空的。')
    await m.setLyrics(text);clean=false
  })
  on('mode',()=>{clean=!clean;status();draw(F,true)})
  on('play',play);on('wide',full)
  on('prev',()=>seek(F-1));on('next',()=>seek(F+1))
  on('earlier',()=>step(-1));on('later',()=>step(1))
  by('scene').onchange=e=>seek(m.shots.find(t=>t.id===e.target.value).a,true)
  by('panel').onchange=e=>seek(m.panels.find(t=>t.n===e.target.value).a,true)
  by('segment').onchange=e=>choose(e.target.value)
  by('bar').oninput=e=>seek(e.target.value)
  by('frame').onchange=e=>{const value=e.target.value;e.target.blur();seek(value)}
  by('frame').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
  on('save',()=>{
    pause()
    by('poster').hidden=true
    const a=document.createElement('a')
    a.download='I-Begin-at-Three-'+(clean?'story':'lyrics')+'-F'+pad(F,5)+'.png'
    a.href=m.canvas.toDataURL();a.click()
  })
  let intent
  m.canvas.ondblclick=full
  m.canvas.onclick=e=>{clearTimeout(intent);if(e.detail===1)intent=setTimeout(play,235)}
  document.addEventListener('keydown',e=>{
    if(e.target.matches('input,select')||e.metaKey||e.altKey||e.ctrlKey)return
    if(e.code==='BracketLeft'||e.code==='BracketRight'){
      e.preventDefault();step(e.code==='BracketLeft'?-1:1);return
    }
    if(!['Space','ArrowLeft','ArrowRight'].includes(e.code))return
    if(e.code==='Space'&&e.target.matches('button')&&e.target.matches(':focus-visible'))return
    e.preventDefault()
    if(e.code==='Space')play()
    else seek(F+(e.code==='ArrowLeft'?-1:1)*(e.shiftKey?60:1))
  })
  status()
  if(q.has('detail')||q.has('segment'))choose(q.get('detail')||q.get('segment'))
  else if(q.has('cut')){
    const key=q.get('cut')
    seek([...m.panels,...m.shots].find(t=>t.n===key||t.id===key)?.a||0)
  }else if(q.has('frame'))seek(q.get('frame'))
  else{
    m.drawFrame(1097,{strict:true,clean:true})
    by('poster').querySelector('img').src=m.canvas.toDataURL('image/png')
    seek(0)
    on('poster',play)
    by('poster').hidden=false
  }
}
