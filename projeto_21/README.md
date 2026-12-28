# Projeto 21 · AdvogadoJá Plus completo

## Diretriz vigente — protótipo HTML e implementações nativas

O contrato universal reúne as definições comuns e as seções específicas por tecnologia, com IDs e referências preservados. O visualizador de prototipação usa exclusivamente as definições pertinentes e a implementação HTML, CSS e JavaScript, incluindo seus próprios recursos e bibliotecas. Next.js, Flutter e demais tecnologias são especificados separadamente e desenvolvidos em seus ambientes. Suas bibliotecas e códigos não são executados nem convertidos pelo visualizador HTML.

A matriz de similaridades documenta correspondências e particularidades por tecnologia. O fluxo parte de uma ideia em HTML autocontido, passa pela revisão de aparência, estados, rotas e interações, pela separação dos arquivos quando necessária e pelo registro no contrato e no JSON. A comparação das aplicações reais com o protótipo ocorre em homologação autorizada. Aprovação visual do protótipo e homologação real são situações distintas.

Não exigir tradução ou geração automática entre tecnologias. Adaptadores de integração internos às aplicações nativas continuam possíveis. Preservar decisões, IDs, histórico, seções existentes e política de fonte editável. Esta diretriz não muda automaticamente o motor, schema, autoridade documental, bibliotecas aprovadas ou fase de implementação. A situação do Flutter segue a fase documentada para cada projeto.

A abertura inicial carrega o JSON do frontend e mostra a prévia HTML da Home Cliente. A Árvore JSON e o Markdown apresentam o JSON selecionado. A importação aceita outro JSON seccionado e a exportação salva a versão selecionada em memória.

O renderizador oferece prévia técnica, com diagnósticos, e não executa operações de negócio. A equivalência visual e funcional com o frontend e as decisões aprovadas precisa ser auditada. Alterações feitas no editor interno do renderizador são propostas locais próprias e não alteram a árvore principal.

A aba Markdown apresenta e exporta as seções do JSON selecionado. O documento mestre permanece disponível em docs para consulta.

- index.html contém a interface.
- css/visualizador.css contém estilos.
- js/visualizador.js controla abas, árvore e transferência do JSON.
- renderizador_universal.html contém o renderizador adaptado do Universal JSON Studio V3.
- data/AdvogadoJa_Universal_Completo.json contém o JSON seccionado V3.
- docs/AdvogadoJa_Projeto_Universal.md contém o documento mestre.

Na pasta projeto_21 execute `python -m http.server 5521 --bind 127.0.0.1` e acesse http://127.0.0.1:5521/.

## JSON do frontend atual

O arquivo [AdvogadoJa_Frontend_Universal.json](data/AdvogadoJa_Frontend_Universal.json) reúne rotas, código Next.js e recursos extraídos de `src` e `public`. Clique em **Abrir frontend** para ver a Home Cliente na aba Telas. A tela usa dados fictícios, mapa ilustrativo e interações locais. As demais rotas estão catalogadas e aguardam implementação HTML.

### Implementação existente e adequação pendente

O Projeto 20 mostra a estrutura de referência com layout, formulário, mapa, lista e estados da Home Cliente. A especificação está em [04_Piloto_JSON_Universal_Cinco_Telas.md](../projeto_20/mds/04_Piloto_JSON_Universal_Cinco_Telas.md). A estrutura atualmente implementada pode ser consultada na Árvore JSON `sections → 14_telas → screen → /cliente → payload → implementations`.

1. Na implementação atual, `implementations.html.html` contém a marcação da tela como fragmento HTML.
2. Na implementação atual, `implementations.html.css` contém as regras CSS, incluindo as variações por largura.
3. Na implementação atual, `implementations.html.javascript` contém os eventos e o estado local da prévia. A Home Cliente faz o mapa e a lista lerem o mesmo conjunto filtrado.
4. As referências `implementations.nextjs` existentes localizam código nativo em `sections.08_implementacoes.frontend_source`. A organização em seções independentes vinculadas aos IDs comuns ainda precisa ser implementada e validada.
5. Importe o JSON e selecione a rota na aba Telas. O motor em [frontend-preview.js](js/frontend-preview.js) monta os três campos em um iframe isolado. Importe arquivos de fonte confiável, pois a prévia executa o JavaScript fornecido no iframe.

A implementação atual ainda armazena referências de tecnologias no registro da tela. A diretriz vigente prevê catálogos separados por tecnologia. A conformidade dos JSONs e motores dos Projetos 20 e 21 depende de auditoria e atualização próprias.
