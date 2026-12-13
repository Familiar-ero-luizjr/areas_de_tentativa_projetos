'use client';
import {ScreenBoundary} from '@/app/components/ScreenRuntime';
import State1 from './State1';
function Content({state}:{state:number}){switch(state){case 1: return <State1/>;default:return <State1/>;}}
export default function Main(){return <ScreenBoundary screen="office_create" initialState={1} publicScreen={false}><Content state={1}/></ScreenBoundary>;}
