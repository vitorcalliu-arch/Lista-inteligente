/** Converte texto pt-BR em inteiro escalado; null se inválido. */
export function parseDec(text:string,places=2,max=1e8):number|null{
  let s=text.replace(/R\$|\s/g,'');
  if(s.includes(',')){if(!/^(\d+|\d{1,3}(\.\d{3})+),\d*$/.test(s))return null;s=s.replace(/\./g,'').replace(',','.')}
  else if(places===2&&/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
  if(!new RegExp(`^\\d+(\\.\\d{0,${places}})?$`).test(s))return null;
  const [i,f='']=s.split('.');const n=Number(i)*10**places+Number(f.padEnd(places,'0'));
  return n<=max?n:null;
}
export const brl=(c:number)=>(c/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const dec=(n:number,places=2)=>(n/10**places).toLocaleString('pt-BR',{maximumFractionDigits:places,useGrouping:false});
