'use client';
import type {ReactNode} from 'react';import Context from './Context';
// No fabricated session. Integration will replace this unavailable state.
export default function Provider({children}:{children:ReactNode}){return <Context.Provider value={{status:'unavailable',user:null}}>{children}</Context.Provider>;}
