import type {Data} from '../types';import {migrate} from '../utils/catalog.ts';import {isData} from '../utils/validate.ts';
export const KEY='lista-inteligente:v1';
export type Loaded={data:Data;corrupt?:string};
export interface Repository{load():Promise<Loaded>;save(d:Data):Promise<boolean>;unlock():void}
const keep=(suffix:string,raw:string)=>{try{localStorage.setItem(KEY+suffix,raw)}catch{/* a chave principal continua intacta */}};
let locked=false;
export const localRepository:Repository={
  async load(){
    const empty=migrate({lists:[],quotes:[]});let raw:string|null;
    try{raw=localStorage.getItem(KEY)}catch{return{data:empty}}
    if(!raw)return{data:empty};
    try{const d=JSON.parse(raw);if(!isData(d))throw 0;if(!d.log)keep(':antes-da-atualizacao',raw);return{data:migrate(d)}}
    catch{locked=true;keep(':backup',raw);return{data:empty,corrupt:raw}}
  },
  async save(d){if(locked)return false;try{localStorage.setItem(KEY,JSON.stringify(d));return true}catch{return false}},
  unlock(){locked=false}
};
