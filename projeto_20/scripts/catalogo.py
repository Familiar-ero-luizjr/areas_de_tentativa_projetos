from pathlib import Path
import json
root = Path(__file__).resolve().parent.parent
catalog_path = root / 'arquivos.json'
catalog = json.loads(catalog_path.read_text(encoding='utf-8-sig')) if catalog_path.exists() else {}
for folder, extensions in {'mds': {'.md'}, 'htmls': {'.html', '.htm'}, 'jsons': {'.json'}}.items():
    path = root / folder
    catalog[folder] = sorted((item.name for item in path.iterdir() if item.is_file() and item.suffix.lower() in extensions), key=str.casefold) if path.exists() else []
catalog_path.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print('Catálogo atualizado:', ', '.join(f'{folder}: {len(catalog[folder])}' for folder in ('mds', 'htmls', 'jsons')))
