'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const base=path.resolve(__dirname,'..');
const app=path.resolve(base,'../../acompanhamento_advogadoJa_plus_v2/aplicacoes/nextjs/frontend');
const ts=require(path.join(app,'node_modules/typescript'));
const proto=fs.readFileSync(path.join(base,'markdown/AdvogadoJa_Projeto_Universal_V5_Reestruturado.md'),'utf8');
const records=[...proto.matchAll(/^###\s+([a-z_]+)\s+\/\s+([^\n]+)\n\s*```json\n([\s\S]*?)\n```/gm)].map(m=>JSON.parse(m[3]));
const routes=records.filter(x=>x.kind==='route');
const protoScreens=new Set(records.filter(x=>x.kind==='screen').map(x=>x.id));
const output=[];const styles=new Map(),components=new Map(),resources=new Map();
const ignored=new Set();
const source=p=>fs.readFileSync(p,'utf8');
const rel=p=>path.relative(app,p).replaceAll('\\','/');
const idFor=(p,n)=>('next_'+rel(p).replace(/^src\/app\//,'').replace(/\.[^.]+$/,'').replace(/[^a-z0-9]+/gi,'_').toLowerCase()+'_'+n.toLowerCase()).replace(/_+/g,'_');
const add=(kind,id,payload,src,status='draft')=>output.push({kind,id,status,source:src,payload});
const astCache=new Map();
function ast(p){if(!astCache.has(p))astCache.set(p,ts.createSourceFile(p,source(p),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX));return astCache.get(p)}
function text(n,s){return n.getText(s)}
function attr(n,s){const a={};for(const x of n?.properties||[]){if(!ts.isJsxAttribute(x))continue;const k=x.name.text;const z=x.initializer;a[k]=!z?true:ts.isStringLiteral(z)?z.text:ts.isJsxExpression(z)?{expression:z.expression?text(z.expression,s):''}:text(z,s)}return a}
const primitive={div:'container',main:'container',section:'container',article:'container',aside:'container',nav:'container',header:'container',footer:'container',h1:'text',h2:'text',h3:'text',h4:'text',p:'text',span:'text',strong:'text',small:'text',label:'container',button:'button',a:'link',input:'input',select:'input',textarea:'input',form:'form',img:'image',ul:'column',ol:'column',li:'container',option:'text',svg:'container',path:'container',br:'text'};
const canonical={MainContainer:'main_container',CommercialHeader:'header',PublicHeader:'public_header',CommercialMenu:'menu_drawer',Brand:'brand',LocationMap:'location_map',Card:'surface_card',Form:'form_container',Field:'form_field',Input:'form_input',Select:'form_select',Button:'action_button',Secondary:'action_button'};
const sharedNames=new Set(['CommercialHeader','PublicHeader','CommercialMenu','Brand','LocationMap','RequestList','RequestDetail','RemoteStatus','PublicPage','PasswordField','OnboardingLegal','ClientOnboarding','LawyerOnboarding','CourseList','ConfirmAction','ChannelSelection','OfficeDataForm','OfficeContactForm','OfficeAddressFields','OfficeOwnership','OfficeRequests','LegalDocumentReading','LegalConsentSelection','MainContainer','CommercialShell','ClientOnboardingSteps','LawyerProfessionalStep','LawyerOfficeStep','LawyerReviewStep','LawyerCompleteStep','Loading']);
const styleProps={display:'layout',flexDirection:'direction',gridTemplateColumns:'columns',width:'width',height:'height',minWidth:'minWidth',maxWidth:'maxWidth',minHeight:'minHeight',maxHeight:'maxHeight',padding:'padding',paddingTop:'paddingTop',paddingRight:'paddingRight',paddingBottom:'paddingBottom',paddingLeft:'paddingLeft',margin:'margin',marginTop:'marginTop',marginBottom:'marginBottom',marginLeft:'marginLeft',gap:'gap',rowGap:'rowGap',columnGap:'columnGap',alignItems:'alignItems',justifyContent:'justifyContent',flexWrap:'flexWrap',background:'backgroundColor',backgroundColor:'backgroundColor',color:'color',fontFamily:'fontFamily',fontSize:'fontSize',fontWeight:'fontWeight',lineHeight:'lineHeight',textAlign:'textAlign',borderRadius:'borderRadius',borderColor:'borderColor',borderWidth:'borderWidth',boxShadow:'boxShadow',opacity:'opacity',position:'position',top:'top',right:'right',bottom:'bottom',left:'left',zIndex:'zIndex',overflow:'overflowY',overflowX:'overflowX',overflowY:'overflowY'};
function cssRule(raw){
  const rule={};
  for(const d of raw.replace(/\/\*[\s\S]*?\*\//g,'').split(';')){
    const i=d.indexOf(':');if(i<0)continue;
    const k=d.slice(0,i).trim().replace(/-([a-z])/g,(_,c)=>c.toUpperCase());
    const v=d.slice(i+1).trim();const prop=styleProps[k];if(!v||/[{};]/.test(v))continue;
    if(k==='display'){if(v==='grid')rule.layout='grid';else if(v==='flex'||v==='inline-flex')rule.direction='row';else if(v==='inline-block')rule.inline=true;continue}
    if(k==='gridTemplateColumns'){const m=/^repeat\((\d+),\s*minmax\(0,\s*1fr\)\)$/.exec(v);if(m)rule.columns=Array(+m[1]).fill({size:'flex',value:1});continue}
    if(k==='border'){const m=/^(\d+)px\s+solid\s+(#[\da-f]{3,8}|var\(--[\w-]+\))$/i.exec(v);if(m){rule.borderWidth=+m[1];rule.borderColor=m[2].startsWith('var(')?globalVars[m[2].slice(4,-1)]||m[2]:m[2]}continue}
    if(!prop)continue;
    const resolved=v.replace(/var\((--[\w-]+)\)/g,(_,name)=>globalVars[name]||'');
    rule[prop]=/^\d+(?:\.\d+)?px$/.test(resolved)?parseFloat(resolved):resolved;
  }
  return rule;
}
const globalVars={};
const global=source(path.join(app,'src/app/styles/global.ts'));
const theme=source(path.join(app,'src/app/styles/theme.ts'));
for(const m of theme.matchAll(/(navy|gold|background|drawer|white):'([^']+)'/g))globalVars['--'+(m[1]==='white'?'surface':m[1])]=m[2];
for(const m of global.matchAll(/(--[\w-]+):([^;\n}]+)/g)){let v=m[2].trim();v=v.replace(/\$\{theme\.colors\.(\w+)\}/g,(_,k)=>globalVars['--'+(k==='white'?'surface':k)]||'');if(!v.includes('${'))globalVars[m[1]]=v}
function parsedStyle(raw){let v=raw.replace(/\$\{[^}]+\}/g,'').replace(/var\((--[\w-]+)\)/g,(_,k)=>globalVars[k]||'');let main=v.split(/[@&>]|\b(?:h[1-6]|p|span|input|button|a|label)\s*\{/)[0];const rule=cssRule(main);const responsive=[];for(const m of v.matchAll(/@media\s*\((min|max)-width\s*:\s*(\d+)px\)\s*\{([^{}]*)\}/g)){const rr=cssRule(m[3]);if(Object.keys(rr).length)responsive.push({[m[1]==='min'?'minWidth':'maxWidth']:+m[2],style:rr})}if(responsive.length)rule.responsive=responsive;return rule}
function inspectStyles(p){const s=ast(p);const found=new Map();function visit(n){if(ts.isVariableDeclaration(n)&&ts.isIdentifier(n.name)&&n.initializer){let i=n.initializer;while(ts.isCallExpression(i))i=i.expression;if(ts.isTaggedTemplateExpression(i)&&text(i.tag,s).startsWith('styled')){const name=n.name.text,sty=idFor(p,name);let raw=i.template.getText(s).slice(1,-1);const rule=parsedStyle(raw);styles.set(sty,{rule,raw,source:rel(p),name,tag:(text(i.tag,s).startsWith('styled.')?text(i.tag,s).slice(7):'div')});found.set(name,sty)}}ts.forEachChild(n,visit)}visit(s);return found}
const styleCache=new Map();function localStyles(p){if(!styleCache.has(p))styleCache.set(p,inspectStyles(p));return styleCache.get(p)}
const globalStyle=new Map();
const assets=[],assetIds=new Map();
function assetUrl(value){
  if(typeof value!=='string'||!value.startsWith('/assets/'))return value;
  const file=path.join(app,'public',value.slice(1));
  if(!fs.existsSync(file))return value;
  if(!assetIds.has(file)){
    const ext=path.extname(file).toLowerCase(),mime=ext==='.svg'?'image/svg+xml':ext==='.png'?'image/png':ext==='.webp'?'image/webp':'image/jpeg';
    assetIds.set(file,assets.length);assets.push('data:'+mime+';base64,'+fs.readFileSync(file).toString('base64'));
  }
  return '@AJ_ASSET:'+assetIds.get(file);
}
function sampleValue(expression){
  if(/\b(?:person|professional|lawyer)\.name\b/.test(expression))return 'Mariana Costa';
  if(/\b(?:user|profile|client)\??\.name\b/.test(expression))return 'Alex Souza';
  if(/\b(?:person|professional)\.oab\b/.test(expression))return '12345/SP';
  if(/distanceKm/.test(expression))return '3,2';
  if(/\.email\b/.test(expression))return 'alex@example.test';
  if(/\.title\b|\.name\b|\.label\b/.test(expression))return 'Exemplo';
  if(/\.length\b/.test(expression))return '2';
  return 'Dado fictício';
}
function jsxTree(n,s,p,ctx){if(ts.isParenthesizedExpression(n)||ts.isAsExpression(n))return jsxTree(n.expression,s,p,ctx);if(ts.isJsxFragment(n))return children(n.children,s,p,ctx);if(ts.isJsxText(n)){const t=n.text.replace(/\s+/g,' ').trim();return t?[{id:'text_'+ctx.next++,type:'text',text:t}]:[]}if(ts.isJsxExpression(n)){if(!n.expression)return[];const e=n.expression;if(ts.isIdentifier(e)&&e.text==='children')return [{id:'slot_'+ctx.next++,type:'slot'}];if(ctx.component&&ts.isIdentifier(e))return [{id:'dynamic_'+ctx.next++,type:'text',text:{ref:'props.'+e.text},sourceExpression:e.text}];if(ts.isJsxElement(e)||ts.isJsxSelfClosingElement(e)||ts.isJsxFragment(e))return jsxTree(e,s,p,ctx);if(ts.isConditionalExpression(e))return [...jsxTree(e.whenTrue,s,p,ctx).map(x=>({...x,sourceCondition:text(e.condition,s)})),...jsxTree(e.whenFalse,s,p,ctx).map(x=>({...x,sourceCondition:'!('+text(e.condition,s)+')'}))];if(ts.isBinaryExpression(e)&&e.operatorToken.kind===ts.SyntaxKind.AmpersandAmpersandToken)return jsxTree(e.right,s,p,ctx).map(x=>({...x,sourceCondition:text(e.left,s)}));if(ts.isCallExpression(e)&&ts.isPropertyAccessExpression(e.expression)&&e.expression.name.text==='map'){const callback=e.arguments[0];if(ts.isArrowFunction(callback)){const roots=ts.isBlock(callback.body)?findJsx(callback.body,s,p,ctx):jsxTree(callback.body,s,p,ctx);return roots.map(x=>({...x,sourceRepeat:text(e.expression.expression,s)}))}}return [{id:'dynamic_'+ctx.next++,type:'text',text:sampleValue(text(e,s)),sourceExpression:text(e,s)}]}
if(!ts.isJsxElement(n)&&!ts.isJsxSelfClosingElement(n))return[];const tag=ts.isJsxElement(n)?text(n.openingElement.tagName,s):text(n.tagName,s);const a=attr(ts.isJsxElement(n)?n.openingElement.attributes:n.attributes,s);const id='node_'+ctx.next++;let node={id};const local=localStyles(p);if(tag==='MainContainer'){node.componentRef='main_container';node.properties={title:typeof a.title==='object'?{ref:'props.title'}:(a.title||''),variant:typeof a.variant==='object'?{ref:'props.variant'}:(a.variant||'form'),appearance:typeof a.appearance==='object'?{ref:'props.appearance'}:(a.appearance||'standard')};}else if(canonical[tag]&&tag!=='MainContainer'){node.componentRef=canonical[tag];if(tag==='Secondary')node.properties={variant:'secondary'};}else if(sharedNames.has(tag)){node.componentRef=tag.toLowerCase().replace(/([a-z])([A-Z])/g,'$1_$2');node.properties=Object.fromEntries(Object.entries(a).filter(([,v])=>typeof v==='string'));if(tag==='PublicPage')node.properties={title:a.title||'',variant:a.variant||'form',appearance:a.layoutB?'entry':'standard'};}else if(local.has(tag)||globalStyle.has(tag)){const sty=local.get(tag)||globalStyle.get(tag);node.type=primitive[styles.get(sty)?.tag]||'container';node.styleRefs=[sty];}else if(tag==='PageFrame'){node.type='column';node.styleRefs=['next_frame'];}else if(tag==='Link'){node.type='link';}else if(primitive[tag]){node.type=primitive[tag];}else{node.type='container';node.sourceTag=tag;ignored.add(tag)}
if(a.href&&typeof a.href==='string')node.properties={...node.properties,href:a.href};if(a.placeholder)node.properties={...node.properties,placeholder:a.placeholder};if(a.type&&tag==='input')node.properties={...node.properties,type:a.type};if(a['aria-label'])node.properties={...node.properties,accessibleName:a['aria-label']};for(const [k,v] of Object.entries(a))if(typeof v==='object'||k.startsWith('on')||k==='disabled'||k==='checked')node.sourceProps={...node.sourceProps,[k]:v};
if(node.type==='image')node.properties={...node.properties,source:assetUrl(a.src),alt:a.alt||''};if(['h1','h2','h3','p'].includes(tag))node.styleRefs=['next_text_'+tag];let ch=ts.isJsxElement(n)?children(n.children,s,p,ctx):[];if(ch.length)node.children=ch;if(['h1','h2','h3','h4'].includes(tag))node.properties={...node.properties,role:'heading',level:+tag[1]};return[node]}
function children(xs,s,p,c){return xs.flatMap(x=>jsxTree(x,s,p,c))}
function findJsx(n,s,p,ctx){let best=[];function visit(x){if(ts.isReturnStatement(x)&&x.expression){const v=jsxTree(x.expression,s,p,ctx);if(v.length>best.length)best=v}else ts.forEachChild(x,visit)}visit(n);return best}
function mainTree(p,componentMode=false){const s=ast(p),ctx={next:1,component:componentMode};let fn;for(const st of s.statements){if(ts.isFunctionDeclaration(st)&&st.name?.text==='Main')fn=st}return fn?.body?findJsx(fn.body,s,p,ctx):findJsx(s,s,p,ctx)}
function normalize(nodes){return nodes.length===1?nodes[0]:{id:'root',type:'column',children:nodes}}
function hideTransient(n){if(n.sourceCondition&&/^(?:unconfirmed|message|sent|open|pending|error|action\.error|socialUnconfirmed)(?:$|\W)/.test(n.sourceCondition))n.visibleWhen=false;for(const c of n.children||[])hideTransient(c)}
const compFiles=[];function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(e.name.endsWith('.tsx')&&p.includes(path.sep+'components'+path.sep))compFiles.push(p)}}walk(path.join(app,'src/app/components'));
for(const p of compFiles)localStyles(p);
const sharedFile=new Map(compFiles.map(p=>[path.basename(p,'.tsx'),p]));
function component(id,tree,src,extra={}){if(components.has(id))return;hideTransient(tree);components.set(id,{identity:{id,type:'component',name:id},classification:{source:'frontend_nextjs'},properties:[],structure:{elements:tree,styles:{tokens:{},rules:{}}},states:[],interactions:[],data:{values:{},local:{}},mocks:[],...extra,sourceFile:src})}
component('main_container',{id:'main_root',type:'column',children:[{id:'title',type:'text',text:{ref:'props.title'},styleRefs:['next_title']},{id:'main',type:'container',styleRefs:['next_content'],children:[{id:'slot',type:'slot'}]}]},'src/app/components/layouts/MainContainer.tsx',{variants:['form','detail','list','dashboard','confirmation','reading','welcome','splash'].map((id)=>({id,structure:{elements:{id:'main_root',type:'column',children:[{id:'title',type:'text',text:{ref:'props.title'},styleRefs:['next_title']},{id:'main',type:'container',styleRefs:['next_content_'+id],children:[{id:'slot',type:'slot'}]}]},styles:{tokens:{},rules:{}}}}))});
const formStyles=localStyles(path.join(app,'src/app/styles/forms.ts'));for(const [name,sty] of formStyles)globalStyle.set(name,sty);for(const [name,sty] of localStyles(path.join(app,'src/app/styles/layouts.ts')))globalStyle.set(name,sty);for(const [name,sty] of formStyles){const cid=canonical[name];if(cid&&cid!=='main_container'&&!components.has(cid)){const tag=name==='Input'||name==='Select'?'input':name==='Button'||name==='Secondary'?'button':name==='Form'?'form':'container';component(cid,{id:'root',type:tag,styleRefs:[sty],children:tag==='input'?undefined:[{id:'slot',type:'slot'}]},'src/app/styles/forms.ts')}}
styles.set('next_title',{rule:parsedStyle('width:100%;min-height:40px;display:flex;align-items:center;padding:9px 18px;font-size:13px;font-weight:700;line-height:19px;color:#10233f;background:#ffffff'),source:'src/app/styles/forms.ts'});
styles.set('next_content',{rule:parsedStyle('width:100%;margin:0 auto;padding:20px 16px;display:grid;gap:24px'),source:'src/app/styles/forms.ts'});
styles.set('next_frame',{rule:{direction:'column',minHeight:'100dvh',backgroundColor:'#eef2f6',color:'#10233f',fontFamily:'"Plus Jakarta Sans", "Segoe UI", Arial, sans-serif'},source:'src/app/styles/forms.ts'});
for(const [name,size] of Object.entries({h1:27,h2:24,h3:18,p:14}))styles.set('next_text_'+name,{rule:{fontSize:size,margin:0,lineHeight:'1.35'},source:'src/app/styles/global.ts'});
for(const [id,width] of Object.entries({form:640,detail:800,list:960,dashboard:1120,confirmation:640,reading:800,welcome:1120,splash:640}))styles.set('next_content_'+id,{rule:{...styles.get('next_content').rule,maxWidth:width,responsive:[{minWidth:768,style:{padding:'32px 32px'}}]},source:'src/app/components/layouts/MainContainer.tsx'});
for(const name of sharedNames){if(name==='MainContainer')continue;const p=sharedFile.get(name);if(!p)continue;const id=canonical[name]||name.toLowerCase().replace(/([a-z])([A-Z])/g,'$1_$2');const tree=normalize(mainTree(p,true));component(id,tree,rel(p));}
for(const [key,value] of Object.entries(globalVars))add('token','next_'+key.slice(2).replaceAll('-','_'),{value},'src/app/styles/global.ts');
for(const [id,v] of styles)add('style',id,{rule:v.rule,sourceCss:v.raw,sourceFile:v.source,sourceSymbol:v.name},v.source);
for(const [id,v] of components)add('component',id,v,v.sourceFile);
for(const [name,file] of [['leaflet',path.join(app,'src/app/components/LocationMap.tsx')],['axios',path.join(app,'src/app/services/api.tsx')]])if(fs.existsSync(file))add('resource','next_'+name,{library:name,sourceFile:rel(file),representation:name==='leaflet'?'Mapa estático representativo; tiles e interação não reproduzidos pelo motor V5.':'Transporte HTTP não executado no visualizador.'},rel(file));
const routeMap=new Map(routes.map(r=>[r.payload.route,r]));
const pages=[];function walkPages(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walkPages(p);else if(e.name==='page.tsx')pages.push(p)}}walkPages(path.join(app,'src/app'));
for(const p of pages.sort()){const route='/'+path.relative(path.join(app,'src/app'),path.dirname(p)).replaceAll('\\','/').replace(/^\.$/,'');const rr=routeMap.get(route);const main=path.join(path.dirname(p),'main.tsx');const name=rr?.payload?.screenRefsDocumented?.find(x=>protoScreens.has(x))||rr?.payload?.candidateScreenRefs?.find(x=>protoScreens.has(x));const id=name||'next_route_'+(route==='/'?'root':route.slice(1).replace(/[^a-z0-9]+/gi,'_'));const implemented=fs.existsSync(main);const content=implemented?mainTree(main):[{id:'unmapped',type:'text',text:'Rota sem main.tsx correspondente'}];const commercial=rr?.payload?.layoutFiles?.some(f=>['cliente','advogado','estudante','escritorio','conta','planos'].some(a=>f.endsWith('/'+a+'/layout.tsx')));const tree=commercial?{id:'screen_root',type:'column',children:[{id:'screen_header',componentRef:'header',properties:{area:route.split('/')[1]}},...content]}:normalize(content);hideTransient(tree);const state={id:0,name:'Estado identificado no código',structureRef:0,navigationRef:0};const src=implemented?rel(main):rel(p);const conditions=new Set(),repeats=new Set();function scanNode(n){if(n.sourceCondition)conditions.add(n.sourceCondition);if(n.sourceRepeat)repeats.add(n.sourceRepeat);for(const c of n.children||[])scanNode(c)}scanNode(tree);const payload={identity:{id,type:'page',name:route},classification:{profileRef:route.split('/')[1]||'common',namespace:route.split('/').filter(Boolean),journeys:[]},structure:[{id:0,elements:tree,styles:{tokens:{},rules:{}}}],states:[state],navigation:[{id:0,exits:[]}],interactions:[],data:{values:{},local:{}},mocks:[],sourceRoute:route,sourcePage:rel(p),sourceMain:implemented?rel(main):null,identifiedConditions:[...conditions],identifiedRepeats:[...repeats],prototypeScreenRefs:rr?.payload?.screenRefsDocumented||[],candidateScreenRefs:rr?.payload?.candidateScreenRefs||[],conversionStatus:implemented?'derived_from_static_jsx':'partial',visualValidation:'not_executed',dynamicConditions:'sourceCondition/sourceRepeat/sourceExpression em nós; estados de negócio não homologados'};add('screen',id,payload,src)}
const manifest={projectId:'advogadoja_frontend',contractVersion:'5.0.0',source:'Next.js static TSX/CSS',screenCount:pages.length,sourceCommit:null,conversionStatus:'derived_from_source_not_visually_validated',prototypeVisualsReused:false,unresolvedJsxTags:[...ignored],libraryMapping:['next','react','styled-components','axios','Leaflet 1.9.4 (CDN em LocationMap)' ]};output.unshift({kind:'manifest',id:'advogadoja_frontend',status:'draft',source:'aplicacoes/nextjs/frontend',payload:manifest});
for(const [id,v] of styles)if(!output.some(r=>r.kind==='style'&&r.id===id))add('style',id,{rule:v.rule,sourceCss:v.raw,sourceFile:v.source,sourceSymbol:v.name},v.source);
for(const r of records.filter(r=>['context','agent_instructions','decision','history','pending','import','route','implementation','matrix','resource_candidate','tag','journey'].includes(r.kind)))output.push(r);
if(assets.length)add('asset_source','inline.generated',assets,'aplicacoes/nextjs/frontend/public/assets');
const md='# AdvogadoJá Plus — Frontend Universal V5\n\nRepresentação derivada estaticamente do código Next.js. Não aprovada visualmente nem homologada contra o frontend em execução. O protótipo permanece independente.\n\n## Resultados da conversão\n\n- '+pages.length+' rotas examinadas; '+components.size+' componentes compartilhados; '+styles.size+' regras de estilo extraídas.\n- IDs canônicos reutilizados apenas quando o catálogo do protótipo já registra a correspondência da rota. `prototypeScreenRefs` preserva as demais relações sem afirmar equivalência de estado.\n- Estilos `sourceCss` preservam declarações, seletores, variáveis e media queries que o motor ainda não interpreta integralmente.\n\n## Limitações\n\n- Valores dinâmicos usam dados fictícios de apresentação; não são registros do Backend nem evidência de conteúdo aprovado.\n- Tags JSX sem tradução específica estão listadas em `manifest.unresolvedJsxTags` e projetadas como containers genéricos.\n- Expressões JSX dinâmicas, repetições e condições constam em `sourceExpression`, `sourceRepeat` e `sourceCondition`; o visualizador mostra uma representação estática, sem executar hooks, APIs ou regras de negócio.\n- CSS de seletores descendentes, interpolação Styled Components, pseudoclasses, transformações e dimensões dependentes do DOM podem diferir da renderização real. O CSS original está rastreável em `sourceCss`.\n- Mapas, imagens remotas e bibliotecas interativas não têm reprodução fiel no motor atual.\n- Estados inferidos não equivalem a estados aprovados. Correspondências de rota e tela são rastreabilidade, não homologação.\n\n'+output.map(r=>'### '+r.kind+' / '+r.id+'\n\n```json\n'+JSON.stringify(r,null,2)+'\n```').join('\n\n')+'\n';
const target=path.join(base,'markdown/AdvogadoJa_Frontend_Universal.md');fs.writeFileSync(target,md);console.log(JSON.stringify({target,pages:pages.length,components:components.size,styles:styles.size,unknownTags:[...ignored]},null,2));
















