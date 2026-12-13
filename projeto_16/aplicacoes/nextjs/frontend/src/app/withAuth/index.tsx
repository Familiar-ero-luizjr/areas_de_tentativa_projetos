'use client';
import {useContext,type ComponentType} from 'react';import SessionContext from '../store/Context';import Loading from '../Loading';
export default function withAuth<P extends object>(Main:ComponentType<P>){return function Protected(props:P){const session=useContext(SessionContext);if(session.status==='loading')return <Loading/>;if(session.status!=='authenticated')return <p>Não foi possível carregar a sessão.</p>;return <Main {...props}/>;};}
