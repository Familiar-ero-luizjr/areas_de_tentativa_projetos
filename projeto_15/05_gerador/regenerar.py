"""Regenera prévias autocontidas a partir das fontes locais. Python 3 + Playwright/Chromium."""
import argparse,base64,html,json,pathlib,shutil,os,collections
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parents[1]
def load(path):return json.loads((R/path).read_text(encoding='utf-8'))
def css(rules):
 out=[]
 for k,ss in sorted(rules.items()):
  if ss[0]==ss[1]==ss[2]:out.append('.'+k+' { '+ss[0]+' }')
  else:
   for q,v in zip(['(max-width: 480px)','(min-width: 481px) and (max-width: 699px)','(min-width: 700px)'],ss):out.append('@media '+q+' { .'+k+' { '+v+' } }')
 return '\n'.join(out)
a=argparse.ArgumentParser();a.add_argument('--tela');a.add_argument('--componente');a.add_argument('--aplicar',action='store_true',help='Sobrescreve os HTMLs existentes; faça backup');args=a.parse_args()
manifest=load('00_controle/manifesto_exportacao.json');deps=load('00_controle/dependencias.json');catalog=load('00_controle/catalogo_telas.json');d={'layouts':load('01_design_system/layouts.json'),'components':{p.parent.name:json.loads(p.read_text(encoding='utf-8')) for p in (R/'02_componentes').glob('*/componente.json')},'pages':{p.stem:json.loads(p.read_text(encoding='utf-8')) for p in (R/'03_fontes_telas').glob('*.json')}}
if args.tela:manifest=[m for m in manifest if m['page']==args.tela]
if args.componente:
 if args.componente not in deps:a.error('Componente desconhecido')
 manifest=[m for m in manifest if m['file'] in deps[args.componente]]
if not manifest:a.error('Nenhuma tela selecionada')
assets={}
for p in (R/'04_assets').iterdir():
 if p.suffix in ('.svg','.png'):assets['../assets/estudio/'+p.name]='data:image/'+('svg+xml' if p.suffix=='.svg' else 'png')+';base64,'+base64.b64encode(p.read_bytes()).decode()
def text(p):return (R/p).read_text(encoding='utf-8')
root=R if args.aplicar else R/'06_regenerados';rulesall=collections.defaultdict(dict)
with sync_playwright() as pw:
 exe=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('google-chrome');b=pw.chromium.launch(**({'executable_path':exe} if exe else {}),args=['--no-sandbox']);pg=b.new_page();pg.add_script_tag(content=text('05_gerador/renderizador-exportacao.js'));pg.evaluate('(d)=>window.D=d',d)
 for n in range(0,len(manifest),20):
  batch=manifest[n:n+20];res=pg.evaluate('(j)=>window.exportBatch(window.D,j)',batch)
  for m,r in zip(batch,res):
   if 'error' in r:raise RuntimeError(m['file']+': '+r['error'])
   markup=r['markup']
   for src,uri in assets.items():markup=markup.replace('src="'+src+'"','src="'+uri+'"')
   parts=[('GLOBAL',text('01_design_system/global.css')),('TOKENS',text('01_design_system/tokens.css'))]+[(o,css(v)) for o,v in sorted(r['rules'].items(),key=lambda kv:(kv[0].startswith('page:'),kv[0]))]+[('AJUSTES COMPARTILHADOS',text('01_design_system/ajustes.css'))]
   doc='<!doctype html>\n<html lang="pt-BR" class="preview-document">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+html.escape(d['pages'][m['page']]['identity']['name'])+' | AdvogadoJá Plus</title>\n'+''.join('<!-- '+a+' -->\n<style>\n'+b+'\n</style>\n' for a,b in parts)+'</head>\n<body>\n'+markup+'\n<script>document.addEventListener("submit",e=>e.preventDefault());document.addEventListener("click",e=>{if(e.target.closest(\'a[href="#"]\'))e.preventDefault()});</script>\n</body>\n</html>\n'
   dest=root/m['file'];dest.parent.mkdir(parents=True,exist_ok=True);dest.write_text(doc,encoding='utf-8');print(dest.relative_to(R))
   for owner,rules in r['rules'].items():rulesall[owner].update(rules)
 b.close()
# CSS files are derived references, only refresh after complete build.
if args.aplicar and not args.tela and not args.componente:
 for owner,rules in rulesall.items():
  typ,k=owner.split(':',1);dest=R/('02_componentes/'+k+'/estilos-gerados.css' if typ=='component' else '01_design_system/layout-gerado.css' if typ=='layout' else '03_fontes_telas/'+k+'.css');dest.write_text(css(rules)+'\n',encoding='utf-8')
print('Gerados:',len(manifest))
