# H01 — Homologação cruzada Cliente ↔ Advogado
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: shared.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): sessões, notificações, suporte, consentimentos.
Contratos a reutilizar/estender: profile, preferences, notifications, support, logout.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| client_home | 0, 2, 3, 4, 5 | `nextjs/frontend/src/app/cliente/page.tsx` | Existe; conferir implementação |
| professional_profile | 0, 1, 2, 3, 4, 5, 6 | `nextjs/frontend/src/app/cliente/profissional/page.tsx` | Existe; conferir implementação |
| contact_confirm | 0 | `nextjs/frontend/src/app/cliente/inicio/confirme-sua-solicitacao/page.tsx` | Criar ou reutilizar rota equivalente |
| client_request_detail | 0, 1, 2, 3, 4, 5, 6 | `nextjs/frontend/src/app/cliente/solicitacoes/detalhe/page.tsx` | Existe; conferir implementação |
| lawyer_atendimentos | 0 | `nextjs/frontend/src/app/advogado/atendimentos/atendimentos/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_solicitacoes_recebidas | 0 | `nextjs/frontend/src/app/advogado/atendimentos/solicitacoes-recebidas/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_analise_da_solicitacao | 0 | `nextjs/frontend/src/app/advogado/atendimentos/analise-da-solicitacao/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_aceitar_contato | 0 | `nextjs/frontend/src/app/advogado/atendimentos/aceitar-contato/page.tsx` | Criar ou reutilizar rota equivalente |
| accepted | 0 | `nextjs/frontend/src/app/advogado/atendimentos/contato-aceito/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_contato_liberado | 0 | `nextjs/frontend/src/app/advogado/atendimentos/contato-liberado/page.tsx` | Criar ou reutilizar rota equivalente |
| contact_external | 0 | `nextjs/frontend/src/app/advogado/atendimentos/continuar-atendimento-fora-do-aplicativo/page.tsx` | Criar ou reutilizar rota equivalente |
| client_contacts | 0, 1, 2, 3 | `nextjs/frontend/src/app/cliente/contatos/page.tsx` | Existe; conferir implementação |
| external_contact_notice | 0 | `nextjs/frontend/src/app/cliente/contato/whatsapp/page.tsx` | Criar ou reutilizar rota equivalente |
| requests_accepted | 0 | `nextjs/frontend/src/app/advogado/atendimentos/aceitas/page.tsx` | Criar ou reutilizar rota equivalente |
| close_lawyer | 0 | `nextjs/frontend/src/app/advogado/atendimentos/confirmar-encerramento/page.tsx` | Criar ou reutilizar rota equivalente |
| closed_lawyer | 0 | `nextjs/frontend/src/app/advogado/atendimentos/encerrado/page.tsx` | Criar ou reutilizar rota equivalente |
| client_requests | 0, 1, 2, 3 | `nextjs/frontend/src/app/cliente/solicitacoes/page.tsx` | Existe; conferir implementação |
| request_close | 0 | `nextjs/frontend/src/app/cliente/solicitacoes/encerrar/page.tsx` | Criar ou reutilizar rota equivalente |
| experience_review | 0 | `nextjs/frontend/src/app/cliente/avaliacao/page.tsx` | Criar ou reutilizar rota equivalente |
| plans | 0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144 | `nextjs/frontend/src/app/advogado/planos/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_pagamento | 0 | `nextjs/frontend/src/app/advogado/assinatura/pagamento/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_assinatura | 0 | `nextjs/frontend/src/app/advogado/assinatura/assinatura/page.tsx` | Criar ou reutilizar rota equivalente |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
## Estado de escrita V1
F03/F05/F10: código de integração e estados cruzados escrito; nenhuma homologação executada.
