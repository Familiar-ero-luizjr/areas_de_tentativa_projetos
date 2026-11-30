# Plano de implementação — inventário estrutural

## Objetivo e decisão

Manter um único index e um único catálogo de blocos; preservar os protótipos; substituir o motor de screenshots por extração estrutural de estados em JavaScript no próprio navegador. Gerar um documento HTML contínuo, paginado em A4, imprimível nativamente. Sem backend de captura ou instalação de runtime.

## Responsabilidades e fluxo

1. Catálogo compartilhado: normalizar manifestos, descobrir blocos por GitHub/Live Server/pasta autorizada, oferecer fallback de publicação. Os manifestos de cada bloco são a fonte de verdade; o catálogo distribuído é derivado.
2. Área 01: manter visualizador e adicionar encaminhamento contextual para Área 02.
3. Área 02: selecionar telas e grupos, definir limites, viewport e modo de exploração; reproduzir ações em iframe novo para cada cadeia (BFS), usando o mesmo HTML original. Bloquear comunicações externas comuns e exigir fontes confiáveis.
4. Estado: calcular assinatura visual, eliminar duplicatas dentro da mesma tela, congelar DOM e estilos computados; restaurar estados de dialog/popover e rolagem com script mínimo próprio. Remover scripts de origem do documento exportado.
5. Documento: montar apenas um lote por vez, preservar proporção de viewport, uma folha A4 por estado. A impressão nativa não precisa de screenshots. Exportar lote em HTML, relatório em JSON.
6. Verificação: comparar bytes dos HTMLs originais, conferir contratos/links, sintaxe JS, simular novos blocos, validar estados inicial/menu/modal e duas partes de impressão/exportação em Chromium; declarar restrições de ambiente e cobertura.

## Decisões de volume

BFS limitada por estados/tentativas/profundidade, tempo e memória por tela. Lotes limitados por categoria ou grupo, páginas e memória. A exploração manual complementa a cobertura automática. Estados de telas diferentes nunca são mesclados. O lote anterior é descartado da memória somente ao avançar; o usuário é avisado para exportá-lo.

## Aceite

Index com as duas áreas; 266 telas inalteradas; seleção contextual; exploração automática de estados sem rasterização; seletor local de pastas; novo bloco detectado sem numeração consecutiva; impressão com uma página por estado; HTML exportável; relatório com limitações; ZIP íntegro. A reprodução universal de estados e a validação integral de todas as telas não são garantidas; são registradas como limites.
