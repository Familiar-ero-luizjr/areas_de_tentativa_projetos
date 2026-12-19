# J02 — Recuperação e redefinição de senha
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: auth.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): password reset tokens.
Contratos a reutilizar/estender: recover/reset; token único expirável; resposta neutra.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| login | 0, 1, 2, 3, 4 | `nextjs/frontend/src/app/entrar/page.tsx` | Existe; conferir implementação |
| password_recovery | 0 | `nextjs/frontend/src/app/esqueceu-senha/page.tsx` | Existe; conferir implementação |
| password_reset | 0 | `nextjs/frontend/src/app/redefinir-senha/page.tsx` | Existe; conferir implementação |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
### DEC-V1-AUT-SOC-001
Conta social sem senha pode criar/redefinir senha pelo fluxo de token de uso único enviado ao e-mail cadastrado e verificado. A troca de senha revoga sessões e preserva `externalIds`.

## Estado de escrita V1
F01: recuperação e redefinição com token de uso único escritas; sem execução.
