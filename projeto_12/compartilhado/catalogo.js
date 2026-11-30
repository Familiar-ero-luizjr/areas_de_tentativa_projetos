'use strict';
(function(){
// O Live Server fornece listagens de diretórios, mas não expõe uma API para
// listar a raiz que já contém index.html. Sondamos os nomes de bloco suportados
// e percorremos suas subpastas por essas listagens, sem executar os HTMLs.
const baseUrl=new URL('../area_1/',document.currentScript.src);
async function getListing(url){const response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(10000)});if(!response.ok)return null;const html=await response.text();const parsed=new DOMParser().parseFromString(html,'text/html');const list=parsed.querySelector('ul#files');if(!list)return null;return [...list.querySelectorAll('li > a')].filter(a=>a.getAttribute('title')!=='..').map(a=>({name:a.getAttribute('title')||a.textContent.trim(),href:new URL(a.getAttribute('href'),url),directory:a.classList.contains('icon-directory')}))}
async function parallel(items,limit,fn){const result=new Array(items.length);let index=0;await Promise.all(Array.from({length:Math.min(limit,items.length)},async()=>{while(index<items.length){const i=index++;result[i]=await fn(items[i],i)}}));return result}
async function discoverLive(){
 const candidates=[];for(let n=1;n<=99;n++){candidates.push('bloco_'+String(n).padStart(2,'0'));if(n<10)candidates.push('bloco_'+n)}
 const found=(await parallel(candidates,12,async name=>{const dir=new URL(encodeURIComponent(name)+'/',baseUrl);const entries=await getListing(dir);return entries?{name,dir,entries}:null})).filter(Boolean);
 return Promise.all(found.map(async ({name,dir,entries})=>{
  const block={pasta:name,numero:Number(name.slice(6)),nome:'Bloco '+name.slice(6),descricao:'',telas:[],avisos:[]};let manifest={};
  try{const response=await fetch(new URL('bloco.json',dir),{cache:'no-store'});if(response.ok){manifest=await response.json();if(!manifest||Array.isArray(manifest)||typeof manifest!=='object')throw Error('O manifesto deve ser um objeto');if(manifest.nome&&typeof manifest.nome==='string')block.nome=manifest.nome;if(typeof manifest.descricao==='string')block.descricao=manifest.descricao;if(manifest.telas!==undefined&&!Array.isArray(manifest.telas))throw Error('telas deve ser uma lista')}}catch(error){block.avisos.push('Manifesto: '+error.message);manifest={}}
  const paths=[];async function walk(list){for(const entry of list){if(entry.href.origin!==dir.origin||!entry.href.pathname.startsWith(dir.pathname))continue;if(entry.directory){const children=await getListing(new URL(entry.href.pathname.replace(/\/?$/,'/'),entry.href));if(children)await walk(children)}else if(/\.html$/i.test(entry.name)){const rel=entry.href.pathname.slice(dir.pathname.length).split('/').map(decodeURIComponent).join('/');paths.push(rel)}}}await walk(entries);
  paths.sort((a,b)=>a.localeCompare(b,'pt-BR'));const available=new Set(paths),seen=new Set();
  for(const row of manifest.telas||[]){if(!row||typeof row.arquivo!=='string'||!available.has(row.arquivo)){block.avisos.push('Arquivo inválido ou ausente: '+String(row?.arquivo||''));continue}if(seen.has(row.arquivo))continue;seen.add(row.arquivo);const file=row.arquivo;block.telas.push({nome:String(row.nome??file.split('/').pop().replace(/\.html$/i,'')),categoria:String(row.categoria??'Outras telas'),perfil:String(row.perfil??'Geral'),modelo:String(row.modelo??'Original'),id:String(row.id??file),arquivo:file})}
  for(const file of paths){if(seen.has(file))continue;const parts=file.split('/');block.telas.push({nome:parts.at(-1).replace(/\.html$/i,'').replaceAll('_',' '),categoria:parts.length>1?parts[0].replaceAll('_',' '):'Outras telas',perfil:'Geral',modelo:'Original',id:file,arquivo:file})}return block;
 })).then(blocks=>blocks.sort((a,b)=>a.numero-b.numero||a.pasta.localeCompare(b.pasta)));
}
const onGithub=location.hostname.endsWith('.github.io');
async function discoverGithub(){
 const owner=location.hostname.split('.')[0];const segments=baseUrl.pathname.split('/').filter(Boolean);const repo=segments.shift();const api='https://api.github.com/repos/'+encodeURIComponent(owner)+'/'+encodeURIComponent(repo);
 async function read(url){const response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(10000),headers:{Accept:'application/vnd.github+json'}});if(!response.ok)throw Error('GitHub respondeu HTTP '+response.status);return response.json()}
 const entries=await read(api+'/contents/'+segments.map(encodeURIComponent).join('/'));
 if(!Array.isArray(entries))throw Error('Não foi possível listar a pasta do projeto');
 const folders=entries.filter(x=>x.type==='dir'&&/^bloco_\d+$/i.test(x.name));
 const blocks=await parallel(folders,4,async folder=>{
  const tree=await read(api+'/git/trees/'+encodeURIComponent(folder.sha)+'?recursive=1');if(tree.truncated)throw Error('Listagem incompleta para '+folder.name);
  const paths=(tree.tree||[]).filter(x=>x.type==='blob'&&/\.html$/i.test(x.path)).map(x=>x.path).sort((a,b)=>a.localeCompare(b,'pt-BR'));
  const block={pasta:folder.name,numero:Number(folder.name.slice(6)),nome:'Bloco '+folder.name.slice(6),descricao:'',telas:[],avisos:[]};let manifest={};
  if((tree.tree||[]).some(x=>x.type==='blob'&&x.path==='bloco.json'))try{const response=await fetch(new URL(encodeURIComponent(folder.name)+'/bloco.json',baseUrl),{cache:'no-store'});if(!response.ok)throw Error('HTTP '+response.status);manifest=await response.json();if(!manifest||Array.isArray(manifest)||typeof manifest!=='object'||(manifest.telas!==undefined&&!Array.isArray(manifest.telas)))throw Error('Formato inválido');if(typeof manifest.nome==='string')block.nome=manifest.nome;if(typeof manifest.descricao==='string')block.descricao=manifest.descricao}catch(error){block.avisos.push('Manifesto: '+error.message);manifest={}}
  const available=new Set(paths),seen=new Set();for(const row of manifest.telas||[]){if(!row||typeof row.arquivo!=='string'||!available.has(row.arquivo)){block.avisos.push('Arquivo inválido ou ausente: '+String(row?.arquivo||''));continue}if(seen.has(row.arquivo))continue;seen.add(row.arquivo);const file=row.arquivo;block.telas.push({nome:String(row.nome??file.split('/').pop().replace(/\.html$/i,'')),categoria:String(row.categoria??'Outras telas'),perfil:String(row.perfil??'Geral'),modelo:String(row.modelo??'Original'),id:String(row.id??file),arquivo:file})}
  for(const file of paths){if(seen.has(file))continue;const parts=file.split('/');block.telas.push({nome:parts.at(-1).replace(/\.html$/i,'').replaceAll('_',' '),categoria:parts.length>1?parts[0].replaceAll('_',' '):'Outras telas',perfil:'Geral',modelo:'Original',id:file,arquivo:file})}return block;
 });return blocks.sort((a,b)=>a.numero-b.numero||a.pasta.localeCompare(b.pasta));
}

// The distributed manifest is a fast fallback. GitHub discovery runs once per session interval.
let localFiles=null,localBlocks=null;
const cacheKey='aj-catalogo:'+baseUrl.href;const cacheTTL=90000;
function cached(){try{const c=JSON.parse(sessionStorage.getItem(cacheKey)||'null');return c&&Date.now()-c.time<cacheTTL&&Array.isArray(c.blocks)?c.blocks:null}catch{return null}}
function remember(blocks){try{sessionStorage.setItem(cacheKey,JSON.stringify({time:Date.now(),blocks}))}catch{}}
async function list({refresh=false}={}){
 if(localBlocks)return {blocks:localBlocks,warning:'',source:'pasta local selecionada'};
 let warning='';const localHost=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);const dynamic=refresh||onGithub||localHost;
 if(dynamic&&location.protocol!=='file:'){const previous=!refresh&&cached();if(previous)return {blocks:previous,warning:'',source:'catálogo dinâmico em cache'};try{const blocks=onGithub?await discoverGithub():await discoverLive();if(blocks.length){remember(blocks);return {blocks,warning:'',source:onGithub?'GitHub':'Live Server'};}warning='Nenhum bloco encontrado na listagem dinâmica; usando catálogo distribuído.';}catch(e){warning='Descoberta dinâmica indisponível: '+e.message+'; usando catálogo distribuído.';}}
 return {blocks:window.AJ_CATALOGO||[],warning,source:'catálogo distribuído'};
}
function screenURL(b,r){return new URL([b.pasta,...r.arquivo.split('/')].map(encodeURIComponent).join('/'),baseUrl).href;}
function relative(url){const u=new URL(url,baseUrl);if(u.protocol!==baseUrl.protocol||u.host!==baseUrl.host||!u.pathname.startsWith(baseUrl.pathname))return null;try{return u.pathname.slice(baseUrl.pathname.length).split('/').map(decodeURIComponent).join('/')}catch{return null}}
async function readHTML(url){const rel=relative(url);if(localFiles?.has(rel))return localFiles.get(rel).text();const response=await fetch(url,{cache:'no-cache'});if(!response.ok)throw Error('HTML indisponível: HTTP '+response.status);return response.text();}
async function loadLocalFiles(fileList){
 const files=new Map(),groups=new Map();for(const f of fileList){const parts=(f.webkitRelativePath||f.name).split('/');const at=parts.findIndex(x=>/^bloco_\d+$/i.test(x));if(at<0||at===parts.length-1)continue;const name=parts[at],rel=parts.slice(at+1).join('/');if(parts.slice(at+1).some(x=>!x||x==='..'||x==='.'))continue;if(!/\.html$/i.test(rel)&&rel!=='bloco.json')continue;const id=name+'/'+rel;if(files.has(id))throw Error('Mais de uma pasta com o mesmo caminho de bloco: '+id);files.set(id,f);if(!groups.has(name))groups.set(name,[]);groups.get(name).push(rel);}
 if(!groups.size)throw Error('Nenhuma pasta bloco_N foi encontrada. Selecione projeto_12, area_1 ou uma pasta bloco_N.');const blocks=[];
 for(const [name,paths] of groups){const block={pasta:name,numero:Number(name.slice(6)),nome:'Bloco '+name.slice(6),descricao:'',telas:[],avisos:[]};let manifest={};if(files.has(name+'/bloco.json'))try{manifest=JSON.parse(await files.get(name+'/bloco.json').text());if(!manifest||typeof manifest!=='object'||Array.isArray(manifest)||manifest.telas!==undefined&&!Array.isArray(manifest.telas))throw Error('Formato inválido');block.nome=String(manifest.nome||block.nome);block.descricao=String(manifest.descricao||'')}catch(e){block.avisos.push('Manifesto: '+e.message);manifest={}}const html=paths.filter(x=>/\.html$/i.test(x)).sort((a,b)=>a.localeCompare(b,'pt-BR'));const known=new Set(html),seen=new Set();for(const r of manifest.telas||[]){if(!r||!known.has(r.arquivo)){block.avisos.push('HTML ausente: '+String(r?.arquivo||''));continue;}if(seen.has(r.arquivo))continue;seen.add(r.arquivo);block.telas.push({nome:String(r.nome??r.arquivo),categoria:String(r.categoria??'Outras telas'),perfil:String(r.perfil??'Geral'),modelo:String(r.modelo??'Original'),id:String(r.id??r.arquivo),arquivo:r.arquivo});}for(const file of html){if(seen.has(file))continue;const p=file.split('/');block.telas.push({nome:p.at(-1).replace(/\.html$/i,'').replaceAll('_',' '),categoria:p.length>1?p[0].replaceAll('_',' '):'Outras telas',perfil:'Geral',modelo:'Original',id:file,arquivo:file});}if(block.telas.length)blocks.push(block);}
 if(!blocks.length)throw Error('A pasta não contém HTMLs de tela.');localFiles=files;localBlocks=blocks.sort((a,b)=>a.numero-b.numero||a.pasta.localeCompare(b.pasta));return localBlocks;
}
window.AJCatalog={list,screenURL,baseUrl,readHTML,loadLocalFiles,hasLocal:()=>!!localBlocks};
})();
