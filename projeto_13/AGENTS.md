# Projeto 13 — Contrato de trabalho da Central de Engenharia

**ID:** AJ-P13-GOV-001 · **Versão:** 0.1 · **Status:** proposta para aprovação de Luiz Junior.

## 1. Escopo e fontes

A Central de Engenharia define e valida a aplicação AdvogadoJá Plus. O Front Next.js é a aplicação real em desenvolvimento, atualmente ligada ao Mock local; não é o renderizador HTML da Central. Os projetos vizinhos e a infraestrutura de publicação ficam fora do escopo, salvo autorização específica.

Antes de alterar arquivos, leia este documento, as instruções da raiz do catálogo e as referências existentes:

- `aplicacoes/front/docs/AdvogadoJa_Plus_Padrao_de_Arquitetura_e_Desenvolvimento_v1.1.md` (AJ-ARQ-001);
- `aplicacoes/front/docs/AdvogadoJa_Plus_Padrao_de_Criacao_e_Expansao_v1.0.md` (AJ-CRI-001);
- `docs/AdvogadoJa_Modelo_Canonico_Construcao_JSON_Projeto13.md`;
- `docs/Modulo_3_Mapa_de_Definicoes.md`.

Preservar os padrões existentes. Onde as referências históricas pressupõem um Back Node.js/MongoDB, o escopo de demonstração atual usa Mock local no navegador, sem alterar a arquitetura prevista para a produção. Divergências não autorizam reescrita automática: registrar e solicitar decisão.

## 2. Proteção do Front — regra obrigatória

- Durante a revisão de telas, jornadas e definições, **não modificar nenhum arquivo em `aplicacoes/front/`**, inclusive páginas, estilos, componentes, configurações e dependências. O Mock também não deve ser modificado por consequência automática de uma revisão visual.
- Alteração no Front só em etapa de implementação expressamente autorizada, limitada à tela ou recurso aprovado. Uma aprovação visual não é autorização de implementação.
- Manter Next.js, React, TypeScript, App Router, Styled Components, Context API e Axios. Preservar `src/app`, `page.tsx`, `main.tsx` quando necessário, `@types`, `auth`, `components`, `hooks`, `services`, `store`, `styles`, `utils`, `withAuth` e Loading compartilhado segundo AJ-ARQ-001 e AJ-CRI-001.
- Não substituir JSX por HTML estático, interpretador de JSON, outro framework ou uma aplicação paralela. A exportação estática é uma forma de publicação do Next.js, não uma mudança de arquitetura.
- Não duplicar serviços Axios, componentes ou regras de negócio nas páginas. Manter chamadas por domínio em `auth/`, transporte em `services/`, estado de interface nos hooks/contextos pertinentes.
- Não instalar bibliotecas, reorganizar rotas, atualizar versões, trocar provedores, modificar build/deploy ou reestruturar globalmente o Front sem aprovação específica.
- Antes e depois de mudanças na Central, conferir diff (ou hashes dos arquivos quando se trabalha com ZIP) e demonstrar que o Front permanece intacto. Quando a implementação for autorizada, registrar os arquivos alterados e resultados reais de build/testes. Não declarar execução não verificada.

## 3. Fluxo obrigatório de trabalho por tela

1. Identificar a tela existente pelo ID canônico, área, jornada, estados e contexto de entrada. Manter AUTH, Cliente, Advogado, Estudante, Escritório e Administrador; Estudante é uma área/plano, não um novo tipo de conta automaticamente.
2. Revisar a tela no módulo 1 (Telas e Jornadas), incluindo variantes e componentes. Aprovar visual antes de definir comportamento; preservar IDs e regras globais.
3. Definir estados, validações, ações, navegação, dados, permissões e integrações em conjunto com as telas relacionadas. Registrar incertezas em vez de preencher lacunas com invenções.
4. Atualizar o contrato canônico e o Mapa de Definições, em seus respectivos arquivos. Atualizar o módulo 2 somente para componentes afetados; módulo 4 somente se houver implicação de dados/modelagem. Manter referências cruzadas por ID.
5. Registrar tarefas, pesquisas, dependências, pendências e critérios de teste nos módulos 5–8 quando pertinentes. Reutilizar definições globais, sem repetir regras em cada tela.
6. Após aprovação funcional/técnica e autorização de implementação, evoluir o Mock e o Front incrementalmente, conforme os contratos aprovados. Validar cenários positivos, negativos e transições antes de homologar.

A fonte canônica de estrutura, estados e interações é `dados/modulo_1/contrato_aplicacao.json`. `estudio.json` guarda dados auxiliares da revisão. O mapa `dados/modulo_3/mapa_master.json` contém definições documentais, não código executável. `dados/modulo_4/banco_master.json` registra modelagem preliminar; seeds do Mock não equivalem ao modelo de produção. Não criar fontes concorrentes para a mesma regra.

## 4. Evolução proposta dos módulos (a aprovar)

| Módulo | Responsabilidade e evolução |
|---|---|
| 1 — Telas e Jornadas | Preservar Simulador, Galeria, JSON, Estrutura, Fluxo/revisão. Usar para visual, estados e navegação. |
| 2 — Componentes | Catálogo e variantes reutilizáveis, tokens, layouts e contextos. |
| 3 — Mapa de Definições | Ficha documental por tela, módulos de definição e referências para estados e jornadas. Propor visões de documento, matriz de situação, fluxo e dependências/integrações. |
| 4 — Banco de Dados | Entidades, campos, relações, origem, persistência e vínculo com telas/operações. |
| 5 — Cronograma | Etapas, dependências e marcos. |
| 6 — Tarefas e Pesquisas | Implementações, questões pendentes e decisões técnicas. |
| 7 — Entregas | Versões, validações, evidências e homologação. |
| 8 — Laboratórios | Experimentos com mapas, integrações externas, desempenho e outras provas de conceito isoladas. |
| Aplicações | Front Next.js e painel Mock, separados da Central de Engenharia. |

### 4.1. Mapa de Definições

O mapa atual possui árvore, ficha documental, edição e importação/exportação; a atualização de catálogo é explícita e importa identidade/classificação. Não há sincronização automática integral. Propor a seguinte organização das definições por tela, utilizando o módulo Visual/UX existente:

| Seção proposta | Conteúdo |
|---|---|
| Visual/UX | Referências de layout, componentes, responsividade, acessibilidade, critérios visuais. |
| Estados | IDs dos estados do contrato, gatilhos, carregamento, vazio, erro, sucesso e bloqueios aplicáveis. |
| Navegação e interações | Entrada, saída, ação, condição, destino, retorno. |
| Regras de negócio e acesso | Validação, perfil, plano, permissões, limites e condições. |
| Dados | Campos, origem, transformação, entidades e persistência. |
| Operações e integrações | Operação lógica, contrato de entrada/saída/erro, provedor real previsto, implementação mock. |
| Implementação e testes | Referências Front/Mock/Back futuro, cenários, evidências e pendências. |

Não duplicar o JSON visual dentro do mapa. Referenciar página, estado, componente e operação por IDs estáveis. Separar aprovação visual, aprovação funcional/técnica e situação de implementação; uma não implica as outras. O schema atual do mapa possui `id`, `name`, `status`, `definitions`; qualquer evolução de schema deve ser planejada, versionada e migrada sem perda de edições. As novas seções e visões acima são propostas, não alterações já executadas.

Propor um mecanismo explícito de sincronização/validação entre contrato, mapa e banco: detectar IDs ausentes, referências órfãs, estados divergentes e definições pendentes; mostrar diferenças e preservar conteúdo manual. Não sobrescrever silenciosamente edições locais. Exportar todos os JSONs afetados em conjunto para persistência no repositório.

## 5. Evolução proposta do Mock local

### Diagnóstico da base atual

A base consultada contém `aplicacoes/mock/runtime.mjs`, `motor.mjs`, `area-cliente.mjs`, `errors.mjs`, `teste.mjs` e painel `index.html`. A instância Axios em `aplicacoes/front/src/app/services/api.tsx` usa um adaptador local. Os dados iniciais atuais em `dados/aplicacoes/` são `usuarios.json`, `profissionais_cliente.json`, `solicitacoes.json` e `area_cliente.json`. O Mock possui autenticação fictícia e operações Cliente; não representa toda a aplicação. A resposta `area()` em `area-cliente.mjs` devolve `plano: 0` fixo. Não tratar essa constante como política de planos aprovada.

### Direção arquitetural

Preservar o Mock executado exclusivamente no navegador, com contratos assíncronos equivalentes aos da futura API. Expandir por domínios à medida que forem definidos. Separar despacho de rotas simuladas, regras de domínio, persistência e integrações simuladas. Reutilizar a camada atual antes de reorganizar; qualquer refatoração estrutural exige autorização.

Os JSONs são seeds fictícios versionados e somente leitura no site estático. Alterações de execução persistem no armazenamento do navegador; não gravam nos JSONs publicados. Avaliar IndexedDB se a complexidade/volume justificar. Manter reset, importação/exportação validada, histórico de chamadas, falhas controladas e testes automatizados. Não armazenar senhas reais, dados pessoais/jurídicos reais, credenciais ou segredos. Não prometer autenticação segura ou sincronização multiusuário no Mock.

### 5.1. Mapas e geolocalização

- Planejar um contrato lógico independente do provedor (busca, localização, coordenadas, marcadores, raio, filtros, seleção de profissional e estados de erro/permissão quando aprovados).
- Propor JSONs fictícios de localidades, coordenadas, endereços e profissionais; ligar os registros por ID. Calcular distâncias e filtros de forma coerente, distinguindo estimativa em linha reta de distância real de rota. Não inventar rotas reais.
- No laboratório, testar uma interface cartográfica interativa local, com aparência e experiência próximas de um mapa convencional: marcadores, zoom, arraste, seleção, raio e resultados. Usar fundo esquemático próprio ou dados cartográficos licenciados e locais. Não copiar tiles, logotipo ou ativos proprietários do Google Maps.
- Não chamar Google Maps real na demonstração nem exigir chave ou acesso à internet externa. Futuramente, quando autorizada, a integração real terá adaptador próprio, custos, permissões e termos de uso avaliados. O Mock e o adaptador real devem respeitar o mesmo contrato funcional, não necessariamente a API interna do SDK do Google.
- Após aprovação do experimento e do contrato, implementar o componente React no Front existente, sem substituir sua estrutura. A interface cartográfica não deve ficar dentro do motor HTML da Central como solução final.

### 5.2. Planos e assinaturas

Propor catálogo de planos, benefícios/permissões, vínculo de assinatura com usuário, vigência e situação da assinatura. Estudante pode ser associado a Cliente e Advogado conforme regras aprovadas. Definir separadamente planos, perfis e contextos de uso, evitando confundi-los. Simular habilitação/bloqueio de recursos, mudança de plano, expiração, cancelamento e pagamento fictício somente quando definidos. Não inventar preço, periodicidade, limite, regra de elegibilidade, cobrança ou benefício. Nunca usar cartão real. O Mock aplica as regras aprovadas; a interface reflete essas respostas.

### 5.3. Integrações futuras

Para cada integração registrar finalidade, operação, dados de entrada/saída, erros, privacidade, dependências, provedor real previsto, cenário mock e testes. E-mail/recuperação, mapas, pagamentos/assinaturas e notificações devem poder ser exercitados sem serviços externos na demonstração. Não alegar paridade com um serviço real sem teste da integração real.

## 6. Próxima etapa proposta

Retomar AUTH na Central: revisar o estado atual de Entrar e as demais telas de acesso/cadastro, documentar visual e comportamento, definir contrato de autenticação e refletir no mapa. Em paralelo, apenas registrar as pesquisas de evolução do mapa, geolocalização e planos. Não iniciar implementação do Front ou refatoração do Mock nesta etapa.

## 7. Entrega e verificação

Ao concluir cada alteração, listar arquivos modificados, decisões tomadas, critérios atendidos, testes efetivamente executados, limitações e pendências. Quando a entrega for exclusivamente de definição, declarar expressamente se Front, Mock, deploy e projetos 1–12 permaneceram intactos. Não marcar aprovação, homologação ou integração real sem evidência e autorização correspondente.
