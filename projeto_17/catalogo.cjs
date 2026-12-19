const fs=require('node:fs'),path=require('node:path');
const root=__dirname;
function catalogo(){return fs.readdirSync(path.join(root,'markdown'),{withFileTypes:true}).filter(x=>x.isFile()&&/\.md$/i.test(x.name)).map(x=>x.name).sort((a,b)=>a.localeCompare(b,'pt-BR',{numeric:true}));}
function gerar(){fs.writeFileSync(path.join(root,'catalogo.json'),JSON.stringify(catalogo(),null,2));}
if(require.main===module){gerar();if(process.argv.includes('--watch')){let timer;fs.watch(path.join(root,'markdown'),()=>{clearTimeout(timer);timer=setTimeout(gerar,200)});console.log('Monitorando markdown/');}}
module.exports={catalogo,gerar};
