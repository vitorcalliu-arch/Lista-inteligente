import {useEffect,useRef} from 'react';import {pushBack} from '../services/platform';
export function useBack(active:boolean,fn:()=>void){const ref=useRef(fn);ref.current=fn;useEffect(()=>{if(active)return pushBack(()=>ref.current())},[active])}
