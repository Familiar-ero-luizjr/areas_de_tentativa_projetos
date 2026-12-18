# B00-R2 — Correção incremental do Projeto 19 V2

**Base:** `projeto_19_v2.zip`. Inspeção estática. Este documento complementa B00-R, não autoriza reconstrução geral. Preservar as modularizações Node/Mock, a autenticação social, os layouts de área e as funcionalidades existentes. Acompanhamento somente leitura; Flutter intocado. Não executar testes, builds, instalações, servidores, homologação ou exportação ZIP.

## 1. Ordem de execução e correções exatas

Todos os caminhos frontend abaixo são relativos a `nextjs/frontend/src/app/` na árvore lógica `aplicacoes` e à cópia materializada `trabalho/aplicacoes/`. Atualizar consumidores e wrappers correspondentes. Os novos nomes abaixo são propostas operacionais, não arquivos já existentes.

### R01 — Main única e variantes (alta)
Evidência: `components/layouts/MainContainer.tsx` renderiza Title + Content e só varia `--main-width`; `components/PublicPage.tsx` renderiza Title + Content/EntryContent independentemente. `styles/layouts.ts` redefine a composição de entrada.
- Fazer MainContainer ser o único compositor de Title e main. PublicPage conserva PublicHeader e Frame/EntryFrame, delegando a MainContainer; CommercialShell conserva header/menu e não cria uma segunda main.
- Separar família semântica (form, detail, list, dashboard, confirmation, reading, welcome, splash) de variante visual de entrada. Preservar props compactHeader/layoutB durante migração dos consumidores.
- Consolidar regras em `styles/layouts.ts` e `styles/forms.ts`: largura, gutters, padding, gap, card, alinhamento, ações responsivas. Preservar entrada 676px incluindo gutters de 18px (640px úteis), topo 20/40, card 18/24, botão 54, raios 18/12; demais variantes preservam valores vigentes 640/800/960/1120 e tokens globais. Não impor a variante de entrada a dashboards.
- Aceite estático: um main por composição, sem padding externo duplicado; nenhuma tela recria Title+Content quando MainContainer atende; exceções splash/welcome documentadas.

### R02 — Leitura legal separada (alta)
Evidência: `components/legal/LegalDocumentReading.tsx` usa details/summary; `LegalConsentSelection.tsx` embute a leitura; `OnboardingLegal.tsx` mantém dois checks e envia versões por `useLegalOnboarding`.
- Transformar LegalDocumentReading em conteúdo de uma tela própria (não modal/accordion); título, perfil, versão, texto integral e Voltar. Usar MainContainer reading. Criar estado de navegação explícito selection/terms/privacy no fluxo compartilhado, preservando checks ao voltar. Se contrato exige URL própria, implementar rota protegida com retorno controlado e estado no fluxo; não inventar rota pública nem permitir contornar onboarding.
- LegalConsentSelection deve renderizar link/botão de leitura e checkbox independente. Ler não equivale a aceitar; não exigir rolagem. Não antecipar para J01. Não alterar textos/versões aprovados.
- `hooks/useLegalOnboarding.ts`: preservar carregamento, erro, retry, busy; enviar as duas versões exatas exibidas, tratar rejeição de versão desatualizada recarregando e limpando os checks afetados. Backend continua autoridade do aceite.
- Aceite: Cliente e Advogado usam o mesmo leitor e seleção; voltar preserva seleção válida; sem details; continuar somente com ambos os checks e versões válidas.

### R03 — Onboarding Advogado (média)
Evidência: `components/LawyerOnboarding.tsx` contém JSX de professional, office, review, legal e complete. `hooks/useLawyerOnboarding.ts` já possui estado e refresh.
- Extrair `components/onboarding/LawyerProfessionalStep.tsx`, `LawyerOfficeStep.tsx`, `LawyerReviewStep.tsx`, `LawyerCompleteStep.tsx`; reutilizar OnboardingLegal. Tipar props/estado do hook, concentrar ações verifyOab/completeLawyer no hook; remover imports ociosos. Não criar novos estados de negócio por conveniência.
- Manter `advogado/layout.tsx` com AreaGuard → LawyerOnboarding → CommercialShell. Preservar OAB pendente, escritório opcional, retorno e bloqueio de acesso conforme backend; não conceder acesso com base em estado local.
- Aceite: orquestrador escolhe etapa e composição; formulários não vivem no layout; catálogo `lib/legalAreas.ts` único.

### R04 — Card e composição (alta)
Evidência: `ClientOnboardingSteps.tsx` e `LawyerOnboarding.tsx` envolvem etapas em Card; `OnboardingLegal.tsx` cria outro Card. `ClientLegalStep.tsx` também delega a OnboardingLegal.
- Definir um único proprietário do Card por etapa. Preferir Card no compositor de etapa; OnboardingLegal/LegalConsentSelection renderizam conteúdo sem Card quando embutidos. Leitura usa seu próprio Main sem Card externo herdado.
- Preservar feedback e ações de conclusão após aceite. Não remover cards semânticos independentes de listas.
- Aceite: nenhuma dupla borda/padding para a mesma seção; apenas uma estrutura Main na leitura.

### R05 — HTTP por domínio (média)
Evidência: `services/onboarding.ts` contém chamadas diretas à instância api e tipos; consumidores incluem hooks/useLegalOnboarding.ts, hooks/useLawyerOnboarding.ts, components/ClientOnboarding.tsx e cliente/main.tsx.
- Mover implementação e tipos para `auth/onboarding/index.ts` (ou domínio conta já adotado, sem duas implementações). Manter reexport temporário em services/onboarding.ts apenas se necessário e migrar todos os imports. `services/api.tsx` permanece instância única.
- Preservar endpoints/métodos atuais: GET onboarding/client, POST onboarding/client/geocode, PATCH location/preferences, POST onboarding/client/complete, GET onboarding/lawyer, POST verification/oab e onboarding/lawyer/complete, GET/POST onboarding/legal, todos sob /v1. Não alterar payloads sem reconciliar backend.
- Aceite: componentes/hooks não importam Axios diretamente; uma implementação por operação; nenhum fallback direto ao Mock.

### R06 — Leaflet (média)
Evidência: `components/LocationMap.tsx` cria/remove mapa no effect dependente de markers, selectedId, onSelect, radiusKm e coordenadas; selecionar marcador recria mapa.
- Separar inicialização/cleanup de atualização de camadas, centro, raio e seleção; refs para instância, layer group e callback atual. Atualizar marcadores por ID e popup sem reinicializar tiles. ResizeObserver com cleanup; invalidar tamanho após visibilidade. Loader único, retry sem duplicar script/link após falha; preservar atribuição OSM e aviso simulado.
- `cliente/main.tsx` já usa mapa, marcadores memorizados e seleção; preservar filtros e vínculo lista/mapa. Conferir consumidores de localização e contratos dos quatro mapas, sem inventar localização verificada.
- Aceite: mudar seleção não recria mapa; desmontagem remove listeners/camadas; erro permite continuar e tentar novamente.

### R07 — Tokens (média)
Evidência: `styles/global.ts`, `styles/forms.ts`, `styles/layouts.ts`, `PublicPage.tsx` e LocationMap possuem valores locais.
- Centralizar tokens de cor, tipografia, borda, raio, altura, gap e dimensões de mapa nas folhas existentes; usar variantes CSS, não duplicar styled components equivalentes. Preservar valores aprovados; não uniformizar à força estilos semanticamente distintos.
- Migrar EntryIntro/EntryActions para estilos compartilhados, mantendo exports se consumidores exigirem.
- Aceite: componentes não declaram novamente tokens de macro layout; exceções específicas justificadas.

### R08 — Legado (baixa)
Evidência: `components/CommercialPage.tsx` é adaptador MainContainer com comentário sobre consumidores externos; nenhuma tela local o usa conforme auditoria anterior.
- Não apagar por suposição: manter adaptador fino se contrato externo existir ou não puder ser comprovado; marcar legado, sem novos consumidores. Remover somente se inventário estático e documentação comprovarem ausência de dependência. Não reintroduzir guard/header/menu nele.

## 2. Cobertura das jornadas — triagem objetiva

A tabela abaixo cruza os candidatos `screens[*].file` das matrizes locais com os caminhos materializados do ZIP. É um inventário de existência, NÃO cobertura funcional. Muitos candidatos são rotas propostas e estados podem compartilhar main/etapa; ausência do caminho candidato não autoriza criar tela duplicada. A coluna estados no anexo conta definições contratuais, não estados implementados.

| Jornada | Roteiros | Ocorrências de passos | Telas na matriz | Candidatos existentes |
|---|---:|---:|---:|---:|
| J01 | 4 | 20 | 7 | 7 |
| J02 | 2 | 8 | 3 | 3 |
| J03 | 6 | 37 | 10 | 2 |
| J04 | 29 | 68 | 35 | 8 |
| J05 | 4 | 17 | 9 | 2 |
| J06 | 23 | 59 | 34 | 1 |
| J07 | 29 | 80 | 48 | 4 |
| J08 | 5 | 11 | 7 | 1 |
| J09 | 8 | 19 | 14 | 1 |
| J10 | 7 | 15 | 9 | 0 |
| J11 | 10 | 30 | 11 | 1 |
| H01 | 3 | 29 | 22 | 5 |

Para cada registro do anexo `MATRIZ_TRIAGEM_PROJETO19_V2.csv`, reconciliar primeiro o consumidor real (rota, main, etapa, componente ou estado) e registrar evidência de implementação por estado/interação, sem tratar existência como conclusão. Usar contrato local como fonte e preservar decisões posteriores aprovadas. Não criar automaticamente os caminhos candidatos ausentes. A análise semântica integral ainda não foi realizada neste documento.

## 3. Encerramento e sincronização

1. Executar R01–R08 incrementalmente, mantendo os módulos Node/Mock já reorganizados; alterar backend apenas se necessário para contrato legal/segurança demonstrado.
2. Atualizar AGENTS e planejamento somente onde a correção muda instrução operacional. Preservar precedência V1 e decisões sociais/legais.
3. Sincronizar cópias materializadas e wrappers `data/files`, preservar IDs existentes, gerar IDs únicos para novos arquivos, atualizar tree/manifest, índices, tamanhos UTF-8 em bytes e SHA-256. Preservar assets binários originais. Nenhum código nativo dentro de data.
4. Registrar por R01–R08 arquivos alterados, consumidores migrados, exceções, bloqueios e status 'código escrito; não testado'. Conferência estática de imports e correspondência dos wrappers, sem executar aplicação.
5. Retomar jornadas somente após resolver pendências estruturais ou registrar impedimento explícito. Não declarar cobertura integral com base na tabela.

## 4. Limites desta entrega

Inspeção dos componentes citados e cruzamento mecânico das matrizes locais com os caminhos reais. Não houve execução, alteração de código, validação de comportamento nem auditoria semântica completa de todos os estados. As novas divisões de componentes e a localização do módulo HTTP são decisões propostas para execução. O documento não substitui contratos oficiais.
