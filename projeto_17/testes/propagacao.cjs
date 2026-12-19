const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const L=require('../js/leitor-md.js'),M=require('../js/motor-visual.js');
const model=L.parse(fs.readFileSync(path.join(__dirname,'../markdown/AdvogadoJa_Projeto_Universal_V5_Reestruturado.md'),'utf8'));
const ids=['client_home','lawyer_home'];
const render=id=>M.renderScreen(model,id,model.screens[id].states[0].id,{width:390}).html;
const before=ids.map(render);
const h=model.components.header.structure.elements;
const key=h.styleRefs[0];const rule=model.styles[key];
assert(rule);const saved=rule.backgroundColor;rule.backgroundColor='#a123bc';
const after=ids.map(render);
for(let i=0;i<ids.length;i++){assert.notEqual(before[i],after[i]);assert(after[i].includes('#a123bc'));}
if(saved===undefined)delete rule.backgroundColor;else rule.backgroundColor=saved;
assert.deepEqual(ids.map(render),before);
console.log('Alteração compartilhada do estilo do Header propagada em duas telas e reversão: OK.');
