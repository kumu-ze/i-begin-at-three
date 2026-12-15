import {createFilm} from './stage.mjs'
import {total as SONG} from './shared.mjs'
import {OUTRO,drawCredits} from './credits.mjs'

export {SONG,OUTRO}
export const TOTAL=SONG+OUTRO
const end=Object.freeze({id:'END',n:'END',a:SONG,b:TOTAL,title:'片尾署名',name:'原曲与制作署名'})

// Frame 0 is the first frame of the song. END is a coda, not shot C80.
export async function createEdition(canvas,options={}){
  const inner=await createFilm(canvas,options)
  const shots=[...inner.shots,end],panels=[...inner.panels,end]
  const report={...inner.report,total:TOTAL,sourceTotal:SONG,outro:OUTRO,
    shots,panels,cuts:[...inner.report.cuts,end]}
  function drawFrame(F,opts={}){
    if(!Number.isInteger(F)||F<0||F>=TOTAL)throw RangeError('Frame '+F+' outside edition')
    if(F<SONG)return inner.drawFrame(F,opts)
    drawCredits(canvas,F-SONG)
    return {F,frame:F,shot:end.id,cut:end.id,title:end.title,line:0,card:0,mode:'credits'}
  }
  return {...inner,inner,shots,panels,report,drawFrame,
    frameData:(F,o)=>F>=0&&F<SONG?inner.frameData(F,o):null}
}
