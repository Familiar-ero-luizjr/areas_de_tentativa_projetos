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

## Revisão visual sincronizada
O módulo 05 (Todas as telas) contém 130 telas e 344 estados do Protótipo vigente no momento da atualização. São prévias HTML independentes, armazenadas no `05_Revisao_Visual/data.json`. A exportação individual incorpora o CSS e o código de revisão local, sem acessar arquivos do Protótipo. As larguras são reais; as quatro faixas responsivas derivam das regras atuais da referência. O catálogo permite abrir menus, seções e navegar por destinos explícitos; não compartilha a sessão simulada do Protótipo. Os demais módulos conservam suas definições e documentação próprias.

O relatório `VALIDACAO_REVISAO_VISUAL.json` registra as capturas de referência usadas na geração. A geração offline do Controle continua sendo feita com `python gerar_offline.py`.
