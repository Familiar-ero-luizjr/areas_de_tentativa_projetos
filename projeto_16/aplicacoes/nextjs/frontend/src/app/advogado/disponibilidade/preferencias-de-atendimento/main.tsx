'use client';
import {ScreenBoundary} from '@/app/components/ScreenRuntime';
import State0 from './State0';
function Content({state}:{state:number}){switch(state){case 0: return <State0/>;default:return <State0/>;}}
export default function Main(){return <ScreenBoundary screen="lawyer_preferencias_de_atendimento" initialState={0} publicScreen={false}><Content state={0}/></ScreenBoundary>;}
