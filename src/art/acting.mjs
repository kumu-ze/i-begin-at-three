import {laugh} from './laugh.mjs';
import {breathe} from './breathe.mjs';
import {retina,twins,distant} from './echo.mjs';
import {shout} from './voice.mjs';
import {reach,fall} from './reach.mjs';
import {faces} from './expressions.mjs';
export function perform(p,id,opt){
 if(id==='A08')return laugh(p,opt);
 if(id==='A06')return breathe(p,opt);
 if(id==='K01')return retina(p,opt);
 if(id==='K04')return twins(p,opt);
 if(['K02','K07','K08'].includes(id))return distant(p,id,opt);
 if(id==='K06'||id==='A05')return shout(p,id,opt);
 if(id==='A03')return reach(p,opt);
 if(id==='A04')return fall(p,opt);
 if(id==='A01'||id==='A02')return faces(p,id,opt);
 // K03 is the unchanging background illustration behind the fold.
 if(id==='K03')return p.plate(id);
 throw Error('Unknown character plate '+id);
}
