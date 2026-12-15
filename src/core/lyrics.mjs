// Each cue describes spacing, punctuation and case. Only a local file supplies
// the letters. Compare the complete sequence before binding any cue, so one
// missing repeated line cannot shift every subsequent shot.
const expected='f0314e65a6d896dd7f22c427628e7f14e8efe2c1aa2bdf264b92c2be896e753c'
const letter=/[aA]/g

export function lyricsLetters(raw){
  return raw.normalize('NFKC').split(/\r?\n/)
    .filter(row=>!row.includes('-->')&&!/^\s*(?:WEBVTT\b|world\.execute\(me\);?\s*$)/i.test(row))
    .map(row=>row.replace(/<[^>]*>|\[[0-9:.]+\]/g,''))
    .join('').toLowerCase().replace(/[^a-z]/g,'')
}

export async function bindLyrics(slots,raw=''){
  if(!raw)return slots.map(r=>({...r,s:''}))
  const input=lyricsLetters(raw)
  const length=slots.reduce((n,c)=>n+(c.pattern.match(letter)?.length||0),0)
  if(input.length!==length)throw Error('需要完整英文唱词，已读到 '+input.length+' / '+length+' 个字母。请核对重复段落，去掉标题和署名。')
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input))
  const hex=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')
  if(hex!==expected)throw Error('歌词与定稿用词不同。请核对拼写与顺序，详见 docs/playback.md。')
  let i=0
  return slots.map(row=>{
    const s=row.kind==='title'?'world.execute(me);':row.pattern.replace(letter,c=>{
      const value=input[i++]
      return c==='A'?value.toUpperCase():value
    })
    return {...row,s}
  })
}
