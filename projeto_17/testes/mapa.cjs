/* Validação do contrato e do adaptador com uma implementação de Leaflet simulada.
   O teste não afirma que CDN ou tiles reais foram carregados. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const R=require('../js/leitor-md'),M=require('../js/motor-visual'),A=require('../js/mapa-visual');
const model=R.parse(fs.readFileSync(path.join(__dirname,'../markdown/AdvogadoJa_Projeto_Universal_V5_Reestruturado.md'),'utf8'));
const cases={client_home:['overlay',10],client_onboarding_location:['overlay',0],client_location_confirm:['inline',0],client_location_unavailable:['inline',0]};
for(const [id,[mode,count]] of Object.entries(cases))for(const state of model.screens[id].states){
 const result=M.renderScreen(model,id,state.id,{onlineMaps:true});
 assert.equal(result.maps.length,1);assert.equal(result.maps[0].mode,mode);assert.equal(result.maps[0].markers.length,count);
 assert(result.html.includes('data-component-ref="location_map"'));
 const {markers,controls}=result.maps[0];
 for(const marker of markers){
  assert(A.position(marker.position));assert.equal(marker.demonstration,true);
  for(const k of ['cardRef','nameRef','detailRef','initialsRef'])assert(result.html.includes('data-node-ref="'+marker[k]+'"'),k);
 }
 for(const k of ['applyRef','clearRef','radiusRef','areaRef','countRef'])if(controls[k])assert(result.html.includes('data-node-ref="'+controls[k]+'"'));
 const online=M.documentHtml(result,'',true,''),offline=M.documentHtml(M.renderScreen(model,id,state.id,{onlineMaps:false}),'',false,'');
 assert(online.includes('script-src https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'));assert(!offline.includes('script-src'));assert(offline.includes('modo offline'));
}
const result=M.renderScreen(model,'client_home',0),entry=result.maps[0];
assert.equal(entry.markers.filter(p=>A.matches(p,5,'criminal','todas')).length,2);
assert.equal(entry.markers.filter(p=>A.matches(p,10,'todas','todas')).length,10);
assert.equal(entry.markers.filter(p=>A.matches(p,10,'civel','todas')).length,4);
class E {
 constructor(ref='',text=''){this.dataset={nodeRef:ref};this.textContent=text;this.hidden=false;this.isConnected=true;this.children=[];this.style={minHeight:'',overflow:'',outline:''};this.events={};this.classList={add(){},remove(){}};}
 append(...nodes){this.children.push(...nodes)}
 after(n){this.next=n}
 remove(){this.isConnected=false}
 querySelector(q){return this.selectors[q]}
 getClientRects(){return this.hidden?[]:[{}]}
 addEventListener(t,f){(this.events[t]||=[]).push(f)}
 removeEventListener(t,f){this.events[t]=(this.events[t]||[]).filter(x=>x!==f)}
 click(){for(const f of this.events.click||[])f()}
 scrollIntoView(){this.scrolled=true}
}
const host=new E(entry.ref),fallback=new E('illustration'),content=new E(),holder=new E(),status=new E();
host.children=[content,fallback];host.selectors={'.md-map-content':content};content.selectors={'.md-map-live':holder,'.md-map-status':status};
const nodes=[host];
const pick=ref=>nodes.find(n=>n.dataset.nodeRef===ref);
for(const [i,p] of entry.markers.entries()){nodes.push(new E(p.cardRef),new E(p.nameRef,'Advogado '+i),new E(p.detailRef,'Detalhe '+i),new E(p.initialsRef,'AJ'))}
const c=entry.controls;for(const k of ['radiusRef','areaRef','applyRef','clearRef','countRef'])nodes.push(new E(c[k]));
pick(c.radiusRef).value='10';pick(c.areaRef).value='todas';pick(c.countRef).textContent='10';
const doc={createElement:()=>new E(),createTextNode:x=>x,querySelectorAll:()=>nodes,defaultView:{getComputedStyle:()=>({minHeight:'248px'}),requestAnimationFrame:f=>f(),addEventListener(){}}};
const map={setView(p,z){this.center=p;this.zoom=z;return this},fitBounds(b){this.bounds=b;return this},invalidateSize(){},remove(){this.removed=true}};
let tile,search;
function layer(p,o){const r={p,o,events:{},added:false,addTo(){this.added=true;return this},remove(){this.added=false;return this},on(t,f){this.events[t]=f;return this},bindPopup(x){this.popup=x;return this},openPopup(){this.opened=true},setRadius(x){this.radius=x}};return r}
const fake={map:()=>map,tileLayer:(url,o)=>{tile=layer(null,o);tile.addTo=()=>{tile.events.tileload();return tile};return tile},
 circle:(p,o)=>{let l=layer(p,o);if(o.radius===10000)search=l;return l},circleMarker:layer,marker:layer,divIcon:x=>x,
 latLngBounds:p=>({p:p.slice(),extend(x){this.p.push(x);return this}})};
const live=A.init(doc,host,entry,fake);assert.equal(live.records.length,10);assert(fallback.hidden);assert(!holder.hidden);assert(status.hidden);assert.equal(map.bounds.p.length,11);assert(host.next.textContent.includes('Posições simuladas'));
live.records[0].marker.events.click();assert(pick(entry.markers[0].cardRef).scrolled);assert(pick(entry.markers[0].cardRef).style.outline.includes('#b58b3b'));
pick(entry.markers[1].cardRef).click();assert(live.records[1].marker.opened);assert.deepEqual(map.center,entry.markers[1].position);
pick(c.radiusRef).value='5';pick(c.areaRef).value='criminal';pick(c.applyRef).click();assert.equal(pick(c.countRef).textContent,'2');assert.equal(search.radius,5000);assert.equal(live.records.filter(x=>x.marker.added).length,2);assert.equal(live.records.filter(x=>!x.card.hidden).length,2);
pick(c.clearRef).click();assert.equal(pick(c.countRef).textContent,'10');assert.equal(live.records.filter(x=>x.marker.added).length,10);
live.dispose();assert(!fallback.hidden);assert(holder.hidden);assert(!status.hidden);assert(map.removed);assert.equal(pick(c.countRef).textContent,'10');
// Same component with another project and arbitrary IDs, no dependency on client_home.
const other=structuredClone(model);other.screens.any_screen={identity:{id:'any_screen',name:'Outro projeto'},classification:{},structure:[{id:0,elements:{id:'any_map',componentRef:'location_map',properties:{variant:'inline',configuration:{provider:'leaflet',center:[0,0],zoom:10,demonstration:true},markers:[{id:'m',position:[0.1,0.2],demonstration:true,name:'Ponto do outro projeto'}]}}}],states:[{id:0,structureRef:0}],data:{values:{}}};
const otherRender=M.renderScreen(other,'any_screen',0);
assert.equal(otherRender.maps.length,1);assert.equal(otherRender.maps[0].ref,'any_map');assert.equal(otherRender.maps[0].markers[0].name,'Ponto do outro projeto');
assert(!otherRender.html.includes('main_0_0_0_0_1_2_1'));
console.log('Mapas: quatro consumidores e oito estados, referências, CSP, dez marcadores, seleção, distância/área, limpar, fallback e reuso em outro projeto: OK (Leaflet simulado).');
