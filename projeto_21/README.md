# Projeto 21 · AdvogadoJá Plus completo

A aba Telas usa o protótipo autocontido de acompanhamento_advogadoJa_plus_v2. A Árvore JSON apresenta a proposta seccionada V3 completa de projeto_20, com importação e exportação. A aba Markdown apresenta o documento mestre completo e permite baixá-lo.

Os arquivos têm origens e revisões distintas. O JSON V3 é uma proposta e o documento mestre contém registros importados. A equivalência entre as três fontes e a homologação visual individual não foram verificadas. A importação altera a árvore da sessão e sua exportação. A prévia usa os dados incorporados no protótipo.

- index.html contém a interface.
- css/visualizador.css contém estilos.
- js/visualizador.js controla abas, árvore, importação, exportação e apresentação do Markdown.
- prototipo_completo.html contém o motor e os dados da prévia de telas.
- data/AdvogadoJa_Universal_Completo.json contém o JSON V3 seccionado.
- docs/AdvogadoJa_Projeto_Universal.md contém o documento mestre.

Para executar localmente, na pasta projeto_21 execute `python -m http.server 5521 --bind 127.0.0.1` e acesse http://127.0.0.1:5521/.
