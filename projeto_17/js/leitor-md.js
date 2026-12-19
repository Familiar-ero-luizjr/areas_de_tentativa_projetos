/* Projeção visual V5. O Markdown é dado, nunca código executável. */
(function(root, factory) {
  const api=factory(); if(typeof module==='object' && module.exports)module.exports=api; else root.LeitorMDV5=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const visualKinds=new Set(['manifest','screen','layout','component','style','token','resource','scenario','journey','asset_source']);
  const visualSources=new Set(['catalogo_telas','metadados','jornadas','interacoes']);
  const allowed=(kind,id)=>visualKinds.has(kind)||(kind==='source'&&visualSources.has(id));
  const dict=()=>Object.create(null);
  const list=value=>Array.isArray(value)?value:[];
  const has=(o,k)=>o!=null&&Object.prototype.hasOwnProperty.call(o,k);
  const fail=message=>{throw Error(message)};
  function parse(text){
    if(typeof text!=='string')fail('O conteúdo deve ser um Markdown.');
    const table=dict(),records=[];
    // O conteúdo dos registros excluídos jamais passa pelo JSON.parse.
    const source=text.replace(/\r\n?/g,'\n');
    const rx=/^###\s+([a-z_]+)\s+\/\s+([^\n]+)\n[ \t]*\n?```json[ \t]*\n([\s\S]*?)\n```[ \t]*(?=\n|$)/gm;
    for(const m of source.matchAll(rx)){
      const kind=m[1],id=m[2].trim(); if(!allowed(kind,id))continue;
      const key=kind+'/'+id; if(has(table,key))fail('Registro duplicado: '+key);
      let x;try{x=JSON.parse(m[3]);}catch(e){fail('JSON inválido em '+key+': '+e.message)}
      if(x.kind!==kind||String(x.id)!==id||x.payload===undefined)fail('Envelope divergente em '+key);
      table[key]=x;
      if(!['superseded','rejected'].includes(x.status))records.push(x);
    }
    const manifest=records.find(x=>x.kind==='manifest')?.payload||{};
    const screens=dict(),components=dict(),layouts=dict(),styles=dict(),tokens=dict(),resources=dict(),scenarios=dict(),journeys=[],sourceData=dict(),assets=[];
    function put(reg,id,p,label){
      if(typeof id!=='string'||!id||has(reg,id))fail('ID duplicado ou inválido: '+label+'/'+id);
      reg[id]=p;
    }
    for(const x of records){
      const p=x.payload;
      switch(x.kind){
        case 'screen':if(!p||p.identity?.id!==x.id)fail('Identidade de tela inválida: '+x.id);put(screens,x.id,p,'screen');break;
        case 'component':
          if(p?.identity?.type==='layout'){put(layouts,p.identity.id,p,'layout');break;}
          if(!p||p.identity?.id!==x.id)fail('Identidade de componente inválida: '+x.id);put(components,x.id,p,'component');break;
        case 'layout':if(!p?.identity?.id)fail('Layout sem identidade: '+x.id);put(layouts,p.identity.id,p,'layout');break;
        case 'style':put(styles,x.id,p.rule??p,'style');break;
        case 'token':put(tokens,x.id,has(p,'value')?p.value:p,'token');break;
        case 'resource':put(resources,x.id,p,'resource');break;
        case 'scenario':put(scenarios,x.id,p,'scenario');break;
        case 'journey':journeys.push(p);break;
        case 'source':sourceData[x.id]=x.id==='interacoes'?{session:{initial:p.session?.initial||{},notifications:list(p.session?.notifications)}}:p;break;
        case 'asset_source':
          if(x.id==='inline.generated'&&Array.isArray(p))for(const [i,v] of p.entries())assets[i]=v;
          break;
      }
    }
    const order=[...new Set([...list(sourceData.catalogo_telas?.pages).map(p=>p.id),...Object.keys(screens)])].filter(id=>has(screens,id));
    const title=firstTitle(source,manifest);
    const model={title,manifest,screens,components,layouts,styles,tokens,resources,scenarios,journeys:journeys.length?journeys:list(sourceData.jornadas),meta:sourceData.metadados||dict(),catalog:sourceData.catalogo_telas||{},fixtures:sourceData.interacoes?.session||{},assets,screenIds:order};
    validate(model);
    return model;
  }
  function firstTitle(source,manifest){
    const heading=source.match(/^#\s+([^\n]+)/m)?.[1]?.trim();
    return heading||manifest.projectId||'Projeto Markdown';
  }
  function scopeRule(model,scope,id){return has(scope?.styles?.rules,id)?scope.styles.rules[id]:model.styles[id]}
  function validate(model){
    const usedComponents=new Set(),errors=[];
    function tree(n,scope,owner,seen){
      if(!n||typeof n!=='object'){errors.push(owner+': árvore ausente');return;}
      if(!n.id||Boolean(n.type)===Boolean(n.componentRef))errors.push(owner+': nó inválido '+n.id);
      if(seen.has(n.id))errors.push(owner+': ID local duplicado '+n.id);seen.add(n.id);
      if(n.componentRef){
        if(!has(model.components,n.componentRef))errors.push(owner+': componente não encontrado '+n.componentRef);
        else usedComponents.add(n.componentRef);
      }
      for(const ref of list(n.styleRefs))if(!scopeRule(model,scope,ref))errors.push(owner+': regra não encontrada '+ref);
      for(const ch of list(n.children))tree(ch,scope,owner,seen);
      for(const chs of Object.values(n.slots||{}))for(const ch of list(chs))tree(ch,scope,owner,seen);
    }
    for(const [id,p] of Object.entries(model.screens)){
      const states=list(p.states),structs=list(p.structure);
      if(!states.length||!structs.length){errors.push('Tela sem estado/estrutura: '+id);continue}
      const ids=new Set(structs.map(s=>String(s.id)));
      if(ids.size!==structs.length||new Set(states.map(s=>String(s.id))).size!==states.length)errors.push('IDs repetidos em '+id);
      for(const s of structs){tree(s.elements,s,id+'/'+s.id,new Set());if(s.layoutRef&&!has(model.layouts,s.layoutRef))errors.push(id+': layout não encontrado '+s.layoutRef)}
      for(const state of states)if(!ids.has(String(state.structureRef)))errors.push(id+': estado sem estrutura '+state.id);
    }
    for(const [id,l] of Object.entries(model.layouts))tree(l.structure?.elements,l.structure,id,new Set());
    // Valida as dependências de componentes alcançáveis e variantes estruturais.
    const visited=new Set(),active=new Set();
    function component(id){
      if(active.has(id)){errors.push('Ciclo de componentes: '+id);return}
      if(visited.has(id)||!has(model.components,id))return;
      active.add(id);const c=model.components[id];
      if(!c.structure?.elements){errors.push('Componente utilizado sem estrutura: '+id);active.delete(id);return;}
      function scan(n){
        if(n.componentRef)component(n.componentRef);
        for(const ch of list(n.children))scan(ch);for(const a of Object.values(n.slots||{}))for(const ch of list(a))scan(ch);
      }
      tree(c.structure.elements,c.structure,id,new Set());scan(c.structure.elements);
      for(const v of list(c.variants))if(v.structure?.elements){tree(v.structure.elements,v.structure,id+'/'+v.id,new Set());scan(v.structure.elements);}
      active.delete(id);visited.add(id);
    }
    for(const id of usedComponents)component(id);
    // Journeys may contain historical references; don't invent missing screens. They are filtered in the UI.
    if(errors.length)fail(errors.slice(0,12).join(' · ')+(errors.length>12?' · +'+(errors.length-12)+' erros':''));
  }
  return Object.freeze({parse,validate,scopeRule});
});
