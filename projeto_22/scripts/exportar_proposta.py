from pathlib import Path
import hashlib
import html
import json
import re

root = Path(__file__).resolve().parents[1]
source = root / "documentacao/propostas/AdvogadoJa_Universal_Piloto_Home_Cliente_V2.md"
base = root / "tecnologias/html/propostas/piloto_home_documento"
text = source.read_text(encoding="utf-8")
fence = chr(96) * 3
blocks = re.findall(r"^### ([^\r\n]+)\s*\n\s*" + fence + r"json\s*\n([\s\S]*?)\n" + fence, text, re.M)
records = [json.loads(block) for _, block in blocks]
if len(records) != 230 or len({(r["kind"], r["id"]) for r in records}) != len(records):
    raise ValueError("O documento V2 deve ter 230 registros com IDs únicos por tipo.")
if any(heading != r["kind"] + " / " + r["id"] for (heading, _), r in zip(blocks, records)):
    raise ValueError("Um cabeçalho diverge da identidade do registro.")
by = {(r["kind"], r["id"]): r["payload"] for r in records}
components = {ident: payload["structure"] for (kind, ident), payload in by.items() if kind == "html_component"}
assets = {asset["id"]: asset["uri"] for asset in by[("assets", "html_home_assets")]["items"]}

def fragment(ident):
    markup = components[ident]["html"]
    return markup.replace("{{logoUri}}", html.escape(assets["asset_00.svg"], quote=True)).replace(
        "{{notificationIconUri}}", html.escape(assets["asset_15.svg"], quote=True)
    )

bundle = {
    "components": {ident: fragment(ident) for ident in components},
    "fixtures": by[("html_screen", "client_home")]["mocks"],
    "filters": by[("data", "client_home_filters")],
    "routes": by[("route_catalog", "client_home_destinations")]["destinations"],
}
styles = by[("style", "html_global")]["css"] + "\n" + "\n".join(item["css"] for item in components.values())
controller = by[("html_script", "html_client_home_controller")]["javascript"] + "\n"
menu = by[("html_script", "html_menu_controller")]["javascript"] + "\n"
(base / "documento.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
(base / "style.css").write_text(styles + "\n", encoding="utf-8")
(base / "controller.js").write_text(controller, encoding="utf-8")
(base / "menu.js").write_text(menu, encoding="utf-8")
config_path = base / "proposta.json"
config = json.loads(config_path.read_bytes())
config["sourceSha256"] = hashlib.sha256(source.read_bytes()).hexdigest()
config_path.write_text(json.dumps(config, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

view = (base / "view.js").read_text(encoding="utf-8")
prefix = """import {createHomeController} from './controller.js';
import {createMenuController} from './menu.js';
const response=await fetch('./documento.json');
if(!response.ok)throw Error('Documento da proposta indisponível');
const {components,fixtures,filters,routes}=await response.json();"""
if not view.startswith(prefix):
    raise ValueError("O ponto de entrada da proposta mudou e precisa ser conciliado.")
embedded = json.dumps(bundle, ensure_ascii=False).replace("<", r"\u003c")
script = controller.replace("export function ", "function ") + "\n" + menu.replace("export function ", "function ")
script += "\nconst {components,fixtures,filters,routes}=" + embedded + ";\n" + view[len(prefix):]
if "</script" in script.lower():
    raise ValueError("Código contém fechamento de script e não pode ser incorporado.")
css = styles + "\n" + (base / "mapa_ilustrativo.css").read_text(encoding="utf-8")
if "</style" in css.lower():
    raise ValueError("CSS contém fechamento de estilo e não pode ser incorporado.")
document = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Home Cliente · proposta documental</title><style>' + css + '</style></head><body><div id="app"></div><p id="proposal-status" role="status"></p><script type="module">' + script + '</script></body></html>'
out = root / "tecnologias/html/exports/client_home_documento.html"
out.write_text(document, encoding="utf-8")
print("Proposta V2 e HTML autocontido gerados.")
