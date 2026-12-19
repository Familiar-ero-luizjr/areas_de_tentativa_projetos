# J05 — Onboarding até Home
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: lawyer.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): perfil profissional, legal_documents, user_consents.
Contratos a reutilizar/estender: onboarding/lawyer; verification; legal; complete.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| login | 0, 1, 2, 3, 4 | `nextjs/frontend/src/app/entrar/page.tsx` | Existe; conferir implementação |
| lawyer_professional | 0 | `nextjs/frontend/src/app/advogado/onboarding/dados-academicos/page.tsx` | Criar ou reutilizar rota equivalente |
| office_intent | 0 | `nextjs/frontend/src/app/advogado/onboarding/escolha-de-escritorio-opcional/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_review | 0 | `nextjs/frontend/src/app/advogado/onboarding/revisao-profissional/page.tsx` | Criar ou reutilizar rota equivalente |
| consents | 0 | `nextjs/frontend/src/app/onboarding/termos-privacidade/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_onboarding_complete | 0 | `nextjs/frontend/src/app/advogado/onboarding/cadastro-profissional-concluido/page.tsx` | Criar ou reutilizar rota equivalente |
| lawyer_home | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/page.tsx` | Existe; conferir implementação |
| office_create_onboarding | 0 | `nextjs/frontend/src/app/advogado/onboarding/criar-escritorio/page.tsx` | Criar ou reutilizar rota equivalente |
| registration_legal_document | 0, 1, 2, 3 | `nextjs/frontend/src/app/onboarding/documento-legal/page.tsx` | Criar ou reutilizar rota equivalente |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
### DEC-V1-AUT-SOC-001
Após completar a J01 social de Advogado, exigir onboarding profissional, verificação e aceites separados antes de liberar operações da área. A autenticação social não substitui termos nem privacidade.

### Dependência aprovada localizada
Q052/DEC-ESC-001: no onboarding, Criar meu escritório somente se OAB validada, ou Agora não; ingresso posterior exclusivamente mediante convite. DEC-PRO-005: permitir Home profissional restrita com OAB ainda pendente. Fonte consultada somente leitura: Controle V2.

### DEC-V1-LEGAL-001
Usar o conteúdo atual aprovado do componente legal_draft, versão v0.1, com cláusulas específicas do perfil. Registrar Termos e Privacidade separadamente em user_consents e publicar por legal_documents no Backend. Não exigir novo envio de texto.

### Código escrito nesta execução
`advogado/layout.tsx` conduz dados profissionais, escolha opcional de escritório, revisão, aceites do perfil Advogado e conclusão. Backend expõe `/v1/onboarding/lawyer` e `/complete`; Home restrita é permitida com OAB pendente. Criação efetiva do escritório e estados V9 restantes pendentes; não testado.

## Estado de escrita V1
F02: onboarding Advogado e aceites v0.1 escritos; sem execução.
