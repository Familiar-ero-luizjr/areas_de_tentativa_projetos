 'use client';
import {useEffect} from 'react';import Link from 'next/link';
export default function Page(){useEffect(()=>{window.location.replace('/projeto_13/index.html')},[]);return <main style={{padding:24}}><h1>AdvogadoJá Plus — Projeto 13</h1><p><a href="/projeto_13/index.html">Abrir Central de Engenharia</a></p><p><Link href="/app/">Abrir aplicação Next.js</Link></p></main>}
