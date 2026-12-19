# J11 — Área Estudante
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: student.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): perfil acadêmico, cursos, assinatura.
Contratos a reutilizar/estender: courses, verification, checkout, subscriptions; The Members via Mock.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| student_home | 0, 1, 2, 3 | `nextjs/frontend/src/app/estudante/page.tsx` | Existe; conferir implementação |
| student_catalog | 0, 1 | `nextjs/frontend/src/app/cliente/estudante/cursos/catalogo-de-cursos/page.tsx` | Criar ou reutilizar rota equivalente |
| student_course | 0, 1 | `nextjs/frontend/src/app/cliente/estudante/cursos/modulos-do-curso/page.tsx` | Criar ou reutilizar rota equivalente |
| course_external | 0, 100 | `nextjs/frontend/src/app/cliente/estudante/cursos/acessar-na-the-members/page.tsx` | Criar ou reutilizar rota equivalente |
| student_courses | 0, 1, 2 | `nextjs/frontend/src/app/cliente/estudante/cursos/meus-cursos/page.tsx` | Criar ou reutilizar rota equivalente |
| student_academic | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/estudante/dados/dados-academicos/page.tsx` | Criar ou reutilizar rota equivalente |
| student_subscription | 0, 1, 2, 3 | `nextjs/frontend/src/app/advogado/estudante/assinatura/minha-assinatura/page.tsx` | Criar ou reutilizar rota equivalente |
| student_history | 0, 1 | `nextjs/frontend/src/app/cliente/estudante/assinatura/historico-do-plano-estudante/page.tsx` | Criar ou reutilizar rota equivalente |
| student_access | 0 | `nextjs/frontend/src/app/cliente/estudante/inicio/aviso-de-acesso-restrito/page.tsx` | Criar ou reutilizar rota equivalente |
| student_plan | 0 | `nextjs/frontend/src/app/cliente/estudante/assinatura/planos-estudante/page.tsx` | Criar ou reutilizar rota equivalente |
| student_checkout | 0, 1 | `nextjs/frontend/src/app/advogado/estudante/assinatura/checkout-do-plano-estudante/page.tsx` | Criar ou reutilizar rota equivalente |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
### Código escrito nesta execução
Verificação acadêmica existente usa adaptador privado do Mock (`pending`, `approved`, `rejected`, `failure`) e estado persistido no MongoDB; a tela nativa mostra o resultado. Catálogo, acesso The Members, assinatura e demais estados permanecem pendentes; sem execução de testes ou homologação.

## Estado de escrita V1
F05/F09: validação acadêmica, assinatura, acesso e progresso de curso simulados escritos; sem execução.
