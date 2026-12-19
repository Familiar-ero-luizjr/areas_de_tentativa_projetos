"""Consulta de impacto e inventário, somente leitura."""
import argparse, json, re
from pathlib import Path
from collections import defaultdict, Counter
P=argparse.ArgumentParser()
P.add_argument("operation",choices=["impacto","inventario"])
P.add_argument("ref",nargs="?")
P.add_argument("--md",type=Path,default=Path(__file__).resolve().parents[1]/"markdown/AdvogadoJa_Projeto_Universal_V5_Reestruturado.md")
a=P.parse_args()
rx=re.compile(r"^###\s+([a-z_]+)\s+/\s+([^\n]+)\n[ \t]*\n?```json[ \t]*\n([\s\S]*?)\n```[ \t]*(?=\n|$)",re.M)
records={}
for k,i,b in rx.findall(a.md.read_text(encoding="utf-8")):
 r=json.loads(b); key=k+"/"+i.strip()
 if key in records or r["kind"]!=k or r["id"]!=i.strip(): raise SystemExit("Registro inválido: "+key)
 records[key]=r
deps=defaultdict(set)
def walk(v,owner):
 if isinstance(v,dict):
  for key,kind in [("componentRef","component"),("layoutRef","layout"),("tokenRef","token"),("resourceRef","resource")]:
   if isinstance(v.get(key),str): deps[kind+"/"+v[key]].add(owner)
  for s in v.get("styleRefs",[]) if isinstance(v.get("styleRefs"),list) else []:
   if isinstance(s,str): deps["style/"+s].add(owner)
  for x in v.values(): walk(x,owner)
 elif isinstance(v,list):
  for x in v: walk(x,owner)
for key,r in records.items():
 if r["kind"] in ("screen","component","layout","style","token"): walk(r["payload"],key)
if a.operation=="inventario":
 print(json.dumps(dict(Counter(r["kind"] for r in records.values())),ensure_ascii=False,indent=2))
else:
 if a.ref not in records: raise SystemExit("Referência inexistente")
 seen=set(); todo=list(deps[a.ref])
 while todo:
  k=todo.pop()
  if k in seen: continue
  seen.add(k);todo.extend(deps[k]-seen)
 print(json.dumps({"ref":a.ref,"diretos":sorted(deps[a.ref]),"telas":sorted(k for k in seen if k.startswith("screen/")),"transitivos":sorted(seen)},ensure_ascii=False,indent=2))
