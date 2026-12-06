// Mock demonstrativo: dados fictícios; não fornece segurança nem autorização real.
import createClientArea from './area-cliente.mjs';
import {fail,MockError} from './errors.mjs';
export {MockError};
export const CODE='demo1234', KEY='aj.projeto13.next.demo.v1', SESSION=KEY+'.session';
const clone=x=>JSON.parse(JSON.stringify(x));
const names=['usuarios','solicitacoes','profissionais_cliente','area_cliente'];
export function createMock({storage,fetcher,base='/projeto_13/dados/aplicacoes/',clock=()=>Date.now(),uuid=()=>globalThis.crypto.randomUUID(),notify=()=>{}}={}){
 let initial,initPromise,queue=Promise.resolve();
 const getStorage=()=>storage??globalThis.localStorage;
 const read=k=>getStorage().getItem(k);
 const write=(k,v)=>{if(v===null)getStorage().removeItem(k);else getStorage().setItem(k,v);};
 const now=()=>new Date(clock()).toISOString();
 const emit=()=>notify();
 function load(){if(!initial)fail(503,'NOT_READY','Mock não inicializado.');let raw=read(KEY);if(!raw)return clone(initial);let x;try{x=JSON.parse(raw)}catch{fail(500,'BAD_STORAGE','Dados locais inválidos. Exporte ou restaure pelo painel.');}if(x.version!==1)fail(500,'BAD_VERSION','Versão do Mock incompatível.');return x;}
 function save(x){write(KEY,JSON.stringify(x));emit();}
 function log(x,action,detail=''){x.events.unshift({at:now(),action,detail});x.events=x.events.slice(0,100);}
 async function init(){if(!initPromise)initPromise=(async()=>{const rows=await Promise.all(names.map(async n=>{const response=await (fetcher??globalThis.fetch)(base+n+'.json');if(!response.ok)fail(503,'SEED_UNAVAILABLE','Falha ao carregar seed '+n);const data=await response.json();if(!Array.isArray(data))fail(500,'BAD_SEED','Seed inválido '+n);return data;}));initial={version:1,...Object.fromEntries(names.map((n,i)=>[n,rows[i]])),mail:[],events:[]};if(!read(KEY))save(clone(initial));return load();})().catch(e=>{initPromise=undefined;throw e});return initPromise;}
 const publicUser=u=>({id:u.id,name:u.name,accountType:u.accountType});
 function session(x){let s;try{s=JSON.parse(read(SESSION)||'null')}catch{};return s&&s.expiresAt>clock()?x.usuarios.find(u=>u.id===s.id)||null:null;}
 function requireUser(x,role){let u=session(x);if(!u)fail(401,'UNAUTHORIZED','Entre na conta de demonstração.');if(role&&u.accountType!==role)fail(403,'FORBIDDEN','Perfil de demonstração não autorizado.');return u;}
 function email(v){const e=String(v||'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.test$/.test(e))fail(400,'INVALID_EMAIL','Use apenas e-mail fictício terminado em .test.');return e;}
 function code(v){if(v!==CODE)fail(400,'DEMO_CODE','Use o código fictício demo1234. Não use senha real.');}
 function text(v,k){if(typeof v!=='string'||!v.trim()||v.length>200)fail(400,'INVALID_INPUT','Campo inválido: '+k);return v.trim();}
 function serialize(fn){const next=queue.then(fn,fn);queue=next.catch(()=>{});return next;}
 async function handle(method,path,body={}){await init();return serialize(async()=>{let x=load(),result,status=200;const url=new URL(path,'https://mock.invalid'),route=url.pathname.replace(/\/$/,'');method=method.toUpperCase();
 const repo=createClientArea({read:async name=>clone(x[name]),change:async(name,fn)=>fn(x[name])});
 if(method==='POST'&&route==='/api/usuarios/login'){let e=email(body.email),u=x.usuarios.find(v=>v.email===e);if(body.password!==CODE||!u)fail(401,'INVALID_CREDENTIALS','E-mail ou código de demonstração inválido.');write(SESSION,JSON.stringify({id:u.id,expiresAt:clock()+3600000}));result={user:publicUser(u)};}
 else if(method==='GET'&&route==='/api/usuarios/me')return {status,data:{user:publicUser(requireUser(x))}};
 else if(method==='POST'&&route==='/api/usuarios/logout'){write(SESSION,null);result={ok:true};}
 else if(method==='POST'&&route==='/api/usuarios/cadastro'){const e=email(body.email);code(body.password);if(body.password!==body.passwordConfirmation||body.legalAccepted!==true||body.legalVersion!=='development-preview'||!['cliente','advogado'].includes(body.accountType))fail(400,'INVALID_INPUT','Confira a senha, o tipo de conta e o aceite.');if(x.usuarios.some(u=>u.email===e))fail(409,'DUPLICATE','E-mail fictício já cadastrado.');for(const k of ['name','surname','username','cpf','birthday','gender','phoneE164','zipCode','address','addressNumber','neighborhood','city','uf'])text(body[k],k);if(!/^\d{11}$/.test(String(body.cpf).replace(/\D/g,'')))fail(400,'INVALID_INPUT','CPF fictício deve ter 11 dígitos.');const u={id:uuid(),email:e,name:text(body.name,'name'),surname:text(body.surname,'surname'),accountType:body.accountType,address:{city:text(body.city,'city'),uf:text(body.uf,'uf')},phoneE164:''};x.usuarios.push(u);result={user:publicUser(u)};status=201;}
 else if(method==='POST'&&route==='/api/usuarios/esqueceu-senha'){let e=email(body.email);if(x.usuarios.some(u=>u.email===e)){x.mail.unshift({id:uuid(),to:e,subject:'Redefinição simulada',token:uuid().replaceAll('-','')+uuid().replaceAll('-',''),at:now(),expiresAt:clock()+1800000,used:false});}result={message:'Se o e-mail estiver cadastrado, consulte a caixa de saída fictícia do Mock.'};}
 else if(method==='POST'&&route==='/api/usuarios/redefinir-senha'){code(body.password);let msg=x.mail.find(v=>v.token===body.token&&!v.used&&v.expiresAt>clock());if(!msg)fail(400,'INVALID_TOKEN','Link fictício inválido ou expirado.');msg.used=true;write(SESSION,null);result={ok:true};}
 else if(method==='GET'&&route==='/api/cliente/area')return {status,data:await repo.area(requireUser(x,'cliente').id)};
 else if(method==='POST'&&route.startsWith('/api/cliente/acoes/')){const u=requireUser(x,'cliente'),cmd=route.split('/').pop();result=await repo.action(u.id,cmd,body);}
 else fail(404,'NOT_IMPLEMENTED','Operação não implementada no Mock local.');
 log(x,method+' '+route);save(x);return {status,data:result};});}
 async function decide(id,decision){await init();return serialize(()=>{let x=load(),r=x.solicitacoes.find(v=>v.id===id);if(!r||!['pending','pendente'].includes(r.status)||!['accepted','declined'].includes(decision))fail(409,'INVALID_TRANSITION','Transição não permitida.');let from=r.status;r.status=r.schema==='client-v1'?decision:decision==='accepted'?'aceita':'recusada';r.revision=(r.revision||0)+1;(r.history??=[]).push({from,to:r.status,actor:'mock-admin',at:now()});log(x,'decisão fictícia',id);save(x);});}
 async function reset(){await init();return serialize(()=>{write(SESSION,null);save(clone(initial));});}
 return {init,handle,decide,reset,state:()=>clone(load()),user:()=>{const u=session(load());return u?publicUser(u):null;}};
}
let instance;
export function browserMock(options={}){return instance??=createMock({...options,notify:()=>window.dispatchEvent(new Event('aj-next-mock-change'))});}
