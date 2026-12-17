import {createRoot} from 'react-dom/client';import {useEffect,useRef,useState} from 'react';import {Home,ListChecks,Star,History as Hist,ChartColumn,Settings as Gear} from 'lucide-react';import {useStore} from './hooks/useStore';import Dashboard from './pages/Dashboard';import Lists from './pages/Lists';import Products from './pages/Products';import {readShared} from './utils/share';import History from './pages/History';import Stats from './pages/Stats';import Settings,{Recovery} from './pages/Settings';import {localRepository} from './services/storage';import type {Data} from './types';import {isNative} from './services/platform';import {useBack} from './hooks/useBack';import './styles.css';
const NAV=[['inicio','Início',Home],['listas','Listas',ListChecks],['produtos','Produtos',Star],['historico','Histórico',Hist],['dados','Estatísticas',ChartColumn]] as const;
function App({initial}:{initial:Data}){
  const store=useStore(initial);const [page,go]=useState('inicio'),[msg,setMsg]=useState(''),[q,setQ]=useState<{m:string;ok:()=>void}>();const dlg=useRef<HTMLDialogElement>(null);
  useEffect(()=>{if(q)dlg.current?.showModal()},[q]);useEffect(()=>{if(!msg)return;const t=setTimeout(()=>setMsg(''),2500);return()=>clearTimeout(t)},[msg]);
  useEffect(()=>{const check=async()=>{if(!location.hash.startsWith('#l='))return;const hash=location.hash;history.replaceState(null,'',location.pathname+location.search);
    try{const l=await readShared(hash.slice(3));setQ({m:`Importar a lista “${l.name}” com ${l.items.length} itens? Suas listas atuais serão mantidas.`,ok:()=>{store.putList(l);go('listas');setMsg('Lista importada')}})}catch{setMsg('Link de lista inválido ou incompleto')}};
    check();addEventListener('hashchange',check);return()=>removeEventListener('hashchange',check)},[]);
  useBack(page!=='inicio',()=>go('inicio'));useBack(!!q,()=>dlg.current?.close());
  const p={...store,toast:setMsg,ask:(m:string,ok:()=>void)=>setQ({m,ok})};const Page={listas:Lists,produtos:Products,historico:History,dados:Stats,ajustes:Settings}[page];
  return <div className="md:pl-60">
    <nav aria-label="Principal" className="nav"><strong className="hidden md:block text-lg px-3 mb-6">Lista Inteligente</strong>{NAV.map(([id,label,Icon])=><button key={id} aria-current={page===id?'page':undefined} onClick={()=>go(id)}><Icon size={20} aria-hidden/><span>{label}</span></button>)}</nav>
    <main className="max-w-3xl mx-auto p-4 md:p-8 pb-28 space-y-4"><header className="flex items-center justify-between"><h1 className="text-2xl font-extrabold text-green-950">{page==='inicio'?'Lista Inteligente':NAV.find(n=>n[0]===page)?.[1]??'Ajustes'}</h1><button className="icon" aria-label="Ajustes e backup" onClick={()=>go('ajustes')}><Gear/></button></header>
      {store.error&&<p role="alert" className="card text-red-700">Não foi possível salvar neste navegador. Libere espaço ou saia do modo privado.</p>}
      {Page?<Page {...p}/>:<Dashboard {...p} go={go}/>}</main>
    <div role="status" className="fixed bottom-24 md:bottom-6 inset-x-0 flex justify-center pointer-events-none">{msg&&<span className="rounded-full bg-green-950 text-white px-5 py-2 text-sm">{msg}</span>}</div>
    {q&&<dialog ref={dlg} onClose={()=>setQ(undefined)} className="card m-auto w-80 backdrop:bg-black/40"><p className="font-semibold mb-4">{q.m}</p><div className="flex gap-2 justify-end"><button className="btn2" autoFocus onClick={()=>dlg.current!.close()}>Cancelar</button><button className="btn" onClick={()=>{q.ok();dlg.current!.close()}}>Confirmar</button></div></dialog>}
  </div>;
}
const root=createRoot(document.getElementById('root')!);root.render(<p role="status" className="p-6">Carregando suas listas…</p>);
localRepository.load().then(({data,corrupt})=>root.render(corrupt?<Recovery raw={corrupt}/>:<App initial={data}/>),()=>root.render(<p role="alert" className="p-6">Não foi possível abrir os dados. Feche e abra o app.</p>));
if(!isNative&&import.meta.env.PROD&&'serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
