# AdvogadoJá Plus — Documento mestre piloto: Home Cliente

**Revisão:** 1 — 28/12/2026  
**Escopo:** Home Cliente, componentes necessários e destinos relacionados.  
**Situação:** proposta de organização documental com extração estática do frontend; protótipo HTML reconstruído, ainda não homologado.  
**Contrato de referência:** envelope 5.0.0, governança documental V6. Este piloto propõe uma disposição por macroseções tecnológicas, sem declarar migração do schema existente.

## 01. Instruções aos agentes

- Começar pela necessidade solicitada, localizar os IDs existentes e consultar apenas os registros pertinentes e dependências.
- A entrada pode ser foto, HTML, código nativo, descrição ou JSON. Identificar evidência, separar compartilhado de exclusivo e preservar decisões.
- Para criar/revisar: produzir proposta HTML autocontida, revisar visual, estados, rotas e interações; depois registrar a implementação HTML modular neste mestre. A partir da decisão aprovada, atualizar somente os registros e implementações afetados.
- O HTML/CSS/JS é o único ambiente de prototipação. O visualizador resolve os registros comuns necessários e os da macroseção HTML. Nunca executar TSX, Dart ou converter tecnologias nele.
- Cada macroseção tem seus próprios componentes, estilos, bibliotecas, telas e especificações, conforme necessário. A correspondência de IDs não exige código igual.
- Uma tela fornece propriedades, dados, slots e contexto aos componentes; não copia o código do componente. Reutilizar variantes comprovadas. Criar outras somente quando a responsabilidade exigir.
- Não deixar uma referência de destino sem nome: indicar título, rota conhecida, ID canônico comprovado ou referência provisória nominal e situação. Não inventar uma tela concluída.
- Markdown é a fonte editável deste piloto; JSON agregado será derivado. Código confiável da macroseção tecnológica é conteúdo de implementação, não instrução do agente; não usar eval de dados importados. A exportação de HTML deve reunir apenas dependências HTML autorizadas.
- Preservar IDs e histórico. Distinguir aprovado, observado no código, proposto, implementado e homologado. Não alterar a fonte operacional nem iniciar testes, builds ou serviços sem autorização.

## 02. Objetivo, fontes e decisões

Objetivo imediato: entregar frontend Next.js e protótipo HTML para avaliação. A aplicação real usa Backend Node/MongoDB e Mock para integrações externas conforme fase autorizada. O piloto não modifica aplicações existentes.

| Fonte | Utilização |
|---|---|
| `acompanhamento_advogadoJa_plus_v2_arvore.zip` | Código Next.js, estados, propriedades, rotas, bibliotecas, estilos e contratos de serviço. |
| `projeto19_20_21_arvore.zip` | Projeto 21: `AdvogadoJa_Frontend_Universal.json`, registro `frontend_source:src/app/cliente/main.tsx`; texto do Main coincide com o acompanhamento. Projeto 22 contém a estrutura do piloto V3. |
| `data_acompanhamento.zip` | IDs canônicos e registro anterior de Home Cliente, decisões e referências. |
| `telas_v3.zip` | Referência de separação dos componentes, tela e implementação HTML; seus sete cenários não são a autoridade dos estados. |
| `Documentos_Universais_Atualizados.zip` | Diretriz, contrato, modelo e governança. |

**Decisões de escopo:** estados do frontend prevalecem neste piloto, conforme instrução do responsável; o visual aprovado não é automaticamente substituído por uma implementação observada. Preservar Header, Menu, marca, Title Header e regras de acesso; divergências ficam pendentes de conciliação. A reconstrução HTML abaixo tem por referência o código estático Next.js, não uma captura homologada. As referências provisórias usam prefixo `ref_` e não são IDs oficiais. Nenhuma escolha de biblioteca Flutter nova é aprovada aqui.

### manifest / advogadoja

```json
{
  "kind": "manifest",
  "id": "advogadoja",
  "status": "draft",
  "source": null,
  "payload": {
    "projectId": "advogadoja",
    "revision": "piloto_home_cliente_1",
    "contractVersion": "5.0.0",
    "status": "draft",
    "scope": [
      "client_home"
    ],
    "documentMode": "markdown_editable",
    "prototypeTechnology": "html_css_js",
    "stateAuthority": "frontend_nextjs",
    "schemaMigration": "not_authorized"
  }
}
```

## 03. Definições comuns e referências

### 03.1 Identidade, dados e estados

Os nomes de estados abaixo são chaves documentais derivadas das condições do código, **não novos IDs numéricos de estados canônicos**. O frontend não usa um enum de tela: as condições são independentes e podem coexistir. Os IDs anteriores permanecem preservados no histórico, sem correspondência artificial.

### screen_state_model / client_home

```json
{
  "kind": "screen_state_model",
  "id": "client_home",
  "status": "draft",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/cliente/main.tsx.json",
    "sha256Content": "572c333497859c845fa50000a6b6d016a924d12d42495f00c690f62266baf239"
  },
  "payload": {
    "primaryStates": [
      {
        "id": "loading",
        "label": "Carregando",
        "condition": "remote.loading",
        "display": "Carregando...; contador –; sem lista"
      },
      {
        "id": "error",
        "label": "Falha de carregamento",
        "condition": "!remote.loading && remote.error",
        "display": "Não foi possível carregar os dados. + Tentar novamente"
      },
      {
        "id": "populated",
        "label": "Profissionais encontrados",
        "condition": "professionals?.length > 0",
        "display": "Contador, resumo e lista por proximidade"
      },
      {
        "id": "empty",
        "label": "Nenhum profissional encontrado",
        "condition": "professionals?.length === 0",
        "display": "Nenhum profissional encontrado. Experimente ampliar o raio. / Revise os filtros. (raio máximo)"
      }
    ],
    "independentDimensions": [
      {
        "id": "draft_filter",
        "values": "draft versus filter",
        "detail": "Tipo, áreas e online alteram rascunho; Aplicar filtro confirma; raio altera ambos imediatamente; Limpar filtros restaura inicial e área vazia."
      },
      {
        "id": "selected_professional",
        "values": "selected undefined ou id",
        "detail": "Nome ou marcador seleciona profissional; card aria-current e popup do mapa."
      },
      {
        "id": "map_ready",
        "values": "ready true/false",
        "detail": "Leaflet inicializa separadamente da consulta de profissionais."
      },
      {
        "id": "map_error",
        "values": "error true/false",
        "detail": "Mensagem e Tentar novamente; não impede lista."
      },
      {
        "id": "map_reference",
        "values": "!point && !markers.length",
        "detail": "Mapa de referência, não representa sua localização."
      },
      {
        "id": "map_simulated",
        "values": "point?.simulated",
        "detail": "Aviso de coordenada simulada."
      },
      {
        "id": "menu",
        "values": [
          "closed",
          "open"
        ],
        "detail": "CommercialShell; alterna botão, backdrop, Escape e fechamento ao navegar."
      },
      {
        "id": "logout_confirmation",
        "values": [
          "null",
          "false",
          "true"
        ],
        "detail": "Nenhuma confirmação, sessão atual, todas as sessões; erro separado."
      },
      {
        "id": "access",
        "values": "AreaGuard/ClientOnboarding/CommercialShell",
        "detail": "Condições externas à Home; não promover a estados internos da tela."
      }
    ],
    "legacyStates": [
      {
        "id": 0,
        "name": "Inicial",
        "status": "historical_unmapped"
      },
      {
        "id": 2,
        "name": "Sem plano",
        "status": "historical_unmapped"
      },
      {
        "id": 3,
        "name": "Pagamento pendente",
        "status": "historical_unmapped"
      },
      {
        "id": 4,
        "name": "Plano ativo",
        "status": "historical_unmapped"
      },
      {
        "id": 5,
        "name": "Plano vencido",
        "status": "historical_unmapped"
      }
    ]
  }
}
```

### entity / professional

```json
{
  "kind": "entity",
  "id": "professional",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/auth/comercial/index.ts.json",
    "sha256Content": "cd5dbb73875987c76368c6115b0002d7538612f76fcd44351f1013a97c55b756"
  },
  "payload": {
    "fields": {
      "id": "string",
      "name": "string",
      "displayName": "string opcional",
      "oab": "string",
      "areas": "string[]",
      "online": "boolean",
      "distanceKm": "number",
      "city": "string opcional",
      "uf": "string opcional",
      "mapPoint": "{lat:number,lon:number,simulated?:boolean} | null | ausente",
      "types": "string[]",
      "bio": "string opcional"
    },
    "sourceContract": "CommercialGateway.professionals"
  }
}
```

### data / client_home_filters

```json
{
  "kind": "data",
  "id": "client_home_filters",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/cliente/main.tsx.json",
    "sha256Content": "572c333497859c845fa50000a6b6d016a924d12d42495f00c690f62266baf239"
  },
  "payload": {
    "initial": {
      "radius": 10,
      "areas": [],
      "type": "Todos",
      "online": false
    },
    "maxRadius": 4178,
    "legalAreas": [
      "Cível",
      "Trabalhista",
      "Família",
      "Criminal",
      "Consumidor",
      "Previdenciário",
      "Tributário",
      "Empresarial",
      "Imobiliário",
      "Bancário",
      "Trânsito",
      "Direito Intelectual"
    ],
    "types": [
      "Todos",
      "Contato prioritário",
      "Consultoria"
    ],
    "radiusSlider": {
      "min": 0,
      "max": 1000,
      "step": 1,
      "toRadius": "position<=500 ? round(position/25) : round(20+(position-500)*(4178-20)/500)",
      "fromRadius": "radius<=20 ? radius*25 : round(500+(radius-20)*500/(4178-20))"
    }
  }
}
```

### 03.2 Destinos identificados

Referências nominais provisórias não substituem os IDs do catálogo. A presença de `page.tsx` prova apenas presença de fonte; não prova funcionalidade. Os nomes exibidos são mantidos mesmo sem implementação HTML. A lista do menu abaixo é evidência do frontend, não uma nova aprovação de menu/permissões.

### route_catalog / client_home_destinations

```json
{
  "kind": "route_catalog",
  "id": "client_home_destinations",
  "status": "draft",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/components/navigation/CommercialMenu.tsx.json",
    "sha256Content": "e7459eeb91f1c9492156681f8c15849c6495f17cd6f36823fe8adf7b90576357"
  },
  "payload": {
    "destinations": [
      {
        "ref": "client_home",
        "name": "Home Cliente",
        "route": "/cliente",
        "labels": [
          "Início"
        ],
        "nextjsPage": "src/app/cliente/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "pilot"
      },
      {
        "ref": "ref_cliente_localizacao",
        "name": "Localização",
        "route": "/cliente/localizacao",
        "labels": [
          "Localização"
        ],
        "nextjsPage": "src/app/cliente/localizacao/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_cliente_solicitacoes",
        "name": "Minhas solicitações",
        "route": "/cliente/solicitacoes",
        "labels": [
          "Minhas solicitações"
        ],
        "nextjsPage": "src/app/cliente/solicitacoes/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_cliente_contatos",
        "name": "Contatos liberados",
        "route": "/cliente/contatos",
        "labels": [
          "Contatos liberados"
        ],
        "nextjsPage": "src/app/cliente/contatos/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_conta_perfil",
        "name": "Meu perfil",
        "route": "/conta/perfil",
        "labels": [
          "Meu perfil"
        ],
        "nextjsPage": "src/app/conta/perfil/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_planos",
        "name": "Planos",
        "route": "/planos",
        "labels": [
          "Planos",
          "Minha assinatura"
        ],
        "nextjsPage": "src/app/planos/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_advogado",
        "name": "Home Advogado",
        "route": "/advogado",
        "labels": [
          "Início"
        ],
        "nextjsPage": "src/app/advogado/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_advogado_atendimentos",
        "name": "Atendimentos",
        "route": "/advogado/atendimentos",
        "labels": [
          "Atendimentos"
        ],
        "nextjsPage": "src/app/advogado/atendimentos/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_advogado_dados_profissionais",
        "name": "Dados profissionais",
        "route": "/advogado/dados-profissionais",
        "labels": [
          "Dados profissionais"
        ],
        "nextjsPage": "src/app/advogado/dados-profissionais/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_advogado_disponibilidade",
        "name": "Disponibilidade",
        "route": "/advogado/disponibilidade",
        "labels": [
          "Disponibilidade"
        ],
        "nextjsPage": "src/app/advogado/disponibilidade/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_advogado_ia",
        "name": "IA Jurídica",
        "route": "/advogado/ia",
        "labels": [
          "IA Jurídica"
        ],
        "nextjsPage": "src/app/advogado/ia/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_escritorio",
        "name": "Escritório",
        "route": "/escritorio",
        "labels": [
          "Escritório"
        ],
        "nextjsPage": "src/app/escritorio/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_estudante",
        "name": "Início Estudante",
        "route": "/estudante",
        "labels": [
          "Início Estudante"
        ],
        "nextjsPage": "src/app/estudante/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_estudante_catalogo",
        "name": "Catálogo",
        "route": "/estudante/catalogo",
        "labels": [
          "Catálogo"
        ],
        "nextjsPage": "src/app/estudante/catalogo/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_estudante_meus_cursos",
        "name": "Meus cursos",
        "route": "/estudante/meus-cursos",
        "labels": [
          "Meus cursos"
        ],
        "nextjsPage": "src/app/estudante/meus-cursos/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_estudante_dados_academicos",
        "name": "Dados acadêmicos",
        "route": "/estudante/dados-academicos",
        "labels": [
          "Dados acadêmicos"
        ],
        "nextjsPage": "src/app/estudante/dados-academicos/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_conta_configuracoes",
        "name": "Configurações",
        "route": "/conta/configuracoes",
        "labels": [
          "Configurações"
        ],
        "nextjsPage": "src/app/conta/configuracoes/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_conta_suporte",
        "name": "Suporte",
        "route": "/conta/suporte",
        "labels": [
          "Suporte"
        ],
        "nextjsPage": "src/app/conta/suporte/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_conta_notificacoes",
        "name": "Notificações",
        "route": "/conta/notificacoes",
        "labels": [
          "Notificações"
        ],
        "nextjsPage": "src/app/conta/notificacoes/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      },
      {
        "ref": "ref_cliente_profissional",
        "name": "Perfil do profissional",
        "route": "/cliente/profissional",
        "labels": [
          "Perfil do profissional"
        ],
        "nextjsPage": "src/app/cliente/profissional/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending",
        "parameters": {
          "id": "professional.id (URL encoded)"
        }
      },
      {
        "ref": "ref_entrar",
        "name": "Login",
        "route": "/entrar",
        "labels": [
          "Login"
        ],
        "nextjsPage": "src/app/entrar/page.tsx",
        "nextjsStatus": "source_present",
        "htmlStatus": "named_destination_pending"
      }
    ],
    "menuGroups": {
      "Cliente": [
        {
          "label": "Início",
          "destinationRef": "client_home"
        },
        {
          "label": "Localização",
          "destinationRef": "ref_cliente_localizacao"
        },
        {
          "label": "Minhas solicitações",
          "destinationRef": "ref_cliente_solicitacoes"
        },
        {
          "label": "Contatos liberados",
          "destinationRef": "ref_cliente_contatos"
        },
        {
          "label": "Meu perfil",
          "destinationRef": "ref_conta_perfil"
        },
        {
          "label": "Planos",
          "destinationRef": "ref_planos"
        }
      ],
      "Advogado": [
        {
          "label": "Início",
          "destinationRef": "ref_advogado"
        },
        {
          "label": "Atendimentos",
          "destinationRef": "ref_advogado_atendimentos"
        },
        {
          "label": "Meu perfil",
          "destinationRef": "ref_conta_perfil"
        },
        {
          "label": "Dados profissionais",
          "destinationRef": "ref_advogado_dados_profissionais"
        },
        {
          "label": "Disponibilidade",
          "destinationRef": "ref_advogado_disponibilidade"
        },
        {
          "label": "Planos",
          "destinationRef": "ref_planos"
        },
        {
          "label": "IA Jurídica",
          "destinationRef": "ref_advogado_ia"
        },
        {
          "label": "Escritório",
          "destinationRef": "ref_escritorio"
        }
      ],
      "Estudante": [
        {
          "label": "Início Estudante",
          "destinationRef": "ref_estudante"
        },
        {
          "label": "Catálogo",
          "destinationRef": "ref_estudante_catalogo"
        },
        {
          "label": "Meus cursos",
          "destinationRef": "ref_estudante_meus_cursos"
        },
        {
          "label": "Minha assinatura",
          "destinationRef": "ref_planos"
        },
        {
          "label": "Dados acadêmicos",
          "destinationRef": "ref_estudante_dados_academicos"
        }
      ]
    },
    "sharedLinks": [
      "ref_conta_configuracoes",
      "ref_conta_suporte",
      "ref_conta_notificacoes",
      "ref_cliente_profissional",
      "ref_entrar"
    ]
  }
}
```

## 04. HTML / CSS / JavaScript — prototipação

### 04.1 Especificação e bibliotecas

Registros desta macroseção são suficientes para planejar e montar o protótipo; nenhum registro Next.js é executado. A composição é definida no registro da tela; o catálogo contém HTML de cada responsabilidade, CSS e comportamento. O visualizador deve resolver dependências pelo ID e montar slots explícitos. Não há visualizador/extrator novo nesta entrega. Os trechos de implementação HTML são uma reconstrução proposta; não representam código extraído como se fosse HTML original.

Convenção do piloto: `{{campo}}` indica binding textual escapado, `data-slot` é ponto de composição, `data-action` identifica evento. A montagem cria DOM com os templates confiáveis, insere texto por `textContent`, parâmetros de URL com `encodeURIComponent` e aplica CSS na ordem indicada. O controlador HTML é JavaScript próprio; não executar expressões recebidas em dados. Os IDs de componentes já comprovados são preservados; os demais são propostas.

### library / html_leaflet

```json
{
  "kind": "library",
  "id": "html_leaflet",
  "status": "draft",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/components/LocationMap.tsx.json",
    "sha256Content": "32680d4aecac56462a93dd5165157e131e0c06deb0ecfeb9dde9c2d5b7a0f465"
  },
  "payload": {
    "name": "Leaflet",
    "version": "1.9.4",
    "css": "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
    "javascript": "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
    "tiles": "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    "attribution": "© OpenStreetMap contributors",
    "networkRequired": true,
    "fallback": "Mapa indisponível. Você pode continuar sem a visualização. Tentar novamente",
    "status": "proposed_html_usage_based_on_existing_front_and_approved_leaflet_reference"
  }
}
```

### assets / html_home_assets

```json
{
  "kind": "assets",
  "id": "html_home_assets",
  "status": "imported",
  "source": null,
  "payload": {
    "items": [
      {
        "id": "asset_00.svg",
        "uri": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUiPg0KICA8dGl0bGUgaWQ9InRpdGxlIj5Tw61tYm9sbyBBZHZvZ2Fkb0rDoTwvdGl0bGU+DQogIDxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSIyLjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+DQogICAgPHBhdGggZD0iTTUwIDdDMzQuOCA3IDIzIDE4LjcgMjMgMzQuMmMwIDE3IDI3IDQ2LjggMjcgNDYuOHMyNy0yOS44IDI3LTQ2LjhDNzcgMTguNyA2NS4yIDcgNTAgN1oiLz4NCiAgICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjM0IiByPSI5LjMiLz4NCiAgICA8cGF0aCBkPSJNMjggNjAuNUMxNS4xIDY0LjEgOCA3MC4yIDggNzcuMiA4IDg4LjYgMjYuOCA5NyA1MCA5N3M0Mi04LjQgNDItMTkuOGMwLTctNy4xLTEzLjEtMjAtMTYuNyIvPg0KICAgIDxwYXRoIGQ9Ik0zNS41IDY4LjJDMjcgNzAuNCAyMiA3NCAyMiA3OGMwIDYgMTIuNSAxMC41IDI4IDEwLjVTNzggODQgNzggNzhjMC00LTUtNy42LTEzLjUtOS44Ii8+DQogIDwvZz4NCjwvc3ZnPg0K",
        "source": "public/assets/asset_00.svg"
      },
      {
        "id": "asset_15.svg",
        "uri": "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgY29sb3I9InJnYigyNTUsIDI1NSwgMjU1KSIgc3Ryb2tlPSJyZ2IoMjU1LCAyNTUsIDI1NSkiIGZpbGw9Im5vbmUiPjxwYXRoIGQ9Ik0xOCA4YTYgNiAwIDAgMC0xMiAwYzAgNy0zIDctMyA5aDE4YzAtMi0zLTItMy05TTEwIDIxaDQiLz48L3N2Zz4=",
        "source": "public/assets/asset_15.svg"
      }
    ]
  }
}
```

### style / html_global

```json
{
  "kind": "style",
  "id": "html_global",
  "status": "draft",
  "source": null,
  "payload": {
    "css": " :root{--navy:#10233f;--gold:#d9b65b;--background:#eef2f6;--drawer:#394675;--surface:#fff;--font-family:\"Plus Jakarta Sans\",\"Segoe UI\",Arial,sans-serif;--border:#dbe2eb;--input-border:#cbd5e1;--muted:#667085;--danger:#9d2525;--focus:#397ec8;--radius-card:12px;--radius-control:8px;--control-height:48px;--header-height:64px;--header-pad-x:16px;--title-size:13px;--main-x:16px;--main-y:20px;--section-gap:24px;--element-gap:12px;--card-padding:16px}\n@media(min-width:768px){:root{--main-x:32px;--main-y:32px;--element-gap:16px;--card-padding:24px}}\n*{box-sizing:border-box}body{margin:0;background:var(--background);color:var(--navy);font-family:var(--font-family)}button,input,select{font:inherit}button{cursor:pointer}button:disabled{cursor:not-allowed;opacity:.55}a{color:inherit}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--focus)}h1,h2,h3,p{margin:0}\n.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-card);padding:var(--card-padding);display:grid;grid-template-columns:minmax(0,1fr);gap:var(--element-gap);min-width:0}\n.select{width:100%;min-height:var(--control-height);border:1px solid var(--input-border);border-radius:var(--radius-control);padding:10px;background:var(--surface)}\n.button,.secondary{min-height:var(--control-height);padding:12px 16px;border-radius:var(--radius-control);border:1px solid var(--navy);background:var(--navy);color:var(--surface);font-weight:700}.secondary{background:var(--surface);color:var(--navy)}.notice{color:var(--danger);font-size:14px;line-height:1.5}",
    "sourceRefs": [
      "src/app/styles/global.ts",
      "src/app/styles/theme.ts",
      "src/app/styles/forms.ts"
    ],
    "fontNote": "Família declarada no tema. Fonte efetiva depende dos recursos disponíveis; sem prova de fonte instalada."
  }
}
```

### 04.2 Catálogo de componentes HTML

Os componentes são registros JSON consecutivos, independentes da tela. Cada instância recebe valores e slots. `scope=client_home` indica conteúdo local, não abstração compartilhada aprovada.

### html_component / brand

```json
{
  "kind": "html_component",
  "id": "brand",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "brand",
      "name": "Marca AdvogadoJá Plus"
    },
    "classification": {
      "scope": "shared",
      "technology": "html_css_js"
    },
    "properties": {
      "logoRef": "asset_00.svg"
    },
    "structure": {
      "html": "<span class=\"brand\"><img src=\"{{logoUri}}\" alt=\"\"><span>AdvogadoJá<span class=\"plus\">Plus</span></span></span>",
      "css": ".brand{display:inline-flex;align-items:center;gap:9px;min-width:0;font-weight:800;font-size:16px;color:white}.brand img{width:28px;height:28px;object-fit:contain}.plus{display:inline-block;transform:matrix(.961262,-.275637,.275637,.961262,0,-4);color:#d9b65b;font-size:10px;font-weight:800}",
      "slots": [],
      "componentRefs": []
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### html_component / header

```json
{
  "kind": "html_component",
  "id": "header",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "header",
      "name": "Header autenticado"
    },
    "classification": {
      "scope": "shared",
      "technology": "html_css_js"
    },
    "properties": {
      "area": "string",
      "open": "boolean",
      "notificationRef": "route ref"
    },
    "structure": {
      "html": "<header class=\"header\"><button class=\"icon-button\" data-action=\"toggle-menu\" aria-label=\"Menu\" aria-expanded=\"false\">☰</button><div class=\"identity\"><span data-slot=\"brand\"></span><span data-bind=\"area\"></span></div><a class=\"notification\" data-destination=\"/conta/notificacoes\" aria-label=\"Notificações\"><img src=\"{{notificationIconUri}}\" width=\"24\" height=\"24\" alt=\"\"></a></header>",
      "css": ".header{background:var(--navy);color:var(--surface);min-height:var(--header-height);display:flex;align-items:center;padding:8px var(--header-pad-x);gap:12px}.icon-button,.notification{display:grid;place-items:center;flex:none;width:40px;height:40px;border:0;border-radius:10px;background:#ffffff12;color:#fff;font-size:21px}.notification{margin-left:auto}.identity{display:grid;gap:1px;min-width:0;line-height:1.1;font-size:11px;font-weight:700}",
      "slots": [
        "brand"
      ],
      "componentRefs": [
        "brand"
      ]
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [
      "toggle-menu",
      "navigate"
    ],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### html_component / title_header

```json
{
  "kind": "html_component",
  "id": "title_header",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "title_header",
      "name": "Faixa de título"
    },
    "classification": {
      "scope": "shared",
      "technology": "html_css_js"
    },
    "properties": {
      "title": "string"
    },
    "structure": {
      "html": "<h1 class=\"title-header\" data-bind=\"title\"></h1>",
      "css": ".title-header{width:100%;min-height:40px;display:flex;align-items:center;flex-shrink:0;padding:9px 18px;font-size:var(--title-size);font-weight:700;line-height:19px;color:var(--navy);background:var(--surface);border-bottom:1px solid #dbe3ee}",
      "slots": [],
      "componentRefs": []
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### html_component / layout_base

```json
{
  "kind": "html_component",
  "id": "layout_base",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "layout_base",
      "name": "Casca comercial e Main"
    },
    "classification": {
      "scope": "shared",
      "technology": "html_css_js"
    },
    "properties": {
      "variant": "dashboard (1120px)",
      "area": "string",
      "title": "string"
    },
    "structure": {
      "html": "<div class=\"frame\"><div data-slot=\"header\"></div><div data-slot=\"menu\"></div><div data-slot=\"title\"></div><main class=\"content\" data-slot=\"main\"></main></div>",
      "css": ".frame{min-height:100dvh;display:flex;flex-direction:column}.content{width:100%;max-width:var(--main-width,1120px);margin:0 auto;padding:var(--main-y) var(--main-x);display:grid;grid-template-columns:minmax(0,1fr);gap:var(--section-gap);min-width:0;overflow-wrap:anywhere}",
      "slots": [
        "header",
        "menu",
        "title",
        "main"
      ],
      "componentRefs": [
        "header",
        "menu_drawer",
        "title_header"
      ]
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### html_component / menu_drawer

```json
{
  "kind": "html_component",
  "id": "menu_drawer",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "menu_drawer",
      "name": "Menu lateral"
    },
    "classification": {
      "scope": "shared",
      "technology": "html_css_js"
    },
    "properties": {
      "area": "string",
      "roles": "string[]",
      "studentAccess": "boolean",
      "userName": "string",
      "open": "boolean",
      "pending": "null | boolean",
      "error": "string"
    },
    "structure": {
      "html": "<div class=\"menu-layer\" hidden><button class=\"backdrop\" data-action=\"close-menu\" aria-label=\"Fechar menu\"></button><aside class=\"menu-panel\" aria-label=\"Menu lateral\"><div class=\"account\"><span class=\"initials\" data-bind=\"initials\"></span><div><strong data-bind=\"userName\"></strong><small data-bind=\"area\"></small></div></div><nav class=\"navigation\" data-slot=\"links\" aria-label=\"Menu principal\"></nav><footer class=\"menu-footer\" data-slot=\"logout\"></footer></aside></div>",
      "css": ".menu-layer{position:fixed;inset:0;z-index:100;display:flex}.menu-layer[hidden]{display:none}.backdrop{position:absolute;inset:0;width:100%;height:100%;border:0;background:#07101e99}.menu-panel{position:relative;z-index:1;display:flex;flex-direction:column;width:300px;max-width:88vw;height:100%;background:var(--drawer);color:#fff;box-shadow:8px 0 24px #10233f30}.account{display:flex;align-items:center;gap:12px;padding:26px 18px 17px}.initials{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#dbeafe;color:#1e3a8a;font-size:18px;font-weight:800}.account small{display:block;color:#bfd4f4;font-size:10px;font-weight:700;text-transform:uppercase}.navigation{flex:1;min-height:0;overflow:auto;padding:12px}.menu-group{padding:12px 8px 7px;color:#b8c8e8;font-size:10px;font-weight:800;text-transform:uppercase}.menu-link{display:flex;align-items:center;min-height:48px;padding:10px;border-radius:9px;color:#fff;text-decoration:none;font-size:13px;font-weight:600}.menu-link:hover,.menu-link[aria-current=page]{background:#ffffff1c}.menu-footer{display:grid;gap:10px;padding:12px;border-top:1px solid #ffffff20;background:#00000019}.menu-footer button{padding:8px;background:#ffffff19;color:white;border:0;border-radius:8px;font-weight:800}",
      "slots": [
        "links",
        "logout"
      ],
      "componentRefs": []
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [
      "close-menu",
      "navigate",
      "request-logout",
      "confirm-logout",
      "cancel-logout"
    ],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### html_component / ref_location_map

```json
{
  "kind": "html_component",
  "id": "ref_location_map",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "ref_location_map",
      "name": "Mapa de localização"
    },
    "classification": {
      "scope": "shared",
      "technology": "html_css_js"
    },
    "properties": {
      "point": "MapPoint | null",
      "markers": "MapPoint[]",
      "selectedId": "string opcional",
      "radiusKm": "number"
    },
    "structure": {
      "html": "<div class=\"map-area\"><div class=\"map\" aria-label=\"Mapa de localização\"></div><p class=\"map-error\" role=\"status\" hidden>Mapa indisponível. Você pode continuar sem a visualização. <button data-action=\"retry-map\">Tentar novamente</button></p><small class=\"map-simulated\" hidden>Coordenada simulada para homologação; não representa uma localização verificada.</small><small class=\"map-reference\" hidden>Mapa de referência, não representa sua localização.</small></div>",
      "css": ".map-area{display:grid;gap:8px;--map-height:340px}.map{height:var(--map-height);width:100%;border-radius:var(--radius-card);overflow:hidden}.map-area>small{color:var(--muted);font-size:11px}@media(max-width:600px){.map-area{--map-height:260px}}",
      "slots": [],
      "componentRefs": []
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [
      "select-marker",
      "retry-map"
    ],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### html_component / ref_remote_status

```json
{
  "kind": "html_component",
  "id": "ref_remote_status",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "ref_remote_status",
      "name": "Estado remoto"
    },
    "classification": {
      "scope": "shared",
      "technology": "html_css_js"
    },
    "properties": {
      "loading": "boolean",
      "error": "string",
      "reload": "action"
    },
    "structure": {
      "html": "<div class=\"remote-status\"><p class=\"loading\" role=\"status\" aria-live=\"polite\" hidden>Carregando...</p><div class=\"remote-error\" hidden><p class=\"notice\" role=\"alert\" data-bind=\"error\"></p><button class=\"secondary\" data-action=\"retry-search\">Tentar novamente</button></div></div>",
      "css": "",
      "slots": [],
      "componentRefs": []
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [
      "retry-search"
    ],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### html_component / ref_client_home_intro

```json
{
  "kind": "html_component",
  "id": "ref_client_home_intro",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "ref_client_home_intro",
      "name": "Introdução Home Cliente"
    },
    "classification": {
      "scope": "client_home",
      "technology": "html_css_js"
    },
    "properties": {
      "heading": "string"
    },
    "structure": {
      "html": "<div class=\"intro\"><h2 data-bind=\"heading\"></h2></div>",
      "css": ".intro{padding:4px 0 8px}.intro h2{font-size:clamp(20px,3vw,24px);line-height:1.25}",
      "slots": [],
      "componentRefs": []
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### html_component / ref_client_home_filters

```json
{
  "kind": "html_component",
  "id": "ref_client_home_filters",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "ref_client_home_filters",
      "name": "Filtros de profissionais"
    },
    "classification": {
      "scope": "client_home",
      "technology": "html_css_js"
    },
    "properties": {
      "draft": "Filter",
      "area": "string",
      "legalAreas": "string[]",
      "types": "string[]"
    },
    "structure": {
      "html": "<section class=\"card filters\"><h3>Filtrar profissionais</h3><div class=\"field-group\"><span>Tipo de atendimento</span><div class=\"pills\" role=\"group\" aria-label=\"Tipo de atendimento\" data-slot=\"types\"></div></div><div class=\"field-group\"><span>Áreas</span><div class=\"area-pick\"><select class=\"select\" aria-label=\"Escolher área para adicionar\" data-action=\"choose-area\"></select><button class=\"secondary add-area\" data-action=\"add-area\">Adicionar</button></div><div class=\"chips\" data-slot=\"areas\"></div></div><div class=\"field-group\"><span>Raio de busca: <span data-bind=\"draftRadius\"></span> km</span><div class=\"radius-controls\"><div class=\"radius-track\"><input type=\"range\" min=\"0\" max=\"1000\" step=\"1\" aria-label=\"Raio da busca\" data-action=\"radius-slider\"><div class=\"radius-ends\"><span>0 km</span><span>4.178 km</span></div></div><div class=\"radius-exact\"><input type=\"text\" inputmode=\"numeric\" aria-label=\"Raio exato em quilômetros\" data-action=\"radius-exact\"><span>km</span></div></div></div><label class=\"online\"><input type=\"checkbox\" data-action=\"online\">Somente online</label><div class=\"actions\"><button class=\"button\" data-action=\"apply\">Aplicar filtro</button><button class=\"secondary\" data-action=\"clear\">Limpar filtros</button></div></section>",
      "css": " .filters{gap:18px;border-radius:14px;box-shadow:0 4px 12px #0f172a09}.filters h3{font-size:16px;line-height:1.3}.field-group{display:grid;gap:7px;min-width:0}.field-group>span{font-size:12px;font-weight:800}.pills,.chips{display:flex;flex-wrap:wrap;gap:7px}.pill,.chip{min-height:34px;padding:7px 10px;border:1px solid #dbe3ee;border-radius:999px;background:#f8fafc;color:#172033;font-size:11px;font-weight:800}.pill[aria-pressed=true]{border-color:#a9c6ee;background:#e7f0ff;color:#10233f}.chip{min-height:29px;padding:5px 8px;background:#f1f5f9}.area-pick{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px}.area-pick select{min-height:40px;border-radius:10px;font-size:12px}.add-area{min-height:40px;padding:8px 11px;border-color:#a9c6ee;border-radius:10px;background:#e7f0ff;font-size:11px;font-weight:900}.radius-controls{display:grid;grid-template-columns:minmax(0,1fr) 104px;gap:12px;align-items:center}.radius-track{display:grid;gap:5px}.radius-track input{width:100%;height:26px;accent-color:#10233f}.radius-ends{display:flex;justify-content:space-between;color:#64748b;font-size:10px;font-weight:700}.radius-exact{position:relative}.radius-exact input{width:100%;min-height:40px;padding:7px 31px 7px 8px;border:1px solid #cbd5e1;border-radius:9px;color:#10233f;font:inherit;font-size:13px;font-weight:800;text-align:right}.radius-exact span{position:absolute;right:9px;top:50%;transform:translateY(-50%);color:#64748b;font-size:11px;font-weight:800;pointer-events:none}.online{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700}.online input{accent-color:var(--navy)}.actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.actions button{min-height:40px;padding:8px 12px;font-size:12px;font-weight:800}@media(max-width:420px){.radius-controls{grid-template-columns:minmax(0,1fr) 96px;gap:8px}.actions{grid-template-columns:1fr}}",
      "slots": [
        "types",
        "areas"
      ],
      "componentRefs": []
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [
      "choose-type",
      "choose-area",
      "add-area",
      "remove-area",
      "radius-slider",
      "radius-exact",
      "online",
      "apply",
      "clear"
    ],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### html_component / ref_professional_card

```json
{
  "kind": "html_component",
  "id": "ref_professional_card",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "ref_professional_card",
      "name": "Card profissional"
    },
    "classification": {
      "scope": "client_home",
      "technology": "html_css_js"
    },
    "properties": {
      "person": "Professional",
      "selected": "boolean",
      "destinationRef": "ref_cliente_profissional"
    },
    "structure": {
      "html": "<article class=\"card profile\"><span class=\"avatar\" aria-hidden=\"true\" data-bind=\"initials\"></span><div class=\"profile-info\"><button data-action=\"select-professional\" data-bind=\"displayName\"></button><p data-bind=\"description\"></p></div><strong class=\"status\" data-bind=\"onlineLabel\"></strong><a class=\"profile-link\" data-action=\"open-profile\" aria-label=\"{{profileLabel}}\">›</a></article>",
      "css": ".profile{display:grid;grid-template-columns:42px minmax(0,1fr) auto 20px;align-items:center;gap:10px;padding:11px;border-radius:12px;box-shadow:0 2px 5px #10233f0a}.profile[aria-current=true]{border-color:#8db5eb;background:#f7faff}.avatar{display:grid;place-items:center;width:38px;height:38px;border-radius:10px;background:#e6efff;color:#10233f;font-size:11px;font-weight:900}.profile-info{display:grid;gap:4px;min-width:0}.profile-info button{width:max-content;max-width:100%;padding:0;border:0;background:none;color:#10233f;text-align:left;font-size:13px;font-weight:800}.profile-info p{color:#6a7b93;font-size:10px;line-height:1.35;overflow-wrap:anywhere}.status{max-width:56px;padding:5px 6px;border-radius:999px;background:#f1f4f8;color:#64748b;font-size:9px;font-weight:900;text-align:center}.status[data-online=true]{background:#e8fff1;color:#087a3c}.profile-link{color:#10233f;text-decoration:none;font-size:20px;line-height:1;text-align:center}@media(max-width:420px){.profile{grid-template-columns:36px minmax(0,1fr) auto 16px;gap:7px;padding:9px}.avatar{width:34px;height:34px}}",
      "slots": [],
      "componentRefs": []
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [
      "select-professional",
      "open-profile"
    ],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### html_component / ref_client_home_results

```json
{
  "kind": "html_component",
  "id": "ref_client_home_results",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "ref_client_home_results",
      "name": "Resultados Home Cliente"
    },
    "classification": {
      "scope": "client_home",
      "technology": "html_css_js"
    },
    "properties": {
      "professionals": "Professional[] | undefined",
      "filter": "Filter",
      "selected": "string opcional",
      "remote": "RemoteState",
      "location": "MapPoint"
    },
    "structure": {
      "html": "<section class=\"results-title\"><div><h2>Profissionais próximos</h2><p>Mapa e lista usam sempre o mesmo recorte.</p></div><span class=\"count\" data-bind=\"count\"></span></section><div data-slot=\"map\"></div><div class=\"applied\" aria-label=\"Filtros aplicados\" data-slot=\"applied\"></div><div data-slot=\"remote\"></div><section class=\"card summary\" hidden><span class=\"summary-icon\" aria-hidden=\"true\">KM</span><div><strong>Ordenado por proximidade</strong><p data-bind=\"summary\"></p></div></section><div class=\"profiles\" data-slot=\"profiles\"></div><section class=\"card empty\" hidden data-bind=\"emptyMessage\"></section>",
      "css": ".results-title{display:flex;align-items:start;justify-content:space-between;gap:12px;margin-top:12px}.results-title h2{font-size:18px}.results-title p{margin-top:5px;color:var(--muted);font-size:12px}.count{display:grid;place-items:center;min-width:30px;height:30px;padding:0 7px;border-radius:999px;background:#e7f0ff;font-size:12px;font-weight:800}.applied{display:flex;flex-wrap:wrap;gap:7px}.applied span{padding:6px 9px;border:1px solid #dbe3ee;border-radius:999px;background:#fff;font-size:11px;font-weight:700}.summary{display:grid;grid-template-columns:36px minmax(0,1fr);align-items:center;gap:10px;padding:10px;border-color:#bfd5f2;background:#f6f9ff}.summary strong{display:block;font-size:12px}.summary p{margin-top:3px;color:#64748b;font-size:11px}.summary-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:#10233f;color:white;font-size:10px;font-weight:900}.profiles{display:grid;gap:var(--section-gap)}[hidden]{display:none!important}",
      "slots": [
        "map",
        "applied",
        "remote",
        "profiles"
      ],
      "componentRefs": [
        "ref_location_map",
        "ref_remote_status",
        "ref_professional_card"
      ]
    },
    "states": {
      "conditionSource": "properties and declared state model"
    },
    "interactions": [],
    "data": {
      "bindings": "properties and named slots"
    },
    "mocks": {
      "policy": "fixture supplied by screen, no persistence"
    }
  }
}
```

### 04.3 Tela HTML — composição e especificações exclusivas

### html_screen / client_home

```json
{
  "kind": "html_screen",
  "id": "client_home",
  "status": "draft",
  "source": null,
  "payload": {
    "identity": {
      "id": "client_home",
      "type": "page",
      "name": "Home Cliente"
    },
    "classification": {
      "profile": "Cliente",
      "route": "/cliente",
      "journeyReference": "J04 — confirmar relações na central; chegada após onboarding J03"
    },
    "structure": {
      "layoutRef": "layout_base",
      "styleRefs": [
        "html_global"
      ],
      "slots": {
        "header": {
          "componentRef": "header",
          "props": {
            "area": "Cliente",
            "open": {
              "ref": "local.menuOpen"
            },
            "notificationRef": "ref_conta_notificacoes"
          },
          "slots": {
            "brand": {
              "componentRef": "brand"
            }
          }
        },
        "menu": {
          "componentRef": "menu_drawer",
          "props": {
            "area": "Cliente",
            "roles": {
              "ref": "context.roles"
            },
            "studentAccess": {
              "ref": "context.studentAccess"
            },
            "userName": {
              "ref": "context.userName"
            },
            "open": {
              "ref": "local.menuOpen"
            }
          }
        },
        "title": {
          "componentRef": "title_header",
          "props": {
            "title": "Início"
          }
        },
        "main": [
          {
            "componentRef": "ref_client_home_intro",
            "props": {
              "heading": "Encontre profissionais perto de você"
            }
          },
          {
            "componentRef": "ref_client_home_filters",
            "props": {
              "draft": {
                "ref": "local.draft"
              },
              "area": {
                "ref": "local.area"
              },
              "legalAreas": {
                "ref": "client_home_filters.legalAreas"
              }
            }
          },
          {
            "componentRef": "ref_client_home_results",
            "props": {
              "professionals": {
                "ref": "data.professionals"
              },
              "filter": {
                "ref": "local.filter"
              },
              "selected": {
                "ref": "local.selected"
              }
            },
            "slots": {
              "map": {
                "componentRef": "ref_location_map",
                "props": {
                  "point": {
                    "ref": "data.location"
                  },
                  "markers": {
                    "ref": "data.markers"
                  },
                  "selectedId": {
                    "ref": "local.selected"
                  },
                  "radiusKm": {
                    "ref": "local.filter.radius"
                  }
                }
              },
              "remote": {
                "componentRef": "ref_remote_status",
                "props": {
                  "loading": {
                    "ref": "local.loading"
                  },
                  "error": {
                    "ref": "local.error"
                  },
                  "reload": "retry-search"
                }
              },
              "profiles": {
                "componentRef": "ref_professional_card",
                "repeat": {
                  "ref": "data.professionals"
                },
                "props": {
                  "person": {
                    "ref": "item"
                  },
                  "selected": {
                    "ref": "item.id equals local.selected"
                  },
                  "destinationRef": "ref_cliente_profissional"
                }
              }
            }
          }
        ]
      }
    },
    "states": {
      "modelRef": "client_home",
      "source": "frontend conditions"
    },
    "navigation": {
      "catalogRef": "client_home_destinations",
      "missingDestinationBehavior": "show destination label and route; pending implementation, no blank screen"
    },
    "interactions": {
      "controllerRef": "html_client_home_controller",
      "mapControllerRef": "html_location_map_controller",
      "menuControllerRef": "html_menu_controller"
    },
    "data": {
      "filterRef": "client_home_filters",
      "localInitial": {
        "draft": {
          "radius": 10,
          "areas": [],
          "type": "Todos",
          "online": false
        },
        "filter": {
          "radius": 10,
          "areas": [],
          "type": "Todos",
          "online": false
        },
        "area": "",
        "selected": "unset",
        "menuOpen": false,
        "loading": true,
        "error": ""
      },
      "entityRef": "professional"
    },
    "mocks": {
      "location": {
        "lat": -23.55,
        "lon": -46.63,
        "simulated": true
      },
      "professionals": [
        {
          "id": "demo-1",
          "name": "Profissional simulado A",
          "online": true,
          "areas": [
            "Cível",
            "Família"
          ],
          "types": [
            "Consultoria",
            "Contato prioritário"
          ],
          "distanceKm": 4.0,
          "oab": "DEMO",
          "mapPoint": {
            "lat": -23.524,
            "lon": -46.657,
            "simulated": true
          }
        },
        {
          "id": "demo-2",
          "name": "Profissional simulado B",
          "online": false,
          "areas": [
            "Trabalhista"
          ],
          "types": [
            "Consultoria"
          ],
          "distanceKm": 5.9,
          "oab": "DEMO",
          "mapPoint": {
            "lat": -23.586,
            "lon": -46.588,
            "simulated": true
          }
        },
        {
          "id": "demo-3",
          "name": "Profissional simulado C",
          "online": true,
          "areas": [
            "Consumidor"
          ],
          "types": [
            "Contato prioritário"
          ],
          "distanceKm": 13.4,
          "oab": "DEMO",
          "mapPoint": {
            "lat": -23.477,
            "lon": -46.735,
            "simulated": true
          }
        }
      ],
      "source": "telas_v3 fixtures.js; distances calculated from coordinates; OAB DEMO added solely for display, no real identity",
      "context": {
        "roles": [
          "Cliente"
        ],
        "studentAccess": false,
        "userName": "Cliente simulado"
      },
      "scenarios": [
        {
          "id": "loading",
          "stateRef": "loading"
        },
        {
          "id": "error",
          "stateRef": "error"
        },
        {
          "id": "populated",
          "stateRef": "populated"
        },
        {
          "id": "empty",
          "stateRef": "empty"
        }
      ],
      "mapNetworkFailure": "simulate only actual map error condition",
      "noRealAPI": true
    }
  }
}
```

### 04.4 Comportamento JavaScript

O controlador seguinte é uma implementação de referência em JavaScript puro. A integração DOM do visualizador deve associar os `data-action`, slots e bindings declarados; o contrato `view` descreve essa fronteira interna ao HTML. Não é um adaptador de tecnologia. O documento contém os módulos de lógica, não um motor executável completo; a composição DOM e a exportação precisam ser implementadas/validadas no visualizador. As fixtures reproduzem estados de carregamento, erro, preenchimento e vazio; não representam o algoritmo real de busca do servidor.

### html_script / html_client_home_controller

```json
{
  "kind": "html_script",
  "id": "html_client_home_controller",
  "status": "draft",
  "source": null,
  "payload": {
    "javascript": "export function createHomeController({view, fixtures, initialFilter, maxRadius=4178}) {\n const reset=()=>structuredClone(initialFilter);\n const s={draft:reset(),filter:reset(),area:'',selected:undefined,loading:true,error:'',professionals:undefined,location:fixtures.location};\n const fmt=n=>n.toLocaleString('pt-BR');\n const fromSlider=p=>p<=500?Math.round(p/25):Math.round(20+(p-500)*(maxRadius-20)/500);\n const toSlider=r=>r<=20?r*25:Math.round(500+(r-20)*500/(maxRadius-20));\n let seq=0;\n const render=()=>view.update({...s,slider:toSlider(s.draft.radius),radiusLabel:fmt(s.draft.radius),count:s.professionals?.length??'–',emptyMessage:'Nenhum profissional encontrado. '+(s.filter.radius<maxRadius?'Experimente ampliar o raio.':'Revise os filtros.'),markers:(s.professionals??[]).filter(p=>p.mapPoint).map(p=>({id:p.id,label:(p.displayName||p.name)+(p.city?' · '+p.city+'/'+p.uf:'')+(p.mapPoint.simulated?' (simulado)':''),...p.mapPoint}))});\n async function load(scenario='normal'){\n  const token=++seq; s.loading=true;s.error='';s.professionals=undefined;render();\n  if(scenario==='loading')return;\n  await Promise.resolve();\n  if(token!==seq)return;\n  if(scenario==='error'){s.error='Não foi possível carregar os dados.';s.loading=false;render();return;}\n  const f=s.filter;\n  s.professionals=(scenario==='empty'?[]:fixtures.professionals.filter(p=>p.distanceKm<=f.radius&&(!f.online||p.online)&&(f.type==='Todos'||p.types.includes(f.type))&&(!f.areas.length||f.areas.some(a=>p.areas.includes(a))))).slice().sort((a,b)=>a.distanceKm-b.distanceKm);\n  s.loading=false;render();\n }\n function radius(value){s.draft={...s.draft,radius:value};s.filter={...s.filter,radius:value};return load();}\n function action(name,value){\n  switch(name){\n   case 'choose-type':s.draft.type=value;break;\n   case 'choose-area':s.area=value;break;\n   case 'add-area':if(s.area&&!s.draft.areas.includes(s.area)){s.draft.areas.push(s.area);s.area='';}break;\n   case 'remove-area':s.draft.areas=s.draft.areas.filter(x=>x!==value);break;\n   case 'online':s.draft.online=Boolean(value);break;\n   case 'radius-slider':return radius(fromSlider(Number(value)));\n   case 'radius-exact':return radius(Math.min(maxRadius,Math.max(0,Number(String(value).replace(/\\\\D/g,''))||0)));\n   case 'apply':s.filter=structuredClone(s.draft);return load();\n   case 'clear':s.draft=reset();s.filter=reset();s.area='';return load();\n   case 'retry-search':return load();\n   case 'select-professional':case 'select-marker':s.selected=value;break;\n   case 'open-profile':return view.navigate('/cliente/profissional?id='+encodeURIComponent(value),'Perfil do profissional');\n   default:throw new Error('Ação não reconhecida: '+name);\n  }render();\n }\n return {action,load,inspect:()=>structuredClone(s)};\n}",
    "exports": [
      "createHomeController"
    ],
    "viewContract": {
      "update": "Atualiza controles, estado remoto, lista, marcadores e contador; mantém layout e foco quando possível. Para cards: nome, iniciais, OAB, áreas, distância pt-BR, ONLINE/OFFLINE, aria-current.",
      "navigate": "Resolver rota pelo catálogo; se destino HTML pendente, mostrar nome e rota."
    },
    "scope": "client_home",
    "status": "proposed_not_executed"
  }
}
```

### html_script / html_location_map_controller

```json
{
  "kind": "html_script",
  "id": "html_location_map_controller",
  "status": "draft",
  "source": null,
  "payload": {
    "javascript": "export function createLocationMap({L,element,onSelect,onError,onReady}){\n let map=L.map(element).setView([-10.9472,-37.0731],11),layers=[],markers=new Map();\n const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors',maxZoom:19}).addTo(map);\n tiles.on('tileerror',onError);\n const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(()=>map.invalidateSize()):null;observer?.observe(element);\n function update({point,markers:points=[],selectedId,radiusKm}){\n  layers.forEach(l=>l.remove());layers=[];markers.clear();\n  if(point){layers.push(L.marker([point.lat,point.lon]).addTo(map));if(radiusKm)layers.push(L.circle([point.lat,point.lon],{radius:radiusKm*1000}).addTo(map));}\n  points.forEach(p=>{const m=L.marker([p.lat,p.lon]).addTo(map);const label=document.createElement('span');label.textContent=p.label??'';m.bindPopup(label);m.on('click',()=>onSelect(p.id));layers.push(m);markers.set(p.id,m);});\n  const center=point?[point.lat,point.lon]:points.length?[points[0].lat,points[0].lon]:[-10.9472,-37.0731];\n  if(point&&radiusKm)map.fitBounds(layers[1].getBounds(),{padding:[20,20],maxZoom:14});else if(points.length)map.fitBounds([center,...points.map(p=>[p.lat,p.lon])],{padding:[20,20],maxZoom:14});else map.setView(center,14);\n  select(selectedId);map.invalidateSize();\n }\n function select(id){for(const [key,m] of markers)key===id?m.openPopup():m.closePopup();}\n function dispose(){observer?.disconnect();tiles.off('tileerror',onError);map.remove();}\n onReady?.();return {update,select,dispose};\n}",
    "integration": "Carregar Leaflet pela biblioteca HTML; em falha, exibir mensagem e recriar mapa no retry. Exibir avisos de ponto simulado e mapa de referência conforme props. Atualizar mapa apenas ao mudar ponto/marcadores/raio; seleção chama select.",
    "limitations": "Reconstrução proposta; recria camadas em update e não reproduz otimização incremental do frontend."
  }
}
```

### html_script / html_menu_controller

```json
{
  "kind": "html_script",
  "id": "html_menu_controller",
  "status": "draft",
  "source": null,
  "payload": {
    "javascript": "export function createMenuController({view,context,menuGroups,destinations}){\n const s={open:false,pending:null,error:''};\n const allowed=()=>['Cliente','Advogado','Estudante'].filter(r=>r==='Estudante'?context.studentAccess:context.roles.includes(r));\n function update(){view.update({...s,groups:allowed().map(r=>({area:r,links:menuGroups[r],appendSettings:r==='Cliente'})),settingsOutside:!context.roles.includes('Cliente'),support:true});}\n function action(name,value){switch(name){\n case 'toggle-menu':s.open=!s.open;break;\n case 'close-menu':s.open=false;s.pending=null;s.error='';break;\n case 'request-logout':s.pending=Boolean(value);break;\n case 'cancel-logout':s.pending=null;break;\n case 'confirm-logout':s.open=false;s.pending=null;view.navigate('/entrar','Login (saída simulada)');break;\n case 'navigate':{const d=destinations.find(x=>x.ref===value);if(!d)throw new Error('Destino sem registro');s.open=false;view.navigate(d.route,d.name);break;}\n default:throw new Error('Ação de menu não reconhecida');\n }update();}\n return {action,update,escape:()=>action('close-menu')};\n}",
    "integration": "Use grupos do catálogo, Configurações conforme fonte observada, Suporte, Sair e Sair de todos os dispositivos. Confirmar saída e Voltar são ações locais; nenhuma sessão real é alterada. Menu observado precisa conciliação com decisões aprovadas."
  }
}
```

## 05. Next.js — implementação própria

### 05.1 Especificação e bibliotecas

A seção contém código-fonte observado, não instruções de conversão. `main.tsx` preserva o código completo da Home, incluindo estilos locais e condições. Os componentes compartilhados têm seus próprios registros. O agrupamento proposto é documental; não afirma que todos os componentes locais do HTML já são componentes React separados.

### technology / nextjs

```json
{
  "kind": "technology",
  "id": "nextjs",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/package%2Ejson.json",
    "sha256Content": "60e4c4226eeaf5ab9c33d816a94d014c13bc9d390d6c720b25c3516c5d2a837a"
  },
  "payload": {
    "dependencies": {
      "axios": "1.x",
      "next": "16.x",
      "react": "19.x",
      "react-dom": "19.x",
      "styled-components": "6.x"
    },
    "typescript": "5.x",
    "leaflet": {
      "version": "1.9.4",
      "loading": "script e CSS CDN em LocationMap.tsx",
      "tiles": "OpenStreetMap",
      "notNpmDependency": true
    },
    "routing": "Next.js App Router",
    "state": "useState, useMemo, useCallback, useEffect, Context",
    "api": "axios via services/api and gateways",
    "versionNote": "faixas declaradas no package.json; não versões resolvidas"
  }
}
```

### 05.2 Componentes compartilhados, estilos e contratos Next.js

### nextjs_component / brand

```json
{
  "kind": "nextjs_component",
  "id": "brand",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/components/Headers/Brand.tsx.json",
    "sha256Content": "e5ac7989165d7560ca37e830ec915c9a5ab66f0ed5a778b66eadf0eaa72f80fd"
  },
  "payload": {
    "path": "src/app/components/Headers/Brand.tsx",
    "sourceCode": "'use client';\nimport styled from 'styled-components';\nconst BrandRow = styled.span`display:inline-flex;align-items:center;gap:9px;min-width:0;`;\nconst Symbol = styled.img`width:28px;height:28px;flex-shrink:0;object-fit:contain;`;\nconst Name = styled.span`display:inline-flex;align-items:center;gap:2px;flex-wrap:wrap;font-weight:800;font-size:16px;color:#fff;`;\nconst Plus = styled.span`display:inline-block;transform:matrix(0.961262,-0.275637,0.275637,0.961262,0,-4);color:#d9b65b;font-size:10px;font-weight:800;`;\nexport default function Brand(){return <BrandRow><Symbol src=\"/assets/asset_00.svg\" alt=\"\"/><Name>AdvogadoJá<Plus>Plus</Plus></Name></BrandRow>;}\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_component / header

```json
{
  "kind": "nextjs_component",
  "id": "header",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/components/Headers/CommercialHeader.tsx.json",
    "sha256Content": "5c9a7872fda3285a5055792661f7980f7805a313b7299dc2cce465e70ad0e827"
  },
  "payload": {
    "path": "src/app/components/Headers/CommercialHeader.tsx",
    "sourceCode": "'use client';\nimport styled from 'styled-components';\nimport Link from 'next/link';\nimport Brand from './Brand';\nconst Header=styled.header`background:var(--navy);color:var(--surface);min-height:var(--header-height);display:flex;align-items:center;padding:8px var(--header-pad-x);gap:12px;`;\nconst IconButton=styled.button`display:grid;place-items:center;flex:none;width:40px;height:40px;border:0;border-radius:10px;background:#ffffff12;color:var(--surface);font-size:21px;`;\nconst Identity=styled.div`display:grid;gap:1px;min-width:0;line-height:1.1;font-size:11px;font-weight:700;`;\nconst Notification=styled(Link)`display:grid;place-items:center;flex:none;width:40px;height:40px;margin-left:auto;border-radius:10px;background:#ffffff12;`;\nexport default function CommercialHeader({area,open,onMenu}:{area:string;open:boolean;onMenu:()=>void}){return <Header><IconButton aria-label=\"Menu\" aria-expanded={open} onClick={onMenu}>☰</IconButton><Identity><Brand/><span>{area}</span></Identity><Notification href=\"/conta/notificacoes\" aria-label=\"Notificações\"><img width=\"24\" height=\"24\" src=\"/assets/asset_15.svg\" alt=\"\"/></Notification></Header>}\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_component / menu_drawer

```json
{
  "kind": "nextjs_component",
  "id": "menu_drawer",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/components/navigation/CommercialMenu.tsx.json",
    "sha256Content": "e7459eeb91f1c9492156681f8c15849c6495f17cd6f36823fe8adf7b90576357"
  },
  "payload": {
    "path": "src/app/components/navigation/CommercialMenu.tsx",
    "sourceCode": "'use client';\nimport {useState} from 'react';\nimport Link from 'next/link';\nimport {usePathname} from 'next/navigation';\nimport styled from 'styled-components';\nimport {useRegistrationDraft} from '../../store/RegistrationDraft';\nimport {logout,logoutAll} from '../../services/gateways';\n\nexport type Area='Cliente'|'Advogado'|'Estudante';\nexport const areaHome:Record<Area,string>={Cliente:'/cliente',Advogado:'/advogado',Estudante:'/estudante'};\nconst links:Record<Area,[string,string][]>={Cliente:[['Início','/cliente'],['Localização','/cliente/localizacao'],['Minhas solicitações','/cliente/solicitacoes'],['Contatos liberados','/cliente/contatos'],['Meu perfil','/conta/perfil'],['Planos','/planos']],Advogado:[['Início','/advogado'],['Atendimentos','/advogado/atendimentos'],['Meu perfil','/conta/perfil'],['Dados profissionais','/advogado/dados-profissionais'],['Disponibilidade','/advogado/disponibilidade'],['Planos','/planos'],['IA Jurídica','/advogado/ia'],['Escritório','/escritorio']],Estudante:[['Início Estudante','/estudante'],['Catálogo','/estudante/catalogo'],['Meus cursos','/estudante/meus-cursos'],['Minha assinatura','/planos'],['Dados acadêmicos','/estudante/dados-academicos']]} ;\n\nconst Layer=styled.div`position:fixed;inset:0;z-index:100;display:flex;`;\nconst Backdrop=styled.button`position:absolute;inset:0;width:100%;height:100%;border:0;background:#07101e99;cursor:default;`;\nconst Panel=styled.aside`position:relative;z-index:1;display:flex;flex-direction:column;width:300px;max-width:88vw;height:100%;min-height:0;background:var(--drawer);color:#fff;box-shadow:8px 0 24px #10233f30;`;\nconst Account=styled.div`display:flex;align-items:center;gap:12px;padding:26px 18px 17px;`;\nconst Initials=styled.span`display:grid;place-items:center;flex:none;width:52px;height:52px;border-radius:50%;background:#dbeafe;color:#1e3a8a;font-size:18px;font-weight:800;`;\nconst AccountText=styled.div`display:grid;gap:4px;min-width:0;strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}small{color:#bfd4f4;font-size:10px;font-weight:700;text-transform:uppercase}`;\nconst Navigation=styled.nav`flex:1;min-height:0;overflow:auto;padding:12px;`;\nconst Group=styled.p`padding:12px 8px 7px;color:#b8c8e8;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.03em;`;\nconst MenuLink=styled(Link)`display:flex;align-items:center;min-height:48px;padding:10px;border-radius:9px;color:#fff;text-decoration:none;font-size:13px;font-weight:600;&:hover,&[aria-current='page']{background:#ffffff1c}&[aria-current='page']{font-weight:800}`;\nconst Footer=styled.div`display:grid;gap:10px;flex:none;padding:12px;border-top:1px solid #ffffff20;background:#00000019;`;\nconst Exit=styled.button`padding:8px;border:0;background:none;color:#fff;text-align:left;font-size:13px;font-weight:800;`;\nconst ExitAll=styled.button`min-height:38px;padding:8px;border:0;border-radius:30px;background:#ffffff19;color:#fff;font-size:13px;font-weight:800;`;\nconst Confirm=styled.div`display:grid;gap:8px;padding:10px;border-radius:10px;background:#243258;font-size:13px;button{min-height:36px;border:1px solid #ffffff55;border-radius:8px;background:#ffffff19;color:#fff;font-weight:700}`;\n\nexport default function CommercialMenu({area,roles,studentAccess,userName,onClose}:{area:Area;roles:readonly string[];studentAccess:boolean;userName:string;onClose:()=>void}){\n  const [error,setError]=useState('');\n  const [pending,setPending]=useState<boolean|null>(null);\n  const {clear}=useRegistrationDraft();\n  const pathname=usePathname();\n  const initials=userName.trim().split(/\\s+/).slice(0,2).map(part=>part[0]?.toUpperCase()).join('')||'AJ';\n  async function leave(all:boolean){try{await(all?logoutAll():logout());clear();window.dispatchEvent(new Event('aj-session-changed'));window.location.assign('/entrar')}catch{setError('Não foi possível sair.');setPending(null)}}\n  return <Layer>\n    <Backdrop aria-label=\"Fechar menu\" onClick={onClose}/>\n    <Panel aria-label=\"Menu lateral\">\n      <Account><Initials aria-hidden=\"true\">{initials}</Initials><AccountText><strong>{userName||'Minha conta'}</strong><small>Área {area}</small></AccountText></Account>\n      <Navigation aria-label=\"Menu principal\">\n        {(['Cliente','Advogado','Estudante'] as const).filter(r=>r==='Estudante'?studentAccess:roles.includes(r)).map(r=><div key={r}>\n          <Group>Área {r}</Group>\n          {links[r].map(([label,href])=><MenuLink key={`${r}-${href}`} href={href} aria-current={pathname===href?'page':undefined} onClick={onClose}>{label}</MenuLink>)}\n          {r==='Cliente'&&<MenuLink href=\"/conta/configuracoes\" aria-current={pathname==='/conta/configuracoes'?'page':undefined} onClick={onClose}>Configurações</MenuLink>}\n        </div>)}\n        {!roles.includes('Cliente')&&<MenuLink href=\"/conta/configuracoes\" aria-current={pathname==='/conta/configuracoes'?'page':undefined} onClick={onClose}>Configurações</MenuLink>}\n        <MenuLink href=\"/conta/suporte\" aria-current={pathname==='/conta/suporte'?'page':undefined} onClick={onClose}>Suporte</MenuLink>\n      </Navigation>\n      <Footer>\n        {pending===null?<><Exit onClick={()=>setPending(false)}>Sair</Exit><ExitAll onClick={()=>setPending(true)}>Sair de todos os dispositivos</ExitAll></>:<Confirm role=\"group\" aria-label=\"Confirmar saída\"><p>{pending?'Encerrar todas as sessões?':'Encerrar a sessão atual?'}</p><button onClick={()=>void leave(pending)}>Confirmar saída</button><button onClick={()=>setPending(null)}>Voltar</button></Confirm>}\n        {error&&<p role=\"alert\">{error}</p>}\n      </Footer>\n    </Panel>\n  </Layer>;\n}\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_component / layout_base

```json
{
  "kind": "nextjs_component",
  "id": "layout_base",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/components/layouts/CommercialShell.tsx.json",
    "sha256Content": "b13d651f3fc63540408ed0658f44a46bf8a43e2aa357bbfb94c039fee6c6b7f4"
  },
  "payload": {
    "path": "src/app/components/layouts/CommercialShell.tsx",
    "sourceCode": "'use client';\nimport {useContext,useEffect,useState,type ReactNode} from 'react';\nimport Context from '../../store/Context';\nimport {Card,Frame} from '../../styles/forms';\nimport PublicPage,{EntryIntro} from '../PublicPage';\nimport Link from 'next/link';\nimport CommercialHeader from '../Headers/CommercialHeader';\nimport CommercialMenu,{type Area} from '../navigation/CommercialMenu';\nconst areas:Area[]=['Cliente','Advogado','Estudante'];\nexport default function CommercialShell({children,area}:{children:ReactNode;area?:Area}){const session=useContext(Context);const roles=session.user?.roles||[];const studentAccess=session.user?.studentAccess===true;const available=areas.filter(r=>r==='Estudante'?studentAccess:roles.includes(r));const [last,setLast]=useState<Area>();const [open,setOpen]=useState(false);useEffect(()=>{const value=sessionStorage.getItem('aj-active-area');if(areas.includes(value as Area)&&(value==='Estudante'?studentAccess:roles.includes(value!)))setLast(value as Area)},[roles,studentAccess]);useEffect(()=>{if(area&&available.includes(area))sessionStorage.setItem('aj-active-area',area)},[area,available]);useEffect(()=>{if(!open)return;const close=(event:KeyboardEvent)=>{if(event.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[open]);const current=area??(last&&available.includes(last)?last:available[0]);if(!current||!available.includes(current))return <PublicPage layoutB compactHeader title=\"Acesso à conta\"><EntryIntro><h2>Área indisponível</h2><p>Não encontramos uma área liberada para sua conta.</p></EntryIntro><Card role=\"alert\"><Link href=\"/entrar\">Voltar ao login</Link></Card></PublicPage>;return <Frame><CommercialHeader area={current} open={open} onMenu={()=>setOpen(v=>!v)}/>{open&&<CommercialMenu area={current} roles={roles} studentAccess={studentAccess} userName={session.user?.name||''} onClose={()=>setOpen(false)}/>} {children}</Frame>}\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_component / ref_main_container

```json
{
  "kind": "nextjs_component",
  "id": "ref_main_container",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/components/layouts/MainContainer.tsx.json",
    "sha256Content": "24b184d1b5b2d586661959f8b2a2ca7bbda2048993e134aba7c36fe5e6330e81"
  },
  "payload": {
    "path": "src/app/components/layouts/MainContainer.tsx",
    "sourceCode": "'use client';\nimport type {ReactNode,CSSProperties} from 'react';\nimport {Content,Title} from '../../styles/forms';\nimport {EntryContent} from '../../styles/layouts';\nimport {PostHomeContent} from '../../styles/post-home';\nexport type MainVariant='form'|'detail'|'list'|'dashboard'|'confirmation'|'reading'|'welcome'|'splash';\nexport type MainAppearance='standard'|'entry';\nconst widths:Record<MainVariant,string>={form:'640px',detail:'800px',list:'960px',dashboard:'1120px',confirmation:'640px',reading:'800px',welcome:'1120px',splash:'640px'};\nexport default function MainContainer({title,variant='form',appearance='standard',postHome=false,children}:{title:string;variant?:MainVariant;appearance?:MainAppearance;postHome?:boolean;children:ReactNode}){const Main=appearance==='entry'?EntryContent:postHome?PostHomeContent:Content;return <><Title>{title}</Title><Main style={{'--main-width':widths[variant]} as CSSProperties}>{children}</Main></>}\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_component / ref_location_map

```json
{
  "kind": "nextjs_component",
  "id": "ref_location_map",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/components/LocationMap.tsx.json",
    "sha256Content": "32680d4aecac56462a93dd5165157e131e0c06deb0ecfeb9dde9c2d5b7a0f465"
  },
  "payload": {
    "path": "src/app/components/LocationMap.tsx",
    "sourceCode": "'use client';\nimport {useEffect,useRef,useState} from 'react';\nexport type MapPoint={lat:number;lon:number;id?:string;label?:string;simulated?:boolean};\ntype Leaflet={map:(el:HTMLElement)=>any;tileLayer:(url:string,options:object)=>any;marker:(point:number[])=>any;circle?:(point:number[],options:object)=>any};\nconst EMPTY_MARKERS:MapPoint[]=[];\nlet loading:Promise<Leaflet>|undefined;\nfunction loadLeaflet():Promise<Leaflet>{\n if(loading)return loading;\n const browser=window as unknown as {L?:Leaflet};\n const css=new Promise<void>((resolve,reject)=>{\n  let link=document.getElementById('aj-leaflet-css') as HTMLLinkElement|null;\n  if(link?.dataset.loaded==='true'){resolve();return}\n  const fresh=!link;\n  if(!link){link=document.createElement('link');link.id='aj-leaflet-css';link.rel='stylesheet';link.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'}\n  const target=link;\n  target.addEventListener('load',()=>{target.dataset.loaded='true';resolve()},{once:true});\n  target.addEventListener('error',()=>{target.remove();reject(new Error('Estilo do mapa indisponível'))},{once:true});\n  if(fresh)document.head.append(target);\n });\n const js=browser.L?Promise.resolve(browser.L):new Promise<Leaflet>((resolve,reject)=>{\n  let script=document.getElementById('aj-leaflet-js') as HTMLScriptElement|null;\n  if(script)script.remove();\n  script=document.createElement('script');script.id='aj-leaflet-js';script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';\n  script.onload=()=>browser.L?resolve(browser.L):reject(new Error('Leaflet indisponível'));\n  script.onerror=()=>{script?.remove();reject(new Error('Mapa indisponível'))};\n  document.head.append(script);\n });\n loading=Promise.all([css,js]).then(([,L])=>L).catch(error=>{loading=undefined;throw error});\n return loading;\n}\nexport default function LocationMap({point,markers=EMPTY_MARKERS,selectedId,onSelect,radiusKm}:{point?:MapPoint|null;markers?:MapPoint[];selectedId?:string;onSelect?:(id:string)=>void;radiusKm?:number}){\n const element=useRef<HTMLDivElement>(null),map=useRef<any>(null),leaflet=useRef<Leaflet|null>(null),tile=useRef<any>(null);\n const pointLayer=useRef<any>(null),radiusLayer=useRef<any>(null),markerLayers=useRef(new Map<string,{layer:any;lat:number;lon:number;label?:string}>()),onSelectRef=useRef(onSelect);\n const [error,setError]=useState(false),[retry,setRetry]=useState(0),[ready,setReady]=useState(false);\n onSelectRef.current=onSelect;\n useEffect(()=>{\n  let active=true;let observer:ResizeObserver|undefined;let resize:(()=>void)|undefined;setError(false);setReady(false);\n  loadLeaflet().then(L=>{\n   if(!active||!element.current)return;\n   leaflet.current=L;\n   const instance=L.map(element.current).setView([-10.9472,-37.0731],11);map.current=instance;\n   const layer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors',maxZoom:19});\n   layer.on('tileerror',()=>{if(active)setError(true)});layer.addTo(instance);tile.current=layer;\n   if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(()=>instance.invalidateSize());observer.observe(element.current)}\n   else{resize=()=>instance.invalidateSize();window.addEventListener('resize',resize)}\n   requestAnimationFrame(()=>{if(active)instance.invalidateSize()});setReady(true);\n  }).catch(()=>{if(active)setError(true)});\n  return()=>{active=false;observer?.disconnect();if(resize)window.removeEventListener('resize',resize);tile.current?.off('tileerror');markerLayers.current.clear();pointLayer.current=null;radiusLayer.current=null;map.current?.remove();map.current=null;leaflet.current=null;tile.current=null};\n },[retry]);\n useEffect(()=>{\n  const instance=map.current,L=leaflet.current;if(!ready||!instance||!L)return;\n  pointLayer.current?.remove();radiusLayer.current?.remove();pointLayer.current=null;radiusLayer.current=null;\n  if(point){pointLayer.current=L.marker([point.lat,point.lon]).addTo(instance);if(radiusKm&&L.circle)radiusLayer.current=L.circle([point.lat,point.lon],{radius:radiusKm*1000}).addTo(instance)}\n  const current=new Set<string>();\n  markers.forEach((item,index)=>{\n   const key=item.id||'point:'+index;current.add(key);const existing=markerLayers.current.get(key);\n   if(existing){if(existing.lat!==item.lat||existing.lon!==item.lon)existing.layer.setLatLng([item.lat,item.lon]);if(existing.label!==item.label&&item.label){const content=document.createElement('span');content.textContent=item.label;existing.layer.bindPopup(content)}markerLayers.current.set(key,{layer:existing.layer,lat:item.lat,lon:item.lon,label:item.label})}\n   else{const layer=L.marker([item.lat,item.lon]).addTo(instance);if(item.label){const content=document.createElement('span');content.textContent=item.label;layer.bindPopup(content)}if(item.id)layer.on('click',()=>onSelectRef.current?.(item.id!));markerLayers.current.set(key,{layer,lat:item.lat,lon:item.lon,label:item.label})}\n  });\n  for(const [key,value] of markerLayers.current)if(!current.has(key)){value.layer.off('click');value.layer.remove();markerLayers.current.delete(key)}\n  const center=point?[point.lat,point.lon]:markers.length?[markers[0].lat,markers[0].lon]:[-10.9472,-37.0731];\n  if(radiusLayer.current)instance.fitBounds(radiusLayer.current.getBounds(),{padding:[20,20],maxZoom:14});\n  else if(markers.length)instance.fitBounds([center,...markers.map(item=>[item.lat,item.lon])],{padding:[20,20],maxZoom:14});\n  else instance.setView(center,14);\n  instance.invalidateSize();\n },[ready,point?.lat,point?.lon,markers,radiusKm]);\n useEffect(()=>{if(!ready)return;for(const [id,value] of markerLayers.current){if(id===selectedId)value.layer.openPopup?.();else value.layer.closePopup?.()}},[ready,selectedId,markers]);\n return <><div ref={element} aria-label=\"Mapa de localização\" style={{height:'var(--map-height)',width:'100%',borderRadius:'var(--radius-card)',overflow:'hidden'}}/>{error&&<p role=\"status\">Mapa indisponível. Você pode continuar sem a visualização. <button type=\"button\" onClick={()=>setRetry(value=>value+1)}>Tentar novamente</button></p>}{point?.simulated&&<small>Coordenada simulada para homologação; não representa uma localização verificada.</small>}{!point&&!markers.length&&<small>Mapa de referência, não representa sua localização.</small>}</>;\n}\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_component / ref_remote_status

```json
{
  "kind": "nextjs_component",
  "id": "ref_remote_status",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/components/RemoteStatus.tsx.json",
    "sha256Content": "4caf9d10a7aa8ccb70f24a1023cb78a9fe274bd834f5e64dfa578c538decd1f5"
  },
  "payload": {
    "path": "src/app/components/RemoteStatus.tsx",
    "sourceCode": "'use client';import {Notice,Secondary} from '../styles/forms';import Loading from './Loading';\nexport default function RemoteStatus({loading,error,reload}:{loading:boolean;error:string;reload:()=>void}){return loading?<Loading/>:error?<><Notice role=\"alert\">{error}</Notice><Secondary onClick={reload}>Tentar novamente</Secondary></>:null;}\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_component / ref_loading

```json
{
  "kind": "nextjs_component",
  "id": "ref_loading",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/components/Loading.tsx.json",
    "sha256Content": "8abcf04c775ded24f8f8977de8f14176b3a3356064ec583f63e2b353f2f03fcf"
  },
  "payload": {
    "path": "src/app/components/Loading.tsx",
    "sourceCode": "export default function Loading({label='Carregando...'}:{label?:string}){return <p role=\"status\" aria-live=\"polite\">{label}</p>}\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_source / ref_remote_hook

```json
{
  "kind": "nextjs_source",
  "id": "ref_remote_hook",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/hooks/useRemoteData.ts.json",
    "sha256Content": "257614e4e467b97cd1d1f7145858b55e8ed8b11392ec1a7803ed6352b3e22a30"
  },
  "payload": {
    "path": "src/app/hooks/useRemoteData.ts",
    "sourceCode": "'use client';\nimport {useEffect,useState,useCallback} from 'react';\nexport function useRemoteData<T>(load:()=>Promise<T>){\n const [data,setData]=useState<T>();const [error,setError]=useState('');const [loading,setLoading]=useState(true);const [revision,setRevision]=useState(0);\n const reload=useCallback(()=>setRevision(n=>n+1),[]);\n useEffect(()=>{let active=true;setLoading(true);setError('');setData(undefined);Promise.resolve().then(load).then(v=>{if(active)setData(v);},()=>{if(active)setError('Não foi possível carregar os dados.');}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[load,revision]);\n return {data,setData,error,loading,reload};\n}\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_source / ref_forms_styles

```json
{
  "kind": "nextjs_source",
  "id": "ref_forms_styles",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/styles/forms.ts.json",
    "sha256Content": "8eb462e286b1fc708f136eb8c5d1b39a6cc411936c298378a6828d136ceaa761"
  },
  "payload": {
    "path": "src/app/styles/forms.ts",
    "sourceCode": "'use client';\nimport styled from 'styled-components';\nexport const Frame=styled.div`min-height:100dvh;display:flex;flex-direction:column;`;\nexport const Title=styled.h1`width:100%;min-height:40px;display:flex;align-items:center;flex-shrink:0;padding:9px 18px;font-size:var(--title-size);font-weight:700;line-height:19px;text-align:start;overflow-wrap:anywhere;color:var(--navy);background:var(--surface);border-bottom:1px solid #dbe3ee;`;\nexport const Content=styled.main`width:100%;max-width:var(--main-width,640px);margin:0 auto;padding:var(--main-y) var(--main-x);display:grid;grid-template-columns:minmax(0,1fr);gap:var(--section-gap);min-width:0;overflow-wrap:anywhere;`;\nexport const Card=styled.section`background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-card);padding:var(--card-padding);display:grid;grid-template-columns:minmax(0,1fr);gap:var(--element-gap);min-width:0;`;\nexport const Form=styled.form`display:grid;grid-template-columns:minmax(0,1fr);min-width:0;gap:14px;`;\nexport const Field=styled.label`display:grid;grid-template-columns:minmax(0,1fr);min-width:0;gap:6px;font-size:14px;`;\nexport const Input=styled.input`width:100%;min-height:var(--control-height);border:1px solid var(--input-border);border-radius:var(--radius-control);padding:10px 12px;background:var(--surface);color:var(--navy);`;\nexport const Select=styled.select`width:100%;min-height:var(--control-height);border:1px solid var(--input-border);border-radius:var(--radius-control);padding:10px;background:var(--surface);`;\nexport const Button=styled.button`min-height:var(--control-height);padding:12px 16px;border-radius:var(--radius-control);border:1px solid var(--navy);background:var(--navy);color:var(--surface);font-weight:700;`;\nexport const Secondary=styled(Button)`background:var(--surface);color:var(--navy);`;\nexport const Notice=styled.p`color:var(--danger);font-size:14px;line-height:1.5;`;\nexport const LinkButton=styled.button`background:none;border:0;color:var(--navy);text-decoration:underline;padding:8px;`;\nexport const Row=styled.div`display:flex;gap:8px;align-items:center;flex-wrap:wrap;`;\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_source / ref_global_styles

```json
{
  "kind": "nextjs_source",
  "id": "ref_global_styles",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/styles/global.ts.json",
    "sha256Content": "4e8981eff5b6eb6ac4b40f4923b6315174ffc258472bc103b4e846e0d68bc7c3"
  },
  "payload": {
    "path": "src/app/styles/global.ts",
    "sourceCode": "import {createGlobalStyle} from 'styled-components';\nimport {theme} from './theme';\nexport const GlobalStyle=createGlobalStyle`\n:root{\n --navy:${theme.colors.navy};--gold:${theme.colors.gold};--background:${theme.colors.background};--drawer:${theme.colors.drawer};--surface:${theme.colors.white};--font-family:${theme.font};\n --border:#dbe2eb;--input-border:#cbd5e1;--muted:#667085;--danger:#9d2525;--focus:#397ec8;--drawer-divider:#ffffff24;\n --radius-card:12px;--radius-control:8px;--radius-entry-card:18px;--radius-entry-control:12px;\n --control-height:48px;--entry-control-height:54px;--header-height:64px;--header-pad-x:16px;--header-pad-y:12px;--map-height:240px;\n --title-size:13px;--entry-heading-size:27px;--entry-title-size:13px;--entry-title-line:19px;\n --entry-width:676px;--entry-gutter:18px;--entry-top:20px;--entry-top-large:40px;--entry-card-padding:18px;--entry-card-padding-large:24px;--entry-actions-gap:12px;\n --main-x:16px;--main-y:20px;--section-gap:24px;--element-gap:12px;--card-padding:16px;\n}\n@media(min-width:768px){:root{--main-x:32px;--main-y:32px;--element-gap:16px;--card-padding:24px}}\n*{box-sizing:border-box}body{margin:0;background:var(--background);color:var(--navy);font-family:var(--font-family)}\nbutton,input,select{font:inherit}button{cursor:pointer}button:disabled{cursor:not-allowed;opacity:.55}a{color:inherit}\nbutton:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--focus)}\nh1,h2,h3,p{margin:0}\n`;\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_source / ref_theme

```json
{
  "kind": "nextjs_source",
  "id": "ref_theme",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/styles/theme.ts.json",
    "sha256Content": "b231d412423e06bd803888cbc79b3cb323eec8f675914641e3cc7369f65e3670"
  },
  "payload": {
    "path": "src/app/styles/theme.ts",
    "sourceCode": "export const theme={colors:{navy:'#10233f',gold:'#d9b65b',background:'#eef2f6',drawer:'#394675',white:'#ffffff'},font:'\"Plus Jakarta Sans\", \"Segoe UI\", Arial, sans-serif'} as const;\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### nextjs_source / ref_legal_areas

```json
{
  "kind": "nextjs_source",
  "id": "ref_legal_areas",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/lib/legalAreas.ts.json",
    "sha256Content": "78909e8891d2fa2f3e76642241abdcea0ebd984ce7dc76582a71bd0effcad764"
  },
  "payload": {
    "path": "src/app/lib/legalAreas.ts",
    "sourceCode": "export const legalAreas=['Cível','Trabalhista','Família','Criminal','Consumidor','Previdenciário','Tributário','Empresarial','Imobiliário','Bancário','Trânsito','Direito Intelectual'] as const;\n",
    "status": "observed_source_not_runtime_validated"
  }
}
```

### 05.3 Tela Home Cliente — implementação e especificações

### nextjs_screen / client_home

```json
{
  "kind": "nextjs_screen",
  "id": "client_home",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/cliente/main.tsx.json",
    "sha256Content": "572c333497859c845fa50000a6b6d016a924d12d42495f00c690f62266baf239"
  },
  "payload": {
    "identity": {
      "id": "client_home",
      "name": "Home Cliente",
      "type": "page"
    },
    "classification": {
      "profile": "Cliente",
      "route": "/cliente"
    },
    "structure": {
      "componentRefs": [
        "brand",
        "header",
        "menu_drawer",
        "layout_base",
        "ref_main_container",
        "ref_location_map",
        "ref_remote_status",
        "ref_loading",
        "ref_remote_hook",
        "ref_forms_styles",
        "ref_global_styles",
        "ref_theme",
        "ref_legal_areas"
      ],
      "files": [
        {
          "path": "src/app/cliente/page.tsx",
          "sourceCode": "import Main from './main';\nexport default function Page(){return <Main/>;}\n",
          "sha256": "7def539a2716b1abe2d439a4f2b0d1658b02a484d7bf707b9a498689b333bf0f"
        },
        {
          "path": "src/app/cliente/layout.tsx",
          "sourceCode": "import ClientOnboarding from '../components/ClientOnboarding';import CommercialShell from '../components/layouts/CommercialShell';import AreaGuard from '../components/AreaGuard';import type {ReactNode} from 'react';export default function Layout({children}:{children:ReactNode}){return <AreaGuard role=\"Cliente\"><ClientOnboarding><CommercialShell area=\"Cliente\">{children}</CommercialShell></ClientOnboarding></AreaGuard>;}\n",
          "sha256": "08fabc3938154fc6caf090fe8175f56f4a6dc95794d5db57b25589a1cb451a9d"
        },
        {
          "path": "src/app/cliente/main.tsx",
          "sourceCode": "'use client';\r\nimport {useCallback,useMemo,useState} from 'react';\r\nimport Link from 'next/link';\r\nimport styled from 'styled-components';\r\nimport MainContainer from '@/app/components/layouts/MainContainer';\r\nimport LocationMap from '@/app/components/LocationMap';\r\nimport {legalAreas} from '@/app/lib/legalAreas';\r\nimport {clientOnboarding} from '@/app/auth/onboarding';\r\nimport RemoteStatus from '@/app/components/RemoteStatus';\r\nimport {commercialGateway} from '@/app/auth/comercial';\r\nimport {useRemoteData} from '@/app/hooks/useRemoteData';\r\nimport {Card,Select,Button,Secondary} from '@/app/styles/forms';\r\n\r\nconst initial={radius:10,areas:[] as string[],type:'Todos',online:false};\r\nconst MAX_RADIUS=4178;\r\nconst formatRadius=(value:number)=>value.toLocaleString('pt-BR');\r\nconst formatDistance=(value:number)=>value.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});\r\nconst radiusFromSlider=(position:number)=>position<=500?Math.round(position/25):Math.round(20+(position-500)*(MAX_RADIUS-20)/500);\r\nconst sliderFromRadius=(radius:number)=>radius<=20?radius*25:Math.round(500+(radius-20)*500/(MAX_RADIUS-20));\r\nconst Intro=styled.div`padding:4px 0 8px;h2{font-size:clamp(20px,3vw,24px);line-height:1.25}`;\r\nconst Filters=styled(Card)`gap:18px;border-radius:14px;box-shadow:0 4px 12px #0f172a09;h3{font-size:16px;line-height:1.3}`;\r\nconst FieldGroup=styled.div`display:grid;gap:7px;min-width:0;>span{font-size:12px;font-weight:800}`;\r\nconst Pills=styled.div`display:flex;flex-wrap:wrap;gap:7px;`;\r\nconst Pill=styled.button`min-height:34px;padding:7px 10px;border:1px solid #dbe3ee;border-radius:999px;background:#f8fafc;color:#172033;font-size:11px;font-weight:800;&[aria-pressed='true']{border-color:#a9c6ee;background:#e7f0ff;color:#10233f}`;\r\nconst AreaPick=styled.div`display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px;${Select}{min-height:40px;border-radius:10px;font-size:12px}`;\r\nconst AddArea=styled(Secondary)`min-height:40px;padding:8px 11px;border-color:#a9c6ee;border-radius:10px;background:#e7f0ff;font-size:11px;font-weight:900;`;\r\nconst Chips=styled.div`display:flex;flex-wrap:wrap;gap:6px;`;\r\nconst Chip=styled.button`min-height:29px;padding:5px 8px;border:1px solid #dbe3ee;border-radius:999px;background:#f1f5f9;color:#172033;font-size:11px;font-weight:800;`;\r\nconst RadiusControls=styled.div`display:grid;grid-template-columns:minmax(0,1fr) 104px;gap:12px;align-items:center;@media(max-width:420px){grid-template-columns:minmax(0,1fr) 96px;gap:8px}`;\r\nconst RadiusTrack=styled.div`display:grid;gap:5px;input{width:100%;height:26px;accent-color:#10233f;cursor:pointer}`;\r\nconst RadiusEnds=styled.div`display:flex;justify-content:space-between;color:#64748b;font-size:10px;font-weight:700;`;\r\nconst RadiusExact=styled.div`position:relative;input{width:100%;min-width:0;min-height:40px;padding:7px 31px 7px 8px;border:1px solid #cbd5e1;border-radius:9px;color:#10233f;font:inherit;font-size:13px;font-weight:800;text-align:right;appearance:textfield}input::-webkit-inner-spin-button,input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}span{position:absolute;right:9px;top:50%;transform:translateY(-50%);color:#64748b;font-size:11px;font-weight:800;white-space:nowrap;pointer-events:none}`;\r\nconst Online=styled.label`display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;input{accent-color:var(--navy)}`;\r\nconst Actions=styled.div`display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;button{min-height:40px;padding:8px 12px;font-size:12px;font-weight:800}@media(max-width:420px){grid-template-columns:1fr}`;\r\nconst ResultsTitle=styled.div`display:flex;align-items:start;justify-content:space-between;gap:12px;margin-top:12px;h2{font-size:18px}p{margin-top:5px;color:var(--muted);font-size:12px}`;\r\nconst Count=styled.span`display:grid;place-items:center;min-width:30px;height:30px;padding:0 7px;border-radius:999px;background:#e7f0ff;font-size:12px;font-weight:800;`;\r\nconst MapArea=styled.div`display:grid;gap:8px;--map-height:340px;>small{color:var(--muted);font-size:11px}@media(max-width:600px){--map-height:260px}`;\r\nconst Applied=styled.div`display:flex;flex-wrap:wrap;gap:7px;span{padding:6px 9px;border:1px solid #dbe3ee;border-radius:999px;background:#fff;font-size:11px;font-weight:700}`;\r\nconst Summary=styled(Card)`display:grid;grid-template-columns:36px minmax(0,1fr);align-items:center;gap:10px;padding:10px;border-color:#bfd5f2;background:#f6f9ff;strong{display:block;font-size:12px}p{margin-top:3px;color:#64748b;font-size:11px}`;\r\nconst SummaryIcon=styled.span`display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:#10233f;color:white;font-size:10px;font-weight:900;`;\r\nconst Profile=styled(Card)`display:grid;grid-template-columns:42px minmax(0,1fr) auto 20px;align-items:center;gap:10px;padding:11px;border-radius:12px;box-shadow:0 2px 5px #10233f0a;&[aria-current='true']{border-color:#8db5eb;background:#f7faff}@media(max-width:420px){grid-template-columns:36px minmax(0,1fr) auto 16px;gap:7px;padding:9px}`;\r\nconst Avatar=styled.span`display:grid;place-items:center;width:38px;height:38px;border-radius:10px;background:#e6efff;color:#10233f;font-size:11px;font-weight:900;@media(max-width:420px){width:34px;height:34px}`;\r\nconst ProfileInfo=styled.div`display:grid;gap:4px;min-width:0;button{width:max-content;max-width:100%;padding:0;border:0;background:none;color:#10233f;text-align:left;font-size:13px;font-weight:800;cursor:pointer}button:hover{text-decoration:underline}p{color:#6a7b93;font-size:10px;line-height:1.35;overflow-wrap:anywhere}`;\r\nconst Status=styled.strong<{$online:boolean}>`max-width:56px;padding:5px 6px;border-radius:999px;background:${p=>p.$online?'#e8fff1':'#f1f4f8'};color:${p=>p.$online?'#087a3c':'#64748b'};font-size:9px;font-weight:900;text-align:center;`;\r\nconst ProfileLink=styled(Link)`color:#10233f;text-decoration:none;font-size:20px;line-height:1;text-align:center;`;\r\n\r\nexport default function Main(){\r\n  const [draft,setDraft]=useState(initial);\r\n  const [filter,setFilter]=useState(initial);\r\n  const [area,setArea]=useState('');\r\n  const [selected,setSelected]=useState<string>();\r\n  const location=useRemoteData(useCallback(()=>clientOnboarding(),[]));\r\n  const remote=useRemoteData(useCallback(()=>commercialGateway().professionals(filter),[filter]));\r\n  const professionals=useMemo(()=>remote.data?.slice().sort((a,b)=>a.distanceKm-b.distanceKm),[remote.data]);\r\n  const markers=useMemo(()=>remote.data?.filter(p=>p.mapPoint).map(p=>({id:p.id,label:(p.displayName||p.name)+(p.city?` · ${p.city}/${p.uf}`:'')+(p.mapPoint!.simulated?' (simulado)':''),lat:p.mapPoint!.lat,lon:p.mapPoint!.lon,simulated:p.mapPoint!.simulated}))||[],[remote.data]);\r\n  const selectMarker=useCallback((id:string)=>setSelected(id),[]);\r\n  return <MainContainer title=\"Início\" variant=\"dashboard\">\r\n    <Intro><h2>Encontre profissionais perto de você</h2></Intro>\r\n    <Filters>\r\n      <h3>Filtrar profissionais</h3>\r\n      <FieldGroup><span>Tipo de atendimento</span><Pills role=\"group\" aria-label=\"Tipo de atendimento\">{['Todos','Contato prioritário','Consultoria'].map(type=><Pill key={type} type=\"button\" aria-pressed={draft.type===type} onClick={()=>setDraft({...draft,type})}>{type}</Pill>)}</Pills></FieldGroup>\r\n      <FieldGroup><span>Áreas</span><AreaPick><Select aria-label=\"Escolher área para adicionar\" value={area} onChange={event=>setArea(event.target.value)}><option value=\"\">Todas as áreas</option>{legalAreas.filter(item=>!draft.areas.includes(item)).map(item=><option key={item}>{item}</option>)}</Select><AddArea type=\"button\" disabled={!area} onClick={()=>{setDraft({...draft,areas:[...draft.areas,area]});setArea('')}}>Adicionar</AddArea></AreaPick><Chips>{draft.areas.length?draft.areas.map(item=><Chip key={item} type=\"button\" aria-label={'Remover '+item} onClick={()=>setDraft({...draft,areas:draft.areas.filter(value=>value!==item)})}>{item} ×</Chip>):<Chip type=\"button\" disabled>Todas as áreas</Chip>}</Chips></FieldGroup>\r\n      <FieldGroup><span>Raio de busca: {formatRadius(draft.radius)} km</span><RadiusControls><RadiusTrack><input type=\"range\" min=\"0\" max=\"1000\" step=\"1\" value={sliderFromRadius(draft.radius)} aria-label=\"Raio da busca\" aria-valuetext={`${formatRadius(draft.radius)} km`} onChange={event=>{const radius=radiusFromSlider(Number(event.target.value));setDraft(current=>({...current,radius}));setFilter(current=>({...current,radius}));}}/><RadiusEnds><span>0 km</span><span>4.178 km</span></RadiusEnds></RadiusTrack><RadiusExact><input type=\"text\" inputMode=\"numeric\" value={formatRadius(draft.radius)} aria-label=\"Raio exato em quilômetros\" onChange={event=>{const radius=Math.min(MAX_RADIUS,Math.max(0,Number(event.target.value.replace(/\\D/g,''))||0));setDraft(current=>({...current,radius}));setFilter(current=>({...current,radius}));}}/><span>km</span></RadiusExact></RadiusControls></FieldGroup>\r\n      <Online><input type=\"checkbox\" checked={draft.online} onChange={event=>setDraft({...draft,online:event.target.checked})}/>Somente online</Online>\r\n      <Actions><Button type=\"button\" onClick={()=>setFilter({...draft})}>Aplicar filtro</Button><Secondary type=\"button\" onClick={()=>{setDraft(initial);setFilter(initial);setArea('')}}>Limpar filtros</Secondary></Actions>\r\n    </Filters>\r\n    <ResultsTitle><div><h2>Profissionais próximos</h2><p>Mapa e lista usam sempre o mesmo recorte.</p></div><Count aria-label={professionals?`${professionals.length} profissionais`:undefined}>{professionals?.length??'–'}</Count></ResultsTitle>\r\n    <MapArea><LocationMap point={location.data?.location} markers={markers} selectedId={selected} onSelect={selectMarker} radiusKm={filter.radius}/></MapArea>\r\n    <Applied aria-label=\"Filtros aplicados\"><span>Raio: {formatRadius(filter.radius)} km</span><span>{filter.type==='Todos'?'Todos os atendimentos':filter.type}</span>{filter.areas.map(item=><span key={item}>{item}</span>)}{filter.online&&<span>Somente online</span>}</Applied>\r\n    <RemoteStatus {...remote}/>\r\n    {!!professionals?.length&&<Summary><SummaryIcon aria-hidden=\"true\">KM</SummaryIcon><div><strong>Ordenado por proximidade</strong><p>Profissionais dentro de {formatRadius(filter.radius)} km, por proximidade.</p></div></Summary>}\r\n    {professionals?.map(person=><Profile key={person.id} aria-current={selected===person.id?'true':undefined}><Avatar aria-hidden=\"true\">{person.name.split(/\\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase()}</Avatar><ProfileInfo><button type=\"button\" onClick={()=>setSelected(person.id)} aria-label={`Mostrar ${person.displayName||person.name} no mapa`}>{person.displayName||person.name}</button><p>{person.city&&person.distanceKm>100?`${person.city}/${person.uf} · `:''}OAB/{person.oab} · {person.areas.join(' · ')} · {formatDistance(person.distanceKm)} km</p></ProfileInfo><Status $online={person.online}>{person.online?'ONLINE':'OFFLINE'}</Status><ProfileLink href={'/cliente/profissional?id='+encodeURIComponent(person.id)} aria-label={`Ver perfil de ${person.displayName||person.name}`}>›</ProfileLink></Profile>)}\r\n    {professionals?.length===0&&<Card>Nenhum profissional encontrado. {filter.radius<MAX_RADIUS?'Experimente ampliar o raio.':'Revise os filtros.'}</Card>}\r\n  </MainContainer>;\r\n}\r\n",
          "sha256": "572c333497859c845fa50000a6b6d016a924d12d42495f00c690f62266baf239"
        }
      ],
      "localSymbols": [
        "Intro",
        "Filters",
        "FieldGroup",
        "Pills",
        "Pill",
        "AreaPick",
        "AddArea",
        "Chips",
        "Chip",
        "RadiusControls",
        "RadiusTrack",
        "RadiusEnds",
        "RadiusExact",
        "Online",
        "Actions",
        "ResultsTitle",
        "Count",
        "MapArea",
        "Applied",
        "Summary",
        "SummaryIcon",
        "Profile",
        "Avatar",
        "ProfileInfo",
        "Status",
        "ProfileLink"
      ]
    },
    "states": {
      "modelRef": "client_home",
      "note": "branches and independent dimensions in section 03"
    },
    "navigation": {
      "catalogRef": "client_home_destinations"
    },
    "interactions": {
      "source": "Main and shared components; callbacks in sourceCode"
    },
    "data": {
      "entityRef": "professional",
      "filterRef": "client_home_filters",
      "services": [
        "clientOnboarding()",
        "commercialGateway().professionals(filter)"
      ]
    },
    "mocks": {
      "policy": "não inserir fixtures operacionais no cliente real; seguir ambiente e serviços autorizados"
    }
  }
}
```

### 05.4 Serviços consumidos pela tela

### nextjs_service / ref_comercial_index

```json
{
  "kind": "nextjs_service",
  "id": "ref_comercial_index",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/auth/comercial/index.ts.json",
    "sha256Content": "cd5dbb73875987c76368c6115b0002d7538612f76fcd44351f1013a97c55b756"
  },
  "payload": {
    "path": "src/app/auth/comercial/index.ts",
    "sourceCode": "import type {Channel} from '../conta';\nexport type Role='cliente'|'advogado';\nexport type PlanId='cliente-essencial'|'advogado-essencial'|'advogado-plus'|'sociedade'|'sociedade-plus'|'estudante';\nexport type Payment={id:string;plan:PlanId;method:'cartao'|'pix';amountCents:number;currency:string;status:string;createdAt:string};\nexport type Subscription={id:string;plan:PlanId;status:'pendente'|'ativo'|'vencido'|'cancelado';until:string|null;renew?:boolean;method?:'cartao'|'pix';amountCents?:number;currency?:string;startedAt?:string};\nexport type Professional={id:string;name:string;displayName?:string;oab:string;areas:string[];online:boolean;distanceKm:number;city?:string;uf?:string;mapPoint?:{lat:number;lon:number;simulated?:boolean}|null;types:string[];bio?:string};\nexport type RequestStatus='pendente'|'aceita'|'recusada'|'cancelada'|'encerrada'|'expirada';\nexport type Request={id:string;name:string;area:string;type:'Prioritário'|'Consultoria';status:RequestStatus;deadline:string;description:string;channels:Channel[];queued?:boolean;assignee?:string;rating?:{score:number;comment:string};released?:Partial<Record<Channel,string>>};\nexport type Course={id:string;name:string;description:string;accessible:boolean};\nexport type OfficeAddress={street:string;number:string;zip:string;neighborhood:string;district:string;city:string;uf:string};\nexport type Office={id:string;name:string;modality:string;address:OfficeAddress|null;contact:{email?:string;phone?:string;whatsapp?:string}|null;contactPending:{email:boolean;phone:boolean;whatsapp:boolean};cnpj:string;cnpjVerified:boolean;closedAt:string|null;members:{id:string;name:string;role:string;joinedAt:string}[];distribution:string};\nexport interface CommercialGateway{\n professionals(filter:{radius:number;areas:string[];type:string;online:boolean}):Promise<Professional[]>;\n professional(id:string):Promise<Professional>;\n requests(role:Role):Promise<Request[]>; request(id:string):Promise<Request>;\n createRequest(input:{lawyerId:string;area:string;type:'Prioritário'|'Consultoria';description:string;channels:Channel[]}):Promise<Request>;\n changeRequest(id:string,action:'accept'|'refuse'|'cancel'|'close',input:{channels?:Channel[];reason?:string}):Promise<Request>;\n availability():Promise<{online:boolean;priority:boolean;consultation:boolean;modality?:string;radiusKm?:number;city?:string;uf?:string}>; saveAvailability(patch:Partial<{online:boolean;priority:boolean;consultation:boolean;modality:string;radiusKm:number;city:string;uf:string}>):Promise<void>;\n subscriptions():Promise<Subscription[]>; payments():Promise<Payment[]>; checkout(plan:PlanId,method:'cartao'|'pix',consent:boolean):Promise<{id:string;status:string}>; confirmCheckout(id:string):Promise<{id:string;status:string;simulated:boolean}>;\n courses():Promise<Course[]>; course(id:string):Promise<Course>; accessCourse(id:string):Promise<{url:string|null;accessGranted:boolean;simulated:boolean}>;\n office():Promise<Office|null>; invite(input:{email:string;oab:string;uf:string}):Promise<void>;\n}\nlet gateway:CommercialGateway|undefined;\nexport function configureCommercialGateway(value:CommercialGateway){gateway=value;}\nexport function commercialGateway(){if(!gateway)throw new Error('Serviço indisponível. Tente novamente.');return gateway;}\n"
  }
}
```

### nextjs_service / ref_onboarding_index

```json
{
  "kind": "nextjs_service",
  "id": "ref_onboarding_index",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/auth/onboarding/index.ts.json",
    "sha256Content": "652e3493d4641f132a175c76e3f618a5a2d18144ff33e09ed852fc1710a83d12"
  },
  "payload": {
    "path": "src/app/auth/onboarding/index.ts",
    "sourceCode": "import api from '../../services/api';\nexport type Point={lat:number;lon:number;simulated?:boolean};\nexport type LegalDoc={version:string;text:string};\nexport type LegalStatus={role:string;accepted:boolean;documents:{terms:LegalDoc;privacy:LegalDoc}};\nexport const clientOnboarding=async()=>(await api.get<{complete:boolean;location:Point|null}>('/v1/onboarding/client')).data;\nexport const geocode=async(city:string,uf:string)=>(await api.post<Point>('/v1/onboarding/client/geocode',{city,uf})).data;\nexport const saveLocation=async(point:Point)=>{await api.patch('/v1/location',{lat:point.lat,lon:point.lon,simulated:point.simulated===true})};\nexport const saveContactPreferences=async(value:{channels:string[];periods:string[];whatsappNumber:string;contactEmail:string;time:string})=>{await api.patch('/v1/preferences',value)};\nexport const completeClient=async()=>{await api.post('/v1/onboarding/client/complete',{})};\nexport const lawyerOnboarding=async()=>(await api.get<{submitted:boolean;validated:boolean;complete:boolean}>('/v1/onboarding/lawyer')).data;\nexport const verifyOab=async(input:{number:string;uf:string;areas:string[]})=>{await api.post('/v1/verification/oab',input)};\nexport const completeLawyer=async()=>{await api.post('/v1/onboarding/lawyer/complete',{})};\nexport const legalStatus=async(profile:'Cliente'|'Advogado')=>(await api.get<LegalStatus>('/v1/onboarding/legal',{params:{profile}})).data;\nexport const acceptLegal=async(profile:'Cliente'|'Advogado',terms:string,privacy:string)=>{await api.post('/v1/onboarding/legal',{profile,terms,privacy})};\n"
  }
}
```

### nextjs_service / ref_services_gateways

```json
{
  "kind": "nextjs_service",
  "id": "ref_services_gateways",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/services/gateways.ts.json",
    "sha256Content": "86647a9392f9f60fd73db14f56fdaac7e70a2ab1c924a1ee97e06944f7f73481"
  },
  "payload": {
    "path": "src/app/services/gateways.ts",
    "sourceCode": "import api from './api';import {configureIdentityGateway,type LoginResult,type SocialResult} from '../auth/usuarios';import {configureAccountGateway} from '../auth/conta';import {configureCommercialGateway} from '../auth/comercial';import type {Session} from '../store/Context';\nconst get=async<T>(path:string,params?:object):Promise<T>=>(await api.get<T>(path,{params})).data;\nconst post=async<T>(path:string,data:object):Promise<T>=>(await api.post<T>(path,data)).data;\nconst patch=async<T>(path:string,data:object):Promise<T>=>(await api.patch<T>(path,data)).data;\nconst enc=encodeURIComponent;\nconst photoData=async(photo?:File|null)=>photo?new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(new Error('Foto inválida'));reader.readAsDataURL(photo)}):null;\n\nexport const session=()=>get<Session>('/v1/session');\nexport const logout=()=>post<void>('/v1/logout',{});\nexport const logoutAll=()=>post<void>('/v1/logout-all',{});\nexport const legalDocuments=(role:'Cliente'|'Advogado'='Cliente')=>get<{terms:{version:string;text:string};privacy:{version:string;text:string}}>('/v1/legal',{role});\nexport const confirmEmail=(token:string)=>post<void>('/v1/confirm',{token});\nexport function connectGateways(){\n configureIdentityGateway({login:(email,password)=>post<LoginResult>('/v1/login',{email,password}),social:provider=>post<SocialResult>('/v1/social/'+provider,{}),linkSocial:()=>post('/v1/social/link',{}),completeSocial:async(data,password,photo)=>{const encoded=await photoData(photo);return post<{confirmationQueued:boolean;emailVerified:boolean}>('/v1/social/complete',{data,password,photo:encoded});},resendConfirmation:(email,password)=>post('/v1/resend',{email,password}),recoverPassword:email=>post('/v1/recover',{email}),resetPassword:(token,password)=>post('/v1/reset',{token,password}),register:async(data,password,photo)=>{const encoded=await photoData(photo);return post<{confirmationQueued:boolean}>('/v1/register',{data,password,photo:encoded});}});\n configureAccountGateway({preferences:()=>get('/v1/preferences'),savePreferences:data=>patch('/v1/preferences',data),agenda:()=>get('/v1/agenda'),saveAgenda:days=>patch('/v1/agenda',{days}),profile:()=>get('/v1/profile'),saveProfile:data=>patch('/v1/profile',data),notifications:()=>get('/v1/notifications'),markRead:ids=>post('/v1/notifications/read',{ids}),support:(subject,message)=>post('/v1/support',{subject,message}),updateBirthday:(birthday,password)=>patch('/v1/profile/birthday',{birthday,password}),requestEmail:(email,password)=>post('/v1/profile/email',{email,password}),confirmChangedEmail:token=>post('/v1/profile/email/confirm',{token}),requestPhone:(phone,password)=>post('/v1/profile/phone',{phone,password}),confirmChangedPhone:code=>post('/v1/profile/phone/confirm',{code}),deletionStatus:()=>get('/v1/account-deletion'),requestDeletion:password=>post('/v1/account-deletion',{password,confirm:true}),cancelDeletion:()=>post('/v1/account-deletion/cancel',{})});\n configureCommercialGateway({professionals:filter=>get('/v1/professionals',{...filter,areas:filter.areas.join(',')}),professional:id=>get('/v1/professionals/'+enc(id)),requests:role=>get('/v1/requests',{role}),request:id=>get('/v1/requests/'+enc(id)),createRequest:input=>post('/v1/requests',input),changeRequest:(id,action,input)=>post('/v1/requests/'+enc(id)+'/'+action,input),availability:()=>get('/v1/availability'),saveAvailability:data=>patch('/v1/availability',data),subscriptions:()=>get('/v1/subscriptions'),payments:()=>get('/v1/payments'),checkout:(plan,method,consent)=>post('/v1/checkout',{plan,method,consent}),confirmCheckout:id=>post('/v1/checkout/'+enc(id)+'/confirm',{}),courses:()=>get('/v1/courses'),course:id=>get('/v1/courses/'+enc(id)),accessCourse:id=>post('/v1/courses/'+enc(id)+'/access',{}),office:()=>get('/v1/office'),invite:input=>post('/v1/office/invite',input)});\n}\n"
  }
}
```

## 06. Flutter — especificação futura

Nenhum código Flutter foi criado nesta etapa. A correspondência de responsabilidades é proposta documental, não autorização de implementação ou escolha de dependências.

### technology / flutter

```json
{
  "kind": "technology",
  "id": "flutter",
  "status": "draft",
  "source": null,
  "payload": {
    "status": "future_suspended",
    "screenRef": "client_home",
    "components": [
      {
        "commonRef": "brand",
        "name": "Marca AdvogadoJá Plus",
        "implementation": "a definir na seção Flutter após autorização"
      },
      {
        "commonRef": "header",
        "name": "Header autenticado",
        "implementation": "a definir na seção Flutter após autorização"
      },
      {
        "commonRef": "title_header",
        "name": "Faixa de título",
        "implementation": "a definir na seção Flutter após autorização"
      },
      {
        "commonRef": "layout_base",
        "name": "Casca comercial e Main",
        "implementation": "a definir na seção Flutter após autorização"
      },
      {
        "commonRef": "menu_drawer",
        "name": "Menu lateral",
        "implementation": "a definir na seção Flutter após autorização"
      },
      {
        "commonRef": "ref_location_map",
        "name": "Mapa de localização",
        "implementation": "a definir na seção Flutter após autorização"
      },
      {
        "commonRef": "ref_remote_status",
        "name": "Estado remoto",
        "implementation": "a definir na seção Flutter após autorização"
      },
      {
        "commonRef": "ref_client_home_intro",
        "name": "Introdução Home Cliente",
        "implementation": "a definir na seção Flutter após autorização"
      },
      {
        "commonRef": "ref_client_home_filters",
        "name": "Filtros de profissionais",
        "implementation": "a definir na seção Flutter após autorização"
      },
      {
        "commonRef": "ref_professional_card",
        "name": "Card profissional",
        "implementation": "a definir na seção Flutter após autorização"
      },
      {
        "commonRef": "ref_client_home_results",
        "name": "Resultados Home Cliente",
        "implementation": "a definir na seção Flutter após autorização"
      }
    ],
    "stateModelRef": "client_home",
    "routesRef": "client_home_destinations",
    "libraries": "pendentes de definição; não inventar pacote aprovado"
  }
}
```

## 07. Backend Node.js / MongoDB

O contrato de consumo abaixo é comprovado pelo gateway web. Não é uma auditoria do backend ou do schema físico do banco. A aplicação real deve manter as permissões e persistência do servidor.

### service_contract / ref_professionals_search

```json
{
  "kind": "service_contract",
  "id": "ref_professionals_search",
  "status": "imported",
  "source": {
    "archive": "acompanhamento_advogadoJa_plus_v2_arvore.zip",
    "path": "data/files/aplicacoes/nextjs/frontend/src/app/services/gateways.ts.json",
    "sha256Content": "86647a9392f9f60fd73db14f56fdaac7e70a2ab1c924a1ee97e06944f7f73481"
  },
  "payload": {
    "operation": "GET /v1/professionals",
    "request": {
      "radius": "number km",
      "areas": "string separada por vírgulas no HTTP",
      "type": "string",
      "online": "boolean"
    },
    "response": "Professional[]",
    "consumer": "client_home",
    "error": "tratado por useRemoteData",
    "authority": "API backend; regras de filtro e elegibilidade não são inferidas da fixture HTML",
    "implementationStatus": "gateway_observed_backend_not_audited"
  }
}
```

### technology / mongodb

```json
{
  "kind": "technology",
  "id": "mongodb",
  "status": "draft",
  "source": null,
  "payload": {
    "responsibility": "persistência real de usuários, dados profissionais e localização conforme modelagem aprovada",
    "screenRef": "client_home",
    "physicalSchema": "não auditado neste piloto; consultar modelagem vigente",
    "status": "not_audited"
  }
}
```

## 08. Mock — integrações externas

Mock é aplicação auxiliar de homologação das integrações externas e assistência autorizada; não é o renderizador HTML nem substitui a persistência do backend. A fixture HTML é independente e local, sem chamada ao Mock real.

### technology / mock

```json
{
  "kind": "technology",
  "id": "mock",
  "status": "draft",
  "source": null,
  "payload": {
    "scope": "simular integrações externas conforme decisões vigentes; preservar contratos do backend",
    "screenRef": "client_home",
    "relevance": "buscar profissionais e localização por contratos reais, enquanto integrações externas pertinentes podem ser simuladas",
    "status": "configuration_and_operations_not_audited",
    "htmlFixtureRef": "client_home (macroseção HTML, bloco mocks)"
  }
}
```

## 09. Matriz de similaridades

A relação abaixo é documental, com correspondência por responsabilidade. Componentes exclusivos são candidatos, não abstrações automaticamente impostas ao frontend. A tecnologia HTML não consulta essa matriz para renderizar código nativo.

### similarity_matrix / client_home

```json
{
  "kind": "similarity_matrix",
  "id": "client_home",
  "status": "draft",
  "source": null,
  "payload": {
    "rows": [
      {
        "id": "brand",
        "name": "Marca AdvogadoJá Plus",
        "htmlRef": "brand",
        "nextjs": "Brand.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      },
      {
        "id": "header",
        "name": "Header autenticado",
        "htmlRef": "header",
        "nextjs": "CommercialHeader.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      },
      {
        "id": "title_header",
        "name": "Faixa de título",
        "htmlRef": "title_header",
        "nextjs": "Title em styles/forms.ts + MainContainer.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      },
      {
        "id": "layout_base",
        "name": "Casca comercial e Main",
        "htmlRef": "layout_base",
        "nextjs": "CommercialShell.tsx + MainContainer.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      },
      {
        "id": "menu_drawer",
        "name": "Menu lateral",
        "htmlRef": "menu_drawer",
        "nextjs": "CommercialMenu.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      },
      {
        "id": "ref_location_map",
        "name": "Mapa de localização",
        "htmlRef": "ref_location_map",
        "nextjs": "LocationMap.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      },
      {
        "id": "ref_remote_status",
        "name": "Estado remoto",
        "htmlRef": "ref_remote_status",
        "nextjs": "RemoteStatus.tsx + Loading.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      },
      {
        "id": "ref_client_home_intro",
        "name": "Introdução Home Cliente",
        "htmlRef": "ref_client_home_intro",
        "nextjs": "Intro em cliente/main.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      },
      {
        "id": "ref_client_home_filters",
        "name": "Filtros de profissionais",
        "htmlRef": "ref_client_home_filters",
        "nextjs": "Filters e controles locais em cliente/main.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      },
      {
        "id": "ref_professional_card",
        "name": "Card profissional",
        "htmlRef": "ref_professional_card",
        "nextjs": "Profile, Avatar, ProfileInfo, Status, ProfileLink em cliente/main.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      },
      {
        "id": "ref_client_home_results",
        "name": "Resultados Home Cliente",
        "htmlRef": "ref_client_home_results",
        "nextjs": "ResultsTitle, MapArea, Applied, Summary e map de profissionais em cliente/main.tsx",
        "flutter": "especificação futura, sem biblioteca aprovada",
        "evidence": "static_code",
        "equivalence": "not_visually_validated"
      }
    ],
    "stateCorrespondence": "section 03 source conditions",
    "navigationCorrespondence": "client_home_destinations",
    "notes": "Next.js local symbols not necessarily reusable React components; no conversion adapters."
  }
}
```

## 10. Critérios de aceite, lacunas e evolução

- Validar os registros JSON e referências; conciliar os IDs provisórios com os catálogos existentes.
- Gerar HTML autocontido a partir dos registros HTML, integrando slots, bindings e controladores; resolver assets e dependências de rede autorizadas. A estrutura deste MD é piloto, não um schema executável validado.
- Comparar a reconstrução visual com as referências aprovadas e frontend real, nos mesmos dados e dimensões. Revisar fonte, ícones, espaçamento, menu e mapa. O CSS proposto não é alegação de equivalência pixel a pixel.
- Verificar busca, raio imediato, aplicação e limpeza dos filtros, seleção mapa/lista, carregamento, falha, vazio, menu e destinos nominais. A lógica de filtro das fixtures é somente para simulação e não prova paridade da API.
- Preservar regras de menu e permissões aprovadas; o código observado pode divergir. Revisar as decisões vigentes antes de promover o menu do frontend a padrão oficial.
- Estados antigos de assinatura (IDs 2–5) não são estados da Home no Main observado; preservar histórico e validar sua localização funcional em outras telas. Não apagar dados do catálogo operacional.
- Demais destinos possuem nome e rota, não tela HTML inventada. Flutter permanece futuro. Backend, MongoDB e Mock não foram alterados nem auditados integralmente.
- Ao acrescentar tela, reutilizar componentes por ID, definir propriedades e slots, incluir registros exclusivos e especificações na tecnologia pertinente. Ao acrescentar tecnologia, criar macroseção personalizada e correspondências, sem mudar o motor HTML.
- A reorganização por macroseções é proposta deste piloto, a conciliar com as 18 seções e os oito blocos do contrato vigente. Não substituir automaticamente o mestre integral de 130 telas.
- Nenhum build, teste de navegador, execução do protótipo ou homologação foi realizado neste trabalho.

### Histórico de referência

A identidade original `client_home` e os estados históricos foram extraídos de `data_acompanhamento.zip/data/telas/cliente/client_home.json`. Os estados ativos deste piloto são descrições das condições do Next.js, conforme orientação explícita do responsável. O piloto V3 é referência de estrutura, não autoridade de estados. Novos nomes `ref_` são referências provisórias, com promoção condicionada à conciliação de catálogo.
