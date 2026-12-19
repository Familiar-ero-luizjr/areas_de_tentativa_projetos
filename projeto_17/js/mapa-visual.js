/* Adaptador genérico de mapa HTML; não conhece telas, perfis, IDs ou serviços do projeto.
 * Todos os pontos, referências e apresentação são propriedades do componente no MD.
 * Leaflet 1.9.4 é a versão observada no protótipo, com SRI conforme guia oficial.
 */
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.MapaVisualV5=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const JS='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',CSS='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
 const JS_SRI='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=',CSS_SRI='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
 const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/-/g,' ').trim();
 const txt=(v,d='')=>typeof v==='string'?v:d;
 const num=(v,d,min=0,max=10000)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):d;
 const color=(v,d)=>typeof v==='string'&&/^#[0-9a-f]{3,8}$/i.test(v)?v:d;
 const position=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=85&&Math.abs(p[1])<=180;
 const visible=el=>el&&!el.hidden&&el.getClientRects().length>0;
 const lookup=(doc,ref)=>typeof ref==='string'&&ref?[...doc.querySelectorAll('[data-node-ref]')].find(el=>el.dataset.nodeRef===ref):null;
 const nodeText=(doc,ref)=>lookup(doc,ref)?.textContent.trim()||'';
 const el=(doc,tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n};
 function loadLeaflet(doc){
  if(doc.defaultView?.L?.version==='1.9.4')return Promise.resolve(doc.defaultView.L);
  return new Promise((resolve,reject)=>{
   const style=el(doc,'link'),script=el(doc,'script');let js=false,css=false,done=false;
   const stop=()=>{if(done)return false;done=true;clearTimeout(timer);return true};
   const fail=()=>{if(stop()){style.remove();script.remove();reject(Error('Leaflet indisponível'))}};
   const check=()=>{if(js&&css){if(doc.defaultView?.L?.version==='1.9.4'){if(stop())resolve(doc.defaultView.L)}else fail()}};
   const timer=setTimeout(fail,12000);
   style.rel='stylesheet';style.href=CSS;style.integrity=CSS_SRI;style.crossOrigin='anonymous';style.onload=()=>{css=true;check()};style.onerror=fail;
   script.src=JS;script.integrity=JS_SRI;script.crossOrigin='anonymous';script.onload=()=>{js=true;check()};script.onerror=fail;
   doc.head.append(style,script);
  });
 }
 function matches(marker,km,area,all){
  return Number.isFinite(marker.distanceKm)&&marker.distanceKm<=km&&(norm(area)===norm(all)||(Array.isArray(marker.areas)&&marker.areas.some(v=>norm(v)===norm(area))));
 }
 function init(doc,host,entry,L){
  const cfg=entry.configuration||{},a=entry.appearance||{},c=entry.controls||{};
  if(!position(cfg.center))throw Error('Coordenadas demonstrativas inválidas');
  const center=cfg.center,content=host.querySelector('.md-map-content'),holder=content.querySelector('.md-map-live'),status=content.querySelector('.md-map-status');
  const fallback=[...host.children].filter(n=>n!==content),previousHidden=fallback.map(n=>n.hidden),oldMin=host.style.minHeight,oldOverflow=host.style.overflow;
  const overlay=entry.mode==='overlay';
  let map=null,legend=null,observer=null,timer=null,tilesOk=0,failed=false;
  const listeners=[];
  function on(n,type,handler){if(n){n.addEventListener(type,handler);listeners.push([n,type,handler])}}
  function fallbackTo(message){
   if(failed)return;failed=true;clearTimeout(timer);observer?.disconnect();
   for(const [n,type,h] of listeners)n.removeEventListener(type,h);
   for(const r of records){if(r.card){r.card.hidden=r.wasHidden;r.card.style.outline=r.wasOutline}}
   if(counter)counter.textContent=oldCount;
   try{map?.remove()}catch(_){}
   holder.hidden=true;content.classList.remove('md-map-ready');host.style.minHeight=oldMin;host.style.overflow=oldOverflow;
   fallback.forEach((n,i)=>n.hidden=previousHidden[i]);legend?.remove();
   status.textContent=message;status.hidden=false;
  }
  const records=[],counter=lookup(doc,c.countRef),oldCount=counter?.textContent;
  try{
   if(overlay){host.style.minHeight=Math.max(num(a.overlayMinHeight,220,0,1200),parseFloat(doc.defaultView.getComputedStyle(host).minHeight)||0)+'px';host.style.overflow='hidden'}
   holder.hidden=false;content.classList.add('md-map-ready');if(overlay)fallback.forEach(n=>n.hidden=true);
   map=L.map(holder,{scrollWheelZoom:false,attributionControl:true,zoomControl:true,maxZoom:num(a.maxZoom,19,1,19)}).setView(center,num(cfg.zoom,14,1,19));
   const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:num(a.maxZoom,19,1,19),attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'});
   tiles.on('tileload',()=>{tilesOk++;clearTimeout(timer);status.hidden=true});
   tiles.on('tileerror',()=>{if(!tilesOk){status.textContent='Carregando dados cartográficos…';status.hidden=false}else holder.title='Alguns dados cartográficos não puderam ser carregados.'});
   // If no cartographic tile is loaded, show the original illustration and explicit explanation.
   timer=setTimeout(()=>{if(!tilesOk)fallbackTo('Mapa indisponível · verifique a conexão')},14000);
   tiles.addTo(map);
   const blue=color(a.clientColor,'#4285f4'),gold=color(a.markerColor,'#b58b3b');
   if(cfg.kind!=='off'){
    L.circle(center,{radius:num(a.locationRadiusMeters,500),color:blue,weight:1,fillOpacity:num(a.locationFillOpacity,.13,0,1)}).addTo(map);
    const label=txt(c.locationLabel,'Localização demonstrativa');L.circleMarker(center,{radius:num(a.clientRadius,7),color:color(a.clientBorderColor,'#fff'),weight:num(a.clientBorderWidth,3),fillColor:blue,fillOpacity:1}).addTo(map).bindPopup(el(doc,'div',label));
   }
   const bounds=L.latLngBounds([center]);
   for(const point of (Array.isArray(entry.markers)?entry.markers:[]).slice(0,500)){
    if(!point||point.demonstration!==true||!position(point.position))continue;
    const card=lookup(doc,point.cardRef);if(point.cardRef&&!visible(card))continue;
    const name=nodeText(doc,point.nameRef)||txt(point.name,'Localização simulada'),detail=nodeText(doc,point.detailRef)||txt(point.detail),initials=nodeText(doc,point.initialsRef)||txt(point.initials,'');
    const pin=el(doc,'span',initials),size=num(a.markerSize,32,12,100);
    Object.assign(pin.style,{display:'grid',placeItems:'center',width:size+'px',height:size+'px',border:num(a.markerBorderWidth,2,0,10)+'px solid '+color(a.markerBorderColor,'#fff'),borderRadius:'50%',background:gold,color:color(a.markerTextColor,'#fff'),font:'bold '+num(a.markerFontSize,11,6,32)+'px Arial',boxShadow:typeof a.markerShadow==='string'&&/^[0-9px# a-f]+$/i.test(a.markerShadow)?a.markerShadow:'0 2px 5px #0005'});
    const r={point,card,wasHidden:card?.hidden,wasOutline:card?.style.outline,marker:L.marker(point.position,{icon:L.divIcon({className:'md-map-pin',html:pin,iconSize:[size+4,size+4],iconAnchor:[(size+4)/2,(size+4)/2]}),title:name,alt:name}).addTo(map)};
    const popup=el(doc,'div');popup.append(el(doc,'strong',name),el(doc,'br'),doc.createTextNode(detail),el(doc,'br'),doc.createTextNode(txt(c.markerLabel,'Localização simulada')));r.marker.bindPopup(popup);bounds.extend(point.position);records.push(r);
    const select=()=>{for(const other of records)if(other.card)other.card.style.outline=other===r?'2px solid '+color(a.selectionColor,gold):other.wasOutline};
    r.marker.on('click',()=>{select();card?.scrollIntoView({block:'nearest',behavior:'smooth'})});
    on(card,'click',()=>{select();map.setView(point.position,num(a.selectionZoom,15,1,19));r.marker.openPopup();holder.scrollIntoView({block:'nearest',behavior:'smooth'})});
   }
   const fit=b=>map.fitBounds(b,{padding:[num(a.boundsPadding,24,0,150),num(a.boundsPadding,24,0,150)],maxZoom:num(a.maxFitZoom,15,1,19)});
   if(records.length)fit(bounds);
   if(c.legend&&records.length){legend=el(doc,'div',txt(c.legend));Object.assign(legend.style,{fontSize:num(a.legendFontSize,11,6,32)+'px',color:color(a.legendColor,'#526174'),padding:num(a.legendPaddingY,6,0,40)+'px 0'});host.after(legend)}
   const radius=lookup(doc,c.radiusRef),area=lookup(doc,c.areaRef),apply=lookup(doc,c.applyRef),clear=lookup(doc,c.clearRef);
   const defaultKm=num(c.defaultRadiusKm,10,0,1000),all=txt(c.allAreasValue,'todas');
   if(records.length&&(apply||clear)){
    const search=L.circle(center,{radius:defaultKm*1000,color:blue,weight:1,fillOpacity:num(a.searchFillOpacity,.05,0,1)}).addTo(map);
    function filter(reset){
     if(reset){if(radius)radius.value=String(defaultKm);if(area)area.value=all}
     const km=reset?defaultKm:(Number(radius?.value)>0?Number(radius.value):defaultKm),wanted=reset?all:area?.value||all;
     search.setRadius(km*1000);let count=0;const b=L.latLngBounds([center]);
     for(const r of records){const show=matches(r.point,km,wanted,all);if(r.card)r.card.hidden=r.wasHidden||!show;if(show){r.marker.addTo(map);b.extend(r.point.position);count++}else r.marker.remove()}
     if(counter)counter.textContent=String(count);fit(b);
    }
    on(apply,'click',()=>filter(false));on(clear,'click',()=>filter(true));
   }
   const win=doc.defaultView;win.requestAnimationFrame(()=>{if(!failed&&holder.isConnected)map.invalidateSize()});
   if(win.ResizeObserver){observer=new win.ResizeObserver(()=>{if(!failed&&holder.isConnected)map.invalidateSize()});observer.observe(holder)}
   win.addEventListener('pagehide',()=>{clearTimeout(timer);observer?.disconnect()},{once:true});
   return {map,records,dispose:()=>fallbackTo('Mapa ilustrativo · modo offline')};
  }catch(e){fallbackTo('Mapa indisponível · falha na visualização');throw e}
 }
 async function mount(doc,maps){
  if(!doc||!Array.isArray(maps)||!maps.length)return;
  const entries=maps.map(e=>({entry:e,host:[...doc.querySelectorAll('[data-map-key]')].find(n=>n.dataset.mapKey===e.key)})).filter(x=>x.host);
  if(!entries.length)return;
  let L;try{L=await loadLeaflet(doc)}catch(_){for(const x of entries){const s=x.host.querySelector('.md-map-status');if(s)s.textContent='Mapa indisponível · verifique a conexão'}return}
  for(const x of entries)if(x.host.isConnected&&doc.defaultView)try{init(doc,x.host,x.entry,L)}catch(_){}
 }
 return Object.freeze({mount,init,matches,position});
});
