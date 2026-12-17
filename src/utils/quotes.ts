import type {Quote} from '../types.ts';import {norm} from './stats.ts';
/** Agrupa por produto e unidade, do menor para o maior preço. */
export function quoteGroups(quotes:Quote[]){const m=new Map<string,Quote[]>();quotes.forEach(q=>{const k=norm(q.product)+'|'+q.unit;m.set(k,[...(m.get(k)??[]),q])});return [...m.values()].map(g=>g.sort((a,b)=>a.price-b.price))}
