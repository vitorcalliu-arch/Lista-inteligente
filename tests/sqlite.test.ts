import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {sqliteRepository,type Driver} from '../src/services/sqlite.ts';
const sql=new DatabaseSync(':memory:');let fail=false;
const driver:Driver={exec:async q=>sql.exec(q),query:async q=>sql.prepare(q).all() as never,batch:async set=>{sql.exec('BEGIN');try{set.forEach((s,i)=>{if(fail&&i===2)throw Error('falha');sql.prepare(s.statement).run(...s.values as never[])});sql.exec('COMMIT')}catch(e){sql.exec('ROLLBACK');throw e}}};
const data={lists:[{id:'a',name:"Feira d'água",budget:100,items:[{id:'i',name:'Pão',q:1500,unit:'kg',price:999,cat:'Padaria',bought:true}]}],quotes:[],favs:[],models:[],log:[{id:'p',name:'Pão',unit:'kg',price:999,date:'2026-12-01T10:00:00Z'}]};
let legacySaved=0,migrated=false;
const legacy={load:async()=>({data:structuredClone(data)}),save:async()=>{legacySaved++;return true},unlock(){}};
const make=(open=async()=>driver)=>sqliteRepository(open,legacy,{get:()=>migrated,set:()=>{migrated=true}});
// falha na migração: continua no armazenamento antigo
fail=true;let r=make();assert.deepEqual((await r.load()).data,data);await r.save(data);assert.equal(legacySaved,1);assert.equal(migrated,false);
// nova tentativa: migra e confere
fail=false;r=make();await r.load();assert.equal(migrated,true);assert.deepEqual((await make().load()).data,data);
// gravação interrompida não perde o que havia
fail=true;r=make();await r.load();assert.equal(await r.save({...data,lists:[]}),false);assert.deepEqual((await make().load()).data,data);
// lista vazia continua vazia, sem repetir a migração
fail=false;await r.save({...data,lists:[]});assert.equal((await make().load()).data.lists.length,0);
// banco inacessível depois da migração: erro, nunca dados antigos
await assert.rejects(make(async()=>{throw Error('x')}).load());
console.log('SQLite OK');
