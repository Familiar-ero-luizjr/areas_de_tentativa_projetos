# AdvogadoJá Plus — Controle modular

Abra `index.html` na raiz após extrair todo o ZIP. O menu lateral central apresenta os cinco módulos, suas categorias e subitens. O segundo contém somente as definições por bloco.

Cada pasta possui `index.html` (estrutura), `style.css` (visual), `app.js` (comportamento) e `data.json` (dados). Os arquivos compartilhados ficam em `shared/`. Os documentos são fontes da interface de controle; as telas de aplicação continuam isoladas nas prévias.

## Edição
- Edite os arquivos de origem, não `shared/offline.js`.
- Para visualizar imediatamente as alterações nos JSONs e fontes, execute `python -m http.server 8000` nesta pasta e abra `http://localhost:8000`.
- Para atualizar o modo por duplo clique (`file://`), execute `python gerar_offline.py` após alterações. O navegador não permite fetch de JSON local em muitos ambientes. A cópia gerada contorna isso.
- O menu central utiliza adaptadores de navegação internos dos módulos, ocultos no índice. Abertura avulsa de cada módulo mostra sua própria árvore.
- As respostas do questionário continuam armazenadas no navegador conforme a implementação original; exporte um backup antes de mover de local.

Não foram adicionadas regras de negócio ou telas administrativas.
