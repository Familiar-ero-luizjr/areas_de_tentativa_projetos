# Contexto de execução — Projeto 19

Próximo: retomar a implementação funcional das jornadas J01–J11 e H01 por tela, a partir das pendências localizadas. A correção B00-R foi escrita e conferida estaticamente; nenhuma jornada foi testada ou homologada.

## Código escrito nesta execução
- B00: Frontend usa Backend por padrão (`NEXT_PUBLIC_API_MODE=backend`); cookies do Backend configuráveis para homologação HTTPS entre sites; modelos Mongo de identidade e legais preparados.
- J01: Splash respeita sessão e perfil; Google/Apple simulados ligados ao Login, Backend e Mock; conta social pendente completa cadastro comum; vínculo por `provider + subject` requer login na conta verificada quando há e-mail coincidente; senha inicial opcional. Simulação recusada em produção real.
- J02: token removido da URL após leitura; Mock mantém resposta neutra ao limitar recuperação; Backend permite redefinir senha de conta social verificada sem remover vínculo.
- J03: `legal_documents` e `user_consents` criados no modelo Mongo; endpoints de status e aceite usam versões publicadas e migram aceites legados compatíveis sob demanda. Textos atuais v0.1 aprovados pelo responsável foram incorporados; o Backend os publicará em legal_documents quando iniciar com MongoDB.

## Decisões e documentos
- Determinação expressa de 18/12/2026 e DEC-V1-AUT-SOC-001 registradas em AGENTS.md, decisões consolidadas, matrizes/planos J01, J02, J03 e J05, contratos e READMEs locais encapsulados.
- Acompanhamento permaneceu somente leitura.

## Estado operacional vigente
F01–F10 e J01–J11/H01 foram percorridos em escrita incremental no Frontend, Backend e Mock. A matriz de 393 estados em planejamento/MATRIZ_COBERTURA_J01_J11_H01.csv registra o estado individual do código. Não houve testes, builds, servidores ou homologação.
As regras de atribuição, campos institucionais, titularidade e exclusão foram complementadas por decisões expressas e escritas nesta etapa. Jurisprudência real depende de provedor e homologação; fluxos e visual aguardam comprovação em execução. Nenhuma restrição efetiva da plataforma foi observada. O manifesto de arquivos pendentes citado na missão não estava disponível no material localizado.

## B00-R · correção arquitetural aplicada
- Frontend: header e menu comerciais em módulos próprios; casca nos layouts das seis áreas; 26 consumidores migrados para MainContainer com variante explícita. PublicPage usa styles/layouts.ts. Área compartilhada seleciona perfil autorizado ativo; AreaGuard cuida apenas da sessão e do perfil.
- Onboarding: Cliente dividido em gate, hook e componentes de etapas; Advogado em componente e hook. Leitura, seleção e estado remoto dos documentos jurídicos separados. Transporte de onboarding centralizado em services/onboarding.ts; catálogo de áreas e conversão de foto compartilhados.
- Mapa Leaflet reutilizado no onboarding, localização e busca de profissionais. A lista, o raio e os marcadores usam pontos aproximados do Backend/Mock; indisponibilidade de tiles e nova tentativa têm estado explícito. A origem simulada persiste no contrato e aparece na interface; pontos demonstrativos não são apresentados como localização verificada.
- Backend: /v1 mantém rotas públicas antes da autenticação; rotas, usuários (sessão, cadastro, recuperação e social) e recursos comerciais foram separados por responsabilidade. Adaptadores privados de identidade, correio, mapas e verificação usam o transporte único. Desafio de vínculo social tem expiração e consumo único no MongoDB. Conteúdo jurídico v0.1 aprovado isolado em config/legal-content.json; consultas e aceites continuam em utils/legal.js.
- Mock: chave privada aplicada antes dos adaptadores; identidade, e-mail, mapas e verificações separados. Os domínios comerciais foram extraídos sem duplicar persistência ou painel. Textos jurídicos v0.1 espelham a versão aprovada.
- AGENTS.md e READMEs operacionais consolidados. Arquivos nativos, assets, wrappers, árvore e manifesto sincronizados por script determinístico.
- Conferência permitida: sintaxe estática JS/CJS, referências locais e integridade dos wrappers/ativos. Nenhum teste, build, servidor, instalação, homologação, deploy ou ZIP executado. TypeScript, fluxos e aparência não foram validados em execução.
- Restrições efetivas da plataforma: nenhuma observada. Pendências de jornada permanecem funcionais e são registradas separadamente desta correção estrutural.


### Arquivos centrais da B00-R
Criados: componentes/Headers/CommercialHeader.tsx, components/navigation/CommercialMenu.tsx, components/layouts/{CommercialShell,MainContainer}.tsx, styles/layouts.ts, hooks/{useClientOnboarding,useLawyerOnboarding,useLegalOnboarding}.ts, components/onboarding/*, services/onboarding.ts, lib/legalAreas.ts, backend/src/routes/{usuarios,conta,comercial}.js, backend/src/integrations/*, backend/src/controller/{usuarios,comercial}/*, mock/src/integrations/*, mock/src/domain/* e arquivos JSON jurídicos por aplicação.
Alterados: layouts das seis áreas, 26 mains comerciais, PublicPage, AreaGuard, LocationMap, ClientOnboarding, LawyerOnboarding, OnboardingLegal, gateways, controladores/modelos/rotas correspondentes, AGENTS.md, READMEs e planejamento. Reutilizados: Providers, StyleRegistry, Context, ChannelSelection, RemoteStatus, Axios, contratos e painel Mock. Arquivos page.tsx e Flutter preservados.


## B00-R2 · correções incrementais
R01–R08 escritos individualmente, sem execução ou homologação. Registro de arquivos, consumidores, exceções e impedimentos em planejamento/B00_R2_REGISTRO.md. A matriz CSV foi usada apenas para reconciliar candidatos com implementações existentes; nenhuma rota foi criada por ausência de caminho candidato.

## Fechamento da escrita funcional V1
Os pontos de código de F04, F06 e F07 foram completados: atendimento presencial, campos e contatos de escritório, distribuição com fila/designação, transferência/encerramento e exclusão automática após sete dias. A matriz registra 393 estados com código escrito não testado. Critérios de distribuição e retenção foram definidos expressamente pelo responsável nesta sessão e registrados em AGENTS.md. Acompanhamento e Flutter não foram alterados. Não foram executados testes, builds, servidores, instalações ou homologação; fluxos e visual seguem sem comprovação em execução.
