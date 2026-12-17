import type {Item,List} from '../types.ts';
export const line=(i:Item)=>Math.round(i.price*i.q/1000);
export const sum=(items:Item[])=>items.reduce((a,i)=>a+line(i),0);
export const spent=(l:List)=>sum(l.items.filter(i=>i.bought));
export const norm=(s:string)=>s.trim().toLocaleLowerCase('pt-BR');
export const monthKey=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
/** Listas abertas contam no mês atual; finalizadas, no mês da finalização. */
export const inMonth=(lists:List[],k:string,now=new Date())=>lists.filter(l=>(l.done?monthKey(new Date(l.done)):monthKey(now))===k);
export const lastMonths=(lists:List[],n=6,now=new Date())=>Array.from({length:n},(_,x)=>{const d=new Date(now.getFullYear(),now.getMonth()-n+1+x,1);return{label:d.toLocaleDateString('pt-BR',{month:'short',year:'2-digit'}),value:inMonth(lists,monthKey(d),now).reduce((a,l)=>a+spent(l),0)}});
export function group(items:Item[],key:(i:Item)=>string,val:(i:Item)=>number){
  const m=new Map<string,number>();items.forEach(i=>m.set(key(i),(m.get(key(i))??0)+val(i)));
  return [...m].map(([label,value])=>({label,value})).sort((a,b)=>b.value-a.value);
}
export function variations(lists:List[]){
  const m=new Map<string,{name:string;prices:number[]}>();
  lists.filter(l=>l.done).sort((a,b)=>a.done!.localeCompare(b.done!)).forEach(l=>l.items.filter(i=>i.bought&&i.price>0).forEach(i=>{const k=norm(i.name)+'|'+i.unit;const e=m.get(k)??{name:`${i.name} (${i.unit})`,prices:[]};e.prices.push(i.price);m.set(k,e)}));
  return [...m.values()].filter(e=>e.prices.length>1).map(e=>({name:e.name,before:e.prices.at(-2)!,now:e.prices.at(-1)!}));
}
