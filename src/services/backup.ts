import {isNative,shareFile} from './platform';import type {Data} from '../types';import {migrate} from '../utils/catalog.ts';import {isData} from '../utils/validate.ts';
export const fileName=(ext='json')=>`lista-inteligente-${new Date().toISOString().slice(0,10)}.${ext}`;
export const toBackup=(data:Data)=>JSON.stringify({app:'lista-inteligente',version:1,exportedAt:new Date().toISOString(),data});
export function parseBackup(text:string):Data{
  let f;try{f=JSON.parse(text)}catch{throw Error('O arquivo não é um backup válido.')}
  if(f?.app!=='lista-inteligente'||f.version!==1||!isData(f.data))throw Error('Arquivo de outro app, de outra versão ou danificado.');
  return migrate(f.data);
}
export async function saveFile(name:string,text:string){
  if(isNative)return shareFile(name,text);
  const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
  Object.assign(document.createElement('a'),{href:url,download:name}).click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
