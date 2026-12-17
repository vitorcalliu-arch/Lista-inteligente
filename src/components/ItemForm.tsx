import {useState,type FormEvent} from 'react';import type {Item} from '../types';import {uid} from '../hooks/useStore';import {dec,parseDec} from '../utils/money';import {Field} from './ui';
export const CATS=['Mercearia','Hortifrúti','Carnes','Laticínios','Padaria','Bebidas','Limpeza','Higiene','Outros'];export const UNITS=['un','kg','g','L','ml','pct','cx'];
export default function ItemForm({item,onSave,onCancel}:{item?:Item;onSave:(i:Item)=>void;onCancel:()=>void}){
  const [f,set]=useState({name:item?.name??'',q:item?dec(item.q,3):'1',price:item?dec(item.price):'',unit:item?.unit??'un',cat:item?.cat??CATS[0]});const [err,setErr]=useState('');
  const bind=(k:keyof typeof f)=>({value:f[k],onChange:(e:{target:{value:string}})=>set({...f,[k]:e.target.value})});
  const submit=(e:FormEvent)=>{e.preventDefault();const q=parseDec(f.q,3,1e7),price=f.price.trim()?parseDec(f.price):0;
    if(!f.name.trim())return setErr('Informe o nome do produto.');if(!q)return setErr('Quantidade inválida. Use um valor acima de zero, como 1,5.');if(price===null)return setErr('Preço inválido. Use um valor como 12,90.');
    onSave({id:item?.id??uid(),bought:item?.bought??false,name:f.name.trim(),q,price,unit:f.unit,cat:f.cat});setErr('');if(!item)set({...f,name:'',q:'1',price:''})};
  return <form onSubmit={submit} className="card grid grid-cols-2 gap-3" noValidate>
    <div className="col-span-2"><Field label="Produto" {...bind('name')} maxLength={60}/></div>
    <Field label="Quantidade" inputMode="decimal" {...bind('q')}/>
    <label className="field">Unidade<select className="input" {...bind('unit')}>{UNITS.map(u=><option key={u}>{u}</option>)}</select></label>
    <Field label="Preço por unidade (R$)" inputMode="decimal" {...bind('price')}/>
    <label className="field">Categoria<select className="input" {...bind('cat')}>{CATS.map(u=><option key={u}>{u}</option>)}</select></label>
    {err&&<p role="alert" className="col-span-2 text-red-700 text-sm">{err}</p>}
    <button className="btn">{item?'Salvar item':'Adicionar'}</button>{item&&<button type="button" className="btn2" onClick={onCancel}>Cancelar</button>}
  </form>;
}
