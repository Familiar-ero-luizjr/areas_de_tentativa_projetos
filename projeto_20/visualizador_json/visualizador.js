(() => {
  'use strict';
  const BUNDLE_KIND = 'advogadoja.json.tree.bundle';
  const CHUNK_SIZE = 180;
  const state = { documents: [], active: '__all__', searchTimer: null, currentText: '' };
  const $ = id => document.getElementById(id);
  const el = (tag, className, text) => { const n = document.createElement(tag); if(className)n.className=className;if(text!==undefined)n.textContent=text;return n; };
  const bytes = n => n < 1024 ? `${n} B` : n < 1048576 ? `${(n/1024).toFixed(1)} KB` : `${(n/1048576).toFixed(2)} MB`;
  const isContainer = v => v !== null && typeof v === 'object';
  const childrenOf = v => Array.isArray(v) ? v.map((x,i)=>[String(i),x]) : Object.entries(v);
  const fmtKey = s => String(s);
  const idToken = () => `json_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,9)}`;
  const getDoc = id => state.documents.find(d=>d.id===id);
  function notify(text, error=false) { const t=$('toast') || (()=>{const x=el('div','toast');x.id='toast';document.body.append(x);return x})(); t.textContent=text;t.className='toast show'+(error?' error':'');clearTimeout(notify.timer);notify.timer=setTimeout(()=>t.classList.remove('show'),5500); }
  function safeName(name) {return String(name||'sem-nome.json').replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').slice(0,120) || 'sem-nome.json';}
  function uniqueName(name){ const used=new Set(state.documents.map(x=>x.name.toLowerCase())); name=safeName(name);if(!used.has(name.toLowerCase()))return name;const base=name.replace(/\.json$/i,'');let n=2;while(used.has(`${base} (${n}).json`.toLowerCase()))n++;return `${base} (${n}).json`; }
  function addDoc(name,data,raw){let display=uniqueName(name); const doc={id:idToken(), name:display, data, raw:typeof raw==='string'?raw:JSON.stringify(data,null,2), expanded:new Set(['$']), visibleInAll:true};state.documents.push(doc);return doc;}
  function isBundle(v){return v && !Array.isArray(v) && v.format===BUNDLE_KIND && v.schemaVersion===1 && Array.isArray(v.documents) && v.documents.every(d=>d && typeof d==='object' && Object.prototype.hasOwnProperty.call(d,'data'));}
  async function importFiles(list){let total=0, errors=[], last=null;for(const f of Array.from(list)){
      try{const raw=await f.text();let data;try{data=JSON.parse(raw);}catch(e){throw new Error('JSON inválido: '+e.message);}
        if(isBundle(data)) {for(const item of data.documents){last=addDoc(item.name || 'documento.json', item.data, typeof item.originalJson==='string' ? item.originalJson : undefined);total++;}}
        else{last=addDoc(f.name,data,raw);total++;}
      }catch(err){errors.push(`${f.name}: ${err.message}`);}
    }
    if(last)state.active=last.id;render();
    if(total)notify(`${total} ${total===1?'JSON adicionado':'JSONs adicionados'} com sucesso. ${state.documents.length} ${state.documents.length===1?'aba disponível':'abas disponíveis'}.`);
    if(errors.length){const message=errors.slice(0,3).join('\n')+(errors.length>3?`\n… e mais ${errors.length-3}.`: '');notify(message,true);}
    $('fileInput').value='';
  }
  function buildBundle(){return {format:BUNDLE_KIND,schemaVersion:1,title:'Coleção incremental de JSONs',exportedAt:new Date().toISOString(),documents:state.documents.map((d,i)=>({order:i+1,name:d.name,data:d.data}))};}
  function download(name,text){let blob=new Blob([text],{type:'application/json;charset=utf-8'});let url=URL.createObjectURL(blob);let a=el('a');a.href=url;a.download=safeName(name);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
  function exportOne(d){if(!d)return;download(d.name,d.raw);notify(`Exportado: ${d.name}`);}
  function exportAll(){if(!state.documents.length)return;const now=new Date();const dt=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');download(`colecao_json_${dt}.json`,JSON.stringify(buildBundle(),null,2));notify(`${state.documents.length} JSONs exportados em um único arquivo válido.`);}
  function selectTab(id){if(id!=='__all__'&&!getDoc(id))return;state.active=id;$('search').value='';render();}
  function render(){renderTabs();renderHeader();renderTree();$('docCount').textContent=state.documents.length;$('totalSize').textContent=bytes(state.documents.reduce((s,d)=>s+new Blob([d.raw]).size,0));$('exportAllTop').disabled=!state.documents.length;}
  function renderTabs(){const host=$('tabs');host.replaceChildren();const all=el('button','tab'+(state.active==='__all__'?' selected':''));all.type='button';all.setAttribute('role','tab');all.setAttribute('aria-selected',String(state.active==='__all__'));all.append(document.createTextNode('☷ '),el('span','filename','Todos'),el('span','count',String(state.documents.length)));all.addEventListener('click',()=>selectTab('__all__'));host.append(all);
    state.documents.forEach((d,i)=>{const b=el('button','tab'+(state.active===d.id?' selected':''));b.type='button';b.title=d.name;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(state.active===d.id));b.append(el('span','number-chip',String(i+1).padStart(2,'0')),el('span','filename',d.name));b.addEventListener('click',()=>selectTab(d.id));host.append(b);});
    host.querySelector('.selected')?.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  function renderHeader(){const many=state.active==='__all__',d=getDoc(state.active),i=state.documents.indexOf(d);$('viewTitle').textContent=many ? (state.documents.length?'Todos os JSONs':'Nenhum JSON carregado') : d.name;
    $('viewSubtitle').textContent=many?(state.documents.length?'Coleção incremental · cada JSON exibido abaixo do anterior · sem mesclar propriedades':'Selecione um ou vários arquivos JSON para começar.'):`Aba ${i+1} de ${state.documents.length} · arquivo independente · árvore colapsável`;
    $('search').disabled=!state.documents.length; $('expandTwo').disabled=!state.documents.length;$('collapseAll').disabled=!state.documents.length;$('exportCurrent').disabled=!d;$('removeCurrent').disabled=!d;$('moveUp').disabled=!d||i===0;$('moveDown').disabled=!d||i===state.documents.length-1;
    $('exportCurrent').textContent=d?'↓ Exportar aba':'↓ Exportar aba';$('searchArea').replaceChildren();
  }
  function renderTree(){const host=$('treeStage');host.replaceChildren();if(!state.documents.length){const box=el('div','empty');const inside=el('div');inside.innerHTML='<div class="empty-icon">{…}</div><h2>Seu espaço está vazio</h2><p>Importe <strong>cliente.json</strong>, outros perfis ou qualquer JSON válido. Novos arquivos criam novas abas, sem apagar os anteriores.</p>';const b=el('button','btn primary','＋ Escolher arquivos JSON');b.addEventListener('click',openFiles);inside.append(b);box.append(inside);host.append(box);return;}
    if(state.active==='__all__')state.documents.forEach((d,i)=>host.append(createDocCard(d,i)));
    else{const d=getDoc(state.active);host.append(buildTree(d));}
  }
  function createDocCard(d,i){const card=el('section','doc-card'+(d.visibleInAll?'':' closed'));const head=el('div','doc-heading');const titleBox=el('div');const toggle=el('button','doc-toggle');toggle.type='button';toggle.setAttribute('aria-expanded',String(d.visibleInAll));toggle.append(el('span','arrow','▾'),el('span','',`${i+1}. ${d.name}`));toggle.addEventListener('click',()=>{d.visibleInAll=!d.visibleInAll;card.classList.toggle('closed',!d.visibleInAll);toggle.setAttribute('aria-expanded',String(d.visibleInAll));if(d.visibleInAll&&!body.childNodes.length)body.append(buildTree(d));});titleBox.append(toggle,el('small','',`Raiz: ${describeType(d.data)} · arquivo independente`));head.append(titleBox);
    const right=el('div','small-actions');const open=el('button','btn small','Abrir aba');open.addEventListener('click',()=>selectTab(d.id));const exp=el('button','btn small','↓ Exportar');exp.addEventListener('click',()=>exportOne(d));right.append(open,exp);head.append(right);card.append(head);const body=el('div','doc-body');if(d.visibleInAll)body.append(buildTree(d));card.append(body);return card;
  }
  function describeType(v){return Array.isArray(v)?`array · ${v.length} itens` : v===null?'null':isContainer(v)?`objeto · ${Object.keys(v).length} propriedades`:typeof v;}
  function pathFor(parent,key){return parent+'/'+encodeURIComponent(String(key)).replace(/%/g,'%25');}
  function displayPrimitive(value){if(typeof value==='string')return {text:'"'+value+'"',cls:'string'};if(value===null)return{text:'null',cls:'null'};if(typeof value==='number')return{text:String(value),cls:'number'};if(typeof value==='boolean')return{text:String(value),cls:'boolean'};return{text:String(value),cls:'string'};}
  function buildTree(doc){const host=el('div','json-tree');host.dataset.docId=doc.id;host.append(createNode(doc,'$',doc.data,'$'));return host;}
  function createNode(doc,path,value,key){const isRoot=path==='$';if(!isContainer(value)){
      const row=el('div','primitive-row');row.dataset.path=path;row.append(el('span','key'+(isRoot?' root-label':''),fmtKey(key)),el('span','punct',':'));
      const info=displayPrimitive(value),text=info.text;const preview=text.length>550?text.slice(0,550)+'…':text;row.append(el('span','value '+info.cls+(text.length>550?' value-long':''),preview));
      if(text.length>550){const button=el('button','show-value','Ver completo');button.title='Abrir texto completo';button.addEventListener('click',()=>openDialog(path,text));row.append(button);}return row;
    }
    const details=el('details');details.dataset.path=path;details.dataset.key=String(key);const sum=el('summary');sum.append(el('span','key'+(isRoot?' root-label':''),fmtKey(key)),el('span','punct',':'),el('span','type-note',Array.isArray(value)?`[ ${value.length} itens ]`:`{ ${Object.keys(value).length} propriedades }`));details.append(sum);const child=el('div','children');details.append(child);
    const pairs=childrenOf(value);let loaded=0;
    const loadNext=(count=CHUNK_SIZE)=>{const stop=Math.min(pairs.length,loaded+count);const frag=document.createDocumentFragment();for(;loaded<stop;loaded++){const [childKey,childVal]=pairs[loaded];frag.append(createNode(doc,pathFor(path,childKey),childVal,childKey));}const oldMore=child.querySelector(':scope > .more-btn');oldMore?.remove();child.append(frag);
      if(loaded<pairs.length){const more=el('button','more-btn',`＋ Mostrar mais ${Math.min(CHUNK_SIZE,pairs.length-loaded)} de ${pairs.length-loaded} restantes`);more.type='button';more.addEventListener('click',()=>loadNext());child.append(more);}}
    details._loadNext=loadNext;details._loaded=()=>loaded;details._pairs=pairs;
    if(doc.expanded.has(path)){details.open=true;loadNext();}
    details.addEventListener('toggle',()=>{if(details.open){doc.expanded.add(path);if(details._loaded()===0)loadNext();}else doc.expanded.delete(path);});
    return details;
  }
  function allTreeElements(){return Array.from($('treeStage').querySelectorAll('.json-tree'));}
  function expandTwo(){for(const tree of allTreeElements()){
      const root=tree.querySelector(':scope > details');if(!root)continue;root.open=true;root._loadNext?.();for(const child of Array.from(root.querySelectorAll(':scope > .children > details'))){child.open=true;if(child._loaded?.()===0)child._loadNext();}
    }}
  function collapseVisible(){for(const tree of allTreeElements())for(const d of tree.querySelectorAll('details[open]'))d.open=false;}
  function moveDoc(direction){const d=getDoc(state.active);if(!d)return;const i=state.documents.indexOf(d),j=i+direction;if(j<0||j>=state.documents.length)return;[state.documents[i],state.documents[j]]=[state.documents[j],state.documents[i]];render();}
  function removeDoc(){const d=getDoc(state.active);if(!d)return;if(!confirm(`Remover a aba "${d.name}" do visualizador?\nO arquivo original no seu computador não será alterado.`))return;state.documents=state.documents.filter(x=>x.id!==d.id);state.active='__all__';render();notify('Aba removida. As demais foram preservadas.');}
  function openDialog(path,text){state.currentText=text;$('dialogTitle').textContent='Valor completo';$('dialogMeta').textContent=`Caminho: ${path} · ${text.length.toLocaleString('pt-BR')} caracteres`;$('dialogText').textContent=text;$('valueDialog').showModal();}
  function copyText(text){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text);const ta=el('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0;top:-9999px';document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok?Promise.resolve():Promise.reject(new Error('O navegador bloqueou a cópia.'));}
  function findHits(root,term,limit=90){const hits=[];const stack=[{value:root,path:[],depth:0}];let scanned=0;while(stack.length&&hits.length<limit&&scanned<170000){const node=stack.pop();scanned++;if(node.depth>70)continue;
      if(node.path.length){const key=String(node.path[node.path.length-1]);const primitive=!isContainer(node.value);const match=key.toLowerCase().includes(term)||(primitive&&String(node.value).slice(0,2400).toLowerCase().includes(term));if(match)hits.push({path:node.path,label:key,preview:primitive?String(node.value).slice(0,75):describeType(node.value)});}
      if(isContainer(node.value)){const entries=Object.entries(node.value);for(let i=entries.length-1;i>=0;i--){const [key,v]=entries[i];stack.push({value:v,path:node.path.concat(key),depth:node.depth+1});}}
    }return hits;}
  function findChildDetail(current,key){const p=pathFor(current.dataset.path,String(key));const selector=':scope > .children > details';const nodes=Array.from(current.querySelectorAll(selector));return nodes.find(n=>n.dataset.path===p);}
  function findChildLeaf(current,key){const p=pathFor(current.dataset.path,String(key));const rows=Array.from(current.querySelectorAll(':scope > .children > .primitive-row'));return rows.find(n=>n.dataset.path===p);}
  async function revealPath(docId,parts){selectTab(docId);let cur=$('treeStage').querySelector('.json-tree > details');if(!cur)return;cur.open=true;
    for(const key of parts){let item=findChildDetail(cur,key)||findChildLeaf(cur,key);let attempts=0;while(!item&&cur._loaded&&cur._loaded()<cur._pairs.length&&attempts++<400){cur._loadNext();item=findChildDetail(cur,key)||findChildLeaf(cur,key);}if(!item)break;
      if(item.tagName==='DETAILS'){item.open=true;cur=item;}else{cur=item;break;}
    }
    cur.scrollIntoView({behavior:'smooth',block:'center'});cur.classList.add('highlight');setTimeout(()=>cur.classList.remove('highlight'),2000);
  }
  function runSearch(){const q=$('search').value.trim().toLowerCase(),host=$('searchArea');host.replaceChildren();if(!q)return;if(q.length<2){host.append(el('p','search-summary','Digite pelo menos 2 caracteres para buscar.'));return;}
    const docs=state.active==='__all__'?state.documents:[getDoc(state.active)].filter(Boolean),hits=[];
    for(const d of docs){for(const hit of findHits(d.data,q,Math.max(1,90-hits.length)))hits.push({doc:d,...hit});if(hits.length>=90)break;}
    host.append(el('div','search-summary',`${hits.length}${hits.length>=90?'+' : ''} ocorrência(s) · busca em chaves e valores (prévia de até 2.400 caracteres por valor) · clique para abrir a posição.`));const wrap=el('div','search-results');for(const h of hits){const b=el('button','search-hit');b.title=`${h.doc.name}: ${h.path.join(' / ')}`;b.textContent=`${state.active==='__all__'?h.doc.name+' · ':''}${h.path.join(' / ')} — ${h.preview}`;b.addEventListener('click',()=>revealPath(h.doc.id,h.path));wrap.append(b);}host.append(wrap);
  }
  function openFiles(){$('fileInput').click();}
  $('fileInput').addEventListener('change',e=>importFiles(e.target.files));
  $('importTop').addEventListener('click',openFiles);$('addTab').addEventListener('click',openFiles);$('exportAllTop').addEventListener('click',exportAll);
  $('exportCurrent').addEventListener('click',()=>exportOne(getDoc(state.active)));$('removeCurrent').addEventListener('click',removeDoc);$('moveUp').addEventListener('click',()=>moveDoc(-1));$('moveDown').addEventListener('click',()=>moveDoc(1));$('expandTwo').addEventListener('click',expandTwo);$('collapseAll').addEventListener('click',collapseVisible);
  $('search').addEventListener('input',()=>{clearTimeout(state.searchTimer);state.searchTimer=setTimeout(runSearch,230)});
  $('closeDialog').addEventListener('click',()=>$('valueDialog').close());$('copyValue').addEventListener('click',()=>copyText(state.currentText).then(()=>notify('Valor copiado.')).catch(e=>notify(e.message,true)));
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='o'){e.preventDefault();openFiles();}});
  let dragDepth=0;document.addEventListener('dragenter',e=>{if(!e.dataTransfer?.types?.includes('Files'))return;e.preventDefault();dragDepth++;$('dropMask').classList.add('show')});document.addEventListener('dragover',e=>{if(e.dataTransfer?.types?.includes('Files'))e.preventDefault()});document.addEventListener('dragleave',e=>{if(!e.dataTransfer?.types?.includes('Files'))return;dragDepth=Math.max(0,dragDepth-1);if(!dragDepth)$('dropMask').classList.remove('show')});document.addEventListener('drop',e=>{e.preventDefault();dragDepth=0;$('dropMask').classList.remove('show');if(e.dataTransfer?.files?.length)importFiles(e.dataTransfer.files)});
  async function loadProjectFiles(){
    const directory=new URL('../jsons/',location.href);
    let names=[];
    try{
      const listing=await fetch(directory,{cache:'no-store'});
      if(listing.ok){const doc=new DOMParser().parseFromString(await listing.text(),'text/html');
        for(const link of doc.querySelectorAll('a[href]')){let url;try{url=new URL(link.getAttribute('href'),directory)}catch{continue}
          if(url.origin!==directory.origin||!url.pathname.startsWith(directory.pathname))continue;
          let name;try{name=decodeURIComponent(url.pathname.slice(directory.pathname.length))}catch{continue}
          if(!name.includes('/')&&/\.json$/i.test(name)&&!names.includes(name))names.push(name);
        }
      }
    }catch{}
    if(!names.length){try{const response=await fetch('../arquivos.json',{cache:'no-store'});if(!response.ok)throw new Error('Catálogo indisponível');const catalog=await response.json();names=(catalog.jsons||[]).filter(n=>typeof n==='string'&&!/[\\/]/.test(n)&&/\.json$/i.test(n));}catch(e){notify('Não foi possível listar os JSONs. Use Importar JSON ou abra pelo servidor local.',true);return;}}
    names.sort((a,b)=>a.localeCompare(b,'pt-BR',{numeric:true}));
    if(!names.length){notify('Nenhum JSON encontrado na pasta jsons.');return;}
    $('viewSubtitle').textContent='Carregando arquivos da pasta jsons…';
    const errors=[];
    for(const name of names){try{const response=await fetch(new URL(encodeURIComponent(name),directory),{cache:'no-store'});if(!response.ok)throw new Error('HTTP '+response.status);const raw=await response.text();addDoc(name,JSON.parse(raw),raw);}catch(error){errors.push(name+': '+error.message);}}
    render();
    if(errors.length)notify('Não foi possível carregar: '+errors.join('; '),true);
    else notify(names.length+' JSON(s) carregados da pasta jsons.');
  }
  render();
  loadProjectFiles();
})();
