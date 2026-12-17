import type {Data} from '../types';import type {Loaded,Repository} from './storage.ts';import {isData} from '../utils/validate.ts';
export type Driver={exec(sql:string):Promise<unknown>;batch(set:{statement:string;values:unknown[]}[]):Promise<unknown>/*uma transação*/;query(sql:string):Promise<{kind:string;json:string}[]>};
const KINDS=['lists','quotes','favs','models','log'] as const;
/** Um registro por linha; a gravação inteira é atômica. */
export function sqliteRepository(open:()=>Promise<Driver>,legacy:Repository,flag:{get():boolean;set():void}):Repository{
  let db:Driver|undefined,fallback=false,locked=false;
  const write=async(d:Data)=>{await db!.batch([{statement:'DELETE FROM records',values:[]},...KINDS.flatMap(k=>d[k].map((r,i)=>({statement:'INSERT INTO records(kind,pos,json) VALUES(?,?,?)',values:[k,i,JSON.stringify(r)]}))),{statement:"INSERT INTO records(kind,pos,json) VALUES('meta',0,'1')",values:[]}])};
  const read=async()=>{const rows=await db!.query('SELECT kind,json FROM records ORDER BY kind,pos');if(!rows.some(r=>r.kind==='meta'))return null;return{rows,data:()=>Object.fromEntries(KINDS.map(k=>[k,rows.filter(r=>r.kind===k).map(r=>JSON.parse(r.json))])) as unknown as Data}};
  return{
    async load():Promise<Loaded>{
      let old:Loaded|undefined;
      try{
        db=await open();await db.exec('CREATE TABLE IF NOT EXISTS records(kind TEXT NOT NULL,pos INTEGER NOT NULL,json TEXT NOT NULL,PRIMARY KEY(kind,pos))');
        const saved=await read();
        if(saved){flag.set();try{const d=saved.data();if(isData(d))return{data:d}}catch{/* linha ilegível */}locked=true;return{data:(await legacy.load()).data,corrupt:JSON.stringify(saved.rows)}}
        old=await legacy.load();if(old.corrupt){locked=true;return old}
        await write(old.data);
        if(JSON.stringify((await read())!.data())!==JSON.stringify(JSON.parse(JSON.stringify(old.data))))throw Error('conferência');
        flag.set();return old;
      }catch(e){
        if(flag.get())throw e; // nunca mostrar a cópia antiga no lugar do banco
        try{await db?.exec('DELETE FROM records')}catch{/* banco indisponível */}
        fallback=true;return old??legacy.load();
      }
    },
    async save(d){if(fallback)return legacy.save(d);if(locked||!db)return false;try{await write(d);flag.set();return true}catch{return false}},
    unlock(){locked=false;legacy.unlock()}
  };
}
