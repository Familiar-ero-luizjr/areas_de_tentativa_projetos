# J09 — Escritório — gestão com vínculo ativo
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: office.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): integrantes, distribuição, convites.
Contratos a reutilizar/estender: office, members, distribution, invites.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| office_home | 0, 1, 2, 3, 8 | `nextjs/frontend/src/app/escritorio/page.tsx` | Existe; conferir implementação |
| office_equipe_juridica | 0 | `nextjs/frontend/src/app/advogado/escritorio/equipe/equipe-juridica/page.tsx` | Criar ou reutilizar rota equivalente |
| office_adicionar_advogado | 0 | `nextjs/frontend/src/app/advogado/escritorio/equipe/adicionar-advogado/page.tsx` | Criar ou reutilizar rota equivalente |
| office_invited | 0 | `nextjs/frontend/src/app/advogado/escritorio/convites/convite-enviado/page.tsx` | Criar ou reutilizar rota equivalente |
| office_member | 0 | `nextjs/frontend/src/app/advogado/escritorio/equipe/dados-do-integrante/page.tsx` | Criar ou reutilizar rota equivalente |
| office_invites | 0, 1 | `nextjs/frontend/src/app/advogado/escritorio/convites/convites/page.tsx` | Criar ou reutilizar rota equivalente |
| office_distribuicao_interna | 0 | `nextjs/frontend/src/app/advogado/escritorio/distribuicao/distribuicao-interna/page.tsx` | Criar ou reutilizar rota equivalente |
| distribution_saved | 0 | `nextjs/frontend/src/app/advogado/escritorio/distribuicao/regra-salva/page.tsx` | Criar ou reutilizar rota equivalente |
| office_data | 0, 1 | `nextjs/frontend/src/app/advogado/escritorio/dados/dados-do-escritorio/page.tsx` | Criar ou reutilizar rota equivalente |
| office_edit | 0 | `nextjs/frontend/src/app/advogado/escritorio/dados/editar-dados/page.tsx` | Criar ou reutilizar rota equivalente |
| office_saved | 0 | `nextjs/frontend/src/app/advogado/escritorio/dados/dados-salvos/page.tsx` | Criar ou reutilizar rota equivalente |
| office_overview_distribution | 0, 1 | `nextjs/frontend/src/app/advogado/escritorio/distribuicao/visao-da-distribuicao/page.tsx` | Criar ou reutilizar rota equivalente |
| office_overview_team | 0, 1 | `nextjs/frontend/src/app/advogado/escritorio/equipe/visao-da-equipe/page.tsx` | Criar ou reutilizar rota equivalente |
| office_team_full | 0 | `nextjs/frontend/src/app/advogado/escritorio/equipe/integrantes/page.tsx` | Criar ou reutilizar rota equivalente |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
### Código escrito nesta execução
Tela de escritório existente apresenta convites recebidos e equipe; Backend mantém propriedade/autorização para edição e convite. Estados de distribuição, equipe e gestão completa ainda pendentes; sem testes ou homologação.

## Estado de escrita V1
F07: equipe, convites e distribuição escritos; critérios e desempate definidos expressamente pelo responsável, sem execução.

## Fechamento da escrita
Atribuição aplica Especialidade por área, Disponibilidade por presença online e tipo, Rodízio por integrantes elegíveis, sempre com OAB validada. Menor carga ativa decide, depois ingresso mais antigo. Manual mantém fila para designação. Dados institucionais, contato, titularidade e encerramento foram escritos. Código não executado.
