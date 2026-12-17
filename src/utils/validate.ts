import type {Data} from '../types.ts';
type O=Record<string,unknown>;
const s=(x:unknown)=>typeof x==='string',n=(x:unknown,min=0)=>Number.isSafeInteger(x)&&(x as number)>=min,date=(x:unknown)=>s(x)&&!isNaN(Date.parse(x as string));
const all=(a:unknown,ok:(o:O)=>boolean)=>Array.isArray(a)&&a.every(o=>!!o&&typeof o==='object'&&ok(o as O));
const product=(o:O)=>s(o.id)&&s(o.name)&&s(o.unit)&&s(o.cat)&&n(o.q,1)&&n(o.price);
const items=(a:unknown)=>all(a,i=>product(i)&&typeof i.bought==='boolean');
export function isData(d:unknown):d is Data{
  const x=d as O;const opt=(a:unknown,ok:(o:O)=>boolean)=>a===undefined||all(a,ok);
  return !!x&&all(x.lists,l=>s(l.id)&&s(l.name)&&n(l.budget)&&items(l.items)&&(l.done===undefined||date(l.done)))
    &&all(x.quotes,q=>s(q.id)&&s(q.product)&&s(q.unit)&&s(q.store)&&n(q.price,1))
    &&opt(x.favs,product)&&opt(x.models,m=>s(m.id)&&s(m.name)&&n(m.budget)&&items(m.items))
    &&opt(x.log,p=>s(p.id)&&s(p.name)&&s(p.unit)&&n(p.price,1)&&date(p.date));
}
