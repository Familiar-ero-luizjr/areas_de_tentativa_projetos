/* Motor declarativo V5 — implementação independente do protótipo anterior.
   DOM é produzido exclusivamente a partir dos registros selecionados do Markdown. */
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.MotorVisualV5=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const list=v=>Array.isArray(v)?v:[];
 const has=(o,k)=>o!=null&&Object.prototype.hasOwnProperty.call(o,k);
 const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
 const copy=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
 const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const attr=(k,v)=>v===undefined||v===null||v===false?'':v===true?' '+k:' '+k+'="'+escape(v)+'"';
 function dig(root,path){
  if(typeof path!=='string')return undefined;
  return path.split('.').reduce((v,k)=>has(v,k)&&!['__proto__','constructor','prototype'].includes(k)?v[k]:undefined,root);
 }
 function evaluate(value,env){
  if(Array.isArray(value))return value.map(v=>evaluate(v,env));
  if(!obj(value))return value;
  if(has(value,'tokenRef')){const v=has(env.scope?.styles?.tokens,value.tokenRef)?env.scope.styles.tokens[value.tokenRef]:env.model.tokens[value.tokenRef];return v===undefined?undefined:evaluate(v,env);}
  if(Array.isArray(value.eq))return evaluate(value.eq[0],env)===evaluate(value.eq[1],env);
  if(Array.isArray(value.all))return value.all.every(v=>Boolean(evaluate(v,env)));
  if(Array.isArray(value.any))return value.any.some(v=>Boolean(evaluate(v,env)));
  if(has(value,'ref')){
   let v=dig(env,value.ref);
   if((v===undefined||v===null||v==='')&&has(value,'default'))v=evaluate(value.default,env);
   if(Array.isArray(value.in))return value.in.some(item=>evaluate(item,env)===v);
   return v;
  }
  const output=Object.create(null);
  for(const [k,v] of Object.entries(value)){const res=evaluate(v,env);if(res!==undefined)output[k]=res;}
  return output;
 }
 const cssProperties=new Set('width height minWidth minHeight maxWidth maxHeight paddingTop paddingRight paddingBottom paddingLeft marginTop marginRight marginBottom marginLeft padding margin gap rowGap columnGap borderTopWidth borderRightWidth borderBottomWidth borderLeftWidth borderTopColor borderRightColor borderBottomColor borderLeftColor borderTopStyle borderRightStyle borderBottomStyle borderLeftStyle borderTopLeftRadius borderTopRightRadius borderBottomRightRadius borderBottomLeftRadius borderRadius borderWidth borderColor borderStyle backgroundColor color fontFamily fontSize fontWeight fontStyle lineHeight letterSpacing textAlign textTransform textDecorationLine whiteSpace overflowWrap overflowX overflowY opacity position top right bottom left zIndex objectFit objectPosition verticalAlign textOverflow flexGrow flexShrink flexBasis flexWrap alignItems placeItems textDecoration flex justifyItems justifyContent alignSelf listStyleType boxSizing boxShadow order'.split(' '));
 const unitless=new Set(['fontWeight','opacity','flexGrow','flexShrink','flex','zIndex','order']);
 const sem={start:'flex-start',end:'flex-end',spaceBetween:'space-between',spaceAround:'space-around',spaceEvenly:'space-evenly'};
 const safeCss=v=>typeof v==='string'&&!/[<>{};\u0000-\u001f]/.test(v)&&!/url\s*\(|expression\s*\(|javascript:/i.test(v);
 const cssName=k=>k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
 const cssValue=(v,k)=> typeof v==='number'&&Number.isFinite(v)?(unitless.has(k)||(k==='lineHeight'&&v>0&&v<4)?String(v):v+'px'):typeof v==='string'&&safeCss(v)?(sem[v]&&['justifyContent','alignItems','alignSelf','justifyItems'].includes(k)?sem[v]:v):null;
 function track(v){
  if(typeof v==='number'&&Number.isFinite(v))return Math.max(0,v)+'px';
  if(typeof v==='string'&&safeCss(v))return v;
  if(obj(v)&&Number.isFinite(v.value)){
   if(v.size==='flex')return 'minmax(0,'+Math.max(0,v.value)+'fr)';
   if(v.size==='fixed')return Math.max(0,v.value)+'px';
  }
  return 'auto';
 }
 function shadow(values){
  return list(values).filter(v=>obj(v)&&safeCss(v.color||'transparent')).map(v=>[v.inset?'inset':'',Number(v.offsetX||0)+'px',Number(v.offsetY||0)+'px',Math.max(0,Number(v.blur||0))+'px',Number(v.spread||0)+'px',v.color||'transparent'].filter(Boolean).join(' ')).join(',')||'none';
 }
 function gradient(g){
  if(!g||!Array.isArray(g.stops))return null;
  const stops=g.stops.filter(s=>safeCss(s.color)&&s.color!=='linear'&&s.color!=='radial').map(s=>{
   let p=Number.isFinite(s.position)?(s.unit==='fraction'?s.position*100+'%':s.position+'px'):'';
   return s.color+(p?' '+p:'');
  });
  if(stops.length<2)return null;
  if(g.type==='radial'){
   const c=Array.isArray(g.center)&&g.center.length===2&&g.center.every(Number.isFinite)?g.center.map(v=>v*100+'%').join(' '):'center';
   return 'radial-gradient('+(g.shape==='circle'?'circle':'ellipse')+' at '+c+','+stops.join(',')+')';
  }
  return 'linear-gradient('+(Number.isFinite(g.angle)?g.angle:180)+'deg,'+stops.join(',')+')';
 }
 function cssRule(rule,env,decl){
  if(!obj(rule))return;
  // Preserve insertion order (shorthand/longhand and subsequent rules).
  for(const [key,raw] of Object.entries(rule)){
   if(key==='responsive'||key==='variants')continue;
   const v=evaluate(raw,env);
   if(v===undefined||v===null)continue;
   if(cssProperties.has(key)){
    const val=cssValue(v,key);if(val!==null)decl.push(cssName(key)+':'+val);
    // Width/color alone describe solid border in the source style contract.
    if(key==='borderWidth'&&typeof v==='number')decl.push('border-style:solid');
    continue;
   }
   if(key==='direction'&&(v==='column'||v==='row'))decl.push('display:flex','flex-direction:'+v);
   if(key==='layout'&&v==='grid')decl.push('display:grid');
   if(key==='block'&&v)decl.push('display:block');
   if(key==='inline'&&v)decl.push('display:inline-block');
   if(key==='contents'&&v)decl.push('display:contents');
   if(key==='columns'&&Array.isArray(v))decl.push('display:grid','grid-template-columns:'+v.map(track).join(' '));
   if(key==='rows'&&Array.isArray(v))decl.push('display:grid','grid-template-rows:'+v.map(track).join(' '));
   if(key==='shadow'&&Array.isArray(v))decl.push('box-shadow:'+shadow(v));
   if(key==='gradient'){const g=gradient(v);if(g)decl.push('background-image:'+g)}
   if(key==='transform'&&Array.isArray(v?.matrix)&&v.matrix.length===6&&v.matrix.every(Number.isFinite))decl.push('transform:matrix('+v.matrix.join(',')+')');
  }
  for(const v of list(rule.variants))if(evaluate(v.when,env))cssRule(v.style||v.rules,env,decl);
  for(const r of list(rule.responsive))if((r.minWidth===undefined||env.width>=r.minWidth)&&(r.maxWidth===undefined||env.width<=r.maxWidth))cssRule(r.style||r.rules,env,decl);
 }
 function declarations(type,children,n,env,extra){
  const a=[];
  switch(type){
   case 'column':a.push('display:flex','flex-direction:column');break;
   case 'row':a.push('display:flex','flex-direction:row');break;
   case 'grid':a.push('display:grid');break;
   case 'stack':a.push('position:relative');break;
   case 'scroll':a.push('overflow:auto');break;
   case 'button':if(children)a.push('display:flex','align-items:center','justify-content:center');break;
   case 'image':a.push('display:block');break;
  }
  const resolve=(refs,e)=>{
   for(const id of list(refs)){
    const rule=e.scope?.styles?.rules?.[id]||e.model.styles[id];
    if(!rule){e.warnings.add('Estilo não encontrado: '+id);continue}
    cssRule(rule,e,a);
   }
  };
  resolve(n.styleRefs,env);
  if(extra)resolve(extra.refs,extra.env);
  // Overlay container itself never blocks its underlying Main when empty.
  return a.join(';');
 }
 function safeAsset(value,model){
  if(typeof value!=='string')return '';
  const m=/^@AJ_ASSET:(\d+)$/.exec(value);if(m)value=model.assets[Number(m[1])];
  if(typeof value==='string'&&/^data:image\/(?:png|jpeg|webp|gif|svg\+xml|avif);base64,[A-Za-z0-9+/=]+$/i.test(value))return value;
  return '';
 }
 const regions=new Set(['header','title','main','footer','overlay']);
 function slotsFor(node,env){
  const slots=Object.create(null);
  slots.default=list(node.children).map(n=>({node:n,env}));
  for(const [key,xs] of Object.entries(node.slots||{}))slots[key]=list(xs).map(n=>({node:n,env}));
  return slots;
 }
 function slotContent(name,env){
  const items=env.slots?.[name==='default'||!name?'default':name]||[];
  return items.map(x=>renderNode(x.node,x.env)).join('');
 }
 function component(node,env){
  const id=node.componentRef,c=env.model.components[id];
  if(!c?.structure?.elements){env.warnings.add('Componente sem estrutura: '+id);return ''}
  if(env.stack.includes(id)){env.warnings.add('Ciclo: '+id);return ''}
  const props=Object.create(null);
  for(const p of list(c.properties))if(has(p,'default'))props[p.id]=evaluate(p.default,env);
  Object.assign(props,evaluate(node.properties||{},env));
  const variant=list(c.variants).find(v=>v.id===props.variant);
  const structure=variant?.structure?.elements?variant.structure:c.structure;
  const childEnv={...env,scope:structure,props,componentData:c.data?.values||{},
   slots:slotsFor(node,env),stack:[...env.stack,id]};
  const binding=c.catalog?.instanceIdentity;
  if(binding==='transparent')return renderNode(structure.elements,childEnv);
  // Proposed V5 root binding: instance ID exposed by the new renderer, global style refs applied last.
  const extra={refs:node.styleRefs,env,rootId:binding==='root_uses_instance_id'?node.id:undefined,componentId:id};
  return renderNode(structure.elements,childEnv,extra);
 }
 function readable(value){
  if(value===undefined||value===null)return '';
  if(Array.isArray(value))return value.map(readable).join(', ');
  if(typeof value==='object')return '';
  return String(value);
 }
 const inputTypes=new Set(['text','password','email','tel','number','date','time','file','search','url','checkbox','radio','range','color','datetime-local','month','week','hidden']);
 function renderNode(n,env,extra){
  if(!n||typeof n!=='object')return '';
  if(n.repeat){
   const sequence=evaluate(n.repeat.source,env);
   if(!Array.isArray(sequence))return '';
   const alias=n.repeat.as||'item';
   const node={...n};delete node.repeat;
   return sequence.slice(0,1000).map((item,index)=>renderNode(node,{...env,[alias]:item,index,repeatIndex:index},extra)).join('');
  }
  if(n.visibleWhen!==undefined&&!evaluate(n.visibleWhen,env))return '';
  if(n.componentRef)return component(n,env);
  const p=evaluate(n.properties||{},env),type=n.type;
  if(type==='slot')return slotContent(p.name||'default',env);
  const children=list(n.children).map(ch=>renderNode(ch,env)).join('');
  const label=readable(evaluate(n.text,env)),value=evaluate(n.value,env);
  const id=extra?.rootId||n.id,ref=readable(p.nodeRef)||String(id);
  let style=declarations(type,Boolean(children),n,env,extra);
  // Imported empty overlays may cover live controls; keep only intentional hotspots clickable.
  if(type==='container'&&!children&&!label&&!p.action&&!p.sectionTarget&&!env.actionRefs?.has(ref)&&/(?:^|;)position:absolute(?:;|$)/.test(style))style+=';pointer-events:none';
  const role=typeof p.role==='string'?p.role:undefined;
  let a=attr('data-node-ref',ref)+attr('data-node-id',id)+attr('data-component-ref',extra?.componentId)+attr('data-kind',type)+attr('style',style||undefined);
  if(p.accessibleName!==undefined)a+=attr('aria-label',readable(p.accessibleName));
  if(p.layoutRegion)a+=attr('data-region',p.layoutRegion);
  if(p.pressed!==undefined)a+=attr('aria-pressed',String(Boolean(p.pressed)));
  if(p.disabled!==undefined)a+=attr('aria-disabled',String(Boolean(p.disabled)));
  if(p.sectionTarget)a+=attr('data-section-target',p.sectionTarget)+attr('aria-expanded',String(p.defaultExpanded!==false))+attr('aria-controls',p.sectionTarget);
  if(p.action&&obj(p.action))a+=attr('data-action',JSON.stringify(p.action));
  if(type==='image'){
   const src=safeAsset(p.source,env.model);
   if(!src&&p.source)env.warnings.add('Recurso de imagem não incorporado: '+String(p.source).slice(0,80));
   return '<img'+a+(src?attr('src',src):'')+attr('alt',p.alt??'')+' draggable="false">';
  }
  if(type==='input'){
   const inputType=p.type||'text';const field=readable(p.name||p.fieldName||id);
   const args=a+attr('id',field)+attr('name',field)+attr('data-binding',typeof n.value?.ref==='string'?n.value.ref:undefined)+attr('placeholder',p.placeholder)+attr('required',!!p.required)+attr('disabled',!!p.disabled);
   if(inputType==='select'){
    const options=list(p.options).map(o=>typeof o==='string'?{label:o,value:o}:o);
    return '<select'+args+'>'+options.map(o=>'<option'+attr('value',readable(o.value))+attr('selected',String(o.value??'')===String(value??''))+attr('disabled',!!o.disabled)+'>'+escape(readable(o.label??o.value))+'</option>').join('')+'</select>';
   }
   if(inputType==='multiline'||inputType==='textarea')return '<textarea'+args+'>'+escape(readable(value))+'</textarea>';
   const t=inputTypes.has(inputType)?inputType:'text';
   let tail=attr('type',t);
   if(t==='checkbox'||t==='radio')tail+=attr('checked',p.checked!==undefined?!!p.checked:!!value);
   else if(t!=='file')tail+=attr('value',readable(value));
   return '<input'+args+tail+'>';
  }
  let tag='div';
  if(type==='button'){tag='button';a+=attr('type','button')+attr('disabled',!!p.disabled)}
  else if(type==='link'){tag='a';a+=attr('href','#')+attr('data-preview-link','true')}
  else if(type==='form'){tag='form';a+=attr('autocomplete','off')}
  else if(type==='text'){
   if(role==='heading'){tag='h'+Math.max(1,Math.min(6,Number(p.level)||2));}
   else if(role==='label'){tag='label';a+=attr('for',p.labelFor)}
   else tag='span';
  }else if(role==='heading')tag='h'+Math.max(1,Math.min(6,Number(p.level)||2));
  else if(role==='main')tag='main';
  else if(role==='banner')tag='header';
  else if(role==='navigation')tag='nav';
  else if(role==='article')tag='article';
  if(role&&role!=='heading'&&role!=='label'&&/^[a-z-]+$/.test(role))a+=attr('role',role);
  const map=p.mapConfig;
  if(obj(map)&&map.provider==='leaflet'){
   const mode=p.mapMode==='inline'?'inline':'overlay';
   const appearance=obj(p.mapAppearance)?p.mapAppearance:{};
   const key=String(env.maps.length);
   env.maps.push({key,ref,mode,configuration:map,appearance,markers:list(p.mapMarkers),controls:obj(p.mapControls)?p.mapControls:{}});
   const size=(v,d)=>Number.isFinite(v)?Math.max(0,Math.min(1000,v)):d;
   const css=['--map-height:'+size(appearance.height,220)+'px','--map-min-height:'+size(appearance.minHeight,180)+'px','--map-radius:'+size(appearance.borderRadius,12)+'px','--map-margin:'+size(appearance.blockMarginBottom,20)+'px','--map-background:'+(safeCss(appearance.background)?appearance.background:'#e9eef3')].join(';');
   return '<'+tag+a+attr('data-map-key',key)+attr('data-map-mode',mode)+'><div class="md-map-content"'+attr('style',css)+'><div class="md-map-live" hidden></div><div class="md-map-status" role="status">'+(env.onlineMaps?'Carregando mapa…':'Mapa ilustrativo · modo offline')+'</div></div>'+escape(label)+children+'</'+tag+'>';
  }
  return '<'+tag+a+'>'+escape(label)+children+'</'+tag+'>';
 }
 function profile(v){return ({cliente:'client',advogado:'lawyer',estudante:'student',escritorio:'office'})[v]||v}
 function contextFor(model,page,state,step,opts){
  const seed=copy(model.fixtures?.initial)||{},menu=copy(page.data?.values?.menuContext)||{};
  const ctx={...seed,...menu,...(step?.context||{}),...(state.sourceContext||{}),...(opts.context||{})};
  if(!step?.context?.profile&&!state.sourceContext?.profile&&!opts.context?.profile){
   const ref=page.classification?.profileRef;
   if(ref&&ref!=='common')ctx.profile=ref;
  }
  for(const c of list(state.conditions)){
   if(typeof c.ref==='string'&&c.ref.startsWith('context.')&&c.ref.split('.').length===2&&Array.isArray(c.in)&&c.in.length){
    const k=c.ref.slice(8);if(!c.in.includes(ctx[k]))ctx[k]=c.in[0];
   }
  }
  ctx.profile=profile(ctx.profile||page.classification?.profileRef);
  // These flags are demonstration context for visibility only, never authorization.
  const enabled=list(ctx.enabledProfiles).map(profile);
  if(ctx.clientEnabled===undefined)ctx.clientEnabled=ctx.hasClient??(enabled.includes('client')||ctx.profile==='client');
  if(ctx.lawyerEnabled===undefined)ctx.lawyerEnabled=ctx.hasLawyer??(enabled.includes('lawyer')||ctx.profile==='lawyer'||ctx.profile==='office');
  if(ctx.profileLabel===undefined||(!step?.context?.profileLabel&&!state.sourceContext?.profileLabel&&ctx.profile!==menu.profile))ctx.profileLabel=({client:'Cliente',lawyer:'Advogado',student:'Estudante',office:'Escritório'})[ctx.profile]||'';
  ctx.pageRef=page.identity.id;
  if(ctx.online!==undefined){ctx.availabilityLabel=ctx.online?'Online':'Offline';ctx.availabilityDescription=ctx.online?'Recebendo novas solicitações':'Não recebendo novas solicitações';}
  ctx.oabPending=ctx.oab==='pending';
  const notifications=list(model.fixtures?.notifications);
  if(notifications.length){
   const statuses={},unread={},visible={};
   for(const x of notifications){statuses[x.id]=ctx.entities?.[x.entityRef||x.id]?.status;unread[x.id]=!!x.unread;visible[x.id]=true;}
   ctx.notificationStatus=ctx.notificationStatus||statuses;ctx.notificationUnread=ctx.notificationUnread||unread;ctx.notificationVisible=ctx.notificationVisible||visible;
   ctx.notificationCount=ctx.notificationCount??notifications.filter(x=>x.unread).length;ctx.hasNotifications=ctx.hasNotifications??true;ctx.hasUnread=ctx.hasUnread??notifications.some(x=>x.unread);
   ctx.notificationFilterAll=ctx.notificationFilterAll??true;ctx.notificationFilterUnread=ctx.notificationFilterUnread??false;ctx.notificationFilterEmpty=ctx.notificationFilterEmpty??false;
  }
  return ctx;
 }
 function layoutContent(model,structure,env){
  const l=model.layouts[structure.layoutRef]||model.layouts.base||Object.values(model.layouts)[0];
  if(!l?.structure?.elements)return renderNode(structure.elements,env);
  const slots=Object.create(null);for(const name of regions)slots[name]=[];
  const root=structure.elements, p=evaluate(root.properties||{},env);
  const direct=list(root.children);
  function add(n){const region=evaluate(n.properties?.layoutRegion,env)||'main';(slots[regions.has(region)?region:'main']).push({node:n,env});}
  if(p.layoutRegion&&regions.has(p.layoutRegion))add(root);
  else if(direct.some(ch=>regions.has(evaluate(ch.properties?.layoutRegion,env))))for(const n of direct)add(n);
  else add(root);
  return renderNode(l.structure.elements,{...env,scope:l.structure,slots});
 }
 function renderScreen(model,screenId,stateId,options={}){
  const page=model.screens[screenId];if(!page)throw Error('Tela inexistente: '+screenId);
  const state=page.states.find(s=>String(s.id)===String(stateId))||page.states[0];
  const structure=page.structure.find(s=>String(s.id)===String(state.structureRef));if(!structure)throw Error('Estrutura inexistente: '+state.structureRef);
  const warnings=new Set(),step=options.step||null,width=Math.max(240,Math.min(3840,Number(options.width)||390));
  const data={...(page.data?.values||{}),...(state.previewValues||{}),...(step?.data||{}),...(options.data||{})};
  const env={model,scope:structure,context:contextFor(model,page,state,step,options),data,local:{...(page.data?.local||{}),...(options.local||{})},state,props:{},componentData:{},actionRefs:new Set(list(page.interactions).map(i=>i.origin?.nodeRef).filter(Boolean)),
   layout:{fullBleed:structure.layoutVariant==='full_bleed'},width,slots:{},stack:[],warnings,onlineMaps:options.onlineMaps!==false,maps:[]};
  const html=layoutContent(model,structure,env);
  return {html,warnings:[...warnings],title:page.identity.name,screenId,stateId:state.id,context:env.context,data,local:env.local,map:env.maps.length>0,maps:env.maps};
 }
 function documentHtml(result,styleURL,onlineMaps,inlineCSS){
  const css=typeof styleURL==='string'?styleURL:'';
  const maps=onlineMaps&&result.map;
  return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
   '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\' file: http: https:; img-src data:'+ (maps?' https://tile.openstreetmap.org https://unpkg.com/leaflet@1.9.4/dist/images/':'')+(maps?'; script-src https://unpkg.com/leaflet@1.9.4/dist/leaflet.js':'')+'; font-src data:; form-action \'none\'; base-uri \'none\'">'+
   '<title>'+escape(result.title)+'</title>'+(typeof inlineCSS==='string'&&inlineCSS.length?'<style>'+inlineCSS.replace(/<\/style/gi,'<\\/style')+'</style>':css?'<link rel="stylesheet" href="'+escape(css)+'">':'')+'</head><body>'+result.html+'</body></html>';
 }
 return Object.freeze({renderScreen,documentHtml,evaluate,contextFor});
});
