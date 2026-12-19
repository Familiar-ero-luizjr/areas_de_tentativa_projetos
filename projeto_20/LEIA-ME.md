# Central de Visualização

Abra o projeto por HTTP, usando Live Server, outro servidor local ou o GitHub Pages. A central mostra arquivos das pastas `mds` e `htmls`.

Quando o servidor oferece listagem de diretórios, a lista acompanha os arquivos locais. No GitHub Pages, a central usa `arquivos.json`, gerado automaticamente durante a publicação. Para atualizar o catálogo versionado após adicionar ou remover arquivos, execute `node projeto_20/gerar_catalogo.cjs` a partir da raiz do repositório. O botão Atualizar consulta a lista novamente e recarrega o arquivo selecionado.

O visualizador Markdown suporta títulos ATX, listas simples, tabelas, negrito e blocos de código. HTML é executado em um iframe da mesma origem, então abra apenas arquivos confiáveis.
