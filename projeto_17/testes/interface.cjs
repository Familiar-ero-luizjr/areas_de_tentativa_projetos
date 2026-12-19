/* Teste lógico de interação com dois arquivos, sem navegador. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const L=require('../js/leitor-md'),M=require('../js/motor-visual');
class Element {
 constructor(){this.value='';this.textContent='';this.children=[];this.style={};this.hidden=false;this.disabled=false;this.clientWidth=1000;this.clientHeight=900;this.attributes={};}
 append(...x){this.children.push(...x)}
 replaceChildren(...x){this.children=x.slice()}
 setAttribute(k,v){this.attributes[k]=String(v)}
 click(){if(this.onclick)this.onclick()}
}
const els=new Map(),classes=new Set(),body=new Element();
body.classList={add:k=>classes.add(k),contains:k=>classes.has(k),toggle:(k,v)=>v===undefined?(classes.has(k)?classes.delete(k):classes.add(k)):v?classes.add(k):classes.delete(k)};
const document={body,getElementById:k=>{if(k==='preview-css-inline')return null;if(!els.has(k))els.set(k,new Element());return els.get(k)},createElement:()=>new Element(),createDocumentFragment:()=>new Element(),addEventListener(){}};
const context={document,window:{innerWidth:1200,addEventListener(){}},location:{href:'file:///visualizador/index.html',protocol:'file:'},URL,LeitorMDV5:L,MotorVisualV5:M,ResizeObserver:class{observe(){}}};
const script=fs.readFileSync(path.join(__dirname,'../js/visualizador.js'),'utf8');
vm.runInNewContext(script,context);
function fixture(project,text,id){
 return '# '+project+'\n\n### screen / '+id+'\n\n```json\n'+JSON.stringify({kind:'screen',id,status:'draft',payload:{identity:{id,type:'page',name:project},classification:{profileRef:'common'},structure:[{id:0,elements:{id:'text',type:'text',text},styles:{tokens:{},rules:{}}}],states:[{id:0,name:'Inicial',structureRef:0,navigationRef:0}],navigation:[],interactions:[],data:{values:{},local:{}},mocks:[]}})+'\n```\n';
}
const files=[{name:'A.md',text:async()=>fixture('A','Conteúdo único de A','tela_a')},{name:'B.md',text:async()=>fixture('B','Conteúdo único de B','tela_b')}];
async function wait(){await new Promise(resolve=>setImmediate(resolve));await new Promise(resolve=>setImmediate(resolve))}
(async()=>{
 document.getElementById('files').onchange({target:{files,value:''}});await wait();
 assert.equal(document.getElementById('document-select').children.length,3);
 assert(document.getElementById('preview').srcdoc.includes('Conteúdo único de A'));
 assert.equal(document.getElementById('screen-select').children[0].value,'tela_a');
 document.getElementById('document-select').onchange({target:{value:'file:B.md'}});await wait();
 assert(document.getElementById('preview').srcdoc.includes('Conteúdo único de B'));
 assert(!document.getElementById('preview').srcdoc.includes('Conteúdo único de A'));
 assert.equal(document.getElementById('screen-select').children[0].value,'tela_b');
 console.log('Interface lógica: seleção de múltiplos arquivos e atualização independente de tela e catálogo passou.');
})().catch(e=>{console.error(e);process.exitCode=1});
