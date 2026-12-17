import {isNative} from './platform';import {KEY,localRepository} from './storage';import {sqliteRepository} from './sqlite';import {openNative} from './sqliteNative';
const FLAG=KEY+':sqlite';
export const repository=isNative?sqliteRepository(openNative,localRepository,{get:()=>localStorage.getItem(FLAG)==='1',set:()=>localStorage.setItem(FLAG,'1')}):localRepository;
