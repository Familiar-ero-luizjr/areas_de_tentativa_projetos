# Publicação do catálogo — Netlify e GitHub Pages

O build reúne os projetos 1 a 13 e os Projetos 16, 17 e 18. O Projeto 13 tem seu Front Next.js compilado. Para o Projeto 16, o build também gera `projeto_16/prototipo/dist/Visualizador_Autocontido.html` dentro do artefato de publicação. A publicação não depende de Render, MongoDB ou Functions. Use somente dados fictícios.

## Netlify
- Base directory: raiz do repositório (vazio).
- Build command: `node scripts/build-catalog.cjs`.
- Publish directory: `dist`.
- O `netlify.toml` da raiz já define essas opções. Não selecionar `projeto_13` como base/publish. Se houver configurações antigas na interface, confira se estão compatíveis. Não configurar plugin de Next.js SSR para este catálogo estático.
- Acesse `/`, selecione Projeto 13 e depois Aplicações → Front. URL direta `/projeto_13/aplicacoes/front/app/`.

## GitHub Pages
Em Settings → Pages, selecione GitHub Actions. O workflow `deploy-pages.yml` usa o `base_path` retornado por configure-pages para compilar o Next.js no subdiretório correto. Os dois destinos compilam o mesmo código-fonte, com prefixos diferentes. Não é necessário editar rotas React.

## Teste local
Com Node 22 e Python 3, execute `node scripts/build-catalog.cjs` na raiz. Depois execute `python -m http.server 8000 --directory dist` e abra `http://localhost:8000/`. O script instala dependências via `npm ci`, executa testes do Mock, compila o Next.js e monta `dist`. Se necessário, use `AJ_PYTHON` para indicar o executável Python. Não publique a pasta-fonte do Front. Os arquivos JSON ficam no mesmo domínio e as alterações do Mock são locais ao navegador/origem.

## Validação
O pacote é código-fonte, não uma exportação Next compilada. O build depende da instalação das dependências npm. O ambiente de preparação não conseguiu instalar todas as dependências; a primeira publicação deverá confirmar o build e a navegação. Não use dados reais. Os outros projetos foram preservados no ZIP.
