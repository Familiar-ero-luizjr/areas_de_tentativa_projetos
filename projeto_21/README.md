# Projeto 21 · AdvogadoJá Plus completo

A aba Telas usa o renderizador declarativo do Universal JSON Studio V3, adaptado para receber automaticamente o JSON do projeto. O renderizador interpreta as definições das telas, componentes, estilos e estados contidos no JSON. A Árvore JSON apresenta o mesmo documento. A importação envia o JSON seccionado às duas visualizações e a exportação salva a versão em memória da árvore.

O renderizador oferece prévia técnica, com diagnósticos, e não executa operações de negócio. A equivalência visual e funcional com o frontend e as decisões aprovadas precisa ser auditada. Alterações feitas no editor interno do renderizador são propostas locais próprias e não alteram a árvore principal.

O Markdown apresenta o documento mestre importado do repositório, de revisão diferente do JSON seccionado. Ambos precisam de conciliação antes de serem tratados como fonte única.

- index.html contém a interface.
- css/visualizador.css contém estilos.
- js/visualizador.js controla abas, árvore e transferência do JSON.
- renderizador_universal.html contém o renderizador adaptado do Universal JSON Studio V3.
- data/AdvogadoJa_Universal_Completo.json contém o JSON seccionado V3.
- docs/AdvogadoJa_Projeto_Universal.md contém o documento mestre.

Na pasta projeto_21 execute `python -m http.server 5521 --bind 127.0.0.1` e acesse http://127.0.0.1:5521/.

## JSON do frontend atual

O arquivo [AdvogadoJa_Frontend_Universal.json](data/AdvogadoJa_Frontend_Universal.json) reúne rotas, código Next.js e recursos extraídos de `src` e `public`. Clique em **Abrir frontend** para ver a Home Cliente na aba Telas. A tela usa dados fictícios, mapa ilustrativo e interações locais. As demais rotas estão catalogadas e aguardam implementação HTML.

### Como criar uma tela HTML

O Projeto 20 mostra a estrutura de referência com layout, formulário, mapa, lista e estados da Home Cliente. A especificação está em [04_Piloto_JSON_Universal_Cinco_Telas.md](../projeto_20/mds/04_Piloto_JSON_Universal_Cinco_Telas.md). Para ver o código pronto no formato do Projeto 21, abra na Árvore JSON `sections → 14_telas → screen → /cliente → payload → implementations`.

1. Em `implementations.html.html`, escreva a marcação da tela como um fragmento de corpo HTML. Defina IDs para os controles e use atributos que identifiquem seus rótulos e estados.
2. Em `implementations.html.css`, escreva as regras CSS para a marcação, incluindo as variações por largura. Recursos visuais embutidos podem usar URLs `data:`.
3. Em `implementations.html.javascript`, coloque os eventos e a atualização do estado local. A Home Cliente faz o mapa e a lista lerem o mesmo conjunto filtrado. Use dados fictícios para as interações da prévia.
4. Mantenha `implementations.nextjs` com `pageRef` e `mainRef`. As duas referências localizam o código em `sections.08_implementacoes.frontend_source`.
5. Importe o JSON e selecione a rota na aba Telas. O motor em [frontend-preview.js](js/frontend-preview.js) monta os três campos em um iframe isolado. Importe arquivos de fonte confiável, pois a prévia executa o JavaScript fornecido no iframe.
