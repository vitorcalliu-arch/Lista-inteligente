import type {Store} from '../hooks/useStore';import {brl} from '../utils/money';import {group,lastMonths,line} from '../utils/stats';import {latestByStore,quoteGroups} from '../utils/quotes';import {Bars} from '../components/ui';
export default function Stats({data}:Store){
  const bought=data.lists.flatMap(l=>l.items.filter(i=>i.bought));
  const saving=quoteGroups(latestByStore(data.quotes)).reduce((a,g)=>a+g.at(-1)!.price-g[0].price,0);
  return <><section className="receipt"><h2>Economia possível nas comparações</h2><p className="text-4xl font-extrabold my-2">{brl(saving)}</p><p className="text-sm text-green-100">Soma de maior menos menor preço, por uma unidade de cada produto.</p></section>
    <section className="card"><h2 className="h2">Gastos por categoria</h2><Bars rows={group(bought,i=>i.cat,line)} empty="Ainda não há itens comprados."/></section>
    <section className="card"><h2 className="h2">Evolução mensal</h2><Bars rows={lastMonths(data.lists)} empty="Ainda não há gastos."/></section>
    <section className="card"><h2 className="h2">Produtos mais comprados</h2><p className="muted text-sm mb-3">Número de vezes marcado como comprado.</p><Bars money={false} rows={group(bought,i=>i.name.toLocaleLowerCase('pt-BR'),()=>1).slice(0,8)} empty="Ainda não há itens comprados."/></section></>;
}
