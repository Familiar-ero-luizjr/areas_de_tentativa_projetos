# J07 — Jornada principal — OAB validada
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: lawyer.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): solicitações, atendimentos, agenda, assinatura.
Contratos a reutilizar/estender: requests/:id/:action, agenda, availability, checkout.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| splash | 0 | `nextjs/frontend/src/app/page.tsx` | Existe; conferir implementação |
| welcome | 0 | `nextjs/frontend/src/app/boas-vindas/page.tsx` | Existe; conferir implementação |
| login | 0, 1, 2, 3, 4 | `nextjs/frontend/src/app/entrar/page.tsx` | Existe; conferir implementação |
| lawyer_home | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/page.tsx` | Existe; conferir implementação |
| lawyer_atendimentos | 0 | `nextjs/frontend/src/app/advogado/atendimentos/atendimentos/page.tsx` | Criar ou reutilizar rota equivalente |
| home_empty | 0 | `nextjs/frontend/src/app/advogado/inicio/sem-solicitacoes/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_solicitacoes_recebidas | 0 | `nextjs/frontend/src/app/advogado/atendimentos/solicitacoes-recebidas/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_analise_da_solicitacao | 0 | `nextjs/frontend/src/app/advogado/atendimentos/analise-da-solicitacao/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_aceitar_contato | 0 | `nextjs/frontend/src/app/advogado/atendimentos/aceitar-contato/page.tsx` | Criar ou reutilizar rota equivalente |
| accepted | 0 | `nextjs/frontend/src/app/advogado/atendimentos/contato-aceito/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_contato_liberado | 0 | `nextjs/frontend/src/app/advogado/atendimentos/contato-liberado/page.tsx` | Criar ou reutilizar rota equivalente |
| contact_external | 0 | `nextjs/frontend/src/app/advogado/atendimentos/continuar-atendimento-fora-do-aplicativo/page.tsx` | Criar ou reutilizar rota equivalente |
| requests_accepted | 0 | `nextjs/frontend/src/app/advogado/atendimentos/aceitas/page.tsx` | Criar ou reutilizar rota equivalente |
| close_lawyer | 0 | `nextjs/frontend/src/app/advogado/atendimentos/confirmar-encerramento/page.tsx` | Criar ou reutilizar rota equivalente |
| closed_lawyer | 0 | `nextjs/frontend/src/app/advogado/atendimentos/encerrado/page.tsx` | Criar ou reutilizar rota equivalente |
| no_attend | 0 | `nextjs/frontend/src/app/advogado/atendimentos/nenhum-atendimento/page.tsx` | Criar ou reutilizar rota equivalente |
| ongoing | 0 | `nextjs/frontend/src/app/advogado/atendimentos/em-andamento/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_recusar_solicitacao | 0 | `nextjs/frontend/src/app/advogado/atendimentos/recusar-solicitacao/page.tsx` | Criar ou reutilizar rota equivalente |
| refused | 0 | `nextjs/frontend/src/app/advogado/atendimentos/recusa-registrada/page.tsx` | Criar ou reutilizar rota equivalente |
| requests_refused | 0 | `nextjs/frontend/src/app/advogado/atendimentos/recusadas/page.tsx` | Criar ou reutilizar rota equivalente |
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
| exit_confirm | 0, 100 | `nextjs/frontend/src/app/advogado/conta/confirmar-saida/page.tsx` | Criar ou reutilizar rota equivalente |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
## Estado de escrita V1
F03/F04/F05/F06/F10: aceite, recusa, encerramento, contato externo e planos escritos; sem execução.

## Fechamento da escrita
A tela existente de disponibilidade inclui modalidade, raio presencial, cidade e UF, persistidos no Backend e Mock. Código não executado.
