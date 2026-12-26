# Organização do piloto Cliente · recorte para revisão

Proposta para o Projeto 20, com Home Cliente e Minhas solicitações como exemplos. Os IDs e os blocos declarativos vêm do [V6](00_AdvogadoJa_Projeto_Universal_Piloto_Cliente_V6.md). Este recorte serve para testar a divisão de responsabilidades antes de revisar o documento inteiro.

## 01. Onde editar cada informação

| Quero mudar | Onde começa | Alcance |
| --- | --- | --- |
| Inclinação, cor ou tamanho do Plus | `styles.rules["style.brandPlus"]` | Marca compartilhada pelo Header. |
| Ordem do Header, título, Main e Menu | `layouts["layout.client_shell"].structure` | Telas que usam o layout. |
| Um filtro ou texto exclusivo da Home | `screens["screen.client_home"].structure.regions.main` | Home Cliente. |
| Valor inicial, alteração ou aplicação do raio | `screen.client_home.data.local` e `screen.client_home.actions` | Busca e resultados da Home. |
| Como a biblioteca desenha o mapa | Mapeamento de `cmp.map.location` por tecnologia | Adaptador da tecnologia, sujeito ao contrato do mapa. |
| O destino ao abrir um profissional | `act.client_home.openProfessional` e navegação da tela | Perfil público do profissional. |

No V6, a seção 11 reúne a tela, a seção 13 associa tecnologias, e a 17A reúne caminhos e trechos de código. Parte do mapeamento aparece tanto na tela como no catálogo da tecnologia. A organização proposta dá a cada informação um lugar para edição e liga as seções por ID e símbolo.

## 02. Layout e componentes compartilhados

O layout fixa a ordem Header, título, Main e sobreposição. Ele monta Header H3, título e Menu, e fornece o espaço para cada tela preencher o Main.

| Registro | Responsabilidade | Entradas e variações |
| --- | --- | --- |
| `layout.client_shell` | Posições, perfil de largura e estado aberto ou fechado do Menu | A área atual, o título e o Main entram na composição. |
| `cmp.header.shared` | Marca, identificação da área e eventos do cabeçalho | O subtítulo de área é distinto do título de tela. |
| `cmp.brand.identity` | Símbolo, nome, Plus e subtítulo | O nó do Plus usa a regra `style.brandPlus`. |
| `cmp.menu.navigation` | Estrutura do Menu, conta, opções e eventos | Os grupos, opções e permissões vêm do contexto. Configurações é uma seção independente, conforme DEC-NAV-001. |
| `cmp.map.location` | Superfície de mapa, pontos, destaque e seleção | A tela fornece resultados, raio e seleção. O adaptador desenha. |

O estado aberto ou fechado do Menu pertence à **instância do layout**. Editar uma definição compartilhada pode afetar todos os consumidores. Abrir o Menu durante uma sessão só muda a instância em uso.

## 03. Estilos e recursos

A tela escolhe um perfil de largura para o Main. O layout controla o contêiner, as margens e a rolagem. Tokens e estilos reaproveitados ficam na seção de estilos. Uma particularidade da Home fica associada ao bloco ou à variante que a usa.

- **Plus.** A rotação fica em `style.brandPlus`. O Next.js atual ainda tem a declaração nativa no símbolo `Plus` de `Brand.tsx`. A propagação entre motores depende de ambos consumirem a definição comum ou de uma sincronização verificada.
- **Mapa.** `resource.map.location` descreve dados, eventos e composição offline. Imagem e pontos simulados são recursos da prévia. A escolha da biblioteca fica no mapeamento por tecnologia.

## 04. Telas e código declarativo

### 04.01 Home Cliente

**Composição.** `screen.client_home` tem um Main com introdução, filtros e resultados. Os nós abaixo são uma seleção direta do V6.

~~~json
[
  {
    "id": "node.screen.client_home.home_intro",
    "componentRef": "cmp.text.heading"
  },
  {
    "id": "node.screen.client_home.professional_filters",
    "componentRef": "cmp.card.base",
    "variant": "search"
  },
  {
    "id": "node.screen.client_home.search_results",
    "componentRef": "cmp.container.section"
  }
]
~~~

**Dados.** A busca tem rascunho (`local.draftFilters`), filtros efetivamente aplicados (`local.appliedFilters`) e resultados derivados (`local.results`). O mapa e os cartões recebem o mesmo `local.results`. O destaque fica em `context.selectedProfessionalId`.

**Ações.** Alterar o raio atualiza o rascunho e o raio aplicado imediatamente. Os demais filtros preservam a ação **Aplicar filtro**, conforme DEC-BUS-003 e DEC-VIS-J03-001. Esta é a ação declarada no V6.

~~~json
{
  "id": "act.client_home.change_radius",
  "effects": [
    {
      "op": "set",
      "target": "local.draftFilters.radius",
      "value": {
        "ref": "event"
      }
    },
    {
      "op": "set",
      "target": "local.appliedFilters.radius",
      "value": {
        "ref": "event"
      }
    },
    {
      "op": "set",
      "target": "context.selectedProfessionalId",
      "value": null
    }
  ],
  "status": "specified_preview",
  "guard": {
    "op": "integerBetween",
    "args": [
      {
        "ref": "event"
      },
      0,
      4178
    ]
  },
  "onGuardFailure": {
    "op": "diagnostic",
    "code": "RADIUS_OUT_OF_RANGE"
  }
}
~~~

**Estados.** O [JSON executável do piloto](../jsons/Piloto_Jornada_Cliente.json) contém os cenários de busca em screens.client_home.states e as dimensões em screens.client_home.stateDimensions. Os filtros, a consulta e o Plano Estudante variam de forma independente na mesma Home.

| Dimensão | Estados | Efeito no piloto |
| --- | --- | --- |
| Busca | Inicial a 10 km, 13 km, somente online, sem resultados e combinação de áreas com Consultoria | Aplica os parâmetros do cenário ao mesmo mapa e à mesma lista. |
| Consulta | Carregando, concluída e falha | Carregando ou falha exibe a mensagem correspondente. Sem resposta, a contagem fica indisponível e o mapa aparece sem marcadores. Uma resposta vazia é identificada somente após concluir a consulta. |
| Plano Estudante | Sem plano, pagamento pendente, ativo e vencido | Altera o contexto da prévia. O recorte da busca, os resultados e as permissões reais não mudam. |

**Consulta e nova tentativa.** Os componentes RemoteStatus e useRemoteData do frontend dão a referência para carregamento, erro e tentativa. Ao falhar no piloto, surge **Tentar novamente**. A nova tentativa simulada passa por carregamento e volta à resposta concluída com os mesmos filtros. Se a pessoa escolhe outro estado, navega ou importa outro JSON durante a tentativa, a resposta antiga fica sem efeito. Escolher o raio de 0 km e a consulta concluída é um exemplo de estado vazio, separado de uma falha.

**Origem da assinatura.** A fonte data/telas/cliente/client_home.json usa context.studentPlan. Os IDs de estado 0 (Inicial) e 2 (Sem plano) apontam para a mesma condição sem plano. Os IDs 3, 4 e 5 correspondem a pendente, ativo e vencido. O piloto preserva essas associações em sourceStateIds, com quatro valores de contexto. Conforme DEC-EDU-006, o estado acadêmico da conta só concede acesso real quando autorizado pelo sistema. O seletor do piloto é apenas para inspeção.

**Combinações para conferir.**

| Busca | Consulta | Plano Estudante | O que deve aparecer |
| --- | --- | --- | --- |
| 0 km | Concluída | Ativo | Lista vazia, sem marcadores, com a mesma composição da Home. |
| 13 km | Falha | Pendente | Mensagem de falha e Tentar novamente. O raio e a assinatura escolhidos continuam selecionados. |
| 13 km | Concluída após nova tentativa | Pendente | Contagem, marcadores e cartões voltam com o raio de 13 km. |
| Somente online | Carregando | Vencido | Loading sem cartões e sem mensagem de lista vazia. |

**Navegação.** Destacar um profissional no mapa atualiza a Home. Abrir o perfil é outra ação e leva a outra tela. Mantê-las separadas permite testar ambas e verificar se a lista acompanha a seleção.

### 04.02 Minhas solicitações

`screen.client_requests` usa o mesmo `layout.client_shell`. Seu Main tem descrição, filtros de status e lista. Seus dados locais, seus estados e a ação de abrir o detalhe ficam na própria tela. A mudança do Plus deve aparecer nas duas telas. A alteração no raio da busca pertence apenas à Home.

## 05. Código nativo e bibliotecas

Use um mapeamento por definição e tecnologia com **ID, caminho, símbolo, modo de implementação e situação verificada**. O código completo permanece nos arquivos nativos. Uma cópia literal cabe no apêndice como evidência datada. As fichas de tela apontam para os mapeamentos, evitando guardar uma segunda versão do mesmo código.

| Registro | HTML | Next.js |
| --- | --- | --- |
| Home Cliente | O piloto executa `client_home` por `scripts/piloto_cliente_template.html`. O V2 usa seu próprio motor. | `src/app/cliente/page.tsx` é a entrada e `src/app/cliente/main.tsx` monta a tela. |
| Layout, Header e Menu | Regiões e componentes no template do piloto. | `CommercialShell` e `MainContainer` em `src/app/components/layouts`, `CommercialHeader` e `Brand` em `Headers` e `CommercialMenu` em `navigation`. |
| Mapa | `illustrativeMap` no piloto, com visual incorporado. Leaflet aparece como alternativa no catálogo HTML do V6. | `src/app/components/LocationMap.tsx` usa Leaflet 1.9.4 por CDN no código observado. |
| Minhas solicitações | Registro `client_requests` montado pelo piloto. | `src/app/cliente/solicitacoes/page.tsx` e `main.tsx`. |

Trocar a biblioteca é alterar o mapeamento da tecnologia. A alternativa precisa conservar as entradas e os eventos do componente. No mapa, o teste confere o recorte comum à lista, a seleção e a identificação de pontos simulados. Flutter permanece como referência suspensa.

## 06. Limites e próxima integração

1. **Núcleo editável.** Layouts, componentes, estilos, dados e telas. Dentro de cada tela, ler sempre na ordem composição, dados, estados, ações e destinos.
2. **Implementações.** Catálogo por tecnologia com referência ao registro universal. Evidências, decisões completas e código literal ficam nos apêndices ligados por ID.
3. **Distribuição.** Gerar o JSON do V6, validar referências e ligar o HTML a esse formato. Prévia, árvore JSON e projeção Markdown passam a ler a mesma origem quando essa ligação for implementada.

**Critério de aceite.** Percorrer raio → ação → recorte → mapa e cartões sem consultar cópias da mesma regra. Alterar o Plus em uma definição e conferir as duas telas. Comparar frontend, V2 e piloto com a mesma largura, sessão fictícia e dados de teste. Os estados deste recorte podem ser exercitados no HTML do piloto. A comparação de renderização entre os motores e a leitura direta do V6 ainda são pendentes.
