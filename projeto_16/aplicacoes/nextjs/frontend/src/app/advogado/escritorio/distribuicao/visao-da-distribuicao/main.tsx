'use client';
import {ScreenBoundary} from '@/app/components/ScreenRuntime';
import State0 from './State0';
import State1 from './State1';
function Content({state}:{state:number}){switch(state){case 0: return <State0/>;
case 1: return <State1/>;default:return <State0/>;}}
export default function Main(){return <ScreenBoundary screen="office_overview_distribution" initialState={0} publicScreen={false}><Content state={0}/></ScreenBoundary>;}
