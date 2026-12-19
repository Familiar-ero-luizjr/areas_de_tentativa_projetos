# Projeto 17 — Visualizador estrutural

- Local: execute `node servidor.cjs` e abra http://localhost:8000. Adicione ou remova MDs e clique em Atualizar lista.
- Live Server: abra index.html com Go Live; veja a seção abaixo.
- Netlify: o build configurado gera catalogo.json a cada deploy. Não edite o catálogo manualmente.
- Sem servidor: abra index.html e selecione Abrir pasta (navegadores compatíveis) ou Abrir MD.

O motor identifica títulos ATX, texto externo e blocos delimitados por crases ou tils (três ou mais), em ordem. HTML fechado é executado em iframe isolado; demais linguagens são exibidas como texto. Blocos sem fechamento são preservados e sinalizados. Texto externo tem apresentação básica, não é um renderizador Markdown completo. O isolamento impede acesso ao armazenamento e DOM do visualizador; protótipos que dependem de localStorage podem ter limitações. Abra somente arquivos confiáveis.

## Live Server sem terminal
Abra a raiz do projeto no VS Code e use Go Live. O HTML tenta ler a listagem HTTP da pasta markdown/ diretamente, antes do catálogo. Adicione ou remova arquivos e clique em Atualizar lista. Se a versão do Live Server não disponibilizar listagem de diretório, use Abrir pasta ou o gerador de catálogo em modo watch. O catálogo existente é fallback e pode estar desatualizado.
