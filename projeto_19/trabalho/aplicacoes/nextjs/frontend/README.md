# Frontend Next.js — AdvogadoJá Plus V1

App Router mantém page.tsx como Server Component que renderiza main.tsx. Layouts de área compõem AreaGuard, gate de onboarding quando aplicável e CommercialShell. Cada Main usa MainContainer com variante explícita; título pertence à tela. Header e menu ficam em components/Headers e components/navigation. PublicPage usa estilos em styles/layouts.ts.

Onboarding Cliente usa gate, hook e componentes de etapas; Advogado usa componente e hook próprios. Leitura e seleção de documentos jurídicos são separadas. services/onboarding.ts concentra o transporte das jornadas. services/gateways.ts mantém os contratos comuns e Axios é o único cliente HTTP. LocationMap é o mapa Leaflet compartilhado.

NEXT_PUBLIC_API_MODE=backend é o padrão, com NEXT_PUBLIC_BACKEND_API_URL. Modo mock exige NEXT_PUBLIC_MOCK_API_URL e NEXT_PUBLIC_APP_ENV=homologation quando compilado para homologação. Não há fallback nem fixtures operacionais no cliente. Google/Apple simulados passam pelo Backend. Código escrito sem testes, build, servidor ou homologação nesta tarefa.


## B00-R2
MainContainer é a origem única de Title e main; PublicPage conserva apenas header e Frame. As variantes semânticas de Main são independentes da aparência de entrada. O fluxo jurídico compartilha leitura em tela própria, seleção e estados de carregamento; a rota existente cadastro/documento-legal reutiliza o leitor. O domínio auth/onboarding concentra as operações HTTP. O mapa mantém a instância ao atualizar seleção e camadas. EntryIntro/EntryActions permanecem exportados por PublicPage a partir dos estilos compartilhados. Splash e boas-vindas preservam composição integral própria.
