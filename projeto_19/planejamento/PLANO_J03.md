# J03 — Onboarding até Home
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: onboarding.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): legal_documents, user_consents, perfil cliente.
Contratos a reutilizar/estender: onboarding/client; geocode; legal; complete.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| login | 0, 1, 2, 3, 4 | `nextjs/frontend/src/app/entrar/page.tsx` | Existe; conferir implementação |
| client_onboarding_location | 0 | `nextjs/frontend/src/app/onboarding/client-onboarding-location/page.tsx` | Criar ou reutilizar rota equivalente |
| client_location_confirm | 0 | `nextjs/frontend/src/app/onboarding/client-location-confirm/page.tsx` | Criar ou reutilizar rota equivalente |
| client_contact_preferences | 0 | `nextjs/frontend/src/app/onboarding/client-contact-preferences/page.tsx` | Criar ou reutilizar rota equivalente |
| consents | 0 | `nextjs/frontend/src/app/onboarding/termos-privacidade/page.tsx` | Criar ou reutilizar rota equivalente |
| client_onboarding_complete | 0 | `nextjs/frontend/src/app/onboarding/client-onboarding-complete/page.tsx` | Criar ou reutilizar rota equivalente |
| client_home | 0, 2, 3, 4, 5 | `nextjs/frontend/src/app/cliente/page.tsx` | Existe; conferir implementação |
| client_location_manual | 0 | `nextjs/frontend/src/app/onboarding/client-location-manual/page.tsx` | Criar ou reutilizar rota equivalente |
| client_location_unavailable | 0 | `nextjs/frontend/src/app/onboarding/client-location-unavailable/page.tsx` | Criar ou reutilizar rota equivalente |
| registration_legal_document | 0, 1, 2, 3 | `nextjs/frontend/src/app/onboarding/documento-legal/page.tsx` | Criar ou reutilizar rota equivalente |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
### DEC-V1-AUT-SOC-001
Após completar a J01 social de Cliente, exigir onboarding de Cliente e aceites separados antes de liberar a área. A autenticação social não substitui termos nem privacidade.

### DEC-V1-LEGAL-001
Usar o conteúdo atual aprovado do componente legal_draft, versão v0.1, com cláusulas específicas do perfil. Registrar Termos e Privacidade separadamente em user_consents e publicar por legal_documents no Backend. Não exigir novo envio de texto.

## Estado de escrita V1
F02: onboarding Cliente, localização e aceites v0.1 escritos; sem execução.
