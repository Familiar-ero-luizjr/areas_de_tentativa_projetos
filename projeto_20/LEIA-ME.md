# Central de Visualização V4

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
