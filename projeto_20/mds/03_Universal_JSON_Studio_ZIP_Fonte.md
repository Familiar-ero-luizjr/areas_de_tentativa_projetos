# Universal JSON Studio — representação textual do ZIP de fontes

Cada subseção contém o conteúdo integral do arquivo indicado. O HTML distribuído está no MD 02 e o JSON de entrada no MD 01; não são duplicados no pacote. Nenhum código foi executado.

## 1. Documentação e build

### `README.md`

```markdown
# Universal JSON Studio — proposta V1 para revisão estática

## Escopo
Motor novo, sem dependência do frontend ou de motores históricos. O documento de entrada é o MD com um único bloco JSON ou um JSON puro. A distribuição é um HTML único offline; dados são importados localmente, não duplicados no código. O JSON de referência permanece separado. Não há execução de negócio, servidor, CDN nem homologação nesta entrega.

## Organização
- `src/worker/core.js`: envelope, registro por kind/id, validação estrutural parcial, grafo reverso, histórico de valores.
- `src/worker/compiler.js`: composição determinística, slots, bindings, estilos compartilhados, variantes, responsividade, IR, diagnósticos.
- `src/worker/rpc.js`: protocolo, árvore paginada, busca cooperativa, exportação e evidências.
- `src/studio/dom.js`: adaptador DOM, allowlist CSS, iframe isolado sem scripts, inspeção.
- `src/studio/app.js`: interface, seleção, worker, prévia, comparação lado a lado e árvore virtualizada.
- `src/studio/styles.css`: estilos da ferramenta, não do protótipo.
- `src/index.html`: shell.
- `build.py`: empacotamento reprodutível com Python padrão.

## Ordem de leitura e montagem
1. Conferir o JSON de referência e o envelope. A versão observada contém `manifest`, `records`, `indexes`.
2. Ler core e compiler. A raiz existente já contém as regiões; não injeta layout adicional.
3. Ler RPC e adaptador DOM.
4. Ler app, CSS e shell.
5. O build combina as fontes sem carregar dados. O HTML distribuído corresponde ao mesmo código.

## Contrato de segurança e limitações
- Estruturas fotográficas propostas não são estados de execução. Associação das fotos continua candidata. Screenshots não são nós de renderização.
- A validação do envelope, referências e ciclos é parcial; não substitui JSON Schema oficial nem validação completa de comportamento. Diagnósticos têm limite explícito.
- Slots, condições, variantes e aliases são resolvidos conforme o subconjunto presente nos registros consultados; nenhum fallback silencioso para componente ausente.
- `layoutRef` separado, mapa especializado, ações/navegação de negócio, fontes incorporadas, integrações e comparação automática de pixels são pendências. Não há promessa de equivalência visual.
- Os controles nativos do DOM são uma prévia local; não há persistência de interações de negócio. Edição limitada a valores escalares permitidos; índices derivados e status de evidências precisam ser reconciliados antes de integração ao mestre.
- O worker recebe o arquivo, mantém o documento e envia IR da tela ativa; a árvore carrega páginas de 100 e monta somente linhas próximas à viewport. Busca limitada a 150 ocorrências, sem pesquisa em strings de mais de 4 KiB.
- Não há medições de desempenho nem teste de navegador nesta etapa. Requer navegador com Web Workers, Blob e iframe srcdoc. Revisar CSP e compatibilidade file:// antes de homologação.
- Não modificar o JSON oficial automaticamente. Exportar uma proposta e reconciliar com a fonte mestre.

## Plano de revisão estática
Verificar: schema e tipos; precedência de estilo; escopo dos bindings; paths de slots; condições e estados; segurança do adaptador; identidade e referência; limites de memória; cancelamento; edição e impacto; correspondência entre fonte e HTML. Após aprovação estática, executar testes unitários de compilação e testes reais de navegador com as referências fotográficas.
```

### `build.py`

```python
"""Empacota fontes locais em HTML único; não executa o Studio."""
from pathlib import Path

root = Path(__file__).resolve().parent
def read(path):
    return (root / path).read_text(encoding="utf-8")
def join(paths):
    return "\n".join(read(path) for path in paths)
shell = read("src/index.html")
parts = {
    "/*__CSS__*/": read("src/studio/styles.css"),
    "/*__WORKER__*/": join(["src/worker/core.js", "src/worker/compiler.js", "src/worker/rpc.js"]),
    "/*__APP__*/": join(["src/studio/dom.js", "src/studio/app.js"]),
}
# Substituição de marcadores em uma única passagem.
import re
for token in parts:
    if shell.count(token) != 1:
        raise ValueError(f"Marcador inválido: {token}")
for token, code in parts.items():
    if token != "/*__CSS__*/" and re.search(r"</script", code, re.I):
        raise ValueError("Fechamento de script no código incorporado")
out = re.sub("|".join(re.escape(k) for k in parts), lambda m: parts[m.group(0)], shell)
(root / "Universal_JSON_Studio.html").write_text(out, encoding="utf-8")
```

## 2. Motor — Web Worker

### `src/worker/core.js`

````javascript
"use strict";
const own=(o,k)=>o!=null&&Object.prototype.hasOwnProperty.call(o,k);
const object=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const list=v=>Array.isArray(v)?v:[];
const safeKey=k=>!["__proto__","constructor","prototype"].includes(String(k));
const pathGet=(o,path)=>{for(const k of path){if(!safeKey(k)||!own(o,k))return undefined;o=o[k]}return o};
let model=null, registry=new Map(), revision=0, history=[], redo=[], catalog=[], issues=[], consumers=new Map();
const key=(kind,id)=>JSON.stringify([kind,id]);
const rec=(kind,id)=>registry.get(key(kind,id));
const recordPath=r=>["records",r.index,"payload"];
const pushIssue=(out,code,path,message,severity="error")=>{if(out.length<500)out.push({code,path,message,severity})};
function structures(p){return Array.isArray(p?.structure)?p.structure:object(p?.structure)?[p.structure]:[]}
function walkNodes(node,fn,path=[],depth=0){
  if(depth>128||!object(node))return;
  fn(node,path);
  list(node.children).forEach((n,i)=>walkNodes(n,fn,[...path,"children",i],depth+1));
  if(object(node.slots))for(const [k,items] of Object.entries(node.slots))list(Array.isArray(items)?items:[items]).forEach((n,i)=>walkNodes(n,fn,[...path,"slots",k,i],depth+1));
}
function validateAndIndex(value){
  if(!object(value)||!object(value.manifest)||!Array.isArray(value.records)||!object(value.indexes))throw Error("Envelope manifest/records/indexes inválido.");
  const map=new Map(), errors=[], reverse=new Map(), screens=[], evidence=[], edges=new Map();
  const blocks=["identity","classification","structure","states","navigation","interactions","data","mocks"];
  for(const [i,r] of value.records.entries()){
    if(!object(r)||typeof r.kind!=="string"||typeof r.id!=="string"||!own(r,"payload"))throw Error("Registro inválido em records/"+i);
    const k=key(r.kind,r.id);if(map.has(k))throw Error("Identidade duplicada: "+r.kind+"/"+r.id);
    map.set(k,{...r,index:i});
  }
  const shared=map.get(key("style","shared_exact_rules"))?.payload?.rules||{};
  for(const r of map.values()){
    const p=r.payload, base=recordPath(r);
    if(r.kind==="visual_evidence"){
      const {assetRefs,compositionRef,screenRefCandidate,stateRefCandidate,associationStatus,captureName,journey}=p;
      evidence.push({id:r.id,assetRefs,compositionRef,screenRefCandidate,stateRefCandidate,associationStatus,captureName,journey});
      for(const a of list(assetRefs))if(!map.has(key("asset",a)))pushIssue(errors,"ASSET_REF",base,"Asset ausente: "+a);
    }
    if(r.kind==="screen"){
      for(const b of blocks)if(!own(p,b))pushIssue(errors,"BLOCK",base,"Bloco ausente: "+b);
      const st=structures(p);
      screens.push({id:r.id,name:p.identity?.name||r.id,states:list(p.states).map(({id,name,structureRef})=>({id,name,structureRef})),structures:st.map(s=>s.id)});
      for(const state of list(p.states))if(!st.some(s=>s.id===state.structureRef))pushIssue(errors,"STATE_STRUCTURE",base,"Estrutura ausente: "+state.structureRef);
    }
    if(!["screen","component"].includes(r.kind))continue;
    for(const [j,s] of structures(p).entries()){
      const sp=[...base,"structure",...(Array.isArray(p.structure)?[j]:[])];
      const local=s.styles?.rules||{},aliases=s.styles?.sharedRules||{}, ids=new Set();
      for(const [alias,ref] of Object.entries(aliases))if(!own(shared,ref))pushIssue(errors,"STYLE_ALIAS",sp,"Regra compartilhada ausente: "+alias+" → "+ref);
      walkNodes(s.elements,(n,np)=>{
        const at=[...sp,"elements",...np];
        if(typeof n.id!=="string"||ids.has(n.id))pushIssue(errors,"NODE_ID",at,"ID local inválido ou repetido: "+n.id);
        ids.add(n.id);
        if(Boolean(n.type)===Boolean(n.componentRef))pushIssue(errors,"NODE_KIND",at,"Exige type OU componentRef.");
        if(n.componentRef){
          if(!map.has(key("component",n.componentRef)))pushIssue(errors,"COMPONENT_REF",at,"Componente ausente: "+n.componentRef);
          if(!reverse.has(n.componentRef))reverse.set(n.componentRef,new Set());
          reverse.get(n.componentRef).add(r.kind+"/"+r.id);
          if(r.kind==="component"){if(!edges.has(r.id))edges.set(r.id,new Set());edges.get(r.id).add(n.componentRef)}
        }
        for(const ref of list(n.styleRefs))if(!own(local,ref)&&!own(aliases,ref))pushIssue(errors,"STYLE_REF",at,"Estilo ausente: "+ref);
      });
    }
  }
  const done=new Set(), active=new Set();
  function cycle(id){if(active.has(id)){pushIssue(errors,"CYCLE",[],"Ciclo de componentes: "+id);return}if(done.has(id))return;active.add(id);for(const x of edges.get(id)||[])cycle(x);active.delete(id);done.add(id)}
  for(const id of edges.keys())cycle(id);
  return {map,errors,reverse,screens:screens.sort((a,b)=>a.name.localeCompare(b.name,"pt-BR")),evidence};
}
function adopt(value,reset=true){
  const a=validateAndIndex(value); model=value;registry=a.map;issues=a.errors;consumers=a.reverse;catalog=a.screens;
  if(reset){history=[];redo=[]}
  revision++;
  return {revision,manifest:{projectId:model.manifest.projectId,status:model.manifest.status,contractTarget:model.manifest.contractTarget},records:model.records.length,catalog,evidence:a.evidence,issues};
}
function parseDocument(raw){
  let s=raw.replace(/^\uFEFF/,"").trim();
  if(s.startsWith("```")){
    const m=s.match(/^```json[ \t]*\r?\n([\s\S]*)\r?\n```[ \t]*$/i);
    if(!m)throw Error("MD deve conter exatamente um bloco fenced json.");
    s=m[1];
  }
  return JSON.parse(s);
}
function scalar(v){return v===null||["string","number","boolean"].includes(typeof v)}
function mutate(path,value){
  if(!Array.isArray(path)||!path.every(safeKey)||!scalar(value))throw Error("Patch inválido.");
  // Somente valores de conteúdo no payload; IDs/referências/tipos/condições não são editáveis neste piloto.
  if(path[0]!=="records"||!Number.isInteger(path[1])||path[2]!=="payload")throw Error("Edite somente um valor escalar dentro de payload.");
  const permitted=path.some(k=>["rules","values","text","style","nodeStyleOverrides","appearanceStyles","default"].includes(k));
  if(!permitted||path.some(k=>["id","ref","componentRef","styleRefs","sharedRules","source","dataUri","sha256","assetRefs","type","visibleWhen","conditions","structureRef","navigationRef","variants","responsive","when"].includes(k)))throw Error("Campo estrutural/protegido: edição bloqueada.");
  const parent=pathGet(model,path.slice(0,-1)),k=path.at(-1),before=pathGet(model,path);
  if(!parent||!own(parent,k)||!scalar(before)||typeof before!==typeof value||before===null||value===null)throw Error("Preserve o tipo escalar original.");
  if(typeof value==="number"&&!Number.isFinite(value))throw Error("Número inválido.");
  parent[k]=value;
  revision++;
  return {path,before,value};
}
````

### `src/worker/compiler.js`

```javascript
// IR: estrutura resolvida, sem DOM e sem HTML/JS executável proveniente do documento.
const UNRESOLVED=Symbol("unresolved");
function compile(request){
  const r=rec("screen",request.screenId);
  if(!r)throw Error("Tela não encontrada.");
  const p=r.payload, width=Number(request.width), height=Number(request.height);
  if(!Number.isFinite(width)||width<240||width>3000||!Number.isFinite(height)||height<300||height>3000)throw Error("Viewport inválido.");
  const state=list(p.states).find(s=>s.id===request.stateId);
  const preview=request.mode==="evidence";
  const ev=preview?rec("visual_evidence",request.evidenceId):null;
  if(preview&&(!ev||ev.payload.compositionRef?.screenRef!==r.id))throw Error("Evidência sem composição proposta para esta tela.");
  if(!preview&&!state)throw Error("Estado inválido.");
  const structureId=preview?ev.payload.compositionRef.structureRef:state.structureRef;
  const si=structures(p).findIndex(s=>s.id===structureId), st=structures(p)[si];
  if(!st)throw Error("Estrutura não encontrada: "+structureId);
  const diagnostics=[], shared=rec("style","shared_exact_rules")?.payload?.rules||{};
  const sourceAssets=rec("source_data","assets/inline.generated.json")?.payload||[];
  const context=Object.assign(Object.create(null),p.data?.values?.menuContext||{});
  const data=Object.assign(Object.create(null),p.data?.values||{});
  const local=Object.assign(Object.create(null),p.data?.local||{});
  const effectiveState=preview?list(p.states).find(s=>s.id===ev.payload.stateRefCandidate):state;
  // Cenário escolhido: restrições unitárias explícitas podem fornecer contexto de simulação.
  // Não escolher um valor arbitrário entre várias alternativas.
  for(const c of list(effectiveState?.conditions)){
    const parts=typeof c.ref==="string"?c.ref.split("."):[];
    const target=parts[0]==="context"?context:parts[0]==="data"?data:parts[0]==="local"?local:null;
    if(target&&parts.length===2&&safeKey(parts[1])){
      if(Array.isArray(c.in)&&c.in.length===1)target[parts[1]]=c.in[0];
      else if(own(c,"eq"))target[parts[1]]=c.eq;
    }
  }
  const rootEnv={data,local,context,state:effectiveState||{},layout:{fullBleed:st.layoutVariant==="full_bleed"},props:{},componentData:{}};
  const base=[...recordPath(r),"structure",si];
  let count=0;
  const emit=(code,path,message,severity="error")=>pushIssue(diagnostics,code,path,message,severity);
  const resolve=(value,env,path)=>{
    if(Array.isArray(value))return value.map(x=>resolve(x,env,path));
    if(!object(value))return value;
    if(typeof value.ref==="string"){
      const found=pathGet(env,value.ref.split("."));
      if(found!==undefined)return found;
      if(own(value,"default"))return resolve(value.default,env,path);
      if(own(value,"fallback"))return resolve(value.fallback,env,path);
      emit("BINDING",path,"Binding sem valor: "+value.ref,"warning");return UNRESOLVED;
    }
    const out=Object.create(null);for(const [k,v] of Object.entries(value))if(safeKey(k))out[k]=resolve(v,env,path);
    return out;
  };
  function test(c,env,path){
    if(typeof c==="boolean")return c;
    if(!object(c)){emit("CONDITION",path,"Condição não suportada");return UNRESOLVED}
    if(Array.isArray(c.all)||Array.isArray(c.any)){
      const vals=(c.all||c.any).map(v=>test(v,env,path));
      if(c.all){if(vals.includes(false))return false;return vals.includes(UNRESOLVED)?UNRESOLVED:true}
      if(vals.includes(true))return true;return vals.includes(UNRESOLVED)?UNRESOLVED:false;
    }
    if(own(c,"not")){let v=test(c.not,env,path);return v===UNRESOLVED?v:!v}
    if(Array.isArray(c.eq)&&c.eq.length===2){let [a,b]=c.eq.map(v=>resolve(v,env,path));return a===UNRESOLVED||b===UNRESOLVED?UNRESOLVED:Object.is(a,b)}
    if(typeof c.ref==="string"){
      const v=resolve({ref:c.ref},env,path);if(v===UNRESOLVED)return v;
      if(Array.isArray(c.in))return c.in.includes(v);
      if(own(c,"eq"))return Object.is(v,c.eq);
      return Boolean(v);
    }
    emit("CONDITION",path,"Operador de condição não suportado");return UNRESOLVED;
  }
  function applyRule(out,rule,env,path){
    if(!object(rule)){emit("STYLE",path,"Regra inválida");return}
    for(const [k,v] of Object.entries(rule))if(!["responsive","variants"].includes(k)&&safeKey(k))out[k]=resolve(v,env,path);
    for(const variant of list(rule.variants))if(test(variant.when,env,path)===true)applyRule(out,variant.style,env,path);
    for(const bp of list(rule.responsive))if((bp.minWidth==null||width>=bp.minWidth)&&(bp.maxWidth==null||width<=bp.maxWidth))applyRule(out,bp.style,env,path);
  }
  function styling(n,scope,env,path,extra=[]){
    const out=Object.create(null);
    const rules=scope?.styles?.rules||{},aliases=scope?.styles?.sharedRules||{};
    for(const ref of [...list(n.styleRefs),...extra]){
      if(own(rules,ref)&&own(aliases,ref)){emit("STYLE_CONFLICT",path,"Regra local e alias concorrentes: "+ref);continue}
      const rule=own(rules,ref)?rules[ref]:own(aliases,ref)?shared[aliases[ref]]:undefined;
      if(rule)applyRule(out,rule,env,path);else emit("STYLE_REF",path,"Estilo não resolvido: "+ref);
    }
    return out;
  }
  function clean(v){
    if(v===UNRESOLVED)return null;
    if(Array.isArray(v))return v.map(clean);
    if(object(v)){const o=Object.create(null);for(const [k,x] of Object.entries(v))if(x!==UNRESOLVED&&safeKey(k))o[k]=clean(x);return o}
    return v;
  }
  const knownTypes=new Set(["column","row","container","grid","stack","scroll","box","text","button","link","image","input","form","slot"]);
  function placeholder(path,label){return [{type:"diagnostic",id:"diagnostic",text:label,path,props:{},style:{},children:[]}]}
  function asset(value,path){
    if(typeof value!=="string")return null;
    const m=value.match(/^@AJ_ASSET:(\d+)$/);
    if(m)value=sourceAssets[Number(m[1])];
    if(typeof value==="string"&&/^data:image\/(?:png|jpeg|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=\r\n]+$/i.test(value))return value;
    emit("IMAGE",path,"Imagem não resolvida ou formato externo não permitido","warning");return null;
  }
  function visit(n,scope,env,path,stack=[],depth=0,slotCtx=null,variant=null,root=false,skipRepeat=false,instancePath=null){
    if(++count>12000||depth>100)throw Error("Limite seguro de composição atingido.");
    if(!object(n))return placeholder(path,"Nó inválido");
    if(n.repeat&&!skipRepeat){
      const items=resolve(n.repeat.source,env,path), alias=n.repeat.as;
      if(!Array.isArray(items)||typeof alias!=="string"||!safeKey(alias)){emit("REPEAT",path,"Repetição sem fonte/alias válido");return placeholder(path,"Repetição não resolvida")}
      if(items.length>500){emit("REPEAT_LIMIT",path,"Repetição excede 500 itens");return placeholder(path,"Limite de repetição")}
      return items.flatMap((item,i)=>visit(n,scope,{...env,[alias]:item},path,stack,depth+1,slotCtx,variant,root,true,[...(instancePath||path),"repeat",i]));
    }
    if(own(n,"visibleWhen")){
      const visible=test(n.visibleWhen,env,path);
      if(visible===UNRESOLVED)return placeholder(path,"Visibilidade não resolvida");
      if(!visible)return [];
    }
    if(n.componentRef){
      const c=rec("component",n.componentRef);
      if(!c||stack.includes(n.componentRef)){emit("COMPONENT",path,"Componente ausente ou cíclico: "+n.componentRef);return placeholder(path,"Componente não resolvido: "+n.componentRef)}
      const cp=c.payload, cs=structures(cp)[0];
      if(!cs){emit("COMPONENT_STRUCTURE",path,"Componente sem estrutura");return placeholder(path,"Componente sem estrutura")}
      const props=Object.create(null), supplied=resolve(n.properties||{},env,path);
      for(const def of list(cp.properties))if(own(def,"default"))props[def.id]=resolve(def.default,env,path);
      Object.assign(props,supplied);
      for(const def of list(cp.properties)){
        const v=props[def.id];
        if(def.required&&(v===undefined||v===UNRESOLVED||v===null))emit("PROP_REQUIRED",path,"Propriedade obrigatória: "+def.id);
        if(v!==undefined&&v!==UNRESOLVED&&["string","boolean","number","object"].includes(def.type)&&typeof v!==def.type)emit("PROP_TYPE",path,"Tipo incompatível: "+def.id,"warning");
      }
      const named=object(n.slots)?n.slots:{}, slots={...named};
      if(list(n.children).length){if(own(slots,"default"))emit("SLOT_CONFLICT",path,"Slot default e children concorrentes");else slots.default=n.children}
      const declarations=list(cp.slots);
      for(const def of declarations)if(def.required&&!own(slots,def.id))emit("SLOT_REQUIRED",path,"Slot obrigatório ausente: "+def.id);
      // A árvore real declara os slots; sem slot não se injeta conteúdo em posição arbitrária.
      const declared=new Set();walkNodes(cs.elements,x=>{if(x.type==="slot")declared.add(x.properties?.name)});
      for(const name of Object.keys(slots))if(!declared.has(name))emit("SLOT_UNKNOWN",path,"Slot não definido: "+name);
      const vr=props.variant, v=typeof vr==="string"?cp.variants?.[vr]:null;
      if(typeof vr==="string"&&vr!=="default"&&!v)emit("VARIANT",path,"Variante não encontrada: "+vr);
      const appearance=cp.appearanceStyles?.[props.appearance];
      const nextEnv={...env,props,componentData:cp.data?.values||{}};
      const source=[...recordPath(c),"structure",...(Array.isArray(cp.structure)?[0]:[]),"elements"];
      const resolved=visit(cs.elements,cs,nextEnv,source,[...stack,c.id],depth+1,{slots,named,scope,env,path,stack,variant,slotCtx},{...v,appearance},true,false,instancePath||path);
      const instanceStyle=styling(n,scope,env,path);
      for(const item of resolved){item.style={...item.style,...clean(instanceStyle)};item.instancePath=instancePath||path;item.componentId=c.id;item.variant=typeof vr==="string"?vr:null;item.props={...item.props,layoutRegion:clean(props.layoutRegion)}}
      return resolved;
    }
    if(!knownTypes.has(n.type)){emit("NODE_TYPE",path,"Tipo não suportado: "+n.type);return placeholder(path,"Tipo não suportado: "+n.type)}
    const props=resolve(n.properties||{},env,path);
    if(n.type==="slot"){
      const name=props.name;
      if(!slotCtx||!own(slotCtx.slots,name))return [];
      const raw=slotCtx.slots[name], children=Array.isArray(raw)?raw:[raw];
      return children.flatMap((x,i)=>visit(x,slotCtx.scope,slotCtx.env,[...slotCtx.path,...(own(slotCtx.named,name)?["slots",name,...(Array.isArray(raw)?[i]:[])]:["children",i])],slotCtx.stack,depth+1,slotCtx.slotCtx,slotCtx.variant,false,false,instancePath||path));
    }
    const style=styling(n,scope,env,path,root?list(variant?.styleRefs):[]);
    if(root&&variant?.style)applyRule(style,variant.style,env,path);
    if(root&&variant?.appearance)applyRule(style,variant.appearance,env,path);
    if(variant?.nodeStyleOverrides?.[n.id])applyRule(style,variant.nodeStyleOverrides[n.id],env,path);
    const text=own(n,"text")?resolve(n.text,env,path):null;
    const val=own(n,"value")?resolve(n.value,env,path):props.value;
    const children=list(n.children).flatMap((x,i)=>visit(x,scope,env,[...path,"children",i],stack,depth+1,slotCtx,variant,false,false,instancePath));
    if(n.type==="image")props.source=asset(props.source,path);
    if(props.action)emit("ACTION_PREVIEW",path,"Ação apenas inspecionável; não executada","info");
    return [{id:n.id,type:n.type,path,instancePath,componentId:stack.at(-1)||null,text:clean(text),value:clean(val),props:clean(props),style:clean(style),children}];
  }
  // O envelope atual contém raízes já compostas. Não injeta layout_base ou header de novo.
  // Um layoutRef separado exigiria contrato de montagem explícito; falha visível.
  if(st.layoutRef||p.layoutRef){emit("LAYOUT_REF",base,"Layout externo ainda não suportado nesta revisão");return {revision,tree:placeholder(base,"Layout externo pendente"),diagnostics,structureId,preview,width,height}}
  if(!st.elements)throw Error("Estrutura sem elements.");
  const tree=visit(st.elements,st,rootEnv,[...base,"elements"]);
  if(p.data?.values?.locationMap)emit("RESOURCE_MAP",base,"Mapa: recurso especializado não implementado; sem substituição automática.","warning");
  return {revision,tree,diagnostics,structureId,preview,width,height};
}
```

### `src/worker/rpc.js`

````javascript
function treePage(path,offset=0){
  const v=pathGet(model,path);
  if(v===undefined)throw Error("Caminho inexistente.");
  const entries=v!==null&&typeof v==="object"?Object.keys(v):[];
  const rows=entries.slice(offset,offset+100).map(k=>{
    const x=v[k], childKey=Array.isArray(v)?Number(k):k;
    const branch=x!==null&&typeof x==="object";
    return {key:childKey,path:[...path,childKey],branch,kind:Array.isArray(x)?"array":x===null?"null":typeof x,
      size:branch?Object.keys(x).length:null,summary:branch?null:typeof x==="string"?x.slice(0,160):x,
      truncated:typeof x==="string"&&x.length>160};
  });
  return {rows,total:entries.length,next:offset+rows.length<entries.length?offset+rows.length:null};
}
async function search(query,seq){
  const q=query.trim().toLocaleLowerCase("pt-BR");if(q.length<2)throw Error("Informe pelo menos dois caracteres.");
  const todo=[{v:model,path:[]}], hits=[];let n=0;
  while(todo.length&&hits.length<150){
    if(seq!==searchSeq)throw Error("Busca cancelada.");
    const {v,path}=todo.pop(),k=String(path.at(-1)??"");
    const branch=v!==null&&typeof v==="object";
    if(k.toLowerCase().includes(q)||typeof v==="string"&&v.length<=4096&&v.toLowerCase().includes(q)){
      hits.push({path,key:k,branch,kind:Array.isArray(v)?"array":v===null?"null":typeof v,size:branch?Object.keys(v).length:null,summary:branch?null:typeof v==="string"?v.slice(0,160):v});
    }
    if(branch)for(const k of Object.keys(v).reverse())if(safeKey(k))todo.push({v:v[k],path:[...path,Array.isArray(v)?Number(k):k]});
    if(++n%3000===0)await new Promise(r=>setTimeout(r,0));
  }
  return {hits,limited:hits.length===150,visited:n};
}
let searchSeq=0, loadSeq=0;
self.onmessage=async ({data:m})=>{
  const {id,op,args={}}=m;
  try{
    let out;
    switch(op){
      case "load":{
        const seq=++loadSeq;searchSeq++;
        if(!args.file||args.file.size>150*1024*1024)throw Error("Arquivo inválido ou acima do limite de 150 MiB.");
        const value=parseDocument(await args.file.text());
        if(seq!==loadSeq)throw Error("Importação substituída.");
        out=adopt(value);break;
      }
      case "compile":out=compile(args);break;
      case "tree":out=treePage(args.path,args.offset);break;
      case "search":out=await search(args.query,++searchSeq);break;
      case "cancelSearch":searchSeq++;out=true;break;
      case "value":{
        const v=pathGet(model,args.path);
        if(!scalar(v))throw Error("Selecione um valor escalar.");
        if(typeof v==="string"&&v.length>100000)throw Error("Valor longo: use a exportação integral.");
        out=v;break;
      }
      case "edit":{searchSeq++;const patch=mutate(args.path,args.value);history.push(patch);redo=[];out={revision};break}
      case "undo":{searchSeq++;const patch=history.pop();if(patch){mutate(patch.path,patch.before);redo.push(patch)}out={revision};break}
      case "redo":{searchSeq++;const patch=redo.pop();if(patch){mutate(patch.path,patch.value);history.push(patch)}out={revision};break}
      case "export":{
        const json=JSON.stringify(model,null,2);
        out=new Blob([args.markdown?"```json\n"+json+"\n```\n":json],{type:args.markdown?"text/markdown":"application/json"});break;
      }
      case "evidence":{
        const e=rec("visual_evidence",args.id), asset=rec("asset",args.assetId);
        if(!e||!asset||!list(e.payload.assetRefs).includes(asset.id)||asset.payload.purpose!=="visual_evidence_only")throw Error("Evidência inválida.");
        out={dataUri:asset.payload.dataUri,width:asset.payload.width,height:asset.payload.height,status:e.payload.associationStatus};break;
      }
      case "consumers":{
        // Grafo reverso transitivo, sem inferir associação por nome.
        const seen=new Set(), queue=[args.id], comps=new Set();
        while(queue.length){const id=queue.pop();if(comps.has(id))continue;comps.add(id);
          for(const c of consumers.get(id)||[]){seen.add(c);if(c.startsWith("component/"))queue.push(c.slice(10))}
        }
        out=[...seen].sort();break;
      }
      default:throw Error("Operação não suportada.");
    }
    self.postMessage({id,ok:true,out});
  }catch(e){self.postMessage({id,ok:false,error:String(e?.message||e)})}
};
````

## 3. Studio — interface e adaptador

### `src/studio/dom.js`

```javascript
// Adaptador DOM: somente nós conhecidos e valores declarados. Nenhum innerHTML do JSON.
const $=id=>document.getElementById(id);
const px=v=>typeof v==="number"?`${v}px`:String(v);
const unitless=new Set(["fontWeight","opacity","flexGrow","flexShrink","zIndex","order","gridColumn","gridRow"]);
const cssKeys=new Set(`display width height minWidth minHeight maxWidth maxHeight padding paddingTop paddingRight paddingBottom paddingLeft margin marginTop marginRight marginBottom marginLeft gap rowGap columnGap backgroundColor color borderColor borderWidth borderStyle borderRadius borderTopColor borderRightColor borderBottomColor borderLeftColor borderTopWidth borderRightWidth borderBottomWidth borderLeftWidth borderTopStyle borderRightStyle borderBottomStyle borderLeftStyle borderTopLeftRadius borderTopRightRadius borderBottomLeftRadius borderBottomRightRadius fontFamily fontSize fontWeight fontStyle lineHeight letterSpacing textAlign textDecorationLine textTransform whiteSpace overflowWrap textOverflow listStyleType objectFit objectPosition opacity flexGrow flexShrink flexBasis flexWrap flexDirection alignItems alignSelf justifyItems justifyContent position top right bottom left zIndex overflowX overflowY boxSizing boxShadow accentColor order gridColumn gridRow gridTemplateColumns gridTemplateRows transform backgroundImage`.split(" "));
function safeCss(v){return typeof v==="string"&&!/url\s*\(|expression\s*\(|@import|javascript:|[{};]/i.test(v)}
function styleNode(el,s,viewport,report){
  const style=el.style;
  function set(k,v){
    if(v==null)return;
    let str=typeof v==="number"?(unitless.has(k)||k==="lineHeight"&&v<=4?String(v):px(v)):String(v);
    // Em prévia com iframe, viewport units são resolvidas pelo browser dentro dele.
    if(!cssKeys.has(k)||!safeCss(str)){report("Propriedade CSS não suportada: "+k);return}
    if(!CSS.supports(k.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),str)){report("Valor CSS inválido: "+k+"="+str.slice(0,80));return}
    style[k]=str;
  }
  for(const [k,v] of Object.entries(s||{})){
    if(k==="columns"||k==="rows"){if(Array.isArray(v))set(k==="columns"?"gridTemplateColumns":"gridTemplateRows",v.map(px).join(" "));continue}
    if(k==="direction"){set("flexDirection",v);if(!style.display)style.display="flex";continue}
    if(k==="layout"){if(["grid","flex","block"].includes(v))set("display",v);else report("Layout não suportado: "+v);continue}
    if(k==="block"||k==="inline"||k==="contents"){if(v===true)set("display",k==="contents"?"contents":k==="inline"?"inline":"block");continue}
    if(k==="shadow"&&Array.isArray(v)){set("boxShadow",v.map(x=>[x.inset?"inset":"",px(x.offsetX??0),px(x.offsetY??0),px(x.blur??0),px(x.spread??0),x.color].filter(Boolean).join(" ")).join(", "));continue}
    if(k==="gradient"&&v?.type==="linear"){const stops=(v.stops||[]).map(x=>`${x.color}${typeof x.position==="number"?" "+(x.unit==="fraction"?x.position*100:x.position)+"%":""}`);set("backgroundImage",`linear-gradient(${v.angle??180}deg,${stops.join(",")})`);continue}
    if(k==="transform"&&Array.isArray(v?.matrix)&&v.matrix.length===6&&v.matrix.every(Number.isFinite)){set("transform",`matrix(${v.matrix.join(",")})`);continue}
    if(typeof v==="object"){report("Estilo não escalar: "+k);continue}
    set(k,v);
  }
}
const imageAllowed=v=>typeof v==="string"&&/^data:image\/(?:png|jpeg|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=\r\n]+$/i.test(v);
function mountIR(doc,tree,viewport,onSelect,report){
  const frag=doc.createDocumentFragment();
  let total=0;
  function make(n){
    if(++total>12000)throw Error("Limite de elementos DOM atingido.");
    let el;const p=n.props||{};
    const tags={column:"div",row:"div",grid:"div",stack:"div",scroll:"div",container:"div",box:"div",text:"span",button:"button",link:"button",image:"img",form:"form",diagnostic:"div"};
    if(n.type==="input"){
      const t=p.type||"text";
      el=doc.createElement(t==="select"?"select":t==="multiline"?"textarea":"input");
      if(t==="select")for(const opt of Array.isArray(p.options)?p.options:[]){const o=doc.createElement("option");o.value=String(opt.value??"");o.textContent=String(opt.label??"");o.disabled=Boolean(opt.disabled);el.append(o)}
      else if(t!=="multiline"){const allowed=["text","email","password","tel","checkbox","radio","number","time","date","range","search","file"];el.type=allowed.includes(t)?t:"text";if(!allowed.includes(t))report("Tipo de input não suportado: "+t)}
      if(el.type!=="file"&&n.value!=null&&typeof n.value!=="object")el.value=String(n.value);
      if(["checkbox","radio"].includes(el.type))el.checked=Boolean(p.checked??n.value===true);
      for(const k of ["name","placeholder","min","max","step","inputMode"])if(p[k]!=null)el[k]=String(p[k]);
      el.required=Boolean(p.required);el.disabled=Boolean(p.disabled)||el.type==="file";
    }else{
      let tag=tags[n.type];
      if(n.type==="text"&&p.role==="heading"&&Number.isInteger(p.level)&&p.level>=1&&p.level<=6)tag="h"+p.level;
      if(!tag)throw Error("Tipo de IR desconhecido: "+n.type);
      el=doc.createElement(tag);
      if(n.type==="button"||n.type==="link"){el.type="button";el.disabled=Boolean(p.disabled);if(n.type==="link")el.dataset.link="true";if(p.pressed!=null)el.setAttribute("aria-pressed",String(Boolean(p.pressed)))}
      if(n.type==="form")el.addEventListener("submit",e=>e.preventDefault());
      if(n.type==="image"){
        el.alt=String(p.alt??"");el.loading="lazy";el.decoding="async";
        if(imageAllowed(p.source))el.src=p.source;else {el.dataset.missing="true";report("Imagem ausente: "+n.id)}
      }
      if(n.type!=="image"&&n.text!=null&&typeof n.text!=="object")el.append(doc.createTextNode(String(n.text)));
    }
    el.dataset.node=String(n.id);
    if(n.componentId)el.dataset.component=n.componentId;
    if(p.accessibleName!=null)el.setAttribute("aria-label",String(p.accessibleName));
    if(["banner","region","main","navigation","group","status","alert"].includes(p.role))el.setAttribute("role",p.role);
    if(n.type==="column"||n.type==="row"||n.type==="stack"){el.style.display="flex";el.style.flexDirection=n.type==="row"?"row":"column"}
    if(n.type==="grid")el.style.display="grid";
    if(n.type==="scroll")el.style.overflowY="auto";
    if(n.type==="diagnostic")el.className="render-diagnostic";
    styleNode(el,n.style,viewport,report);
    for(const c of n.children||[])el.append(make(c));
    el.addEventListener("click",e=>{if(e.altKey||doc.documentElement.dataset.inspect==="true"){e.preventDefault();e.stopPropagation();doc.querySelector("[data-selected]")?.removeAttribute("data-selected");el.dataset.selected="true";onSelect(n)}});
    return el;
  }
  for(const n of tree)frag.append(make(n));
  doc.getElementById("root").replaceChildren(frag);
}
const previewMarkup=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; form-action 'none'; base-uri 'none'"><style>*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100%;width:100%;font-family:Arial,sans-serif}h1,h2,h3,h4,h5,h6,p{margin:0}button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer}button[data-link]{background:none;border:0;padding:0;text-decoration:underline}img{max-width:100%}img[data-missing]{min-width:20px;min-height:20px;outline:1px dashed #b45309} [data-selected]{outline:2px solid #2563eb!important;outline-offset:-2px}.render-diagnostic{padding:8px;border:1px dashed #b45309;background:#fff7e9;color:#814c0b;font:12px/1.5 system-ui}</style></head><body><div id="root"></div></body></html>`;
```

### `src/studio/app.js`

```javascript
"use strict";
let worker=null, nextId=0, pending=new Map(), metadata=null, renderSeq=0, treeSeq=0, searchUiSeq=0, loadGeneration=0;
let selection=null, selectedPath=null, rows=[], treeRoot=null, searchRows=null, activeTab="visual";
const setStatus=t=>{$("status").textContent=t};
const message=(e)=>setStatus(String(e?.message||e));
function startWorker(){
  if(worker)worker.terminate();
  for(const p of pending.values())p.reject(Error("Worker reiniciado."));pending.clear();
  const url=URL.createObjectURL(new Blob([$("worker-source").textContent],{type:"text/javascript"}));
  worker=new Worker(url);URL.revokeObjectURL(url);
  worker.onmessage=({data:m})=>{const p=pending.get(m.id);if(!p)return;pending.delete(m.id);m.ok?p.resolve(m.out):p.reject(Error(m.error))};
  worker.onerror=e=>{for(const p of pending.values())p.reject(Error(e.message||"Worker interrompido."));pending.clear();message(e)};
}
function rpc(op,args={}){
  if(!worker)return Promise.reject(Error("Importe o JSON primeiro."));
  return new Promise((resolve,reject)=>{const id=++nextId;pending.set(id,{resolve,reject});worker.postMessage({id,op,args})});
}
function options(el,items,getValue,getLabel){el.replaceChildren();for(const x of items){const o=document.createElement("option");o.value=String(getValue(x));o.textContent=getLabel(x);el.append(o)}}
const getScreen=()=>metadata?.catalog.find(s=>s.id===$("screen").value);
const getEvidence=()=>metadata?.evidence.find(x=>x.id===$("evidence").value);
function populateScreens(){
  const q=$("screenFilter").value.trim().toLowerCase(), prev=$("screen").value;
  const ss=(metadata?.catalog||[]).filter(s=>(s.name+" "+s.id).toLowerCase().includes(q));
  options($("screen"),ss,x=>x.id,x=>x.name+" · "+x.id);
  if(ss.some(x=>x.id===prev))$("screen").value=prev;
  else if(ss.some(x=>x.id==="client_home"))$("screen").value="client_home";
  selectScreen();
}
function selectScreen(){
  const s=getScreen();if(!s)return;
  options($("state"),s.states,x=>JSON.stringify(x.id),x=>x.name+" · "+x.id);
  const es=metadata.evidence.filter(e=>e.screenRefCandidate===s.id||e.compositionRef?.screenRef===s.id);
  options($("evidence"),[{id:"",captureName:"Sem referência"},...es],x=>x.id,x=>x.captureName+(x.id?" · candidata":""));
  $("mode").value="state";
  $("evidence").value=es.find(e=>e.compositionRef?.screenRef===s.id)?.id||es[0]?.id||"";
  render();showEvidence();
}
function viewport(){const [width,height]=$("viewport").value.split("x").map(Number);return {width,height}}
function diagnosticList(items){
  $("diagnostics").replaceChildren();
  for(const x of items.slice(0,500)){
    const b=document.createElement("button");b.className="issue "+x.severity;b.textContent=`${x.code} · ${x.message}`;
    b.title=x.path.join(" / ");b.onclick=()=>inspectPath(x.path);$("diagnostics").append(b);
  }
  $("issueCount").textContent=items.length+" mensagens (até 500)";
}
function inspectPath(path){
  selectedPath=path;
  $("inspectPath").textContent=path.join(" / ")||"(raiz)";
  $("inspectJson").textContent="Caminho selecionado. Abra a árvore para localizar ou editar o valor.";
}
async function inspect(n){
  selection=n;selectedPath=n.path;
  $("inspectPath").textContent=n.path.join(" / ");
  const reduced={id:n.id,type:n.type,componentId:n.componentId,variant:n.variant,instancePath:n.instancePath,properties:{...n.props,source:n.props?.source?"[asset]":undefined},style:n.style};
  $("inspectJson").textContent=JSON.stringify(reduced,null,2);
  const local=n;
  if(n.componentId){
    try{const c=await rpc("consumers",{id:n.componentId});if(selection===local)$("consumers").textContent=c.join("\n")||"Sem consumidores indexados."}catch(e){message(e)}
  }else $("consumers").textContent="Nó local ou primitivo.";
}
let frameReady=false;
$("frame").addEventListener("load",()=>{frameReady=true;if(metadata)render()});
$("frame").srcdoc=previewMarkup;
async function render(){
  const s=getScreen();if(!s||!frameReady||!$("state").value)return;
  const seq=++renderSeq, v=viewport(), e=getEvidence(), mode=$("mode").value;
  if(mode==="evidence"&&e?.compositionRef?.screenRef!==s.id){setStatus("Esta referência não possui reconstrução declarativa associada.");return}
  const f=$("frame");f.style.width=v.width+"px";f.style.height=v.height+"px";
  setStatus("Compilando "+s.id+"…");
  try{
    const result=await rpc("compile",{screenId:s.id,stateId:JSON.parse($("state").value),evidenceId:e?.id,mode,...v});
    if(seq!==renderSeq)return;
    const doc=f.contentDocument;if(!doc?.getElementById("root"))throw Error("Prévia isolada indisponível.");
    doc.documentElement.dataset.inspect=String($("inspectMode").checked);
    const domIssues=[];
    mountIR(doc,result.tree,v,inspect,m=>{if(domIssues.length<100)domIssues.push({code:"DOM",message:m,path:[],severity:"warning"})});
    diagnosticList([...metadata.issues,...result.diagnostics,...domIssues]);
    $("renderLabel").textContent=(result.preview?"Composição fotográfica proposta":"Estrutura de estado declarada")+" · "+s.id+" / "+result.structureId;
    setStatus("Revisão "+result.revision+" · prévia não homologada");
  }catch(e){if(seq===renderSeq){const doc=f.contentDocument;const root=doc?.getElementById("root");if(root)root.textContent="Composição interrompida: "+e.message;message(e)}}
}
async function showEvidence(){
  const e=getEvidence(),v=viewport(), seq=++showEvidence.seq;
  $("referenceImage").removeAttribute("src");$("referenceLabel").textContent="Nenhuma referência selecionada.";
  if(!$("compare").checked||!e)return;
  const id=e.assetRefs.find(x=>x.endsWith(v.width<768?"_celular":"_computador"));
  if(!id){$("referenceLabel").textContent="Captura não encontrada para este formato.";return}
  try{const a=await rpc("evidence",{id:e.id,assetId:id});if(seq!==showEvidence.seq)return;
    if(imageAllowed(a.dataUri))$("referenceImage").src=a.dataUri;
    $("referenceImage").style.width=v.width+"px";
    $("referenceLabel").textContent=e.captureName+" · "+a.width+" × "+a.height+" · "+a.status;
  }catch(err){message(err)}
}
showEvidence.seq=0;
function makeBranch(r){return {...r,open:false,children:[],offset:0,next:null,loaded:false}}
async function resetTree(){
  const generation=++treeSeq;searchRows=null;
  treeRoot=makeBranch({key:"JSON Universal",path:[],branch:true,kind:"object"});treeRoot.open=true;
  try{const a=await rpc("tree",{path:[],offset:0});if(generation!==treeSeq)return;treeRoot.children=a.rows.map(makeBranch);treeRoot.next=a.next;treeRoot.loaded=true;flatten()}catch(e){message(e)}
}
function flatten(){
  if(searchRows)rows=searchRows.map(x=>({...x,depth:0}));
  else{
    rows=[];
    function walk(n,depth){
      rows.push({...n,node:n,depth});
      if(n.open){for(const c of n.children)walk(c,depth+1);if(n.next!=null)rows.push({more:true,node:n,depth:depth+1,key:"Carregar mais…"})}
    }
    if(treeRoot)walk(treeRoot,0);
  }
  paintTree();
}
const ROW=28;
function paintTree(){
  const view=$("treeViewport"), inner=$("treeInner"), top=view.scrollTop;
  const start=Math.max(0,Math.floor(top/ROW)-12), end=Math.min(rows.length,start+Math.ceil(view.clientHeight/ROW)+25);
  inner.style.height=(rows.length*ROW)+"px";
  const f=document.createDocumentFragment();
  for(let i=start;i<end;i++){
    const r=rows[i], b=document.createElement("button");b.className="treeRow";b.style.top=(i*ROW)+"px";b.style.paddingLeft=(8+Math.min(r.depth||0,25)*15)+"px";
    b.textContent=r.more?"＋ "+r.key:(r.branch?(r.open?"▾ ":"▸ "):"  ")+String(r.key)+(r.branch?`  ${r.kind} (${r.size??"…"})`:`: ${JSON.stringify(r.summary)}${r.truncated?"…":""}`);
    b.title=JSON.stringify(r.path||r.node?.path);
    b.onclick=()=>r.more?expand(r.node,true):searchRows?focusValue(r.path):r.branch?expand(r.node):focusValue(r.path);f.append(b);
  }
  inner.replaceChildren(f);
  $("treeStats").textContent=rows.length+" linhas lógicas · "+(end-start)+" no DOM";
}
async function expand(n,more=false){
  if(!n)return;
  if(!more&&n.open){n.open=false;flatten();return}
  n.open=true;
  if(!n.loaded||more){
    if(n.loading)return;n.loading=true;const gen=treeSeq;
    try{const a=await rpc("tree",{path:n.path,offset:more?n.next:0});if(gen!==treeSeq)return;
      n.children=more?[...n.children,...a.rows.map(makeBranch)]:a.rows.map(makeBranch);n.next=a.next;n.loaded=true;
    }catch(e){message(e)}finally{n.loading=false}
  }
  flatten();
}
async function focusValue(path){
  selectedPath=path;$("editPath").textContent=path.join(" / ");$("editValue").value="";
  try{const v=await rpc("value",{path});if(JSON.stringify(selectedPath)!==JSON.stringify(path))return;$("editValue").value=JSON.stringify(v,null,2)}catch(e){message(e)}
}
async function searchTree(){
  const q=$("treeSearch").value.trim(), seq=++searchUiSeq;
  if(!q){await rpc("cancelSearch");searchRows=null;flatten();return}
  try{const a=await rpc("search",{query:q});if(seq!==searchUiSeq)return;searchRows=a.hits;flatten();setStatus(a.hits.length+" resultados"+(a.limited?" (limitado)":"")+"; valores > 4 KiB não pesquisados.")}catch(e){if(seq===searchUiSeq)message(e)}
}
async function edit(op){
  try{
    if(op==="edit"){if(!selectedPath)throw Error("Selecione um valor.");await rpc(op,{path:selectedPath,value:JSON.parse($("editValue").value)})}
    else await rpc(op);
    await resetTree();render();setStatus("Alteração em memória; exporte uma proposta. Fonte mestre não alterada.");
  }catch(e){message(e)}
}
function tab(t){
  activeTab=t;for(const b of document.querySelectorAll("[data-tab]"))b.setAttribute("aria-selected",String(b.dataset.tab===t));
  $("visualPanel").hidden=t!=="visual";$("jsonPanel").hidden=t!=="json";
  if(t==="json"&&metadata){if(!treeRoot)resetTree();else requestAnimationFrame(paintTree)}
}
async function exportFile(markdown){
  try{const blob=await rpc("export",{markdown}), url=URL.createObjectURL(blob), a=document.createElement("a");a.href=url;a.download="AdvogadoJa_Universal.proposta."+(markdown?"md":"json");a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}catch(e){message(e)}
}
$("file").onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  const gen=++loadGeneration;++renderSeq;++treeSeq;++searchUiSeq;metadata=null;treeRoot=null;searchRows=null;rows=[];selectedPath=null;paintTree();
  try{startWorker();setStatus("Lendo e indexando no worker…");const m=await rpc("load",{file});if(gen!==loadGeneration)return;metadata=m;$("summary").textContent=`${m.records} registros · ${m.catalog.length} telas · contrato ${m.manifest.contractTarget} · ${m.manifest.status}`;populateScreens();if(activeTab==="json")resetTree()}catch(err){if(gen===loadGeneration)message(err)}
};
$("screenFilter").oninput=populateScreens;$("screen").onchange=selectScreen;
$("state").onchange=render;$("mode").onchange=render;$("viewport").onchange=()=>{render();showEvidence()};
$("evidence").onchange=()=>{render();showEvidence()};
$("compare").onchange=()=>{$("reference").hidden=!$("compare").checked;showEvidence()};
$("inspectMode").onchange=()=>{if($("frame").contentDocument)$("frame").contentDocument.documentElement.dataset.inspect=String($("inspectMode").checked)};
for(const b of document.querySelectorAll("[data-tab]"))b.onclick=()=>tab(b.dataset.tab);
$("treeViewport").onscroll=paintTree;window.addEventListener("resize",()=>{if(activeTab==="json")paintTree()});
$("treeFind").onclick=searchTree;$("treeSearch").onkeydown=e=>{if(e.key==="Enter")searchTree()};
$("treeReset").onclick=()=>{searchUiSeq++;rpc("cancelSearch").catch(message);resetTree()};
$("apply").onclick=()=>edit("edit");$("undo").onclick=()=>edit("undo");$("redo").onclick=()=>edit("redo");
$("export").onclick=()=>exportFile(true);
$("locate").onclick=()=>{tab("json");if(selection)focusValue(selection.path)};
$("reference").hidden=true;tab("visual");
```

### `src/studio/styles.css`

```css
:root{font:14px/1.45 system-ui,sans-serif;color:#1c3048;background:#eef2f6}*{box-sizing:border-box}body{margin:0}button,input,select,textarea{font:inherit}button{cursor:pointer}button,input,select,textarea{border:1px solid #c5d0dd;border-radius:6px;background:white;color:inherit;padding:7px 10px}button:hover{background:#e5edf7}button[aria-selected=true]{background:#204f83;color:#fff;border-color:#204f83}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid #4388cc;outline-offset:2px}header{background:#10233f;color:#fff;padding:12px 18px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}header strong{font-size:18px}header small{color:#c5d4e6}header label{display:flex;align-items:center;gap:7px}header input{max-width:280px;color:#182e47}nav{display:flex;gap:8px;background:white;padding:8px 18px;border-bottom:1px solid #d5dee8}main{height:calc(100dvh - 156px);min-height:460px;display:flex;flex-direction:column}main[hidden],section[hidden],aside[hidden]{display:none!important}.bar{background:#fff;border-bottom:1px solid #d5dee8;padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;gap:8px}.bar select{max-width:300px}.bar label{display:flex;align-items:center;gap:5px;font-size:12px}.workspace{flex:1;display:flex;min-height:0;overflow:hidden}.stage{flex:1;display:flex;gap:15px;align-items:flex-start;overflow:auto;padding:18px}.stage figure{margin:0;flex-shrink:0}figcaption{font-size:12px;color:#50677e;margin-bottom:8px;max-width:390px}iframe{background:white;border:1px solid #c2cddd;display:block;box-shadow:0 5px 18px #10233f1a}.reference img{display:block;height:auto;max-width:none;border:1px solid #c2cddd}.inspector{width:320px;flex-shrink:0;background:white;border-left:1px solid #d5dee8;overflow:auto;padding:14px}.inspector h3{margin:0 0 10px;font-size:14px}pre{font:11px/1.55 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere;color:#38526d}#inspectPath,#editPath{overflow-wrap:anywhere;font-size:11px;color:#52677f}.issues{display:flex;flex-direction:column;gap:5px}.issue{text-align:left;font-size:11px;padding:6px;overflow-wrap:anywhere}.issue.error{border-left:3px solid #b64b40}.issue.warning{border-left:3px solid #b48a2f}.issue.info{border-left:3px solid #6785aa}.treeWorkspace{flex:1;min-height:0;display:flex}.treeViewport{flex:1;overflow:auto;position:relative;background:#fafbfc}.treeInner{position:relative;min-width:100%}.treeRow{position:absolute;left:0;height:28px;width:100%;border:0;border-bottom:1px solid #edf1f5;border-radius:0;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:12px ui-monospace,monospace;background:#fff;color:#244b75;padding-block:4px}.editor{width:330px;background:#fff;border-left:1px solid #d5dee8;padding:15px;overflow:auto}.editor textarea{width:100%;height:230px;resize:vertical;font:12px ui-monospace,monospace;margin:12px 0}.footer{padding:7px 14px;background:#fff;border-top:1px solid #d5dee8;color:#5b7085;font-size:12px;min-height:28px}.muted{color:#5b7085;font-size:12px}.danger{color:#945219}#summary{font-size:11px;overflow-wrap:anywhere}@media(max-width:850px){.workspace,.treeWorkspace{flex-direction:column}.inspector,.editor{width:100%;max-height:35%;border-left:0;border-top:1px solid #d5dee8}main{height:calc(100dvh - 180px)}.bar select{max-width:180px}.stage{padding:10px}}
```

### `src/index.html`

```html
<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Universal JSON Studio | revisão estática V1</title>
<style>/*__CSS__*/</style>
</head><body>
<header><div><strong>Universal JSON Studio</strong><br><small>Novo leitor independente · proposta técnica</small></div>
<label>Importar MD ou JSON <input type="file" id="file" accept=".md,.json,application/json,text/markdown"></label>
<small id="summary">Nenhum documento carregado</small><button id="export">Exportar MD proposto</button></header>
<nav role="tablist"><button data-tab="visual" aria-selected="true">Visual das telas</button><button data-tab="json" aria-selected="false">Árvore JSON</button></nav>
<main id="visualPanel">
<div class="bar"><input id="screenFilter" placeholder="Filtrar telas" aria-label="Filtrar telas"><select id="screen" aria-label="Tela"></select><select id="state" aria-label="Estado"></select>
<select id="mode" aria-label="Origem da composição"><option value="state">Estado declarado</option><option value="evidence">Proposta fotográfica</option></select>
<select id="viewport" aria-label="Viewport"><option value="390x844">390 × 844</option><option value="360x800">360 × 800</option><option value="430x932">430 × 932</option><option value="768x1024">768 × 1024</option><option value="1024x768">1024 × 768</option><option value="1440x900">1440 × 900</option></select>
<select id="evidence" aria-label="Referência fotográfica"></select><label><input id="compare" type="checkbox">Comparar foto</label><label><input id="inspectMode" type="checkbox" checked>Inspecionar</label></div>
<div class="workspace"><section class="stage"><figure><figcaption id="renderLabel">Importe o MD do JSON para começar.</figcaption><iframe id="frame" title="Prévia declarativa isolada" sandbox="allow-same-origin" width="390" height="844"></iframe></figure>
<figure id="reference" class="reference" hidden><figcaption id="referenceLabel"></figcaption><img id="referenceImage" alt="Foto de homologação, referência separada"></figure></section>
<aside class="inspector"><h3>Inspector</h3><p id="inspectPath">Selecione um elemento da prévia.</p><pre id="inspectJson"></pre><button id="locate">Abrir árvore</button><h3>Consumidores transitivos</h3><pre id="consumers"></pre><h3>Diagnósticos</h3><p id="issueCount" class="muted"></p><div class="issues" id="diagnostics"></div></aside></div>
<div class="footer">Prévia não homologada. Interações de negócio não são executadas. Fotos são somente evidências.</div></main>
<main id="jsonPanel" hidden><div class="bar"><input id="treeSearch" placeholder="Buscar chave ou texto" aria-label="Buscar JSON"><button id="treeFind">Buscar</button><button id="treeReset">Recolher / retornar à raiz</button><span id="treeStats" class="muted"></span></div>
<div class="treeWorkspace"><section id="treeViewport" class="treeViewport" aria-label="Árvore JSON virtualizada"><div id="treeInner" class="treeInner"></div></section>
<aside class="editor"><h3>Editor de proposta</h3><p class="muted">Selecione um valor escalar. Identidades, referências e estruturas protegidas não podem ser alteradas nesta versão.</p><div id="editPath"></div><textarea id="editValue" spellcheck="false" aria-label="Valor JSON"></textarea><button id="apply">Aplicar</button> <button id="undo">Desfazer</button> <button id="redo">Refazer</button><p class="muted">Mudanças em memória. Exporte e revise antes de integrar à fonte mestre.</p></aside></div></main>
<div id="status" class="footer" role="status" aria-live="polite">Aguardando importação local. Sem rede obrigatória.</div>
<script id="worker-source" type="text/plain">/*__WORKER__*/</script>
<script>/*__APP__*/</script></body></html>
```
