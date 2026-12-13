'use client';
import {ScreenBoundary} from '@/app/components/ScreenRuntime';
import State0 from './State0';
import State100 from './State100';
function Content({state}:{state:number}){switch(state){case 0: return <State0/>;
case 100: return <State100/>;default:return <State0/>;}}
export default function Main(){return <ScreenBoundary screen="course_external" initialState={0} publicScreen={false}><Content state={0}/></ScreenBoundary>;}
