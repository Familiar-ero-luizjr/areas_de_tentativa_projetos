from __future__ import annotations
import datetime as dt
import hashlib
import json
import mimetypes
from pathlib import Path

root = Path(__file__).resolve().parent.parent
work = root / 'trabalho' / 'aplicacoes'
wrappers = root / 'data' / 'files'
tree_path = root / 'data' / 'tree.json'
manifest_path = root / 'data' / 'manifest.json'
tree = json.loads(tree_path.read_text(encoding='utf-8'))
manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
now = dt.datetime.now(dt.timezone.utc)
stamp = now.strftime('%Y-%m-%d %H:%M')
indexed = {}
for wrapper in wrappers.rglob('*.json'):
    item = json.loads(wrapper.read_text(encoding='utf-8'))
    indexed[item['path'].replace('\\', '/')] = (wrapper, item)
file_by_id = {row[0]: row for row in tree['files']}

def human(size):
    if size < 1024:
        return f'{size} B'
    value = size / 1024
    return f'{value:.1f} KB' if value < 1024 else f'{value / 1024:.1f} MB'

changed = []
assets = 0
for path, (wrapper, item) in indexed.items():
    if item['type'] == 'text':
        continue
    source = root / item['assetRef']
    target = work / path
    data = source.read_bytes()
    if len(data) != item['size'] or hashlib.sha256(data).hexdigest() != item['sha256']:
        raise ValueError(f'Ativo inconsistente: {path}')
    if not target.exists():
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        assets += 1
    elif target.read_bytes() != data:
        raise ValueError(f'Ativo alterado: {path}')

folder_index = {'': 0}
for i, node in enumerate(tree['nodes']):
    if node[2] != 0 or i == 0:
        continue
    parts = []
    parent = i
    while parent > 0:
        row = tree['nodes'][parent]
        parts.append(row[1])
        parent = row[0]
    folder_index['/'.join(reversed(parts))] = i

def folder(rel):
    if not rel:
        return 0
    if rel in folder_index:
        return folder_index[rel]
    parent, name = rel.rsplit('/', 1) if '/' in rel else ('', rel)
    tree['nodes'].append([folder(parent), name, 0, -1])
    folder_index[rel] = len(tree['nodes']) - 1
    return folder_index[rel]

next_id = max(int(item['id'][1:]) for _, item in indexed.values()) + 1
for source in sorted(work.rglob('*')):
    if not source.is_file():
        continue
    rel = source.relative_to(work).as_posix()
    if rel in indexed and indexed[rel][1]['type'] != 'text':
        continue
    data = source.read_bytes()
    content = data.decode('utf-8')
    digest = hashlib.sha256(data).hexdigest()
    if rel in indexed:
        wrapper, item = indexed[rel]
        if item['content'] == content and item['size'] == len(data) and item['sha256'] == digest:
            continue
        item.update(content=content, size=len(data), sha256=digest, modified=now.isoformat(timespec='seconds'))
        row = file_by_id[item['id']]
        row[4] = f'{human(len(data))} · {stamp}'
        row[6] = human(len(data))
    else:
        identity = f'f{next_id:05d}'
        next_id += 1
        ext = source.suffix[1:].lower()
        item = {'id': identity, 'name': source.name, 'path': rel, 'extension': ext,
                'type': 'text', 'mimeType': mimetypes.guess_type(source.name)[0] or 'text/plain',
                'encoding': 'utf-8', 'assetRef': None, 'content': content, 'size': len(data),
                'sha256': digest, 'modified': now.isoformat(timespec='seconds')}
        wrapper = wrappers / (rel + '.json')
        if wrapper.exists():
            raise FileExistsError(wrapper)
        wrapper.parent.mkdir(parents=True, exist_ok=True)
        file_index = len(tree['files'])
        tree['files'].append([identity, source.name, 'aplicacoes/' + rel, ext, f'{human(len(data))} · {stamp}', '', human(len(data))])
        tree['contentRefs'].append('data/files/' + rel + '.json')
        tree['contentIndex'].append([0, 0])
        tree['binaryByFile'].append(-1)
        tree['nodes'].append([folder('' if source.parent == work else source.relative_to(work).parent.as_posix()), source.name, 1, file_index])
    wrapper.write_text(json.dumps(item, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8', newline='\n')
    changed.append(rel)

if changed:
    tree['fileCount'] = len(tree['files'])
    tree['folderCount'] = len(folder_index) - 1
    # Existing wrapper sizes may have changed; calculate from the authoritative wrappers.
    tree['rawBytes'] = sum(json.loads(p.read_text(encoding='utf-8'))['size'] for p in wrappers.rglob('*.json'))
    tree_path.write_text(json.dumps(tree, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    manifest.update(fileCount=tree['fileCount'], folderCount=tree['folderCount'], generatedAt=now.isoformat(timespec='seconds'))
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
print(f'Sincronizados: {len(changed)} textos; materializados: {assets} ativos.')
