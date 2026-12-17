import type {List} from '../types.ts';import {id} from './catalog.ts';import {CATS,UNITS} from './constants.ts';
const pipe=async(data:Uint8Array,t:CompressionStream|DecompressionStream)=>new Uint8Array(await new Response(new Blob([data as BlobPart]).stream().pipeThrough(t)).arrayBuffer());
/** O conteúdo vai no fragmento (#) da URL, que não é enviado ao servidor. Orçamento não é incluído. */
export async function shareLink(l:List,base=location.origin+location.pathname){
  const json=JSON.stringify([1,l.name,l.items.map(i=>[i.name,i.q,i.unit,i.price,i.cat])]);
  const bytes=await pipe(new TextEncoder().encode(json),new CompressionStream('deflate-raw'));
  return base+'#l='+btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
const text=(s:unknown,max=60)=>{if(typeof s!=='string'||!s.trim()||s.length>max)throw Error('texto');return s};
const int=(n:unknown,min:number,max:number)=>{if(!Number.isInteger(n)||(n as number)<min||(n as number)>max)throw Error('número');return n as number};
export async function readShared(code:string):Promise<List>{
  if(code.length>20000)throw Error('grande');
  const bytes=Uint8Array.from(atob(code.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  const [v,name,rows]=JSON.parse(new TextDecoder().decode(await pipe(bytes,new DecompressionStream('deflate-raw'))));
  if(v!==1||!Array.isArray(rows)||rows.length>300)throw Error('formato');
  return {id:id(),name:text(name),budget:0,items:rows.map(([n,q,unit,price,cat])=>({id:id(),name:text(n),q:int(q,1,1e7),unit:UNITS.includes(unit)?unit:text(null),price:int(price,0,1e8),cat:CATS.includes(cat)?cat:'Outros',bought:false}))};
}
