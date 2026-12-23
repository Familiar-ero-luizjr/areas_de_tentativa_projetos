# Auditoria inicial das mains do Frontend Universal

Data: 2026-12-21. Fontes: `markdown/AdvogadoJa_Frontend_Universal.md`, `aplicacoes/nextjs/frontend/src/app`, Central de Padrões Visuais e visualizador local no Chrome. A auditoria estrutural cobre as 39 rotas; a inspeção visual abaixo é amostral e não constitui homologação das 66 prévias de estado.

## Estrutura e biblioteca existente

- 27 rotas autenticadas usam `MainContainer`: 10 `form`, 10 `list`, 4 `detail` e 3 `dashboard`. As outras 12 são entrada, cadastro, confirmação ou splash e usam composição própria.
- O Next.js já concentra larguras e margens por finalidade em `MainContainer`, `Content` e tokens globais. `Card`, `Form`, `Field` e botões também são compartilhados. O catálogo V5 preserva os componentes e estilos correspondentes. Correções de espaçamento devem começar nessas origens e usar variante apenas quando a finalidade mudar; ajustes locais ficam na tela.
- Uma biblioteca externa de interface não resolve margens ou hierarquia. A biblioteca do produto pode consolidar os componentes existentes, com variantes documentadas e consumidores rastreados. Um widget novo, como diálogo ou notificação, exige comparar contrato, acessibilidade e compatibilidade antes de escolher dependência.

## Inspeção e correções

| Tela ou família | Evidência | Situação |
| --- | --- | --- |
| `student_home` · `dashboard` | Chrome em 390, 768 e 1440 px: o fundo do destaque havia sumido porque o conversor gravou um gradiente em `backgroundColor`. O texto branco perdia contraste. | Corrigidos o registro V5 e o conversor; gradiente original do Next.js ficou legível nos três tamanhos. |
| `student_course` e `splash` | A auditoria de registros encontrou a mesma conversão inválida de gradientes. | Corrigidos os dois estilos; renderização estrutural verificada. Inspeção visual individual permanece pendente. |
| `client_settings` · `form` | Chrome em 390 e 768 px: `ChannelSelection` aparecia como botão vazio. | A repetição declarativa agora usa os rótulos existentes WhatsApp, Ligação e E-mail. Também afeta as prévias de detalhe de solicitação que reutilizam o componente. |
| Barra de título compartilhada | O registro `next_title` omitira a borda inferior que existe em `Title` no Next.js. | Regra e conversor alinhados à implementação existente. |
| `lawyer_home` · `dashboard` | Chrome em 390 e 768 px: “Novas solicitações” aparece na barra de título e no primeiro cartão. O protótipo usa “Início” na barra; o frontend usa “Novas solicitações”. | Divergência visual pendente de escolha do responsável; nenhuma fonte foi promovida a padrão por conveniência. |
| `office_link` e `plans` · `list` | Amostra em 768 px: margens externas e largura seguem as variantes compartilhadas. | Sem alteração local justificada nesta amostra. |

## Próximo refinamento proposto

Na `lawyer_home`, usar “Início” na barra de título e manter “Novas solicitações” como título do cartão de resumo, com a descrição, o link de disponibilidade e a lista de solicitações existentes. Isso remove a repetição, preserva a estrutura e aproxima a hierarquia da Home Cliente e do protótipo. A proposta depende de aprovação porque as fontes divergem e o AGENTS.md exige aprovação de composição visual nova.

Antes de ajustes em outra página, comparar a prévia nos estados pertinentes e em 390, 768 e 1440 px com sua variante compartilhada. Registrar o defeito concreto, os consumidores, a correção e a verificação; não aplicar um novo espaçamento global a todas as mains com base nesta amostra.

## Verificações executadas

O validador V5 gerou 2.388 combinações de tela, estado e resolução sem avisos. Os testes de propagação, interface e mapa passaram; o teste do mapa foi alinhado ao recorte vigente de 8 pontos em 10 km e 10 em 20 km. A geração e validação V2 também passaram, com o aviso histórico de divergência do asset `asset_00.svg`.
