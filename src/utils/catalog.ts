import type {Data,Fav,Item,Price} from '../types.ts';import {norm} from './stats.ts';
export const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
export const key=(p:{name:string;unit:string})=>norm(p.name)+'|'+p.unit;
/** Acrescenta um preço; ignora zero e repetição no mesmo dia. */
export function record(log:Price[],p:{name:string;unit:string;price:number;store?:string},date=new Date().toISOString()){
  const last=log.filter(x=>key(x)===key(p)&&x.store===p.store).at(-1);
  if(!p.price||(last&&last.price===p.price&&new Date(last.date).toDateString()===new Date(date).toDateString()))return log;
  return [...log,{id:id(),name:p.name,unit:p.unit,price:p.price,store:p.store,date}];
}
/** Completa dados de versões anteriores; o histórico nasce das compras finalizadas. */
export function migrate(d:Partial<Data>&Pick<Data,'lists'|'quotes'>):Data{
  const log=d.log??[...d.lists].filter(l=>l.done).sort((a,b)=>a.done!.localeCompare(b.done!)).reduce((acc,l)=>l.items.filter(i=>i.bought).reduce((x,i)=>record(x,i,l.done),acc),[] as Price[]);
  return {...d,favs:d.favs??[],models:d.models??[],log};
}
export const isFav=(favs:Fav[],i:Item)=>favs.some(f=>key(f)===key(i));
export const toggleFav=(favs:Fav[],{name,unit,cat,q,price}:Item)=>favs.some(f=>key(f)===key({name,unit}))?favs.filter(f=>key(f)!==key({name,unit})):[...favs,{id:id(),name,unit,cat,q,price}];
export const fresh=(items:Item[])=>items.map(i=>({...i,id:id(),bought:false}));
