const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const L=require('../js/leitor-md.js'),M=require('../js/motor-visual.js');
const model=L.parse(fs.readFileSync(path.join(__dirname,'../markdown/AdvogadoJa_Projeto_Universal_V5_Reestruturado.md'),'utf8'));
const ids=['client_home','lawyer_home'];
const render=id=>M.renderScreen(model,id,model.screens[id].states[0].id,{width:390}).html;
const before=ids.map(render);
assert(before[0].includes('line-height:1.3;'), 'entrelinha proporcional deve conservar unidade relativa');
assert(!before[0].includes('line-height:1.3px'), 'entrelinha relativa não pode comprimir texto quebrado');
assert(before[0].includes('pointer-events:none'), 'camadas vazias não devem bloquear controles do iframe');
const frontendModel=L.parse(fs.readFileSync(path.join(__dirname,'../markdown/AdvogadoJa_Frontend_Universal.md'),'utf8'));
for(const [screen,background] of [
 ['student_home','linear-gradient(125deg,#10233f 0%,#243e69 100%)'],
 ['student_course','linear-gradient(145deg,#fffdfa,#fff)'],
 ['splash','radial-gradient(circle at 50% 20%,#284e7d 0%,#10233f 48%,#08172d 100%)']
]){
 const page=frontendModel.screens[screen];
 assert(M.renderScreen(frontendModel,screen,page.states[0].id,{width:768}).html.includes('background-image:'+background),screen+' deve preservar o fundo da implementação Next.js');
}
for(const screen of ['client_settings','client_request_detail','lawyer_analise_da_solicitacao']){
 const page=frontendModel.screens[screen],html=M.renderScreen(frontendModel,screen,page.states[0].id,{width:390}).html;
 for(const channel of ['WhatsApp','Ligação','E-mail'])assert(html.includes('>'+channel+'<'),screen+' deve mostrar o rótulo do canal '+channel);
}
const h=model.components.header.structure.elements;
const key=h.styleRefs[0];const rule=model.styles[key];
assert(rule);const saved=rule.backgroundColor;rule.backgroundColor='#a123bc';
const after=ids.map(render);
for(let i=0;i<ids.length;i++){assert.notEqual(before[i],after[i]);assert(after[i].includes('#a123bc'));}
if(saved===undefined)delete rule.backgroundColor;else rule.backgroundColor=saved;
assert.deepEqual(ids.map(render),before);
console.log('Alteração compartilhada do estilo do Header propagada em duas telas e reversão: OK.');
