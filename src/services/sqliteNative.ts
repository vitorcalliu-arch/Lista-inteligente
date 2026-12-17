import type {Driver} from './sqlite';
export async function openNative():Promise<Driver>{
  const {CapacitorSQLite,SQLiteConnection}=await import('@capacitor-community/sqlite');
  const c=new SQLiteConnection(CapacitorSQLite);await c.checkConnectionsConsistency();
  const db=(await c.isConnection('lista',false)).result?await c.retrieveConnection('lista',false):await c.createConnection('lista',false,'no-encryption',1,false);
  await db.open();
  return{exec:sql=>db.execute(sql),batch:set=>db.executeSet(set,true),query:async sql=>(await db.query(sql)).values??[]};
}
