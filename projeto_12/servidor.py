"""Catálogo local: descoberta por diretório, sem dependências externas."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
import json, re, argparse, webbrowser
ROOT = Path(__file__).resolve().parent

def discover(root=ROOT):
    blocks=[]
    for folder in root.iterdir():
        match=re.fullmatch(r'bloco_(\d+)',folder.name,re.I)
        if not match or not folder.is_dir() or folder.is_symlink(): continue
        block={'pasta':folder.name,'numero':int(match[1]),'nome':f'Bloco {match[1]}','descricao':'','telas':[],'avisos':[]}
        manifest=folder/'bloco.json'
        try:
            data=json.loads(manifest.read_text(encoding='utf-8-sig')) if manifest.exists() else {}
            if not isinstance(data,dict): raise ValueError('O manifesto deve ser um objeto')
            for key in ('nome','descricao'):
                if isinstance(data.get(key),str): block[key]=data[key]
            rows=data.get('telas',[])
            if not isinstance(rows,list): raise ValueError('telas deve ser uma lista')
            seen=set()
            for row in rows:
                if not isinstance(row,dict) or not isinstance(row.get('arquivo'),str):
                    block['avisos'].append('Registro de tela inválido');continue
                f=(folder/row['arquivo']).resolve()
                if not f.is_relative_to(folder.resolve()) or not f.is_file() or f.suffix.lower()!='.html':
                    block['avisos'].append('Arquivo inválido ou ausente: '+row['arquivo']);continue
                rel=f.relative_to(folder.resolve()).as_posix()
                if rel in seen: continue
                seen.add(rel)
                block['telas'].append({k:str(row.get(k,v)) for k,v in {'nome':f.stem,'categoria':'Outras telas','perfil':'Geral','modelo':'Original','id':rel}.items()}|{'arquivo':rel})
        except (OSError,ValueError,TypeError) as e:
            block['avisos'].append(f'Manifesto: {e}')
        seen={r['arquivo'] for r in block['telas']}
        for f in sorted(folder.rglob('*.html')):
            if not f.is_file() or not f.resolve().is_relative_to(folder.resolve()): continue
            rel=f.relative_to(folder).as_posix()
            if rel in seen: continue
            parts=Path(rel).parts
            block['telas'].append({'nome':f.stem.replace('_',' '),'categoria':parts[0].replace('_',' ') if len(parts)>1 else 'Outras telas','perfil':'Geral','modelo':'Original','id':rel,'arquivo':rel})
        blocks.append(block)
    return sorted(blocks,key=lambda b:(b['numero'],b['pasta']))

class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(ROOT),**kwargs)
    def do_GET(self):
        if urlsplit(self.path).path=='/api/blocos':
            body=json.dumps(discover(),ensure_ascii=False).encode('utf-8')
            self.send_response(200);self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Cache-Control','no-store');self.send_header('Content-Length',str(len(body)));self.end_headers();self.wfile.write(body)
        else: super().do_GET()

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--porta',type=int,default=8765);parser.add_argument('--sem-navegador',action='store_true');args=parser.parse_args()
    with ThreadingHTTPServer(('127.0.0.1',args.porta),Handler) as server:
        url=f'http://127.0.0.1:{server.server_port}/';print('Biblioteca: '+url+' — Ctrl+C para encerrar.',flush=True)
        if not args.sem_navegador: webbrowser.open(url)
        try: server.serve_forever()
        except KeyboardInterrupt: pass
