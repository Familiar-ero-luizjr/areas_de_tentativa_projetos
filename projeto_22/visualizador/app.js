const $=id=>document.getElementById(id);
const read=async p=>{const r=await fetch(p);if(!r.ok)throw Error(p);return r.json();};
try{
 const registry=await read('../tecnologias/html/registry.json');
 const active=await read('./active.json');
 const base=new URL('../',location.href);
 for(const id of Object.keys(registry.screens)) $('screen').add(new Option(id,id));
 $('screen').value=active.screenId;
 let current;
 function show(){const u=new URL(current.entry,base);u.searchParams.set('scenario',$('state').value);$('preview').src=u;}
 async function selectScreen(){current=registry.screens[$('screen').value];const config=await read(new URL(current.config,base));$('state').replaceChildren(...config.scenarios.map(s=>new Option(s.label,s.id)));$('state').value=active.scenario||'initial';show();}
 $('screen').onchange=selectScreen;$('state').onchange=show;$('reset').onclick=show;$('width').onchange=()=>$('preview').style.width=$('width').value;
 await selectScreen();
}catch(e){$('info').textContent='Falha de leitura: '+e.message;}
