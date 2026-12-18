# B00-R2 — registro incremental

Estado de R01–R08: código escrito; não testado. Nenhuma rota candidata da matriz foi criada por mera ausência do caminho. A matriz é triagem de existência, não evidência de cobertura funcional.

| Correção | Estado | Arquivos e consumidores | Exceções ou pendências |
|---|---|---|---|
| R01 Main | Código escrito; não testado | MainContainer, PublicPage, styles/layouts.ts e forms.ts; consumidores PublicPage existentes preservados | Splash e boas-vindas mantêm composição própria de tela integral. |
| R02 Legal | Código escrito; não testado | OnboardingLegal, useLegalOnboarding, LegalDocumentReading, LegalConsentSelection; Cliente e Advogado usam o mesmo leitor; rota existente cadastro/documento-legal reutilizada | Leitura do onboarding é estado protegido no gate, sem nova rota candidata. |
| R03 Advogado | Código escrito; não testado | LawyerOnboarding, useLawyerOnboarding e quatro componentes Lawyer*Step; layout da área preservado | Entrada comercial depende de status complete confirmado pelo Backend. |
| R04 Card | Código escrito; não testado | ClientOnboardingSteps e LawyerOnboarding entregam a etapa legal fora do Card externo; OnboardingLegal possui um Card na seleção e Main próprio na leitura | Cards independentes das demais telas preservados. |
| R05 HTTP | Código escrito; não testado | auth/onboarding/index.ts concentra operações e tipos; hooks, componentes e cliente/main.tsx migrados; services/onboarding.ts reexporta temporariamente | Axios permanece único em services/api.tsx; endpoints e payloads preservados. |
| R06 Leaflet | Código escrito; não testado | LocationMap separa inicialização, camadas, seleção e ResizeObserver; cliente/main.tsx e consumidores de localização preservados | Loader compartilha script/CSS, retry reusa recursos válidos; tiles OSM externos dependem de disponibilidade. |
| R07 Tokens | Código escrito; não testado | styles/global.ts, forms.ts, layouts.ts, headers e menu; EntryIntro/EntryActions migrados com exports preservados | Valores específicos de splash/boas-vindas preservados como exceções visuais. |
| R08 Legado | Código escrito; não testado | CommercialPage.tsx marcado como adaptador legado; inventário estático encontrou apenas a própria definição | Mantido por falta de prova de inexistência de consumidor externo. |

Impedimentos concretos de implementação: nenhum identificado. Restrições efetivas da plataforma: nenhuma observada. Não foram realizados testes, builds, instalações, servidores, homologação, deploy ou ZIP. Conferência limitada a referências, composição estática e integridade dos wrappers.
