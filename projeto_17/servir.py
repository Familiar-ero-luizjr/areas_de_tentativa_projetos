#!/usr/bin/env python3
"""Servidor local de leitura estática; enumera MDs sem alterar arquivos."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import quote, urlsplit
import json, argparse, webbrowser
from functools import partial
ROOT = Path(__file__).resolve().parent
class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if urlsplit(self.path).path == "/api/markdown":
            folder = ROOT / "markdown"
            files = []
            for p in sorted(folder.rglob("*"), key=lambda p: str(p).casefold()):
                if p.is_file() and p.suffix.lower() in {".md", ".markdown"}:
                    if not p.resolve().is_relative_to(folder.resolve()):
                        continue
                    rel = p.relative_to(folder).as_posix()
                    files.append({"name": rel, "path": "markdown/" + quote(rel, safe="/")})
            body = json.dumps({"files":files}, ensure_ascii=False).encode("utf-8")
            self.send_response(200); self.send_header("Content-Type","application/json; charset=utf-8")
            self.send_header("Cache-Control","no-store"); self.send_header("Content-Length",str(len(body)))
            self.end_headers(); self.wfile.write(body); return
        super().do_GET()
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port",type=int,default=8000);parser.add_argument("--open",action="store_true")
    args=parser.parse_args()
    handler=partial(Handler,directory=str(ROOT))
    server=ThreadingHTTPServer(("127.0.0.1",args.port),handler)
    url=f"http://127.0.0.1:{args.port}/"
    print("Visualizador:",url,flush=True)
    print("Coloque arquivos na pasta markdown e clique Atualizar. Ctrl+C para encerrar.",flush=True)
    if args.open:webbrowser.open(url)
    try:server.serve_forever()
    except KeyboardInterrupt:pass
    finally:server.server_close()
if __name__=="__main__":main()
