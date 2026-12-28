import {createHomeController} from './controller.js';
import {createMenuController} from './menu.js';
const response=await fetch('./documento.json');
if(!response.ok)throw Error('Documento da proposta indisponível');
const {components,fixtures,filters,routes}=await response.json();
const app=document.querySelector('#app'), status=document.querySelector('#proposal-status');
function fragment(markup){const t=document.createElement('template');t.innerHTML=markup.trim();return t.content;}
app.append(fragment(components.layout_base));
const slot=(root,name)=>root.querySelector('[data-slot="'+name+'"]');
function insert(root,name,id){slot(root,name).append(fragment(components[id]));}
insert(app,'header','header');insert(app,'menu','menu_drawer');insert(app,'title','title_header');insert(slot(app,'header'),'brand','brand');
const main=slot(app,'main');
for(const id of ['ref_client_home_intro','ref_client_home_filters','ref_client_home_results'])main.append(fragment(components[id]));
insert(main,'map','ref_location_map');insert(main,'remote','ref_remote_status');
app.querySelector('[data-bind="area"]').textContent='Cliente';
app.querySelector('[data-bind="title"]').textContent='Início';
app.querySelector('[data-bind="heading"]').textContent='Encontre profissionais perto de você';
const typeSlot=slot(app,'types');
for(const type of filters.types){const b=document.createElement('button');b.type='button';b.className='pill';b.textContent=type;b.dataset.action='choose-type';b.dataset.value=type;typeSlot.append(b);}
const select=app.querySelector('[data-action="choose-area"]');select.add(new Option('Todas as áreas',''));
for(const area of filters.legalAreas)select.add(new Option(area,area));
const map=app.querySelector('.map');
map.hidden=false;
map.setAttribute('aria-label','Mapa ilustrativo com dados fictícios');
map.innerHTML='<span class="map-caption">Mapa ilustrativo</span><span class="map-center" aria-hidden="true"></span><div class="map-markers"></div>';
app.querySelector('.map-error').hidden=true;
app.querySelector('.map-simulated').hidden=!fixtures.location?.simulated;
// O mapa é independente do front: usa Leaflet/OSM e conserva uma alternativa local.
let mapInstance=null, mapLayers=[], latestMapState=null, lastMapBounds='';
async function startMap(){
 const error=app.querySelector('.map-error'); error.hidden=true;
 try{
  await Promise.all([
   document.querySelector('link[data-leaflet-loaded]')?Promise.resolve():new Promise((resolve,reject)=>{const link=document.createElement('link');link.rel='stylesheet';link.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';link.onload=()=>{link.dataset.leafletLoaded='true';resolve();};link.onerror=()=>{link.remove();reject();};document.head.append(link);}),
   window.L?Promise.resolve():new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.onload=resolve;script.onerror=()=>{script.remove();reject();};document.head.append(script);})
  ]);
  if(!window.L)throw new Error('Leaflet indisponível');
  const canvas=document.createElement('div');canvas.className='leaflet-preview';canvas.style.cssText='position:absolute;inset:0;z-index:2';map.append(canvas);
  mapInstance=window.L.map(canvas).setView([fixtures.location.lat,fixtures.location.lon],11);
  const fallback=[...map.children].filter(child=>child!==canvas);
  fallback.forEach(child=>child.hidden=true);map.setAttribute('aria-label','Mapa de localização');
  const tiles=window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(mapInstance);
  tiles.on('tileerror',()=>{canvas.hidden=true;fallback.forEach(child=>child.hidden=false);map.setAttribute('aria-label','Mapa ilustrativo com dados fictícios');error.hidden=false;});
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>mapInstance?.invalidateSize()).observe(canvas);
  if(latestMapState)updateMap(latestMapState);
 }catch(e){error.hidden=false;}
}
function updateMap(state){
 latestMapState=state;if(!mapInstance)return;
 for(const layer of mapLayers)layer.remove();mapLayers=[];
 const L=window.L, center=[fixtures.location.lat,fixtures.location.lon];
 mapLayers.push(L.marker(center).addTo(mapInstance));
 const circle=L.circle(center,{radius:state.filter.radius*1000}).addTo(mapInstance);mapLayers.push(circle);
 for(const person of state.professionals||[]){if(!person.mapPoint)continue;
  const marker=L.marker([person.mapPoint.lat,person.mapPoint.lon]).addTo(mapInstance);
  const label=document.createElement('span');label.textContent=person.displayName||person.name;marker.bindPopup(label);
  marker.on('click',()=>controller.action('select-marker',person.id));
  if(state.selected===person.id)marker.openPopup();mapLayers.push(marker);
 }
 const bounds=JSON.stringify([state.filter.radius,(state.professionals||[]).map(p=>p.id)]);
 if(bounds!==lastMapBounds){lastMapBounds=bounds;mapInstance.fitBounds(circle.getBounds(),{padding:[20,20],maxZoom:14});}
 mapInstance.invalidateSize();
}
function navigate(route,name){status.textContent='Destino não montado: '+name+' ('+route+').';}
function update(state){
 app.querySelector('[data-bind="draftRadius"]').textContent=state.radiusLabel;
 app.querySelector('[data-action="radius-slider"]').value=state.slider;
 const exact=app.querySelector('[data-action="radius-exact"]');if(document.activeElement!==exact)exact.value=state.radiusLabel;
 app.querySelector('[data-action="online"]').checked=state.draft.online;
 for(const b of typeSlot.children)b.setAttribute('aria-pressed',String(b.dataset.value===state.draft.type));
 select.value=state.area;app.querySelector('[data-action="add-area"]').disabled=!state.area;
 const chips=slot(app,'areas');chips.replaceChildren();
 if(!state.draft.areas.length){const b=document.createElement('button');b.type='button';b.className='chip';b.textContent='Todas as áreas';b.disabled=true;chips.append(b);}
 for(const area of state.draft.areas){const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=area+' ×';b.setAttribute('aria-label','Remover '+area);b.dataset.action='remove-area';b.dataset.value=area;chips.append(b);}
 app.querySelector('[data-bind="count"]').textContent=String(state.count);
 app.querySelector('.loading').hidden=!state.loading;
 app.querySelector('.remote-error').hidden=!state.error;
 app.querySelector('[data-bind="error"]').textContent=state.error;
 const people=state.professionals??[];
 updateMap(state);
 const markers=map.querySelector('.map-markers');
 markers.replaceChildren();
 const center=fixtures.location;
 const points=people.filter(person=>person.mapPoint);
 const scale=Math.max(0.06,...points.map(person=>Math.max(Math.abs(person.mapPoint.lat-center.lat),Math.abs(person.mapPoint.lon-center.lon))));
 for(const person of points){
  const marker=document.createElement('button');
  marker.type='button';marker.className='marker';marker.dataset.action='select-marker';marker.dataset.value=person.id;
  marker.textContent=person.name.split(' ').map(word=>word[0]).slice(0,2).join('');
  marker.style.left=(50+(person.mapPoint.lon-center.lon)*37/scale)+'%';
  marker.style.top=(50-(person.mapPoint.lat-center.lat)*37/scale)+'%';
  marker.setAttribute('aria-label','Selecionar '+person.name+' no mapa');
  marker.setAttribute('aria-pressed',String(state.selected===person.id));
  markers.append(marker);
 }
 app.querySelector('.summary').hidden=!people.length;
 app.querySelector('[data-bind="summary"]').textContent='Profissionais dentro de '+state.filter.radius+' km, por proximidade.';
 app.querySelector('.empty').hidden=state.loading||Boolean(state.error)||people.length>0;
 app.querySelector('[data-bind="emptyMessage"]').textContent=state.emptyMessage;
 const cards=slot(app,'profiles');cards.replaceChildren();
 for(const person of people){const w=document.createElement('div');w.append(fragment(components.ref_professional_card));const c=w.firstElementChild;
 c.querySelector('[data-bind="initials"]').textContent=person.name.split(' ').map(v=>v[0]).slice(0,2).join('');
 c.querySelector('[data-bind="displayName"]').textContent=person.displayName||person.name;
 c.querySelector('[data-bind="description"]').textContent='OAB/ '+person.oab+' · '+person.areas.join(' · ')+' · '+person.distanceKm.toLocaleString('pt-BR',{minimumFractionDigits:1})+' km';
 const onlineLabel=c.querySelector('[data-bind="onlineLabel"]');onlineLabel.textContent=person.online?'ONLINE':'OFFLINE';onlineLabel.dataset.online=String(person.online);
 const link=c.querySelector('[data-action="open-profile"]');
 link.setAttribute('aria-label','Ver perfil de '+(person.displayName||person.name));
 link.href='/cliente/profissional?id='+encodeURIComponent(person.id);
 for(const el of c.querySelectorAll('[data-action]'))el.dataset.value=person.id;
 c.setAttribute('aria-current',String(state.selected===person.id));cards.append(c);}
 const applied=slot(app,'applied');applied.replaceChildren();
 for(const value of ['Raio: '+state.filter.radius.toLocaleString('pt-BR')+' km',state.filter.type==='Todos'?'Todos os atendimentos':state.filter.type,...state.filter.areas,...(state.filter.online?['Somente online']:[])]){const badge=document.createElement('span');badge.textContent=value;applied.append(badge);}
}
const controller=createHomeController({view:{update,navigate},fixtures,initialFilter:filters.initial,maxRadius:filters.maxRadius});
const layer=app.querySelector('.menu-layer');
app.querySelector('[data-bind="userName"]').textContent=fixtures.context.userName;
app.querySelector('[data-bind="initials"]').textContent='CS';
const menuLinks=slot(app,'links');
const customerRefs=['client_home','ref_cliente_localizacao','ref_cliente_solicitacoes','ref_cliente_contatos','ref_conta_perfil','ref_planos','ref_conta_configuracoes','ref_conta_suporte'];
const footer=slot(app,'logout');
for(const [label,value] of [['Sair','false'],['Sair de todos os dispositivos','true']]){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.action='request-logout';b.dataset.value=value;footer.append(b);
}
const confirm=document.createElement('div');confirm.hidden=true;
confirm.innerHTML='<p>Confirmar saída simulada?</p><button type="button" data-action="confirm-logout">Confirmar</button><button type="button" data-action="cancel-logout">Voltar</button>';
footer.append(confirm);
const menu=createMenuController({view:{navigate,update:state=>{
 layer.hidden=!state.open;
 app.querySelector('[data-action="toggle-menu"]').setAttribute('aria-expanded',String(state.open));
 confirm.hidden=state.pending===null;
 menuLinks.replaceChildren();
 for(const route of routes.filter(r=>customerRefs.includes(r.ref))){
  const a=document.createElement('a');a.href=route.route;a.className='menu-link';a.textContent=route.labels?.[0]||route.name;
  a.dataset.action='navigate';a.dataset.value=route.ref;menuLinks.append(a);
 }
}},context:fixtures.context,menuGroups:{Cliente:[],Advogado:[],Estudante:[]},destinations:routes});
menu.update();
document.addEventListener('keydown',event=>{if(event.key==='Escape')menu.escape();});
app.querySelector('[data-destination]').addEventListener('click',e=>{e.preventDefault();navigate('/conta/notificacoes','Notificações');});
app.addEventListener('click',e=>{const el=e.target.closest('[data-action]');if(!el)return;const action=el.dataset.action;if(['choose-area','radius-slider','radius-exact','online'].includes(action))return;e.preventDefault();
 if(['toggle-menu','close-menu','request-logout','confirm-logout','cancel-logout','navigate'].includes(action))
  menu.action(action,action==='request-logout'?el.dataset.value==='true':el.dataset.value);
 else if(action==='retry-map'){if(mapInstance){mapInstance.remove();mapInstance=null;map.querySelector('.leaflet-preview')?.remove();lastMapBounds='';}startMap();}
 else controller.action(action,el.dataset.value);});
app.addEventListener('change',e=>{const el=e.target;if(['choose-area','online'].includes(el.dataset.action))controller.action(el.dataset.action,el.type==='checkbox'?el.checked:el.value);});
app.addEventListener('input',e=>{const el=e.target;if(['radius-slider','radius-exact'].includes(el.dataset.action))controller.action(el.dataset.action,el.value);});
startMap();
const scenario=new URLSearchParams(location.search).get('scenario')||'populated';
await controller.load(['loading','error','empty'].includes(scenario)?scenario:'normal');
if(scenario==='editing'||scenario==='applied'){
 controller.action('choose-type','Consultoria');
 if(scenario==='applied')await controller.action('apply');
}
if(scenario==='selected'&&fixtures.professionals.length)controller.action('select-professional',fixtures.professionals[0].id);
if(scenario==='menu'||scenario==='exit')menu.action('toggle-menu');
if(scenario==='exit')menu.action('request-logout',false);
