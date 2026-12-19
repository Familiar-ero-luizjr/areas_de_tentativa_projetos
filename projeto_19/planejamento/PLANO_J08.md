# J08 — Escritório — criação, convite e vínculo
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: office.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): escritórios, vínculos, convites.
Contratos a reutilizar/estender: office/create, office/invite, office/link.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| office_link | 0 | `nextjs/frontend/src/app/advogado/escritorio/vinculo/vinculo-com-escritorio/page.tsx` | Criar ou reutilizar rota equivalente |
| office_create | 1 | `nextjs/frontend/src/app/advogado/escritorio/vinculo/criar-escritorio/page.tsx` | Criar ou reutilizar rota equivalente |
| office_created | 0 | `nextjs/frontend/src/app/advogado/escritorio/vinculo/escritorio-criado/page.tsx` | Criar ou reutilizar rota equivalente |
| office_home | 0, 1, 2, 3, 8 | `nextjs/frontend/src/app/escritorio/page.tsx` | Existe; conferir implementação |
| office_rejected | 0 | `nextjs/frontend/src/app/advogado/escritorio/vinculo/convite-recusado/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_configuracoes | 0 | `nextjs/frontend/src/app/advogado/configuracoes/configuracoes/page.tsx` | Criar ou reutilizar rota equivalente |
| office_invitation | 0 | `nextjs/frontend/src/app/advogado/escritorio/vinculo/convite-de-escritorio/page.tsx` | Criar ou reutilizar rota equivalente |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
### Código escrito nesta execução
Convite de escritório usa `POST /v1/office/invite`, expiração de 72 horas persistida em `Operation` e entrega simulada no Mock. Destinatário consulta `/v1/office/invites` e aceita/recusa por ID com verificação de e-mail, OAB e vínculo. Interface reutiliza `escritorio/main.tsx`. Fluxos não executados; estados restantes pendentes.

## Estado de escrita V1
F07: criação, convite e ingresso elegível escritos; transferência e encerramento do proprietário aprovados em DEC-ESC-005, ainda não implementados.

## Fechamento da escrita
Cadastro institucional e contato confirmado, equipe, transferência/encerramento e distribuição de solicitações escritos nos componentes compartilhados de escritório. Código não executado.
