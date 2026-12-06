const fs=require('node:fs'),path=require('node:path');
const front=path.resolve(__dirname,'..'),root=path.resolve(front,'../..'),target=path.join(front,'public/projeto_13'),generated=path.join(front,'src/app/services/_mock');
fs.rmSync(target,{recursive:true,force:true});fs.mkdirSync(target,{recursive:true});
for(const name of ['index.html','estilo.css','motor.js','configuracao.js','jornadas.js','dados',...Array.from({length:8},(_,i)=>'modulo_'+(i+1))])fs.cpSync(path.join(root,name),path.join(target,name),{recursive:true});
const dest=path.join(target,'aplicacoes');fs.mkdirSync(dest,{recursive:true});fs.copyFileSync(path.join(root,'aplicacoes/estilo.css'),path.join(dest,'estilo.css'));
fs.cpSync(path.join(root,'aplicacoes/mock'),path.join(dest,'mock'),{recursive:true,filter:src=>!src.endsWith('teste.mjs')});
fs.mkdirSync(generated,{recursive:true});for(const name of ['runtime.mjs','area-cliente.mjs','errors.mjs','runtime.d.mts'])fs.copyFileSync(path.join(root,'aplicacoes/mock',name),path.join(generated,name));
console.log('Central e Mock local preparados; fontes Next não copiadas para public.');
