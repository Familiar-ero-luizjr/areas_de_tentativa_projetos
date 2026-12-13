'use client';
import {ScreenBoundary} from '@/app/components/ScreenRuntime';
import State0 from './State0';
import State1 from './State1';
import State2 from './State2';
import State3 from './State3';
import State4 from './State4';
function Content({state}:{state:number}){switch(state){case 0: return <State0/>;
case 1: return <State1/>;
case 2: return <State2/>;
case 3: return <State3/>;
case 4: return <State4/>;default:return <State0/>;}}
export default function Main(){return <ScreenBoundary screen="login" initialState={0} publicScreen={true}><Content state={0}/></ScreenBoundary>;}
