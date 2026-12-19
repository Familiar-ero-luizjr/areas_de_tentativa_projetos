# Plano geral
B00 → J01 → J02 → J03 → J04 → J05 → J06 → J07 → J08 → J09 → J10 → J11 → H01 → BF.
B00: centralizar API, sessão, guards, Mongo, adaptadores Mock, Main/CSS, componentes e tratamento de erros. BF: sincronizar árvore e registrar lacunas; sem ZIP.
- J01: auth — login/register/confirm/resend/session; social Google/Apple via Mock
- J02: auth — recover/reset; token único expirável; resposta neutra
- J03: onboarding — onboarding/client; geocode; legal; complete
- J04: client — professionals, requests, ratings, location, preferences
- J05: lawyer — onboarding/lawyer; verification; legal; complete
- J06: lawyer — verification, agenda, availability, subscriptions; bloquear atendimento sem OAB
- J07: lawyer — requests/:id/:action, agenda, availability, checkout
- J08: office — office/create, office/invite, office/link
- J09: office — office, members, distribution, invites
- J10: ia — ia/search, history, saved, credits; Mock sem jurisprudência inventada como real
- J11: student — courses, verification, checkout, subscriptions; The Members via Mock
- H01: shared — profile, preferences, notifications, support, logout
As matrizes preservam todos os estados dos contratos das telas referenciadas, inclusive os não percorridos. Roteiros são cenários independentes, não uma sequência única. Rotas e domínios propostos não são contratos API fechados. A auditoria é inventário estático, não inspeção semântica integral de cada implementação.
## Precedência operacional (18/12/2026)
Implementar Frontend, Backend e Mock em todas as jornadas previstas. Frontend → Backend por padrão, Backend → MongoDB, integrações externas simuladas no Mock. Google/Apple simulados habilitados. Acompanhamento somente leitura. Sem testes, builds, servidores, homologação ou ZIP nesta etapa.


## B00-R · estrutura aplicada
Layouts comerciais compartilham header/menu/guarda; Main declara largura por tela. Onboarding Cliente e Advogado, legal e transporte estão separados. Backend e Mock foram modularizados preservando rotas e persistência. Retomar as jornadas pela cobertura localizada, sem inventário geral. A validação funcional e H01 permanecem pendentes; nesta tarefa não executar testes, builds, servidores, homologação ou ZIP.

## Estado da escrita funcional V1
F01–F06 e F08–F10 têm código de fluxo escrito, sem execução. F07 tem gestão de equipe e convites escrita; distribuição efetiva depende de algoritmo/desempate aprovado. A exclusão definitiva aguarda critérios jurídicos. H01 recebeu código de integração e permanece sem homologação por instrução expressa. Detalhes por bloco: REGISTRO_FINAL_IMPLEMENTACAO_V1.md.
