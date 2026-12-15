// Regenerate editable reference poses and proof of registration on the original song clock.
import {readFile,writeFile} from 'node:fs/promises'
import {anchors,boxes,makeSVG,draw} from '../src/art/index.mjs'
const path=name=>new URL('../src/art/poses/'+name,import.meta.url)
const table=JSON.parse(await readFile(path('anchors.json'),'utf8'))
const normalized=(q,w,h)=>Object.fromEntries(Object.entries(q).map(([name,p])=>[name,p?p.map((a,i)=>+(a/(i?h:w)).toFixed(6)):null]))
const pick=['A01','A02','A06','A03','A08-peek','A05','K07-lift','K04','K08']
let proof='<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1500" viewBox="0 0 1800 1500"><title>I Begin at Three · Character registration</title><path fill="#152f35" d="M0 0H1800V1500H0Z"/>\n'
for(const [name,row] of Object.entries(table.poses)){
 const {id:key,F,xy:prev,uv:old,protect:prior,...opt}=row
 const {w,h,points}=anchors[key]
 table.plates[key]={w,h,points,uv:normalized(points,w,h),zones:boxes[key]}
 const {points:xy,protect}=draw(null,key,{F,w,...opt})
 const svg=makeSVG(key,{F,...opt})
 if(/NaN|Infinity|undefined|<image\b|<script\b|<foreignObject\b/.test(svg))throw Error(name)
 await writeFile(path(name+'.svg'),svg)
 table.poses[name]={id:key,F,...opt,xy,uv:normalized(xy,w,h),protect}
 const j=pick.indexOf(name)
 if(j<0)continue
 const k=Math.min(562/w,415/h),x=19+(562-k*w)/2,y=21+(415-k*h)/2
 proof+=`<g transform="translate(${j%3*600} ${Math.floor(j/3)*500})"><text x="25" y="470" font-size="22" font-family="monospace" fill="#FFEDD4">${name} · F${F}</text><svg x="${x}" y="${y}" width="${w*k}" height="${h*k}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#5CE4BE"/>${svg.split('</title>')[1].split('</svg>')[0]}`
 for(const pt of Object.values(xy))if(pt)proof+=`<circle cx="${pt[0]}" cy="${pt[1]}" r="${4.2/k}" fill="#f04338" stroke="#FFEDD4" stroke-width="${1/k}"/>`
 proof+='</svg></g>\n'
}
table.note='F is relative to the original song at 60 fps. XY uses the upper left, u=x/w, v=y/h. Null means hidden. Off-plate pivots are not clamped.'
await writeFile(path('anchors.json'),JSON.stringify(table,null,2)+'\n')
await writeFile(path('anchors.svg'),proof+'</svg>\n')
console.log('I Begin at Three · '+Object.keys(table.poses).length+' editable poses written.')
