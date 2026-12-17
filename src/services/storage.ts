import type {Data} from '../types';
import {migrate} from '../utils/catalog.ts';
/** Troque esta implementação para usar um banco de dados. */
export interface Repository{load():Data;save(d:Data):boolean}
const KEY='lista-inteligente:v1';
export const localRepository:Repository={
  load(){
    let raw:string|null=null;
    try{raw=localStorage.getItem(KEY);if(raw){const d=JSON.parse(raw);if(Array.isArray(d.lists)&&Array.isArray(d.quotes)){if(!d.log)localStorage.setItem(KEY+':antes-da-atualizacao',raw);return migrate(d)}throw 0}}
    catch{try{if(raw)localStorage.setItem(KEY+':backup',raw)}catch{/* sem armazenamento */}}
    return migrate({lists:[],quotes:[]});
  },
  save(d){try{localStorage.setItem(KEY,JSON.stringify(d));return true}catch{return false}}
};
