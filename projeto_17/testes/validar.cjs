'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const L=require('../js/leitor-md.js'),M=require('../js/motor-visual.js');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'markdown'),files=fs.readdirSync(dir).filter(f=>/\.(md|markdown)$/i.test(f));
for(const f of ['leitor-md.js','motor-visual.js','mapa-visual.js','visualizador.js'])new vm.Script(fs.readFileSync(path.join(root,'js',f),'utf8'),{filename:f});
let renderCount=0, warnings=new Set(), models=0;
for(const file of files){
 const model=L.parse(fs.readFileSync(path.join(dir,file),'utf8'));models++;
 let n=0;
 for(const id of model.screenIds){
  for(const state of model.screens[id].states){
   for(const width of [360,390,430,768,1024,1440]){
    const step=model.journeys.flatMap(j=>(j.paths||[]).flatMap(p=>p.steps||[])).find(x=>x.pageRef===id&&String(x.stateRef)===String(state.id));
    const result=M.renderScreen(model,id,state.id,{width,step});
    assert(result.html.length>0,id+'/'+state.id+' render vazio');
    assert(!/<script\b/i.test(result.html),'Código de tela não deve executar script');
    for(const w of result.warnings)warnings.add(w);
    assert.equal(result.stateId,state.id);
    assert(result.html.includes('data-node-ref='),id+' sem nós');
    n++;renderCount++;
   }
  }
 }
 console.log(file+': '+model.screenIds.length+' telas, '+n+' composições testadas.');
}
// Verificar outros MDs isolados; mesma identidade de tela deve produzir conteúdos distintos.
function mini(project,text,color){
 const r=[['manifest',project,{projectId:project}],['token','text_color',{value:color}],['style','headline',{rule:{color:{tokenRef:'text_color'},fontSize:18}}],['screen','initial',{identity:{id:'initial',type:'page',name:project},classification:{profileRef:'common'},structure:[{id:0,elements:{id:'headline',type:'text',text,styleRefs:['headline']},styles:{tokens:{},rules:{}}}],states:[{id:0,name:'Inicial',structureRef:0,navigationRef:0}],navigation:[{id:0,exits:[]}],interactions:[],data:{values:{},local:{}},mocks:[]}]];
 return '# '+project+'\n\n'+r.map(([kind,id,payload])=>'### '+kind+' / '+id+'\n\n```json\n'+JSON.stringify({kind,id,status:'draft',payload})+'\n```').join('\n\n')+'\n\n### decision / ignorar\n\n```json\nEste registro não é JSON, mas não pertence à projeção visual.\n```\n';
}
const a=L.parse(mini('Projeto A','Tela exclusiva A','#122233'));
const b=L.parse(mini('Projeto B','Tela exclusiva B','#aaffee'));
const ah=M.renderScreen(a,'initial',0).html,bh=M.renderScreen(b,'initial',0).html;
assert(ah.includes('Tela exclusiva A')&&!ah.includes('Tela exclusiva B'));
assert(bh.includes('Tela exclusiva B')&&!bh.includes('Tela exclusiva A'));
assert(ah.includes('#122233')&&bh.includes('#aaffee'));assert(!a.decisions&&!b.decisions);
const dangerous=L.parse(mini('Inofensivo','<script>alert(1)</script>','#000'));
assert(M.renderScreen(dangerous,'initial',0).html.includes('&lt;script&gt;'));
console.log('Isolamento de múltiplos documentos, tokens independentes e exclusão de decisões: OK.');
console.log('Total:',models,'MD(s);',renderCount,'combinações tela/estado/resolução geradas; avisos distintos:',warnings.size);
if(warnings.size){for(const w of warnings)console.log('Aviso:',w);}
console.log('Nota: geração e validação estrutural em Node.js, não comparação de pixels em navegador.');
