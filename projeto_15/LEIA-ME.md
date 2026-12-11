# AdvogadoJá Plus | Revisão visual — Estúdio de Jornadas

Abra `index.html` após extrair o ZIP. Não precisa instalar nada nem executar servidor para visualizar as telas. `jornadas.html` organiza os mesmos HTMLs por caminho e personagem. As telas são HTML estático editável e autocontido, sem dados de controle ou de aprovação na interface. Use o modo de dispositivo do navegador para revisar em 390 px, ou 320, 360, 540 e 720 px, como no Estúdio.

## Organização

- `00_controle/`: catálogo, dependências, jornadas, decisões, manifesto de geração, registro de revisão e relatório de validação. O estudo original é mantido para rastreabilidade.
- `01_design_system/`: CSS global, tokens, layout compartilhado e ajustes compartilhados.
- `02_componentes/`: fonte única declarativa por componente (header, title_header, brand, menu_drawer, plan_card, plan_detail) e CSS derivado para consulta. O CSS gerado não é a fonte de verdade.
- `03_fontes_telas/`: contrato visual por tela, CSS derivado separado. O conteúdo exclusivo está na árvore de cada tela; não há metadados de revisão nos HTMLs.
- `03_telas/compartilhadas/`, `cliente/`, `advogado/`: HTMLs finais agrupados por ID e estado. Não há grupo administrativo. Escritório/equipe são funções do advogado, não da administração da plataforma. Áreas comuns, públicas e estudante permanecem compartilhadas conforme classificação original.
- `04_assets/`: imagens incorporadas automaticamente nos HTMLs.
- `05_gerador/`: renderizador original e ponte de exportação, além de regenerador opcional.

## Padrão do HTML

Cada arquivo contém blocos CSS separados: GLOBAL, TOKENS, layout, componentes compartilhados efetivamente utilizados, CSS da tela e AJUSTES COMPARTILHADOS. O `body` representa a interface real da prévia: regiões presentes no Estúdio, sem header, menu ou footer obrigatório. Regiões vazias foram omitidas. `data-node-ref` mantém o ID do nó original; `data-component` identifica elementos do componente. Classes com prefixo `aj-component-`, `aj-layout-` e `aj-page-` separam o escopo; o sufixo identifica variantes de estilo, podendo mudar quando o estilo mudar. Use os atributos estáveis para ajustes transversais.

## Como revisar e propagar

1. Abra um HTML individual, altere o HTML/CSS no editor e devolva a versão corrigida. Não mude o identificador do nó sem necessidade. Uma alteração feita diretamente no HTML é local e não altera automaticamente outras prévias.
2. Se a mudança for compartilhada, altere o `componente.json` correspondente ou adicione a regra CSS em `01_design_system/ajustes.css`. Ex.: `[data-component="header"] { ... }` (prefira o nó específico via `[data-node-ref="ID"]`). O mapa `dependencias.json` lista os consumidores exportados.
3. Se a mudança for exclusiva da tela, altere a fonte em `03_fontes_telas/ID.json`. Dados de cenário congelados estão no manifesto; a regeneração não recalcula deduplicação nem jornadas automaticamente.
4. Para gerar novamente, instale Python 3 e `pip install playwright`, depois `playwright install chromium`. Execute a partir da raiz `python 05_gerador/regenerar.py` (cria `06_regenerados/`, não sobrescreve os arquivos de revisão). Para limitar: `python 05_gerador/regenerar.py --tela login` ou `--componente header`. Após consolidar as correções locais na fonte, use `--aplicar` para sobrescrever as prévias; faça backup. Modificações feitas somente nos HTMLs são substituídas na regeneração. Se novos estados ou dependências forem introduzidos, revise também catálogo e manifesto.

## Escopo e ressalvas

Exportação derivada de `modulo_10.zip`, Estúdio de Jornadas V1 02, preservando as seis definições de componentes do próprio estudo (não substituídas pelas versões divergentes do M2 do Projeto 13). O pacote é independente, não muda o Estúdio, o Front, o M2 ou qualquer regra aprovada. O contrato original registra 192 estados, mas `notifications/100` é duplicado; o renderizador usa a primeira ocorrência, totalizando 191 IDs de estado únicos. Todos os 191 IDs e todas as 439 etapas têm prévia. Há 196 HTMLs devido às cinco variantes visuais adicionais de contexto, inclusive menu aberto.

Os arquivos exatos de `assets/estudio/` não vieram no módulo: a marca e a imagem de boas-vindas foram recuperadas da pasta `public/identidade` do Projeto 13 como referências correspondentes, sem garantia de igualdade com os arquivos ausentes; o sino de notificações é SVG provisório. Substitua os três recursos quando os originais estiverem disponíveis. A visualização estática permite editar campos e conferir estilos, não executa navegação, autenticação, validações, ações de negócio ou laboratório interativo. Os estados de negócio visíveis do produto foram preservados; status de revisão e homologação permanecem fora do HTML. Nenhuma tela foi aprovada automaticamente.
