/* Adaptador demonstrativo: não é autenticação ou autorização real. */
(()=>{'use strict';
const KEY='aj.projeto13.demo.v1',SESSION='aj.projeto13.demo.session.v1',BASE=new URL('../dados/aplicacoes/',document.currentScript.src),copy=x=>JSON.parse(JSON.stringify(x));
let seeds,mem=null,memSession=null;
function read(k){try{return localStorage.getItem(k)}catch{return k===KEY?mem:memSession}}
function write(k,v){if(k===KEY)mem=v;else memSession=v;try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{} }
function load(){if(!seeds)throw Error('Mock ainda não inicializado');let x;try{x=JSON.parse(read(KEY))}catch{}return x?.version===1?x:copy(seeds)}
function persist(x){write(KEY,JSON.stringify(x));window.dispatchEvent(new Event('aj-demo-change'));return x}
function log(x,action,detail){x.events.unshift({at:new Date().toISOString(),action,detail});x.events=x.events.slice(0,100)}
function state(){return copy(load())}
function user(){let id=read(SESSION);return load().usuarios.find(u=>u.id===id)||null}
function login(email,password){let x=load(),u=x.usuarios.find(u=>u.email===String(email).trim().toLowerCase());if(password!=='demo1234'||!u){log(x,'login','Credenciais fictícias inválidas');persist(x);throw Error('E-mail ou código de demonstração inválido.')}write(SESSION,u.id);log(x,'login',u.email);persist(x);return copy(u)}
function logout(){let x=load();write(SESSION,null);log(x,'logout','Sessão simulada encerrada');persist(x)}
function register({name,email,accountType}){let x=load();email=String(email).trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.test$/.test(email))throw Error('Use e-mail fictício terminado em .test.');if(!['cliente','advogado'].includes(accountType)||!String(name).trim())throw Error('Informe nome fictício e tipo de conta.');if(x.usuarios.some(u=>u.email===email))throw Error('E-mail fictício já cadastrado.');let u={id:crypto.randomUUID(),name:String(name).trim().slice(0,100),email,accountType};x.usuarios.push(u);log(x,'cadastro',u.email);persist(x);return copy(u)}
function recover(email){let x=load();email=String(email).trim().toLowerCase();if(!email.endsWith('.test'))throw Error('Use apenas e-mail fictício .test.');let u=x.usuarios.find(u=>u.email===email);if(u){x.mail.unshift({id:crypto.randomUUID(),to:u.email,subject:'Redefinição simulada',at:new Date().toISOString()});log(x,'recuperação',u.email);persist(x)}return true}
function resetPassword(email){let x=load(),m=x.mail.find(v=>v.to===email&&!v.used);if(!m)throw Error('Solicite antes uma recuperação fictícia.');m.used=true;log(x,'redefinição','Redefinição fictícia concluída');persist(x)}
function createRequest(text,lawyerId){let u=user(),x=load();if(u?.accountType!=='cliente')throw Error('Entre como cliente de demonstração.');if(!x.usuarios.some(v=>v.id===lawyerId&&v.accountType==='advogado'))throw Error('Advogado fictício inválido.');text=String(text).trim();if(!text)throw Error('Informe descrição fictícia.');let q={id:'DEMO-'+crypto.randomUUID().slice(0,8),clienteId:u.id,advogadoId:lawyerId,descricao:text.slice(0,300),status:'pending',revision:0};x.solicitacoes.push(q);log(x,'solicitação',q.id);persist(x);return copy(q)}
function decide(id,status){let u=user(),x=load(),q=x.solicitacoes.find(q=>q.id===id);if(u?.accountType!=='advogado'||q?.advogadoId!==u.id||!['pending','pendente'].includes(q.status)||!['accepted','declined'].includes(status))throw Error('Transição fictícia não permitida.');q.status=status;q.revision=(q.revision||0)+1;log(x,'solicitação '+status,q.id);persist(x)}
function reset(){write(SESSION,null);return persist(copy(seeds))}
function init(){return Promise.all(['usuarios','solicitacoes','profissionais_cliente'].map(n=>fetch(new URL(n+'.json',BASE)).then(r=>{if(!r.ok)throw Error('Seed HTTP '+r.status);return r.json()}))).then(([usuarios,solicitacoes,profissionais])=>{seeds={version:1,usuarios,solicitacoes,profissionais,mail:[],events:[]};return state()})}
window.AJMock={init,state,user,login,logout,register,recover,resetPassword,createRequest,decide,reset,storageAvailable:()=>{try{localStorage.setItem('aj.demo.check','1');localStorage.removeItem('aj.demo.check');return true}catch{return false}}};
})();
