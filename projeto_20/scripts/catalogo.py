from pathlib import Path
import json
root = Path(__file__).resolve().parents[1]
data = {folder: sorted((p.name for p in (root / folder).iterdir() if p.is_file() and p.suffix.lower() in extensions), key=str.casefold) for folder, extensions in {'mds': {'.md'}, 'htmls': {'.html', '.htm'}}.items()}
(root / 'arquivos.json').write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
