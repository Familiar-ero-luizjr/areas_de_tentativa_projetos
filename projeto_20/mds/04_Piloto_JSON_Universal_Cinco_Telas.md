# Piloto de JSON universal · cinco telas do AdvogadoJá Plus

Proposta de organização para revisão. As referências do Acompanhamento fornecem os IDs, os componentes e as decisões usados neste recorte. O piloto mantém os oito blocos de cada tela e demonstra um formato de montagem. Ele ainda não substitui o contrato vigente nem é importável diretamente pelo Studio V3, cujo leitor espera um único bloco JSON.

## 1. Posições compartilhadas

O layout base define a ordem e a responsabilidade das regiões uma vez. O Header mostra a área em uso e a barra de título mostra o nome da tela. O Menu é uma instância independente na região de sobreposição. Uma região vazia não reserva espaço. O Main tem rolagem própria.

~~~json
{
  "base": {
    "sourceRef": "data/componentes/layout_base.json",
    "configuration": "H3",
    "regions": [
      { "id": "header_region", "slot": "header" },
      { "id": "title_region", "slot": "title" },
      { "id": "main_region", "slot": "main", "scroll": "vertical" },
      { "id": "footer_region", "slot": "footer" },
      { "id": "overlay_region", "slot": "overlay", "layer": "overlay" }
    ],
    "instances": {
      "top": {
        "componentRef": "header",
        "slot": "header",
        "props": {
          "subtitle": { "ref": "screen.areaLabel" },
          "showMenu": true,
          "showNotifications": true,
          "notificationCount": { "ref": "session.unreadNotifications" }
        }
      },
      "title": {
        "componentRef": "title_header",
        "slot": "title",
        "props": { "title": { "ref": "screen.title" } }
      },
      "menu": {
        "componentRef": "menu_drawer",
        "slot": "overlay",
        "props": { "activePageRef": { "ref": "screen.id" } },
        "visibleWhen": { "ref": "ui.menuOpen" }
      }
    }
  }
}
~~~

## 2. Componentes, estilo e imagens

A definição existente de cada componente fornece sua aparência e estrutura interna. O piloto explicita as propriedades usadas no exemplo. A composição H3 mantém o Header aprovado, e o Menu mantém seu fundo e sua identidade. As imagens têm IDs próprios para permitir a resolução do mesmo recurso em cada motor.

~~~json
{
  "components": {
    "header": {
      "sourceRef": "data/componentes/header.json",
      "configurationRef": "H3",
      "componentRefs": ["brand"],
      "props": {
        "subtitle": { "type": "string" },
        "showMenu": { "type": "boolean" },
        "showNotifications": { "type": "boolean" },
        "notificationCount": { "type": "integer" }
      },
      "assetRefs": ["notifications"],
      "events": { "menuPressed": "openMenu" }
    },
    "brand": {
      "sourceRef": "data/componentes/brand.json",
      "assetRefs": ["brand_symbol"]
    },
    "title_header": {
      "sourceRef": "data/componentes/title_header.json",
      "props": { "title": { "type": "string", "required": true } }
    },
    "menu_drawer": {
      "sourceRef": "data/componentes/menu_drawer.json",
      "props": { "activePageRef": { "type": "pageRef" } },
      "sectionSetRef": "authorized_areas",
      "events": { "closePressed": "closeMenu", "sectionPressed": "toggleMenuSection" }
    }
  },
  "assets": {
    "brand_symbol": { "type": "image", "sourceRef": "prototipo/assets/asset_00.svg" },
    "notifications": { "type": "image", "sourceRef": "prototipo/assets/asset_15.svg" }
  },
  "styleSource": "data/central_padroes_visuais/data.json"
}
~~~

## 3. Menu e estado da interface

O Menu a seguir é um recorte de visibilidade, sem enumerar todos os links. A ordem e os destinos completos pertencem às definições vigentes. O mesmo Menu acompanha a conta entre as telas. Escritório fica dentro de Advogado, e Estudante é uma seção concedida pelo plano ativo. Expandir uma seção é uma ação local da interface. A API continua responsável por autorizar cada operação.

Cada campo de sessão ou autorização abaixo é uma entrada para o exemplo. Um valor ausente em uma condição de visibilidade é tratado como falso. Configurações permanece uma seção independente.

~~~json
{
  "sectionSets": {
    "authorized_areas": {
      "sections": {
        "client": {
          "visibleWhen": { "ref": "session.hasClient" },
          "links": {
            "client_home": { "label": "Início", "pageRef": "client_home" }
          }
        },
        "lawyer": {
          "visibleWhen": { "ref": "session.hasLawyer" },
          "links": {
            "lawyer_home": { "label": "Início", "pageRef": "lawyer_home" },
            "lawyer_atendimentos": {
              "label": "Atendimentos",
              "pageRef": "lawyer_atendimentos",
              "visibleWhen": { "all": ["session.oabValidated", "authorization.lawyer.attendances"] }
            }
          },
          "sections": {
            "office": {
              "visibleWhen": { "all": ["session.oabValidated", "session.officeLinkActive", "authorization.office.view"] },
              "links": {
                "office_home": { "label": "Início Escritório", "pageRef": "office_home" }
              }
            }
          }
        },
        "student": {
          "visibleWhen": { "all": ["session.studentPlanActive", "authorization.student.view"] },
          "links": {
            "student_home": { "label": "Início Estudante", "pageRef": "student_home" },
            "student_courses": { "label": "Meus cursos", "pageRef": "student_courses" }
          }
        },
        "settings": { "visibleWhen": { "ref": "session.authenticated" } }
      },
      "decisionRefs": ["DEC-0001", "DEC-NAV-001", "DEC-SEG-001", "DEC-OAB-002", "DEC-ESC-001", "DEC-EDU-006"]
    }
  },
  "uiState": {
    "menuOpen": { "type": "boolean", "initial": false },
    "expandedSections": { "type": "map<sectionId, boolean>", "initial": "conforme definição aplicável" }
  },
  "actions": {
    "openMenu": { "writes": "ui.menuOpen", "value": true },
    "closeMenu": { "writes": "ui.menuOpen", "value": false },
    "toggleMenuSection": {
      "writes": "ui.expandedSections[sectionId]",
      "operation": "toggle",
      "requiresVisibleSection": true
    }
  }
}
~~~

## 4. Como montar uma tela

1. Resolva a estrutura pelo ID da tela e pelo estado selecionado.
2. Resolva o layout e encaixe as instâncias nos slots nomeados. Aplique as propriedades da tela. Aplique somente as propriedades de instância declaradas pelo estado.
3. Resolva as entradas da sessão, as permissões e a visibilidade. Instâncias e links invisíveis não integram a composição ativa.
4. Entregue a composição ao motor. Next.js pode usar seus componentes nativos, HTML pode renderizar a prévia e Flutter pode usar widgets. Um visualizador de fluxo lê os destinos, e um módulo de mapa lê a posição do recurso, seus dados e o recorte. Todos usam os mesmos IDs. Uma prévia de estado é separada da autorização real.

A Home Cliente e a Home Advogado usam as instâncias top, title e menu do layout base. Se a mesma conta abrir Estudante, a instância top recebe o subtítulo Estudante. As demais áreas que essa conta pode acessar continuam no Menu.

Um estado pode trocar o conteúdo de Main ou alterar uma propriedade declarada, como a contagem de notificações, sem criar outro Header. OAB pendente afeta links profissionais, e expandir o Menu afeta apenas a interface. O primeiro perfil cadastrado segue determinando a Home inicial conforme DEC-NAV-002.

| Cenário de revisão | Resultado esperado |
| --- | --- |
| Cliente abre Home Cliente | Header Cliente e Main com busca. O Menu exibe Área Cliente e Configurações. |
| Conta Cliente e Advogado muda para Home Advogado | O subtítulo muda para Advogado. As duas áreas autorizadas continuam no Menu. |
| Advogado com OAB pendente | A Home continua disponível. Atendimentos e Escritório ficam fora do recorte autorizado. |
| Cliente ou Advogado com plano Estudante ativo abre Meus cursos | Header Estudante e seção Estudante visível. O perfil original continua presente no Menu. |
| Conta sem plano Estudante ativo | A seção Estudante some. Um estado acadêmico pode ser mostrado na prévia, sem conceder acesso. |
| Menu aberto, seção recolhida e depois expandida | A mesma instância de Menu continua aberta. Só muda a expansão daquela seção. |

Para acrescentar uma tela, adicione um bloco na seção seguinte, declare seu Main e reutilize o layout e os componentes pelos IDs. Valide as referências e experimente o estado novo junto com um estado que já reutiliza a base. Alterações na composição compartilhada pedem conferência dos consumidores.

## 5. Telas

Os blocos abaixo mostram estados selecionados dos catálogos. Os números de estado foram preservados. As referências de origem guardam os demais estados, propriedades e detalhes visuais. Cada Main declara seus elementos de demonstração e mantém os oito blocos da tela. O subtítulo de Escritório permanece pendente em DEC-NAV-003.

### Home Cliente · client_home

~~~json
{
  "identity": { "id": "client_home", "name": "Home Cliente", "type": "page" },
  "classification": {
    "area": "client",
    "sourceRef": "data/telas/cliente/client_home.json",
    "decisionRefs": ["DEC-NAV-003", "DEC-BUS-003"]
  },
  "structure": [{
    "id": 0,
    "layoutRef": "base",
    "slots": {
      "main": [
        { "id": "search", "type": "form", "label": "Filtrar profissionais" },
        { "id": "nearby_map", "type": "map", "dataRef": "nearbyProfessionals" },
        { "id": "nearby_list", "type": "list", "dataRef": "nearbyProfessionals" }
      ]
    }
  }],
  "states": [
    { "id": 0, "name": "Inicial", "structureRef": 0, "navigationRef": 0 },
    { "id": 4, "name": "Plano ativo", "structureRef": 0, "navigationRef": 4 }
  ],
  "navigation": [
    { "id": 0, "menuPageRef": "client_home" },
    { "id": 4, "menuPageRef": "client_home" }
  ],
  "interactions": [
    { "id": "radiusChanged", "targetId": "search", "updates": ["nearby_map", "nearby_list"] }
  ],
  "data": {
    "screen": { "id": "client_home", "areaLabel": "Cliente", "title": "Início" },
    "radiusKm": { "type": "integer", "initial": 10, "min": 0, "max": 4178 },
    "nearbyProfessionals": { "kind": "collection", "filterRef": "radiusKm" }
  },
  "mocks": []
}
~~~

### Home Advogado · lawyer_home

~~~json
{
  "identity": { "id": "lawyer_home", "name": "Home Advogado", "type": "page" },
  "classification": {
    "area": "lawyer",
    "sourceRef": "data/telas/advogado/lawyer_home.json",
    "decisionRefs": ["DEC-NAV-003", "DEC-OAB-002"]
  },
  "structure": [{
    "id": 0,
    "layoutRef": "base",
    "slots": {
      "main": [
        { "id": "requests", "type": "list", "label": "Novas solicitações", "visibleInStates": [0, 1, 3], "visibleWhen": { "all": ["session.oabValidated", "authorization.lawyer.attendances"] } },
        { "id": "professional_validation", "type": "section", "label": "Habilitação profissional", "visibleInStates": [2] }
      ]
    }
  }],
  "states": [
    { "id": 0, "name": "OAB validada · Online", "structureRef": 0, "navigationRef": 0 },
    { "id": 1, "name": "OAB validada · Offline", "structureRef": 0, "navigationRef": 1 },
    { "id": 2, "name": "OAB pendente · Acesso restrito", "structureRef": 0, "navigationRef": 2 },
    { "id": 3, "name": "Sem notificações não lidas", "structureRef": 0, "navigationRef": 3,
      "instanceProps": { "top": { "notificationCount": 0 } } }
  ],
  "navigation": [
    { "id": 0, "menuPageRef": "lawyer_home" },
    { "id": 1, "menuPageRef": "lawyer_home" },
    { "id": 2, "menuPageRef": "lawyer_home" },
    { "id": 3, "menuPageRef": "lawyer_home" }
  ],
  "interactions": [],
  "data": {
    "screen": { "id": "lawyer_home", "areaLabel": "Advogado", "title": "Início" }
  },
  "mocks": []
}
~~~

### Home Estudante · student_home

~~~json
{
  "identity": { "id": "student_home", "name": "Home Estudante", "type": "page" },
  "classification": {
    "area": "student",
    "sourceRef": "data/telas/estudante/student_home.json",
    "decisionRefs": ["DEC-NAV-003", "DEC-EDU-005", "DEC-EDU-006"]
  },
  "structure": [{
    "id": 0,
    "layoutRef": "base",
    "slots": {
      "main": [
        { "id": "study_area", "type": "section", "label": "Seu ambiente de estudos" },
        { "id": "my_courses", "type": "link", "label": "Meus cursos", "visibleInStates": [2] }
      ]
    }
  }],
  "states": [
    { "id": 0, "name": "Sem plano", "structureRef": 0, "navigationRef": 0, "scope": "preview" },
    { "id": 2, "name": "Plano ativo", "structureRef": 0, "navigationRef": 2 }
  ],
  "navigation": [
    { "id": 0, "destinations": [] },
    { "id": 2, "menuPageRef": "student_home", "destinations": [{ "fromId": "my_courses", "pageRef": "student_courses" }] }
  ],
  "interactions": [],
  "data": {
    "screen": { "id": "student_home", "areaLabel": "Estudante", "title": "Home Estudante" },
    "access": { "all": ["session.studentPlanActive", "authorization.student.view"] }
  },
  "mocks": []
}
~~~

### Escritório · office_home

~~~json
{
  "identity": { "id": "office_home", "name": "Escritório", "type": "page" },
  "classification": {
    "area": "office",
    "sourceRef": "data/telas/escritorio/office_home.json",
    "decisionRefs": ["DEC-0001", "DEC-NAV-003", "DEC-ESC-001", "DEC-SEG-001"]
  },
  "structure": [{
    "id": 0,
    "layoutRef": "base",
    "slots": {
      "main": [
        { "id": "unlinked", "type": "section", "label": "Sem escritório vinculado", "visibleInStates": [0] },
        { "id": "office_summary", "type": "section", "label": "Visão geral", "visibleInStates": [2] }
      ]
    }
  }],
  "states": [
    { "id": 0, "name": "Sem escritório", "structureRef": 0, "navigationRef": 0, "scope": "preview" },
    { "id": 2, "name": "Vínculo ativo", "structureRef": 0, "navigationRef": 2 }
  ],
  "navigation": [
    { "id": 0, "destinations": [] },
    { "id": 2, "menuPageRef": "office_home" }
  ],
  "interactions": [],
  "data": {
    "screen": { "id": "office_home", "title": "Escritório" },
    "unresolved": { "screen.areaLabel": "Rótulo em aberto em DEC-NAV-003" }
  },
  "mocks": []
}
~~~

### Meus cursos · student_courses

~~~json
{
  "identity": { "id": "student_courses", "name": "Meus cursos", "type": "page" },
  "classification": {
    "area": "student",
    "sourceRef": "data/telas/estudante/student_courses.json",
    "decisionRefs": ["DEC-NAV-003", "DEC-EDU-005", "DEC-EDU-006"]
  },
  "structure": [
    { "id": 0, "layoutRef": "base", "slots": { "main": [
      { "id": "courses", "type": "list", "dataRef": "authorizedCourses" }
    ] } },
    { "id": 1, "layoutRef": "base", "slots": { "main": [
      { "id": "empty", "type": "status", "label": "Nenhum curso liberado" }
    ] } },
    { "id": 2, "layoutRef": "base", "slots": { "main": [
      { "id": "restricted", "type": "status", "label": "Acesso restrito" }
    ] } }
  ],
  "states": [
    { "id": 0, "name": "Plano ativo · Cursos autorizados", "structureRef": 0, "navigationRef": 0 },
    { "id": 1, "name": "Plano ativo · Nenhum curso liberado", "structureRef": 1, "navigationRef": 1 },
    { "id": 2, "name": "Sem plano · Acesso restrito", "structureRef": 2, "navigationRef": 2, "scope": "preview" }
  ],
  "navigation": [
    { "id": 0, "menuPageRef": "student_courses" },
    { "id": 1, "menuPageRef": "student_courses" },
    { "id": 2, "destinations": [] }
  ],
  "interactions": [],
  "data": {
    "screen": { "id": "student_courses", "areaLabel": "Estudante", "title": "Meus cursos" },
    "authorizedCourses": { "kind": "collection", "contentProvider": "The Members", "accessRef": "authorization.student.courses" }
  },
  "mocks": []
}
~~~
