// Standalone portrait plates. Same articulated vectors as the film, with individual
// square framing, optical centering and removable backgrounds. No type or raster.
import {draw} from '../src/art/index.mjs'
import {I,M,P,R} from '../src/art/vector.mjs'
import {mkdir,writeFile} from 'node:fs/promises'
const plain=process.argv.includes('--plain')
const target=new URL(plain?'../character/plain/':'../character/clasp/',import.meta.url)
const rect=(col)=>`<path fill="${col}" d="M0 0H1024V1024H0Z"/>`
const disc=(x,y,r,col,w=0)=>`<circle cx="${x}" cy="${y}" r="${r}" ${w?'stroke="'+col+'" fill="none" stroke-width="'+w+'"':'fill="'+col+'"'}/>`
const shape=(col,d,w=0)=>`<path ${w?'fill="none" stroke="'+col+'" stroke-width="'+w+'"':'fill="'+col+'"'} d="${d}"/>`
function glint(x,y,r,col){
 return `<g transform="translate(${x} ${y}) scale(${r/50})">${shape(col,'M0 -56Q3 -2 48 0Q3 3 0 56Q-3 2 -48 0Q-3 -2 0 -56Z')}</g>`
}
function water(x,y,r,color,s=4){
 return Array.from({length:s},(_,i)=>shape(color,`M${x} ${y+i*22}q${r} ${-92+i*5} ${r*2} 0t${r*2} 0t${r*2} 0t${r*2} 0t${r*2} 0`,i===0?9:3)).join('')
}
const sky=()=>{
 let s=rect(M)+disc(558,533,458,P)+disc(558,533,486,P,3)
 s+=water(-135,732,139,'#277F76',4)+glint(132,293,47,I)+glint(172,244,18,I)
 return s
}
const still=()=>rect(M)+disc(281,426,321,P)+shape('#48CBA9','M0 750Q371 959 1024 545V1024H0Z')+water(-415,770,172,P,3)
const burst=()=>rect(P)+disc(716,450,492,'#FFC1A8')+disc(716,450,433,R)+glint(120,268,58,I)+glint(176,199,21,I)+glint(878,599,26,P)
const orbit=()=>rect('#18353B')+disc(508,547,466,M)+disc(508,547,496,M,3)+disc(508,547,417,P,4)+shape(P,'M0 672L1024 264V974L0 1110Z')+glint(105,274,61,P)+glint(164,222,24,P)
const dusk=()=>rect(P)+disc(372,542,466,'#19424B')+disc(372,542,441,M)+disc(372,542,398,'#E0F6D7')+water(-24,820,155,'#277F76',5)+glint(839,190,39,I)
const loud=()=>rect(R)+shape(P,'M-50 341L1082 -15V198Z M-64 818L1140 210 1200 390Z M510 1031L1099 567V732Z M0 0L924 0 0 87Z')+shape(M,'M0 518L1024 391V436L0 581Z M721 1024L1024 833V1045Z')
export const presets=[
 // name, actor, crop centre, side, exact expression, background, reflection
 ['01-Tide','A08',510,439,960,{F:3504},sky],
 ['02-Echo','A01',533,418,883,{F:10245,mirror:true,blink:1,smile:.86},still,true],
 ['03-Three','A02',563,571,1170,{F:7180,gazeX:-.28,gazeY:.06,head:-1,nod:0,mouth:.25},orbit],
 ['04-Giggle','A08',517,427,918,{F:3406},burst],
 ['05-Hush','A06',601,513,1050,{F:12120,blink:.25,gazeX:-.6,smile:.95},dusk],
 ['06-Cry','A05',488,451,1000,{F:9914},loud]
]
function portrait([name,id,cx,cy,span,opt,bg,mirror],solid){
 const k=1024/span
 let {svg}=draw(null,id,{x:512-k*cx,y:512-k*cy,scale:k,...opt})
 if(plain){
   // Remove the entire accessory, its pad and its local coordinate group.
   // All animated hair curves underneath are preserved, including the flyaways.
   const target=/<g id="A\d+-clasp-\d+"[^>]*>\s*<path id="[^"]+hair-bed[^>]+>\s*<g [^>]+>\s*<path id="[^"]+blossom[^>]+>\s*<\/g>\s*<\/g>/
   if(!target.test(svg))throw Error('Missing clasp group '+name)
   svg=svg.replace(target,'')
   // The cry pose had a small isolated mint sliver under the metal disc.
   if(id==='A05')svg=svg.replace(/M750\.3 271\.93C[^MZ]*Z/,'')
   if(/clasp|hair-bed|blossom/.test(svg))throw Error('Unexpected clasp remnant '+name)
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="2048" viewBox="0 0 1024 1024">
<title>Codex · ${name.slice(3)}</title>
<desc>I Begin at Three • Kumuze · Codex • ${solid?'Background':'Alpha'} • ${id} / ${opt.F}</desc>
${solid?'<g id="background">'+bg()+'</g>':''}
<g id="character"${mirror?' transform="translate(1024 0) scale(-1 1)"':''}>
${svg}</g>
</svg>
`
}
for(const solid of [false,true]){
 const folder=solid?'Background':'Transparent'
 const dir=new URL('SVG/'+folder+'/',target)
 await mkdir(dir,{recursive:true})
 for(const row of presets){
   const src=portrait(row,solid)
   if(/NaN|Infinity|undefined|<image |<script |<foreignObject /.test(src))throw Error(row[0])
   await writeFile(new URL(row[0]+'.svg',dir),src)
 }
}
console.log('Wrote '+presets.length+' pairs of editable portraits.')
