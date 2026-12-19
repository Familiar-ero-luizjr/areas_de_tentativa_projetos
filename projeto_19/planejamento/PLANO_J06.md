# J06 — Jornada principal — OAB não validada
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: lawyer.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): OAB, agenda, disponibilidade, assinatura.
Contratos a reutilizar/estender: verification, agenda, availability, subscriptions; bloquear atendimento sem OAB.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| lawyer_validacao_da_oab | 0 | `nextjs/frontend/src/app/advogado/validacao-oab/validacao-da-oab/page.tsx` | Criar ou reutilizar rota equivalente |
| oab_review | 0 | `nextjs/frontend/src/app/advogado/validacao-oab/em-analise/page.tsx` | Criar ou reutilizar rota equivalente |
| oab_fix | 0 | `nextjs/frontend/src/app/advogado/validacao-oab/correcao-necessaria/page.tsx` | Criar ou reutilizar rota equivalente |
| oab_ok | 0 | `nextjs/frontend/src/app/advogado/validacao-oab/oab-validada/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_home | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/page.tsx` | Existe; conferir implementação |
| lawyer_meu_perfil | 0 | `nextjs/frontend/src/app/advogado/perfil/meu-perfil/page.tsx` | Criar ou reutilizar rota equivalente |
| academic_edit | 0 | `nextjs/frontend/src/app/advogado/perfil/academico/page.tsx` | Criar ou reutilizar rota equivalente |
| profile_ok | 0 | `nextjs/frontend/src/app/advogado/perfil/alteracoes-salvas/page.tsx` | Criar ou reutilizar rota equivalente |
| professional_edit | 0 | `nextjs/frontend/src/app/advogado/perfil/profissional/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_disponibilidade | 0 | `nextjs/frontend/src/app/advogado/disponibilidade/disponibilidade/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_agenda_semanal | 0, 1 | `nextjs/frontend/src/app/advogado/disponibilidade/agenda-semanal/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_preferencias_de_atendimento | 0 | `nextjs/frontend/src/app/advogado/disponibilidade/preferencias-de-atendimento/page.tsx` | Criar ou reutilizar rota equivalente |
| availability_ok | 0 | `nextjs/frontend/src/app/advogado/disponibilidade/preferencias-salvas/page.tsx` | Criar ou reutilizar rota equivalente |
| radius | 0 | `nextjs/frontend/src/app/advogado/disponibilidade/atendimento-presencial/page.tsx` | Criar ou reutilizar rota equivalente |
| plans | 0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144 | `nextjs/frontend/src/app/advogado/planos/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_pagamento | 0 | `nextjs/frontend/src/app/advogado/assinatura/pagamento/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_assinatura | 0 | `nextjs/frontend/src/app/advogado/assinatura/assinatura/page.tsx` | Criar ou reutilizar rota equivalente |
| student_checkout | 0, 1 | `nextjs/frontend/src/app/advogado/estudante/assinatura/checkout-do-plano-estudante/page.tsx` | Criar ou reutilizar rota equivalente |
| student_subscription | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/estudante/assinatura/minha-assinatura/page.tsx` | Criar ou reutilizar rota equivalente |
| student_academic | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/estudante/dados/dados-academicos/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_historico_de_assinatura | 0 | `nextjs/frontend/src/app/advogado/assinatura/historico-de-assinatura/page.tsx` | Criar ou reutilizar rota equivalente |
| student_complete | 0 | `nextjs/frontend/src/app/advogado/estudante/assinatura/contratacao-concluida/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_configuracoes | 0 | `nextjs/frontend/src/app/advogado/configuracoes/configuracoes/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_consentimentos | 0 | `nextjs/frontend/src/app/advogado/configuracoes/consentimentos/page.tsx` | Criar ou reutilizar rota equivalente |
| consents_saved | 0 | `nextjs/frontend/src/app/advogado/configuracoes/preferencias-salvas/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_termos_e_privacidade | 0 | `nextjs/frontend/src/app/advogado/configuracoes/termos-e-privacidade/page.tsx` | Criar ou reutilizar rota equivalente |
| legal_document | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/conta/documento-legal/page.tsx` | Criar ou reutilizar rota equivalente |
| law_support | 0 | `nextjs/frontend/src/app/advogado/configuracoes/central-de-suporte/page.tsx` | Criar ou reutilizar rota equivalente |
| support_help | 0, 1 | `nextjs/frontend/src/app/advogado/suporte/central-de-ajuda/page.tsx` | Criar ou reutilizar rota equivalente |
| support_contact | 0, 1 | `nextjs/frontend/src/app/advogado/suporte/falar-com-o-suporte/page.tsx` | Criar ou reutilizar rota equivalente |
| ticket_sent | 0, 100 | `nextjs/frontend/src/app/cliente/suporte/chamado-enviado/page.tsx` | Criar ou reutilizar rota equivalente |
| notifications | 0, 1, 2 | `nextjs/frontend/src/app/advogado/conta/notificacoes/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_analise_da_solicitacao | 0 | `nextjs/frontend/src/app/advogado/atendimentos/analise-da-solicitacao/page.tsx` | Criar ou reutilizar rota equivalente |
| exit_confirm | 0, 100 | `nextjs/frontend/src/app/advogado/conta/confirmar-saida/page.tsx` | Criar ou reutilizar rota equivalente |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
### Código escrito nesta execução
`POST /v1/verification/oab` usa resposta privada simulada do Mock (`pending`, `approved`, `rejected`, `failure`) e persiste estado no MongoDB; frontend mostra correção necessária. Conferência de sintaxe JS apenas; demais estados/telas pendentes.

## Estado de escrita V1
F04/F05/F06/F10: perfil, OAB, disponibilidade, agenda e planos escritos; sem execução.

## Fechamento da escrita
A tela existente de disponibilidade inclui modalidade, raio presencial, cidade e UF, persistidos no Backend e Mock. Código não executado.
