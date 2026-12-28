# Central de Visualização V4

## Diretriz vigente — protótipo HTML e implementações nativas

O contrato universal reúne as definições comuns e as seções específicas por tecnologia, com IDs e referências preservados. O visualizador de prototipação usa exclusivamente as definições pertinentes e a implementação HTML, CSS e JavaScript, incluindo seus próprios recursos e bibliotecas. Next.js, Flutter e demais tecnologias são especificados separadamente e desenvolvidos em seus ambientes. Suas bibliotecas e códigos não são executados nem convertidos pelo visualizador HTML.

A matriz de similaridades documenta correspondências e particularidades por tecnologia. O fluxo parte de uma ideia em HTML autocontido, passa pela revisão de aparência, estados, rotas e interações, pela separação dos arquivos quando necessária e pelo registro no contrato e no JSON. A comparação das aplicações reais com o protótipo ocorre em homologação autorizada. Aprovação visual do protótipo e homologação real são situações distintas.

Não exigir tradução ou geração automática entre tecnologias. Adaptadores de integração internos às aplicações nativas continuam possíveis. Preservar decisões, IDs, histórico, seções existentes e política de fonte editável. Esta diretriz não muda automaticamente o motor, schema, autoridade documental, bibliotecas aprovadas ou fase de implementação. A situação do Flutter segue a fase documentada para cada projeto.

## GitHub Pages
1. Extraia o ZIP. Envie o conteúdo da pasta central_visualizacao para a raiz do repositório, incluindo a pasta oculta .github.
2. No GitHub, abra Settings > Pages > Build and deployment > Source e selecione GitHub Actions.
3. Faça push para main ou master. Se necessário, execute o workflow Publicar central de visualização na aba Actions.
4. Aguarde a publicação. O endereço aparece em Settings > Pages.

Ao adicionar, excluir ou renomear arquivos diretamente em mds/ ou htmls/, faça commit e push. O workflow gera o catálogo no artefato publicado; não altera o JSON no repositório. Não é necessário editar JSON manualmente. Para outras branches, ajuste o workflow.

## Live Server
Abra a raiz no VS Code e execute index.html com Live Server. A descoberta automática depende de listagem de diretórios. Se indisponível, o catálogo inicial é usado. Para atualizar esse catálogo localmente, execute `python scripts/catalogo.py` (opcional), ou use Selecionar pasta. HTMLs com dependências relativas devem ser abertos pelo servidor, não pela seleção manual de pasta.

## Visualizadores
MDs: somente .md, seções e blocos de código colapsáveis. HTMLs: somente .html/.htm, visualização em iframe. Arquivos com recursos externos ou caminhos absolutos podem precisar de ajustes próprios para GitHub Pages. Não publique documentos confidenciais em sites públicos.

## JSON Universal

Abra o [Universal JSON Studio](htmls/Universal_JSON_Studio_V3.html) e selecione o
[Markdown V3 seccionado](mds/01_AdvogadoJa_Universal_JSON_V3_Seccionado.md) ou o
[JSON V3 extraído](jsons/01_AdvogadoJa_Universal_JSON_V3_Seccionado.json).
O Studio também abre a V2 e exporta no formato do documento importado.

O V3 representa uma revisão estática. O código Next.js do Acompanhamento é a
fonte de implementação e pode ter alterações posteriores ao inventário no V3.
O contrato agregado em prototipo/dist/contrato_aplicacao.json pertence ao
visualizador do protótipo e tem formato próprio.

## Piloto Cliente e organização do JSON

O [visualizador](htmls/Piloto_Jornada_Cliente.html) apresenta Telas, Árvore JSON e
Markdown a partir do [mesmo arquivo](jsons/Piloto_Jornada_Cliente.json).

| Seção | O que editar |
| --- | --- |
| layouts | Posição das regiões e componentes que as ocupam. |
| components | Contrato e estados que pertencem ao componente. O Menu declara aberto e fechado aqui. |
| styles | Estilos compartilhados. A rotação do Plus está na regra brandPlus. |
| libraries e implementations | Biblioteca por tecnologia, adaptador e alternativas. O mapa declara o mesmo contrato para a versão ilustrativa do HTML e para o Leaflet observado no frontend. |
| data | Conta, solicitações e profissionais fictícios do piloto. |
| screens | Composição e estados de cada tela. A Home Cliente é client_home e contém quatro estados em states. |

Para testar um raio novo, acrescente um estado em client_home.states. Os
filtros do estado enviam o mesmo recorte aos marcadores ilustrativos e aos
cartões. Para alterar o Plus, edite brandPlus uma vez. Ao importar o JSON,
todas as telas que usam o cabeçalho recebem o estilo.

As capturas do frontend orientam a prévia local. O mapa do piloto é
ilustrativo. Suporte e saída aparecem para inspeção visual. O Menu do V2
apresenta outro conjunto de itens e o recorte comparado do V2 não inclui
o controle Somente online.

## Visualizador de JSONs

O [visualizador de JSONs](visualizador_json/) possui arquivos HTML, CSS e JavaScript separados. Ele lista os arquivos de `jsons/` em abas e árvores expansíveis, permite pesquisar, importar e exportar, sem alterar os arquivos originais. Use a central por um servidor local; abrir diretamente pelo sistema de arquivos pode impedir o carregamento automático.

Quando o servidor não oferecer listagem de pastas, o visualizador usa `arquivos.json`. Após adicionar, excluir ou renomear arquivos, atualize o catálogo com `python -B scripts/catalogo.py`; em publicação, inclua o catálogo atualizado. JSONs grandes podem levar algum tempo para carregar.
