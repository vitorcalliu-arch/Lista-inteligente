import type {Store} from '../hooks/useStore';import {brl} from '../utils/money';import {group,inMonth,line,monthKey,spent} from '../utils/stats';import {Bars} from '../components/ui';
export default function Dashboard({data,go}:Store&{go:(p:string)=>void}){
  const month=inMonth(data.lists,monthKey(new Date())),active=data.lists.filter(l=>!l.done);
  const bought=month.flatMap(l=>l.items.filter(i=>i.bought));
  const available=active.filter(l=>l.budget).reduce((a,l)=>a+l.budget-spent(l),0);
  return <>
    <section className="receipt"><h2>Gasto neste mês</h2><p className="text-5xl font-extrabold tracking-tight my-2 break-words">{brl(month.reduce((a,l)=>a+spent(l),0))}</p><p className="text-green-100 text-sm">Inclui itens marcados em listas abertas.</p></section>
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      {[['Disponível nas listas ativas',active.some(l=>l.budget)?brl(available):'Sem orçamento'],['Listas ativas',active.length],['Itens comprados no mês',bought.length]].map(([k,v])=><div className="card last:col-span-2 lg:last:col-span-1" key={k}><p className="muted text-sm">{k}</p><p className={`text-2xl font-extrabold ${available<0&&String(v).startsWith('-')?'text-red-700':''}`}>{v}</p></div>)}
    </div>
    <section className="card"><h2 className="h2">Gastos por categoria no mês</h2><Bars rows={group(bought,i=>i.cat,line)} empty="Marque itens como comprados para ver o resumo."/></section>
    <button className="btn w-full" onClick={()=>go('listas')}>Abrir minhas listas</button>
  </>;
}
