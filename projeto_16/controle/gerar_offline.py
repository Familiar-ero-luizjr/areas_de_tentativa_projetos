from pathlib import Path
import json
from tempfile import NamedTemporaryFile
root=Path(__file__).resolve().parent
paths=["data.json","shared/module.css","shared/tree-adapter.js","shared/embedded.css"]
for m in json.loads((root/"data.json").read_text(encoding="utf-8")):
    paths += [m["folder"]+"/"+f for f in ("index.html","style.css","app.js","data.json")]
payload={p:(root/p).read_text(encoding="utf-8") for p in paths}
output=root/"shared/offline.js"
with NamedTemporaryFile(mode="w",encoding="utf-8",dir=output.parent,suffix=".tmp",delete=False) as stream:
    temporary=Path(stream.name)
    try:
        stream.write("/* GERADO - não editar. */\nwindow.AJ_OFFLINE=")
        json.dump(payload,stream,ensure_ascii=True,separators=(",",":"))
        stream.write(";\n")
    except BaseException:
        stream.close()
        temporary.unlink(missing_ok=True)
        raise
try:
    temporary.replace(output)
finally:
    temporary.unlink(missing_ok=True)
print("Cópia offline atualizada.")
