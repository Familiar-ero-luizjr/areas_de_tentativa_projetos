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
