import {useState,type ChangeEvent} from 'react';import type {Store} from '../hooks/useStore';import type {Data} from '../types';
import {fileName,parseBackup,saveFile,toBackup} from '../services/backup';import {repository as repo} from '../services/repository';import {migrate} from '../utils/catalog';
export function ImportButton({onData,onError}:{onData:(d:Data)=>void;onError:(m:string)=>void}){
  const pick=async(e:ChangeEvent<HTMLInputElement>)=>{const input=e.target,file=input.files?.[0];if(!file)return;try{if(file.size>5e6)throw Error('Arquivo grande demais.');onData(parseBackup(await file.text()))}catch(x){onError((x as Error).message)}input.value=''};
  return <label className="field">Restaurar de um arquivo<input type="file" accept=".json,application/json" className="input" onChange={pick}/></label>;
}
export default function Settings({data,setData,toast,ask}:Store){
  const [previous,setPrevious]=useState<Data>(),[err,setErr]=useState('');
  const restore=(d:Data)=>{setErr('');ask(`Substituir os dados atuais por ${d.lists.length} listas, ${d.models.length} modelos e ${d.favs.length} favoritos?`,()=>{setPrevious(data);setData(d);toast('Backup restaurado')})};
  return <><section className="card space-y-3"><h2 className="h2">Backup</h2><p className="muted text-sm">O arquivo contém suas listas, preços, favoritos e modelos. Guarde-o fora do aparelho.</p>
    <button className="btn w-full" onClick={()=>saveFile(fileName(),toBackup(data)).then(()=>toast('Backup gerado'),()=>toast('Não foi possível gerar o backup'))}>Exportar backup</button>
    <ImportButton onData={restore} onError={setErr}/>{err&&<p role="alert" className="text-red-700 text-sm">{err}</p>}
    {previous&&<button className="btn2 w-full" onClick={()=>{setData(previous);setPrevious(undefined);toast('Restauração desfeita')}}>Desfazer restauração</button>}</section></>;
}
export function Recovery({raw}:{raw:string}){
  const [err,setErr]=useState('');
  const replace=async(d?:Data)=>{if(!confirm(d?'Restaurar este backup?':'Começar do zero? Baixe os dados antes, pois eles serão substituídos.'))return;repo.unlock();if(await repo.save(d??migrate({lists:[],quotes:[]})))location.reload();else setErr('Não foi possível gravar.')};
  return <main className="max-w-md mx-auto p-4 space-y-3"><h1 className="h2">Não foi possível ler seus dados</h1><p>Nada foi apagado. Baixe os dados originais antes de continuar.</p>
    <button className="btn w-full" onClick={()=>saveFile(fileName('txt'),raw)}>Baixar dados originais</button><ImportButton onData={replace} onError={setErr}/><button className="btn2 w-full" onClick={()=>replace()}>Começar do zero</button>{err&&<p role="alert">{err}</p>}</main>;
}
