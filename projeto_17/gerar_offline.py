#!/usr/bin/env python3
"""Gera entrada autocontida de código. Nunca incorpora dados dos projetos MD."""
from pathlib import Path
import re
root=Path(__file__).resolve().parent
html=(root/"index.html").read_text(encoding="utf-8")
css=(root/"css"/"visualizador.css").read_text(encoding="utf-8")
frame_css=(root/"css"/"tela.css").read_text(encoding="utf-8")
html=html.replace('<link rel="stylesheet" href="css/visualizador.css">','<style>\n'+css+'\n</style>')
scripts=[]
for name in ("leitor-md.js","motor-visual.js","mapa-visual.js","visualizador.js"):
    tag='<script defer src="js/'+name+'"></script>'
    assert tag in html,tag
    html=html.replace(tag,"")
    text=(root/"js"/name).read_text(encoding="utf-8")
    text=re.sub(r"</script",lambda _:"<\\/script",text,flags=re.I)
    scripts.append('<script>\n'+text+'\n</script>')
html=html.replace("</body>",'<script type="text/plain" id="preview-css-inline">\n'+frame_css+'\n</script>\n'+'\n'.join(scripts)+'\n</body>')
(root/"Visualizador_Offline.html").write_text(html,encoding="utf-8")
print("Visualizador_Offline.html gerado; MDs continuam em arquivos separados.")
