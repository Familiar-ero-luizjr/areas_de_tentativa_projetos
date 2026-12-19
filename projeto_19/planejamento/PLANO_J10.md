# J10 — IA Jurídica
Fonte: data/dados/jornadas.json e contratos V9 individuais. Domínio: ia.
Persistência prevista (nomes não confirmados salvo legal_documents/user_consents): pesquisas, julgados, créditos.
Contratos a reutilizar/estender: ia/search, history, saved, credits; Mock sem jurisprudência inventada como real.
## Auditoria e plano por tela
| Tela | Estados oficiais | Arquivo proposto | Situação estática |
|---|---|---|---|
| ia_home | 0 | `nextjs/frontend/src/app/advogado/ia-juridica/page.tsx` | Criar ou reutilizar rota equivalente |
| ia_results | 0 | `nextjs/frontend/src/app/advogado/ia-juridica/pesquisa/resultados/page.tsx` | Criar ou reutilizar rota equivalente |
| ia_read_1 | 0 | `nextjs/frontend/src/app/advogado/ia-juridica/julgado/eresp-1493162/page.tsx` | Criar ou reutilizar rota equivalente |
| ia_empty | 0 | `nextjs/frontend/src/app/advogado/ia-juridica/pesquisa/sem-resultados/page.tsx` | Criar ou reutilizar rota equivalente |
| ia_history | 0 | `nextjs/frontend/src/app/advogado/ia-juridica/biblioteca/historico/page.tsx` | Criar ou reutilizar rota equivalente |
| ia_saved | 0 | `nextjs/frontend/src/app/advogado/ia-juridica/biblioteca/julgados-salvos/page.tsx` | Criar ou reutilizar rota equivalente |
| ia_credits | 0 | `nextjs/frontend/src/app/advogado/ia-juridica/consumo/meus-creditos/page.tsx` | Criar ou reutilizar rota equivalente |
| ia_limit | 0 | `nextjs/frontend/src/app/advogado/ia-juridica/consumo/limite-atingido/page.tsx` | Criar ou reutilizar rota equivalente |
| ia_read_2 | 0 | `nextjs/frontend/src/app/advogado/ia-juridica/julgado/tema-1113/page.tsx` | Criar ou reutilizar rota equivalente |
## Execução
1. Reutilizar componentes e serviços B00; implementar condições, elementos e ações da matriz, sem transformar dados de demonstração em dados reais.
2. Conectar operações de leitura/escrita ao Backend e persistência; Mock com respostas equivalentes e cenários de falha.
3. Aplicar autorização no servidor, validação de entrada, tratamento de erro, estados vazios/carregamento e idempotência nas mutações relevantes.
4. Preservar rotas existentes por alias quando necessário; não duplicar tela compartilhada.
5. Registrar cobertura por estado e ação; não declarar testes executados.
Limite: existência de arquivo não comprova cobertura funcional; contratos API e nomes de campos ainda requerem conciliação localizada.
## Estado de escrita V1
F08: pesquisa fictícia, créditos, histórico e salvos escritos; fonte jurídica real fora da simulação.
