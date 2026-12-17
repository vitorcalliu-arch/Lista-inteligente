import {Capacitor} from '@capacitor/core';import {App} from '@capacitor/app';import {Share} from '@capacitor/share';import {Directory,Encoding,Filesystem} from '@capacitor/filesystem';
export const isNative=Capacitor.isNativePlatform();
export async function shareFile(name:string,data:string){
  const {uri}=await Filesystem.writeFile({path:name,data,directory:Directory.Cache,encoding:Encoding.UTF8});
  await Share.share({title:name,files:[uri]});
}
export const shareText=(title:string,text:string)=>Share.share({title,text});
/** Pilha do botão Voltar: o último nível aberto fecha primeiro. */
const stack:(()=>void)[]=[];
export function pushBack(fn:()=>void){stack.push(fn);return()=>{const i=stack.lastIndexOf(fn);if(i>=0)stack.splice(i,1)}}
if(isNative)App.addListener('backButton',()=>{(document.activeElement as HTMLElement|null)?.blur();const top=stack.at(-1);if(top)top();else App.exitApp()});
