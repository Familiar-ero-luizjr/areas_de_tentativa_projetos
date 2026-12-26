"""Gera as duas prévias offline a partir de um único JSON."""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "jsons" / "Piloto_Jornada_Cliente.json"
TEMPLATE = ROOT / "scripts" / "piloto_cliente_template.html"
VIEWS = {
    "Piloto_Jornada_Cliente.html": ("visual", "Jornada Cliente"),
    "Piloto_JSON_Cliente.html": ("json", "Estrutura do JSON Cliente"),
}
MARKERS = re.compile(r"__TITLE__|__MODE__|__PILOT_JSON__")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verifica se o HTML reflete o JSON atual.")
    args = parser.parse_args()

    model = json.loads(DATA.read_text(encoding="utf-8"))
    template = TEMPLATE.read_text(encoding="utf-8")
    payload = json.dumps(model, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    for name, (mode, title) in VIEWS.items():
        target = ROOT / "htmls" / name
        replacements = {"__TITLE__": title, "__MODE__": mode, "__PILOT_JSON__": payload}
        html = MARKERS.sub(lambda match: replacements[match.group()], template)
        if args.check:
            if not target.is_file() or target.read_text(encoding="utf-8") != html:
                raise SystemExit(f"Desatualizado: {name}")
        else:
            target.write_text(html, encoding="utf-8", newline="\n")
        print(f"OK: {name}")


if __name__ == "__main__":
    main()
