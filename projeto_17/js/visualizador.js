/* Interface do catálogo — nenhuma definição de tela é codificada neste arquivo. */
(function(){
 'use strict';
 const $=id=>document.getElementById(id);
 const root=new URL('./',location.href);
 const documents=new Map();
 const state={documentKey:'',model:null,screen:'',stateId:'',journey:'',path:'',search:'',occurrence:'',width:390,height:844,fit:'width',local:{},data:{},context:{},onlineMaps:true,loading:false,result:null};
 let loadSerial=0,renderSerial=0,currentOccurrences=[],frameControls=null;
 const option=(value,label)=>{const o=document.createElement('option');o.value=value;o.textContent=label;return o};
 const setOptions=(id,items,selected)=>{const e=$(id);e.replaceChildren(...items.map(x=>option(x[0],x[1])));if(selected!==undefined)e.value=String(selected);return e};
 const status=text=>$('status').textContent=text;
 const title=id=>state.model?.meta?.[id]?.title||state.model?.screens[id]?.identity?.name||id;
 const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
 const mobile=()=>window.innerWidth<=640;
 if(mobile())document.body.classList.add('sidebar-closed');
 function sidebar(open){document.body.classList.toggle('sidebar-closed',!open);$('toggle-sidebar').setAttribute('aria-expanded',String(open))}
 $('toggle-sidebar').onclick=()=>sidebar(document.body.classList.contains('sidebar-closed'));
 $('choose-files').onclick=()=> $('files').click();
 $('empty-open').onclick=()=> $('files').click();
 $('choose-folder').onclick=()=> $('folder').click();
 function empty(message){
  $('empty').hidden=false;$('viewport').hidden=true;$('preview').srcdoc='';
  $('empty-text').textContent=message;
 }
 function docOptions(){
  const opts=[['','Selecione um MD'],...Array.from(documents,([key,d])=>[key,d.label])];
  setOptions('document-select',opts,state.documentKey);
 }
 function fileAdd(files){
  let first='';
  for(const f of Array.from(files||[])){
   if(!/\.(?:md|markdown)$/i.test(f.name))continue;
   const name=f.webkitRelativePath||f.name,key='file:'+name;
   documents.set(key,{label:name,file:f,type:'file'});
   if(!first)first=key;
  }
  docOptions();
  if(first)loadDocument(documents.has(state.documentKey)&&state.documentKey.startsWith('file:')?state.documentKey:first);
  else status('Nenhum arquivo Markdown encontrado na seleção.');
 }
 $('files').onchange=e=>{fileAdd(e.target.files);e.target.value=''};
 $('folder').onchange=e=>{fileAdd(e.target.files);e.target.value=''};
 $('document-select').onchange=e=>loadDocument(e.target.value);
 async function listFolder(){
  if(!['http:','https:'].includes(location.protocol))return [];
  // Optional local server supports explicit recursive enumeration.
  try{
   const r=await fetch(new URL('api/markdown',root),{cache:'no-store'});
   if(r.ok&&r.headers.get('content-type')?.includes('application/json')){
    const data=await r.json();
    if(Array.isArray(data.files))return data.files.map(f=>({label:f.name,url:new URL(f.path,root).href}));
   }
  }catch(_){}
  // Python http.server and static hosts with directory listings.
  try{
   const r=await fetch(new URL('markdown/',root),{cache:'no-store'});
   if(r.ok){
    const html=new DOMParser().parseFromString(await r.text(),'text/html');
    const matches=[];
    for(const a of html.querySelectorAll('a[href]')){
     const url=new URL(a.getAttribute('href'),r.url);
     if(url.origin!==root.origin||!url.pathname.startsWith(new URL('markdown/',root).pathname)||!/\.(?:md|markdown)$/i.test(url.pathname))continue;
     matches.push({label:decodeURIComponent(url.pathname.split('/').pop()),url:url.href});
    }
    if(matches.length)return matches;
   }
  }catch(_){}
  // Static hosts without directory listing can use a plain list of filenames.
  try{
   const r=await fetch(new URL('markdown/catalogo.json',root),{cache:'no-store'});
   if(r.ok){const j=await r.json();return (Array.isArray(j)?j:j.files||[]).filter(f=>typeof f==='string'&&/\.(?:md|markdown)$/i.test(f)&&!f.includes('..')&&!/[:\\]/.test(f)).map(f=>({label:f,url:new URL('markdown/'+f.split('/').map(encodeURIComponent).join('/'),root).href}));}
  }catch(_){}
  return [];
 }
 async function refreshDocuments(initial=false){
  status('Procurando documentos Markdown…');
  if(!['http:','https:'].includes(location.protocol)){
   docOptions();
   if(state.documentKey&&documents.has(state.documentKey)){await loadDocument(state.documentKey);status('Documento relido. Para carregar uma edição do arquivo, selecione-o novamente.')}
   else {empty('No modo arquivo, o navegador exige que você escolha os MDs. Clique em Adicionar MDs ou Abrir pasta.');status('Abra os MDs diretamente ou execute o servidor local.')}
   return;
  }
  const files=await listFolder();
  for(const [k,d] of documents)if(d.type==='folder')documents.delete(k);
  for(const d of files)documents.set('url:'+d.url,{...d,type:'folder'});
  docOptions();
  let key=documents.has(state.documentKey)?state.documentKey:'';
  if(!key&&files.length)key='url:'+files[0].url;
  if(key)await loadDocument(key);
  else {empty('Não encontrei MDs na pasta markdown. Adicione arquivos à pasta e clique em Atualizar, ou use Adicionar MDs.');status('Nenhum documento na pasta.')}
 }
 $('refresh-docs').onclick=()=>refreshDocuments();
 async function loadDocument(key){
  const serial=++loadSerial;state.documentKey=key;
  state.model=null;state.screen='';state.stateId='';state.journey='';state.path='';state.search='';state.occurrence='';state.local={};state.data={};state.context={};
  $('screen-search').value='';docOptions();syncAll();
  if(!key||!documents.has(key)){empty('Escolha um arquivo MD para visualizar suas telas.');status('Nenhum documento aberto.');return;}
  const d=documents.get(key);
  empty('Lendo '+d.label+'…');status('Carregando documento…');
  try{
   let contents;
   if(d.type==='file')contents=await d.file.text();
   else {const response=await fetch(d.url,{cache:'no-store'});if(!response.ok)throw Error('HTTP '+response.status);contents=await response.text();}
   if(serial!==loadSerial)return;
   const model=LeitorMDV5.parse(contents);
   if(serial!==loadSerial)return;
   state.model=model;state.screen=model.screenIds[0]||'';
   if(!state.screen){syncAll();empty('Este Markdown não possui registros de tela compatíveis com o Contrato V5.');status('Documento aberto · 0 telas.');return;}
   state.stateId=String(model.screens[state.screen].states[0].id);
   syncAll();render();
  }catch(e){if(serial!==loadSerial)return;syncAll();empty('Não foi possível abrir este MD. '+e.message);status('Falha ao interpretar '+d.label+'.');}
 }
 function activeJourney(){return state.model?.journeys.find(j=>String(j.id)===state.journey)}
 function activePaths(){const j=activeJourney();return j?(j.paths||[]).filter(p=>!state.path||String(p.id)===state.path):[]}
 function pageIds(){
  if(!state.model)return [];
  let ids=state.model.screenIds;
  const j=activeJourney();
  if(j)ids=[...new Set(activePaths().flatMap(p=>(p.steps||[]).map(s=>s.pageRef)))].filter(id=>state.model.screens[id]);
  if(state.search)ids=ids.filter(id=>norm(title(id)+' '+id).includes(norm(state.search)));
  return ids;
 }
 function groupName(id){
  const p=state.model.screens[id];const cat=state.model.catalog.pages?.find(x=>x.id===id);
  return cat?.grupo||({common:'Compartilhadas',client:'Cliente',lawyer:'Advogado',office:'Escritório',student:'Estudante'})[p.classification?.profileRef]||p.classification?.profileRef||'Telas';
 }
 function syncAll(){
  const model=state.model;
  setOptions('journey-select',[['','Todas as jornadas'],...(model?.journeys||[]).map(j=>[j.id,j.id+' · '+(j.title||'')])],state.journey);
  const j=activeJourney();
  $('path-select').hidden=$('path-label').hidden=!j;
  setOptions('path-select',[['','Todos os roteiros'],...(j?.paths||[]).map(p=>[p.id,p.title||p.id])],state.path);
  $('doc-info').textContent=model?model.screenIds.length+' telas · '+Object.values(model.screens).reduce((n,p)=>n+p.states.length,0)+' estados · '+Object.keys(model.components).length+' componentes':'Nenhum documento aberto';
  syncScreens();
 }
 function syncScreens(){
  const ids=pageIds(),m=state.model;
  $('screen-count').textContent=ids.length;
  const list=document.createDocumentFragment();let last=null;
  for(const id of ids){
   const group=state.journey?'':groupName(id);
   if(group&&group!==last){const h=document.createElement('div');h.className='screen-group';h.textContent=group;list.append(h);last=group;}
   const b=document.createElement('button');b.type='button';b.className='screen-item';b.setAttribute('aria-current',String(id===state.screen));b.textContent=title(id);
   const sub=document.createElement('small');sub.textContent=id+' · '+m.screens[id].states.length+(m.screens[id].states.length===1?' estado':' estados');b.append(sub);
   b.onclick=()=>{selectScreen(id);if(mobile())sidebar(false)};list.append(b);
  }
  $('screen-list').replaceChildren(list);
  const e=setOptions('screen-select',ids.map(id=>[id,title(id)]),state.screen);e.disabled=!ids.length;
  const p=ids.indexOf(state.screen);
  $('previous').disabled=p<=0;$('next').disabled=p<0||p>=ids.length-1;
  $('screen-position').textContent=p<0?'—':(p+1)+' / '+ids.length;
  const screen=state.model?.screens[state.screen];
  $('screen-title').textContent=screen?title(state.screen):'Selecione um documento';
  $('screen-id').textContent=screen?state.screen:'';
  const states=setOptions('state-select',(screen?.states||[]).map(s=>[s.id,s.name||String(s.id)]),state.stateId);states.disabled=!screen;
  syncContexts();
 }
 function syncContexts(){
  const current=state.screen&&state.model?.screens[state.screen];currentOccurrences=[];
  if(current){
   const available=activeJourney()?[activeJourney()]:state.model.journeys;
   for(const j of available)for(const p of j.paths||[]){
    if(state.path&&activeJourney()&&String(p.id)!==state.path)continue;
    for(const step of p.steps||[])if(step.pageRef===state.screen&&String(step.stateRef)===String(state.stateId))currentOccurrences.push({j,p,step});
   }
  }
  if(state.occurrence!==''&&!currentOccurrences[Number(state.occurrence)])state.occurrence='';
  const e=setOptions('context-select',[['','Contexto de referência'],...currentOccurrences.map((o,i)=>[String(i),o.j.id+' · '+o.p.title+' · '+(o.step.title||o.step.id)])],state.occurrence);e.disabled=!currentOccurrences.length;
 }
 function selectScreen(id){
  if(!state.model?.screens[id])return;
  if(!pageIds().includes(id)){state.journey='';state.path='';state.search='';$('screen-search').value='';}
  state.screen=id;const valid=state.model.screens[id].states;const preferred=activePaths().flatMap(p=>p.steps||[]).find(s=>s.pageRef===id&&valid.some(x=>String(x.id)===String(s.stateRef)));state.stateId=String(preferred?preferred.stateRef:valid[0].id);state.occurrence='';state.local={};state.data={};state.context={};syncAll();render();
 }
 function changeFilter(){
  const ids=pageIds();
  if(ids.length&&!ids.includes(state.screen))selectScreen(ids[0]);
  else if(!ids.length){state.screen='';syncAll();empty('Nenhuma tela corresponde aos filtros.');status('0 telas no filtro atual.')}
  else{syncAll();render();}
 }
 $('screen-search').oninput=e=>{state.search=e.target.value;changeFilter()};
 $('journey-select').onchange=e=>{state.journey=e.target.value;state.path='';state.occurrence='';changeFilter()};
 $('path-select').onchange=e=>{state.path=e.target.value;state.occurrence='';changeFilter()};
 $('screen-select').onchange=e=>selectScreen(e.target.value);
 $('state-select').onchange=e=>{state.stateId=e.target.value;state.occurrence='';state.local={};state.data={};state.context={};syncContexts();render()};
 $('context-select').onchange=e=>{state.occurrence=e.target.value;state.local={};state.data={};state.context={};render()};
 $('previous').onclick=()=>{const a=pageIds(),i=a.indexOf(state.screen);if(i>0)selectScreen(a[i-1])};
 $('next').onclick=()=>{const a=pageIds(),i=a.indexOf(state.screen);if(i>=0&&i+1<a.length)selectScreen(a[i+1])};
 function viewportSize(){
  const stage=$('stage'),frame=$('preview'),viewport=$('viewport');
  const availableW=Math.max(1,stage.clientWidth-(mobile()?12:28)),availableH=Math.max(1,stage.clientHeight-(mobile()?12:28));
  let scale=state.fit==='actual'?1:state.fit==='contain'?Math.min(1,availableW/state.width,availableH/state.height):Math.min(1,availableW/state.width);
  frame.style.width=state.width+'px';frame.style.height=state.height+'px';frame.style.transform='scale('+scale+')';
  viewport.style.width=Math.ceil(state.width*scale)+'px';viewport.style.height=Math.ceil(state.height*scale)+'px';
  $('viewport-size').textContent=state.width+' × '+state.height+' px · '+Math.round(scale*100)+'%';
 }
 $('format').onchange=e=>{if(e.target.value!=='custom'){[state.width,state.height]=e.target.value.split(',').map(Number);$('width').value=state.width;$('height').value=state.height;render()}};
 for(const [id,min,max] of [['width',240,3840],['height',240,2160]])$(id).onchange=e=>{const n=Number(e.target.value);if(Number.isFinite(n))state[id]=Math.min(max,Math.max(min,Math.round(n)));e.target.value=state[id];$('format').value='custom';render()};
 $('fit').onchange=e=>{state.fit=e.target.value;viewportSize()};
 $('online-map').onchange=e=>{state.onlineMaps=e.target.checked;render()};
 if(typeof ResizeObserver==='function')new ResizeObserver(viewportSize).observe($('stage'));else window.addEventListener('resize',viewportSize);
 $('fullscreen').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else throw Error('Tela cheia indisponível');}
  catch(_){status('Tela cheia não disponível neste navegador.')}
 };
 $('exit-fullscreen').onclick=async()=>{if(document.fullscreenElement&&document.exitFullscreen)await document.exitFullscreen()};
 document.addEventListener('fullscreenchange',()=>{document.body.classList.toggle('fullscreen-mode',!!document.fullscreenElement);$('exit-fullscreen').hidden=!document.fullscreenElement;viewportSize()});
 function render(){
  if(!state.model||!state.screen)return;
  const serial=++renderSerial,screen=state.model.screens[state.screen];
  const step=currentOccurrences[state.occurrence===''?0:Number(state.occurrence)]?.step;
  try{
   state.result=MotorVisualV5.renderScreen(state.model,state.screen,state.stateId,{width:state.width,step,local:state.local,data:state.data,context:state.context,onlineMaps:state.onlineMaps});
   $('empty').hidden=true;$('viewport').hidden=false;
   $('online-map').disabled=!state.result.map;
   viewportSize();
   const frame=$('preview');
   frame.setAttribute('sandbox',state.onlineMaps&&state.result.map?'allow-same-origin allow-scripts':'allow-same-origin');
   const mapEntries=state.result.maps;
   frame.onload=()=>{if(serial===renderSerial){wireFrame(frame);if(state.onlineMaps&&mapEntries.length)MapaVisualV5.mount(frame.contentDocument,mapEntries);const main=frame.contentDocument?.querySelector('[data-node-ref="main_region"]');if(main){main.style.overflowAnchor='none';main.scrollTop=0}}};
   frame.srcdoc=MotorVisualV5.documentHtml(state.result,new URL('css/tela.css',root).href,state.onlineMaps,$('preview-css-inline')?.textContent);
   status(title(state.screen)+' · '+(screen.states.find(s=>String(s.id)===state.stateId)?.name||'Estado')+(state.result.warnings.length?' · '+state.result.warnings.length+' aviso(s) de referência':''));
  }catch(e){empty('Não foi possível compor a tela: '+e.message);status('Erro de renderização.');}
 }
 function wireFrame(frame){
  const doc=frame.contentDocument;if(!doc)return;
  doc.addEventListener('submit',e=>e.preventDefault());
  // Os controles do mapa demonstrativo usam os mesmos registros dos cartões.
  const lookup=ref=>typeof ref==='string'?[...doc.querySelectorAll('[data-node-ref]')].find(n=>n.dataset.nodeRef===ref):null;
  for(const entry of state.result?.maps||[]){
   const c=entry.controls||{},radius=lookup(c.radiusRef),area=lookup(c.areaRef),apply=lookup(c.applyRef),clear=lookup(c.clearRef);
   if(!radius||!Array.isArray(entry.markers))continue;
   const host=lookup(entry.ref),fallbackPins=host?[...host.querySelectorAll('button')].filter(button=>!button.closest('.md-map-content')):[];
   const defaultKm=Number(c.defaultRadiusKm)||10,all=String(c.allAreasValue||'todas');
   const normalize=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/-/g,' ').trim();
   function update(reset=false){
    if(reset){radius.value=String(defaultKm);if(area)area.value=all;}
    const km=Number(radius.value)>0?Number(radius.value):defaultKm,wanted=area?.value||all;
    state.data[c.radiusRef]=String(km);if(c.areaRef&&area)state.data[c.areaRef]=wanted;
    let count=0;
    for(const [index,point] of entry.markers.entries()){
     const card=lookup(point.cardRef);if(!card)continue;
     const matches=Number.isFinite(point.distanceKm)&&point.distanceKm<=km&&(normalize(wanted)===normalize(all)||point.areas?.some(value=>normalize(value)===normalize(wanted)));
     card.hidden=!matches;card.dataset.previewFilterHidden=matches?'false':'true';if(matches)count++;
     if(fallbackPins.length===entry.markers.length)fallbackPins[index].hidden=!matches;
    }
    const counter=lookup(c.countRef),applied=lookup(c.appliedRadiusRef),summary=lookup(c.summaryRef);
    if(counter)counter.textContent=String(count);
    if(applied)applied.textContent=`Raio: ${km} km`;
    if(summary)summary.textContent=`Profissionais dentro de ${km} km, por proximidade.`;
   }
   radius.addEventListener('change',()=>update());apply?.addEventListener('click',()=>update());clear?.addEventListener('click',()=>update(true));
   update();
  }
  // Only presentation-local transitions, no API calls, business mutations or external actions.
  doc.querySelectorAll('[data-section-target]').forEach(button=>{
   const id=button.getAttribute('data-section-target');
   const target=[...doc.querySelectorAll('[data-node-ref]')].find(n=>n.dataset.nodeRef===id);
   if(target)target.hidden=button.getAttribute('aria-expanded')==='false';
  });
  doc.addEventListener('click',e=>{
   const node=e.target.closest('[data-action],[data-section-target],button,a');
   if(!node)return;
   if(node.matches('a')){e.preventDefault();if(node.closest('.leaflet-control-attribution')&&/^https:\/\/(www\.)?(openstreetmap\.org\/copyright|leafletjs\.com\/?)$/.test(node.href))window.open(node.href,'_blank','noopener,noreferrer');}
   if(node.disabled||node.getAttribute('aria-disabled')==='true')return;
   const targetId=node.getAttribute('data-section-target');
   if(targetId){
    const target=[...doc.querySelectorAll('[data-node-ref]')].find(n=>n.dataset.nodeRef===targetId);
    if(target){const open=node.getAttribute('aria-expanded')!=='true';node.setAttribute('aria-expanded',String(open));target.hidden=!open;return;}
   }
   let action=null;try{action=JSON.parse(node.dataset.action||'null')}catch(_){}
   if(action?.kind==='menu'){state.local.menuOpen=Boolean(action.open);render();return;}
   if(action?.kind==='navigate'&&state.model?.screens[action.pageRef]){selectScreen(action.pageRef);return;}
   if(action&&action.kind!=='menu')status('Prévia visual: operação de negócio não executada.');
   // Existing declarative local set of UI state only (never run supplied scripts).
   const p=state.model.screens[state.screen],ref=node.dataset.nodeRef;
   const actions=(p.interactions||[]).filter(x=>x.origin?.nodeRef===ref&&x.origin?.event==='click'&&!(x.conditions||[]).length);
   let changed=false;
   for(const it of actions)for(const a of it.actions||[])if(a.type==='set'&&typeof a.targetRef==='string'&&/^local\.[a-zA-Z0-9_]+$/.test(a.targetRef)){
    const key=a.targetRef.slice(6);
    if(['__proto__','constructor','prototype'].includes(key))continue;
    if(typeof a.value==='boolean'||typeof a.value==='string'||typeof a.value==='number'||a.value===null){state.local[key]=a.value;changed=true;}
   }
   if(changed)render();
  });
 }
 // All execution starts from the selected file; there is no built-in project snapshot.
 syncAll();refreshDocuments(true);
})();
