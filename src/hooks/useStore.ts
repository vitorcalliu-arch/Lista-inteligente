import {useEffect,useRef,useState} from 'react';import {localRepository as repo} from '../services/storage';import type {Data,List} from '../types';
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
export function useStore(initial:Data){
  const [data,setData]=useState<Data>(initial);const [error,setError]=useState(false);
  const queue=useRef(Promise.resolve());
  useEffect(()=>{queue.current=queue.current.then(()=>repo.save(data)).then(ok=>setError(!ok),()=>setError(true))},[data]);
  useEffect(()=>{const sync=()=>{repo.load().then(l=>{if(!l.corrupt)setData(l.data)})};addEventListener('storage',sync);return()=>removeEventListener('storage',sync)},[]);
  const putList=(l:List)=>setData(d=>({...d,lists:d.lists.some(x=>x.id===l.id)?d.lists.map(x=>x.id===l.id?l:x):[l,...d.lists]}));
  return{data,setData,putList,error};
}
export type Store=ReturnType<typeof useStore>&{toast:(m:string)=>void;ask:(m:string,ok:()=>void)=>void};
