# J04 — Jornada principal autenticada — menu completo
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: client.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): perfis, solicitações, contatos, avaliações.
Contratos a reutilizar/estender: professionals, requests, ratings, location, preferences.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| splash | 0 | `nextjs/frontend/src/app/page.tsx` | Existe; conferir implementação |
| welcome | 0 | `nextjs/frontend/src/app/boas-vindas/page.tsx` | Existe; conferir implementação |
| login | 0, 1, 2, 3, 4 | `nextjs/frontend/src/app/entrar/page.tsx` | Existe; conferir implementação |
| client_home | 0, 2, 3, 4, 5 | `nextjs/frontend/src/app/cliente/page.tsx` | Existe; conferir implementação |
| professional_profile | 0, 1, 2, 3, 4, 5, 6 | `nextjs/frontend/src/app/cliente/profissional/page.tsx` | Existe; conferir implementação |
| contact_confirm | 0 | `nextjs/frontend/src/app/cliente/inicio/confirme-sua-solicitacao/page.tsx` | Criar ou reutilizar rota equivalente |
| client_request_detail | 0, 1, 2, 3, 4, 5, 6 | `nextjs/frontend/src/app/cliente/solicitacoes/detalhe/page.tsx` | Existe; conferir implementação |
| map_empty | 0 | `nextjs/frontend/src/app/cliente/inicio/nenhum-profissional-encontrado/page.tsx` | Criar ou reutilizar rota equivalente |
| client_requests | 0, 1, 2, 3 | `nextjs/frontend/src/app/cliente/solicitacoes/page.tsx` | Existe; conferir implementação |
| external_contact_notice | 0 | `nextjs/frontend/src/app/cliente/contato/whatsapp/page.tsx` | Criar ou reutilizar rota equivalente |
| client_contacts | 0, 1, 2, 3 | `nextjs/frontend/src/app/cliente/contatos/page.tsx` | Existe; conferir implementação |
| call_confirm | 0 | `nextjs/frontend/src/app/cliente/contatos-liberados/confirmar-contato/page.tsx` | Criar ou reutilizar rota equivalente |
| external_return | 0 | `nextjs/frontend/src/app/cliente/contatos-liberados/retorno-ao-advogadoja/page.tsx` | Criar ou reutilizar rota equivalente |
| cancel_confirm | 0 | `nextjs/frontend/src/app/cliente/solicitacoes/confirmar-cancelamento/page.tsx` | Criar ou reutilizar rota equivalente |
| request_close | 0 | `nextjs/frontend/src/app/cliente/solicitacoes/encerrar/page.tsx` | Criar ou reutilizar rota equivalente |
| experience_review | 0 | `nextjs/frontend/src/app/cliente/avaliacao/page.tsx` | Criar ou reutilizar rota equivalente |
| client_profile | 0, 1 | `nextjs/frontend/src/app/cliente/perfil/page.tsx` | Criar ou reutilizar rota equivalente |
| profile_edit | 0 | `nextjs/frontend/src/app/cliente/perfil/dados-pessoais/page.tsx` | Criar ou reutilizar rota equivalente |
| profile_saved | 0 | `nextjs/frontend/src/app/cliente/perfil/alteracoes-salvas/page.tsx` | Criar ou reutilizar rota equivalente |
| plans | 0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144 | `nextjs/frontend/src/app/advogado/planos/page.tsx` | Criar ou reutilizar rota equivalente |
| student_checkout | 0, 1 | `nextjs/frontend/src/app/advogado/estudante/assinatura/checkout-do-plano-estudante/page.tsx` | Criar ou reutilizar rota equivalente |
| student_subscription | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/estudante/assinatura/minha-assinatura/page.tsx` | Criar ou reutilizar rota equivalente |
| student_academic | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/estudante/dados/dados-academicos/page.tsx` | Criar ou reutilizar rota equivalente |
| student_complete | 0 | `nextjs/frontend/src/app/advogado/estudante/assinatura/contratacao-concluida/page.tsx` | Criar ou reutilizar rota equivalente |
| client_settings | 0, 1 | `nextjs/frontend/src/app/cliente/configuracoes/page.tsx` | Criar ou reutilizar rota equivalente |
| legal_document | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/conta/documento-legal/page.tsx` | Criar ou reutilizar rota equivalente |
| client_support | 0, 1 | `nextjs/frontend/src/app/cliente/configuracoes/suporte/page.tsx` | Criar ou reutilizar rota equivalente |
| support_contact | 0, 1 | `nextjs/frontend/src/app/advogado/suporte/falar-com-o-suporte/page.tsx` | Criar ou reutilizar rota equivalente |
| ticket_sent | 0, 100 | `nextjs/frontend/src/app/cliente/suporte/chamado-enviado/page.tsx` | Criar ou reutilizar rota equivalente |
| support_help | 0, 1 | `nextjs/frontend/src/app/advogado/suporte/central-de-ajuda/page.tsx` | Criar ou reutilizar rota equivalente |
| notifications | 0, 1, 2 | `nextjs/frontend/src/app/advogado/conta/notificacoes/page.tsx` | Criar ou reutilizar rota equivalente |
| settings_saved | 0 | `nextjs/frontend/src/app/cliente/configuracoes/preferencias-salvas/page.tsx` | Criar ou reutilizar rota equivalente |
| exit_confirm | 0, 100 | `nextjs/frontend/src/app/advogado/conta/confirmar-saida/page.tsx` | Criar ou reutilizar rota equivalente |
| delete_confirm | 0 | `nextjs/frontend/src/app/cliente/perfil/confirmar-exclusao/page.tsx` | Criar ou reutilizar rota equivalente |
| delete_done | 0 | `nextjs/frontend/src/app/cliente/perfil/solicitacao-registrada/page.tsx` | Criar ou reutilizar rota equivalente |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
### Código escrito nesta execução
Suporte (`conta/suporte`) usa `POST /v1/support`, protocolo persistido em `Operation` Mongo e entrega simulada em `POST /integrations/support` no Mock. Sintaxe JS conferida; fluxo não executado. Demais telas/ações J04 pendentes.

## Estado de escrita V1
F03/F04/F05/F10: pedidos, contato, perfil, planos, suporte e conta escritos; exclusão automática após sete dias e anonimização escritas, sem execução.

## Fechamento da escrita
Exclusão: pedido com reautenticação, prazo de sete dias, cancelamento antes do prazo e reconciliação automática. Dados pessoais são anonimizados; registros financeiros e de terceiros permanecem. Proprietário resolve a titularidade do escritório antes da conclusão. Código não executado.
