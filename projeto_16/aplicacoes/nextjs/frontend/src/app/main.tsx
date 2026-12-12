'use client';
import {useState} from 'react';
import styled from 'styled-components';
import {consultarSaude} from './auth/diagnostico';
const Panel=styled.main`max-width: 560px; margin: 48px auto; padding: 24px; font-family: system-ui;`;
export default function Main(){const [status,setStatus]=useState('Não consultado');const [busy,setBusy]=useState(false);return <Panel><h1>Prova técnica Next.js</h1><p>Não é uma tela comercial.</p><button disabled={busy} onClick={async()=>{setBusy(true);try{setStatus(await consultarSaude()?'Mock acessível':'Resposta incompatível');}catch{setStatus('API indisponível');}finally{setBusy(false);}}}>Verificar conexão</button><p role="status">{busy?'Consultando…':status}</p></Panel>;}
