from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[1]
def read(p): return (root/p).read_text(encoding='utf-8')
def write(p,s):
    f=root/p;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(s,encoding='utf-8')
def dump(p,v): write(p,json.dumps(v,ensure_ascii=False,indent=2)+'\n')
records=[json.loads(x) for x in re.findall(r'^```json\s*\n(.*?)^```',read('documentacao/AdvogadoJa_Projeto_Universal.md'),re.M|re.S)]
assert len({(r['kind'],r['id']) for r in records})==len(records)
dump('data/projeto.json',{'records':records})
idx={}
for r in records:
    idx.setdefault(r['kind'],[]).append(r['id'])
    if r['kind']=='component':dump('data/componentes/'+r['id']+'.json',r)
    if r['kind']=='screen' and r['id']=='client_home':dump('data/telas/client_home.json',r)
    if r['id']=='similaridades_tecnologicas':dump('data/similaridades.json',r)
dump('data/indice.json',idx)
cfg=json.loads(read('tecnologias/html/screens/cliente/client_home/prototype.json'))
entries=sorted(cfg['entries'],key=lambda e:e['order'])
markup=''.join(read(e['template']) for e in entries if e['slot']!='main')+'<main>'+''.join(read(e['template']) for e in entries if e['slot']=='main')+'</main><p id="route-status" role="status"></p>'
styles=''.join(read(p) for p in cfg['styles'])
fixture=read('tecnologias/html/screens/cliente/client_home/fixtures.js').split('export {')[0]
menu=read(cfg['modules']['menu']).replace('export function','function')
screen=read(cfg['modules']['screen']).split('\n',1)[1].replace('export function','function')
tail="""
const scenario=new URLSearchParams(location.search).get('scenario')||'initial';
const menu=initMenu(document);initHome(document,scenario);
if(scenario==='menu'||scenario==='exit')document.querySelector('#menu-trigger').click();
if(scenario==='exit')document.querySelector('#exit').click();
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(!a)return;e.preventDefault();if(menu.open)menu.close();if(a.getAttribute('href')!=='/cliente'){document.getElementById('route-status').textContent='Destino não montado: '+a.getAttribute('href');}});
"""
write('tecnologias/html/exports/client_home.html','<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Home Cliente · V3</title><style>'+styles+'</style></head><body>'+markup+'<script>'+fixture+menu+screen+tail+'</script></body></html>')
print('Projeções e HTML autocontido gerados.')
