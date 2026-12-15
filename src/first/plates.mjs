// The four imprints are shared between the first and final choruses. All values
// live in screen space. Angles in radians. box=[left,top,width,height];
// hole=[cx,cy,outerRadius,innerRadius]. A ring never moves when reprinted.
const theta=-Math.PI/36
export const plates=Object.freeze({
  sea:Object.freeze({name:'sea',slot:35,echo:108,box:[119,315,1362,324],point:[800,485],type:[800,477,1350,201],angle:theta,
    slope:Math.tan(theta),ring:[1246,240,107,103],mask:[[0,555],[1600,415],[1600,900],[0,900]]}),
  anchor:Object.freeze({name:'anchor',slot:38,echo:111,box:[1008,287,532,506],point:[1274.376,360.257],
    hole:[1274.376,360.257,73,43],type:[800,342,1414,190],angle:0,contact:[1515.44,655.54],arc:[1274.376,581.257,197]}),
  tail:Object.freeze({name:'tail',slot:41,echo:114,box:[600,163,775,482],point:[1202.475,253],type:[800,214,1388,255],
    hole:[1202.475,253,110,75],angle:Math.atan(.055),lip:[-.80,.97],stripes:[[1209.75,228.31],[1231.35,207.87]]}),
  window:Object.freeze({name:'window',slot:44,echo:115,box:[158,115,1284,638],point:[800,360],
    type:[800,232,1198,209],angle:0,mask:[158,360,1284,393],boat:[800,552,570,0],gap:[[950.882,558.706],[1017.941,552]]})
})
export const seaLevel=x=>plates.sea.point[1]+(x-plates.sea.point[0])*plates.sea.slope
export const outside=[144,133,1312,635]
