# J01 — Inicialização e cadastro
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: auth.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): users, sessions, identities, email tokens.
Contratos a reutilizar/estender: login/register/confirm/resend/session; social Google/Apple via Mock.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| splash | 0 | `nextjs/frontend/src/app/page.tsx` | Existe; conferir implementação |
| welcome | 0 | `nextjs/frontend/src/app/boas-vindas/page.tsx` | Existe; conferir implementação |
| login | 0, 1, 2, 3, 4 | `nextjs/frontend/src/app/entrar/page.tsx` | Existe; conferir implementação |
| account_type | 0 | `nextjs/frontend/src/app/cadastro/tipo-conta/page.tsx` | Existe; conferir implementação |
| identification | 0 | `nextjs/frontend/src/app/cadastro/dados-pessoais/identificacao/page.tsx` | Existe; conferir implementação |
| registration_review | 0 | `nextjs/frontend/src/app/cadastro/revisao/page.tsx` | Existe; conferir implementação |
| registration_complete | 0 | `nextjs/frontend/src/app/cadastro/concluido/page.tsx` | Existe; conferir implementação |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
### DEC-V1-AUT-SOC-001
Login social Google/Apple: sucesso, retorno, cancelamento, falha, primeiro acesso, e-mail coincidente com vínculo após login, atributos ausentes, relay e e-mail não verificado. `provider + subject` único no usuário; cadastro comum pendente e senha inicial opcional. Backend valida resposta privada do Mock e emite sessão. Sem aceites legais em J01.

## Estado de escrita V1
F01: cadastro, login, confirmação, reenvio e Google/Apple simulados escritos; sem execução.
