# AdvogadoJá Plus — Modelo canônico de construção de JSON de interfaces

**Documento novo · proposta de arquitetura visual para revisão**  
**Escopo:** contrato de interface independente de tecnologia, com um único exemplo: Recuperação de senha (`password_recovery`).  
**Objetivo:** orientar a construção consistente de JSON a partir de imagens, especificações e componentes conhecidos; permitir renderização e geração de código em diferentes tecnologias.

> Este documento não é uma auditoria do design de todas as telas. Nenhum padrão de outra tela foi adotado como referência visual. As definições de estrutura e estilo abaixo são propostas; não representam um schema já aprovado nem uma migração dos motores. A tela de Recuperação de senha ilustra a gramática, não limita o vocabulário nem determina o design das futuras telas.

## 1. Princípio do modelo

O JSON deve descrever **o que a interface contém, como se organiza, como se apresenta e como se comporta**, sem armazenar a implementação de um framework. É a representação canônica a partir da qual os geradores produzem HTML/CSS, React/Next.js ou Flutter.

A hierarquia deve ser semântica e recursiva. Uma caixa com texto não precisa ser um `div` com um `span`; pode ser um `column` contendo um `text`. Uma composição de imagem, título e botão continua reconhecível independentemente da tecnologia. Não se deve converter cada pixel da imagem em um nó ou desenhar toda a tela como uma imagem de fundo.

Separar: identidade, classificação, composição visual, apresentação, estados, navegação, comportamento, dados e cenários simulados. Não duplicar o mesmo significado em blocos diferentes.

### 1.1. O que se preserva e o que se propõe

| Preservado do contrato vigente | Proposto para o contrato visual |
|---|---|
| Coleções `layouts`, `pages`, `components` | Substituir `html` por `elements` (raiz recursiva) |
| Oito blocos das páginas e referências por ID | Substituir `css` por `styles` (objetos estruturados) |
| `classification.namespace: string[]`, independente de tecnologia | Vocabulário semântico de elementos, propriedades e estilos |
| `children`, `componentRef`, `properties`, `styleRefs` | IDs textuais para regras de estilo, tokens, responsividade |
| Estado inicial 0, vínculos a estrutura e navegação | Slot explícito do Layout Base, resolução de estilos e validação |

A versão `1.0.0-draft` aparece no exemplo por ser a versão da coleção usada como base. O identificador de uma futura versão compatível com esta mudança deve ser definido antes da migração. Não confundir essa proposta com o formato aceito pelos motores atuais.

## 2. Estrutura macro de qualquer documento

Mesmo um documento com uma única tela deve preservar as cinco chaves da raiz:

```json
{
  "schema": "advogadoja",
  "schemaVersion": "1.0.0-draft",
  "layouts": {},
  "pages": {},
  "components": {}
}
```

| Campo | Tipo | Finalidade |
|---|---|---|
| `schema` | string | Identifica a família do contrato. |
| `schemaVersion` | string | Identifica a versão da gramática. |
| `layouts` | mapa por ID | Contém o Layout Base e sua estrutura compartilhada. |
| `pages` | mapa por ID | Cada página é definida uma única vez. |
| `components` | mapa por ID | Definições reutilizáveis referenciadas pelas páginas, layout ou outros componentes. |

Os mapas vazios acima ilustram os tipos, não constituem um documento renderizável. Um pacote de tela precisa incluir `layouts.base`, a página e os componentes necessários, inclusive dependências transitivas. Uma coleção incremental pode conter referências a outras páginas que ainda não estão no pacote; não duplicar nem fabricar essas páginas para satisfazer uma referência. Ao agregar documentos, identidades iguais com conteúdo conflitante devem ser sinalizadas, não sobrescritas silenciosamente.

```text
AdvogadoJá
├── schema
├── schemaVersion
├── layouts
│   └── base
│       ├── identity
│       └── structure
│           ├── elements
│           └── styles
├── pages
│   └── password_recovery
│       ├── identity
│       ├── classification
│       ├── structure[]
│       │   ├── id
│       │   ├── elements
│       │   └── styles
│       ├── states[]
│       ├── navigation[]
│       ├── interactions[]
│       ├── data
│       └── mocks[]
└── components
    └── header
        ├── identity
        ├── classification
        ├── properties[]
        ├── structure
        │   ├── elements
        │   └── styles
        ├── states[]
        ├── interactions[]
        ├── data
        └── mocks[]
```

## 3. Identidade e classificação

`identity` contém `id`, `type` (`layout`, `page`, `component`) e `name`. O ID é permanente, igual à chave no mapa que contém a entidade; nome, caminho ou posição não são identificadores de relacionamento.

`classification` contém a organização funcional e hierárquica. Em uma página, `profileRef` identifica o perfil, `namespace` é o caminho canônico (array de segmentos de pastas) e `journeys` reúne as participações em jornadas. Cada jornada tem `id`, `order` e `subjourneys`; cada subjornada tem `id`, `order`, `pageOrder` e, no modelo de dados da coleção, `occurrenceId`. Uma mesma página pode ter várias ocorrências sem duplicação da entidade. Um componente possui `namespace`; demais campos de escopo seguem as definições específicas da entidade e não precisam reproduzir as jornadas de uma página. O `scope` de `header` é preservado no exemplo por existir na coleção, não formalizado como obrigatório para todos.

```text
auth/
└── password_recovery/
components/
└── header/
```

`namespace` não contém `src`, `app`, `lib` ou extensões de arquivo. O gerador adapta a organização para a tecnologia. Namespace e rota de acesso são independentes. O Layout Base mantém a identidade e estrutura próprias; não se define aqui uma nova classificação obrigatória para ele.

## 4. Layout Base

O Layout Base define o espaço externo comum, não o conteúdo funcional de cada página. A página deve receber o espaço disponível e decidir sua composição visual. O layout não deve obrigar todas as telas a mostrar Header ou Menu.

No modelo proposto, o elemento de tipo `slot`, com `properties.name: "page_content"`, identifica onde inserir a estrutura da página selecionada pelo estado. O gerador monta a página no slot; não cria uma cópia do layout dentro de `pages`. A ideia vale para qualquer tela, inclusive as que ocupam todo o espaço. A divisão em outras regiões é uma possibilidade futura; não é necessária neste exemplo.

Os tokens globais ficam em `layouts.base.structure.styles.tokens` nesta proposta, sem criar uma nova coleção macro. São valores compartilhados, não CSS global com seletores. O gerador pode produzir `theme.ts`, variáveis CSS ou um tema Flutter a partir deles.

## 5. Structure — o núcleo visual

Para uma página, `structure` é um array de variantes estruturais, cada uma com `id`, `elements` e `styles`. Para o Layout Base e o componente no contrato atual, `structure` é um objeto com `elements` e `styles` (sem ID de variante neste formato). Não mudar esse tipo apenas para tornar os exemplos semelhantes.

```json
{
  "id": 0,
  "elements": {
    "id": "root",
    "type": "column",
    "styleRefs": ["screen"],
    "children": []
  },
  "styles": {
    "tokens": {},
    "rules": {}
  }
}
```

- `id`: identifica a variante estrutural no contexto da página; `states[].structureRef` resolve esse ID.
- `elements`: um único objeto raiz, não um array de elementos soltos. O nome no plural indica o conjunto da árvore.
- `styles`: valores de estilo e regras utilizadas pela árvore. Sem strings de seletores ou declarações CSS.

### 5.1. Nós e hierarquia

Existem duas formas de nó: um elemento nativo (`type`) ou uma instância de componente (`componentRef`). São mutuamente exclusivas. A ordem de `children` é a ordem dos irmãos. Cada nó possui ID único dentro da variante; IDs não mudam apenas porque a posição ou o estilo mudou. Elementos folha podem omitir `children`; containers sem conteúdo podem usar `children: []`. Não utilizar `parentRef` ou `order` para descrever a mesma árvore.

| Campo | Tipo / aplicação | Significado |
|---|---|---|
| `id` | string, obrigatório | Identidade local do nó; eventos e campos podem referenciá-lo. |
| `type` | enum, nó nativo | Tipo semântico do elemento. |
| `componentRef` | string, instância | ID da definição reutilizável. |
| `properties` | objeto, opcional | Configuração funcional/semântica ou valores declarados pelo componente. |
| `styleRefs` | string[], opcional | IDs de regras locais, aplicadas em ordem. |
| `text` | string ou referência/expressão | Conteúdo textual quando suportado pelo tipo. |
| `value` | literal ou referência/expressão | Valor atual de controle, quando aplicável. |
| `visibleWhen` | referência/expressão booleana | Exibir o nó se a condição for verdadeira. |
| `children` | Node[], conforme tipo | Composição recursiva de nós nativos e referências. |

Instâncias de componentes recebem propriedades; sua árvore interna vem da definição. Nesta proposta inicial, não recebem `children` nem `styleRefs` externos: adaptações devem ser declaradas pelo contrato de propriedades. Uma eventual composição por slots de componente deve ser formalizada separadamente, sem misturar a definição com a instância.

### 5.2. Vocabulário visual inicial proposto

| Tipo | Finalidade | React/HTML (exemplo) | Flutter (exemplo) |
|---|---|---|---|
| `container` | Agrupamento de um conteúdo | div | Container |
| `column` | Sequência vertical | flex column | Column |
| `row` | Sequência horizontal | flex row | Row |
| `stack` | Sobreposição | posicionamento relativo/absoluto | Stack |
| `grid` | Organização em células | CSS Grid | GridView ou layout equivalente |
| `scroll` | Área rolável explícita | overflow | ScrollView |
| `text` | Texto e semântica de título | p, span, h1 | Text |
| `image` | Recurso de imagem | img | Image |
| `icon` | Símbolo visual identificado | SVG/ícone | Icon/SVG |
| `form` | Grupo semântico de campos | form | Form |
| `input` | Entrada de dados | input | TextField |
| `button` | Ação | button | Button equivalente |
| `link` | Acesso a destino/ação de navegação | a | controle navegável |
| `slot` | Região de inserção | children/slot | Widget filho |

É um vocabulário inicial, extensível por versão. Não é permitido que cada conversão invente tipos livremente. Um controle não coberto deve ser descrito como requisito de expansão, e não escondido em HTML arbitrário ou código Flutter. `container`, `row`, `column`, `stack`, `grid`, `scroll` e `form` são containers; `text`, `image`, `icon`, `input`, `button`, `link` são folhas no exemplo inicial (conteúdo de botão simples por `text`); `slot` é um ponto de inserção, sem filhos definidos na origem. Um componente especializado pode reunir outros elementos para representar controles complexos.

### 5.3. Propriedades, conteúdo e bindings

`properties` contém dados que definem a semântica do elemento, não sua aparência. Exemplo: um input tem `name`, `type`, `required`, `autocomplete` e `labelRef`; um texto de título pode ter `role: "heading"` e `level: 1`. O significado é convertido em atributos de acessibilidade e controles da tecnologia. O valor do input é ligado ao dado existente:

```json
{
  "id": "n11",
  "type": "input",
  "properties": {
    "name": "email",
    "type": "email",
    "required": true,
    "autocomplete": "email",
    "labelRef": "n10"
  },
  "value": {"ref": "data.email"},
  "styleRefs": ["input"]
}
```

Preservar a sintaxe declarativa de referências (`ref`) e expressões (`op`, `args`) onde admitidas. `data.email` neste exemplo resolve `data.values.email`, conforme o binding observado; `props.marca` resolve a propriedade recebida pela instância do Header. Operadores, tipos e contextos precisam ser validados por um catálogo controlado, sem avaliação de código arbitrário. Não inferir uma expressão a partir de uma imagem quando seu comportamento não estiver documentado.

Os recursos gráficos devem ser referenciados por uma fonte lógica (por exemplo `properties.source`), preservando o caminho de asset existente no exemplo. O gerador resolve e empacota os recursos necessários. Não usar caminhos absolutos de máquina, nem reproduzir a tela inteira como um asset. Um catálogo formal de assets e fontes permanece pendente.

## 6. Styles — apresentação independente de CSS

A proposta elimina classes CSS, seletores, `!important`, regras textuais e estilos do próprio visualizador na representação canônica. CSS e Styled Components são saídas possíveis, não a fonte do contrato visual.

```json
{
  "tokens": {},
  "rules": {
    "card": {
      "width": "100%",
      "maxWidth": 520,
      "padding": 24,
      "borderRadius": 16,
      "backgroundColor": {"tokenRef": "surface"}
    }
  }
}
```

`tokens` é um mapa de valores reutilizáveis; `rules` é um mapa de ID textual para propriedades estruturadas. Uma regra pode ser utilizada por vários nós da mesma estrutura. Cada propriedade tem tipo e valores permitidos, e não é uma string com CSS embutido. Os nomes usam camelCase por consistência, não por dependência de React.

### 6.1. Categorias de propriedades

| Categoria | Propriedades iniciais (exemplos) | Tipo/regra |
|---|---|---|
| Dimensões | `width`, `height`, `minWidth`, `maxWidth`, `minHeight`, `maxHeight` | número lógico, porcentagem ou `auto` quando aplicável |
| Espaçamento | `padding`, `paddingHorizontal`, `paddingVertical`, `marginTop`, `marginBottom`, `gap` | número lógico; expansão em lados definidos |
| Layout | `alignItems`, `justifyContent`, `alignSelf`, `flex` | enums semânticos; `flex` numérico não negativo |
| Fundo e borda | `backgroundColor`, `borderColor`, `borderWidth`, `borderRadius` | cor ou referência; dimensões numéricas |
| Tipografia | `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `textAlign`, `textTransform`, `color` | fonte, medida, peso, enum, cor |
| Posicionamento | `position`, `top`, `right`, `bottom`, `left`, `zIndex` | usar posicionamento absoluto dentro de `stack` quando necessário; ordem de sobreposição explícita |
| Visibilidade visual | `opacity`, `overflowX`, `overflowY` | número entre 0 e 1; enums de overflow |
| Recursos gráficos | `objectFit`, `shadow`, `gradient` | enum; sombra/gradiente em objetos tipados, a formalizar antes de uso |

O catálogo é inicial, não uma lista completa de propriedades CSS suportadas. Para o exemplo são suficientes medidas, tipografia, cores, espaçamento e flex. `row` e `column` definem o eixo principal; não se mistura um `column` com `flexDirection: row`. Para `grid`, sobreposição, sombras, gradientes, transformações, ícones e outros recursos complexos, o schema deverá definir contratos internos e a matriz de suporte de cada gerador. Não aceitar propriedades livres como estratégia de compatibilidade.

### 6.2. Unidades e valores

- Dimensões numéricas são unidades lógicas de interface (não pixels físicos). Ex.: `padding: 24` gera 24px lógicos na web e 24 unidades lógicas no Flutter. A captura pode ter escala desconhecida: medidas obtidas da imagem são estimativas até validar sua resolução.
- Porcentagens são strings como `"100%"`, relativas ao espaço disponível para a dimensão. `auto` depende do tipo de propriedade e do contexto de layout. Sem `calc()`, `var()`, `rem` ou funções de CSS no formato canônico inicial.
- Cores são strings hexadecimais canônicas, ou referências a tokens. Pesos de fonte numéricos e unidades de lineHeight/letterSpacing precisam ser definidos no catálogo (proposta: lineHeight e letterSpacing em unidades lógicas). `opacity` é adimensional.
- `alignItems`, `justifyContent` e `alignSelf` usam valores como `start`, `center`, `end`, `stretch`, `spaceBetween` conforme cada propriedade. O gerador mapeia a semântica, não os nomes literalmente.

### 6.3. Escopos e precedência

1. Os tokens globais são definidos pelo Layout Base. Tokens locais são declarados na própria estrutura. Um `tokenRef` resolve primeiro no mapa local e depois no mapa global; referências inexistentes e ciclos devem ser erros. Um componente não depende dos tokens privados da página que o utiliza.
2. Cada `styleRef` resolve exclusivamente uma regra da estrutura do nó. Não resolver a regra de uma página em outro componente. IDs de regras podem repetir em estruturas diferentes.
3. Aplicar os padrões do tipo de elemento; depois as regras de `styleRefs` na ordem do array (a última vence por propriedade); depois as adaptações responsivas ativas na ordem declarada; por último, os estilos de estado visual ativos. Conflitos são resolvidos deterministicamente. Expandir propriedades de espaçamento em lados antes da mesclagem; a propriedade mais específica na mesma regra vence.
4. O `componentRef` aplica os estilos da sua própria estrutura, com os tokens globais e locais. A página controla seu contexto por composição e propriedades declaradas, não por seletores que invadem o componente.

Não duplicar valores já definidos em tokens, nem transformar cada valor local em token global sem necessidade. A resolução de tokens, estilos padrão dos tipos e catálogo de propriedades deve ser comum aos geradores para reduzir diferenças de interpretação.

### 6.4. Responsividade e estados visuais

A regra pode conter `responsive`, um array de condições por largura lógica do viewport (`minWidth` e/ou `maxWidth`, limites inclusivos) e `style`, objeto de sobrescrita. Os limites são propostas de funcionamento, não medidas dedutíveis de uma única imagem. Exemplo da regra do card:

```json
{
  "padding": 24,
  "responsive": [
    {"maxWidth": 359, "style": {"padding": 16}}
  ]
}
```

A propriedade `states` dentro de uma regra trata exclusivamente estados visuais do controle (`focus`, `hover`, `pressed`, `disabled`), sem substituir `page.states[]`. Os geradores aplicam apenas estados suportados pelo dispositivo; uma aparência de desabilitado não cria a regra de negócio que desabilita um botão. Quando vários estados visuais estiverem ativos, propõe-se a ordem `hover`, `focus`, `pressed`, `disabled`, com o último sobrescrevendo propriedades conflitantes. A renderização responsiva deve priorizar layout fluido, restrições e composição antes de criar variantes completas para diferentes larguras.

## 7. Components — reutilização sem cópia

Um componente contém `identity`, `classification`, `properties`, `structure`, `states`, `interactions`, `data`, `mocks`. Na definição, `properties` é um array de declarações (`id`, `name`, `type`, `required`, `defaultValue`); na instância, é um objeto de valores indexado pelo ID de cada propriedade. Não misturar as duas funções. No exemplo, mantêm-se os nomes de propriedades do Header presentes na coleção (`marca`, `sufixo`, `logo`, `subtitulo`, `notificacoes`, `menuVisivel`), sem traduzir ou renomear a interface existente.

A página referencia o Header por ID; o gerador resolve a definição. O layout não precisa impor esse componente a todas as páginas. Antes de criar um componente a partir de uma imagem, conferir se existe um equivalente semântico e visual configurável. Sem equivalência, propor a criação de um componente ou manter elementos locais, em vez de reutilizar à força.

O Header apresentado no JSON final implementa apenas a composição pública usada em Recuperação de senha. A interface de propriedades original é mantida para ilustrar o vínculo, mas a estrutura de menu e notificações não é reconstruída neste documento. Não usar esse exemplo reduzido para substituir a definição compartilhada real de `header` na aplicação. O arquivo do front-end utiliza `AppHeader variant="routes"`; o exemplo usa as propriedades do contrato JSON e não copia a API React diretamente.

## 8. States — variantes da página

Cada estado de página contém `id`, `name`, `conditions`, `structureRef` e `navigationRef`. O estado inicial tem ID 0. Referências apontam para variantes da mesma página. O exemplo conserva o estado Inicial e seus IDs originais. A imagem de uma tela não prova a existência de estados de erro, sucesso, carregamento ou permissões; só acrescentá-los quando houver especificação ou evidência. Prioridade de condições simultâneas e transições precisam de regras próprias no motor.

Componentes têm estados próprios; o exemplo segue o estado Padrão do Header sem inventar um `navigationRef` para o componente. Estados do componente não equivalem automaticamente a estados da página.

## 9. Navigation — relações de entrada e saída

Cada bloco contém `id`, `contexts`, `routes`, `entries`, `exits`, conforme a estrutura da coleção usada neste documento. `contexts` vincula `journeyRef`, `subjourneyRef`, `occurrenceRef`; `routes` reúne IDs e caminhos; `entries` descreve origens (`pageRef`, `stateRef`, `eventRef`, `conditions`, `routeRef`); `exits` descreve destinos (`id`, `eventRef`, `pageRef`, `stateRef`, `routeRef`, `conditions`, `effects`).

A navegação é separada do namespace. A ação `navigate` de uma interação aponta para o evento/identificador de saída conforme o contrato observado (no exemplo `targetRef` corresponde ao `eventRef` das saídas). Uma referência a uma página ainda ausente continua sendo uma referência normal; não usar `status: available`, `pending` ou `exists` para informar se a página está definida. O gerador/visualizador resolve a coleção; quando não encontra o destino, sinaliza a referência ausente, sem inventar uma tela. Condições funcionais não se confundem com disponibilidade de definição.

O exemplo preserva as entradas e saídas da Recuperação de senha na coleção, removendo o marcador de disponibilidade obsoleto. O destino de redefinição de senha representa a navegação do protótipo; não valida um fluxo de recuperação real nem comprova envio de e-mail.

## 10. Interactions — eventos e ações

`interactions` é um array. `id` identifica a interação, `origin` contém `nodeRef` e `event`, `conditions` restringe execução e `actions` contém a sequência de ações (`id`, `type`, `targetRef`, e valores adicionais conforme o tipo). A estrutura visual identifica nós, mas não incorpora código de evento, chamadas de API ou scripts de framework. O exemplo mantém `n12` e `n13`, IDs dos controles de envio e retorno, para preservar as referências existentes. `click` e a ação `navigate` são os eventos e ações usados na coleção; um gerador real pode precisar implementar também submissão semântica de formulário e acionamento por teclado. Não se introduz uma operação de backend fictícia.

## 11. Data — dados, campos e operações

`data` contém os mapas `values` (valores disponíveis) e `local` (estado local), e os arrays `fields`, `sources`, `operations`. Em `fields`, `id`, `nodeRef`, `type`, `required`, `retainDuringPreview`, `binding` são os campos observados na tela de exemplo. `nodeRef` resolve o controle; `binding` indica o caminho lógico; a mesma fonte alimenta o `value` do nó. `sources` e `operations` ficam vazios quando não há contrato definido. Não inventar endpoints, tabelas, planos, regras de negócio, valores reais ou credenciais com base no visual. Os contratos internos de fontes e operações exigem especificação própria.

## 12. Mocks — cenários de simulação

A coleção contém `mocks: []` nesta tela. Preservar esse tipo observado; cenários são dados simulados para prévia/teste, não condições de negócio nem registros reais. Seu formato interno deve ser formalizado quando existirem cenários definidos. Não inventar mocks apenas para preencher a estrutura macro.

## 13. Método padrão: imagem → JSON

1. Identificar o escopo: tela inteira, área, estado ou componente. Registrar o tamanho de referência e os assets disponíveis fora do contrato enquanto o formato desses metadados não estiver definido.
2. Extrair a hierarquia: região compartilhada, containers, linhas, colunas, grupos, textos, imagens e controles. Priorizar composição e restrições de layout, não coordenadas absolutas para cada elemento.
3. Reconhecer componentes com a biblioteca vigente. Se não houver equivalência, construir a estrutura local; não deduzir um componente de outra tela apenas pela semelhança visual.
4. Gerar IDs únicos e estáveis; reutilizar os IDs da tela existente quando o significado for o mesmo. Escrever `elements` como árvore semântica e preservar o conteúdo textual.
5. Extrair estilos: identificar dimensões, espaçamentos, alinhamentos, tipografia, cores e recursos gráficos. Reutilizar tokens conhecidos; propor tokens novos apenas quando fizerem sentido compartilhado. Criar regras locais com IDs descritivos.
6. Construir a classificação, selecionar a estrutura inicial e vincular comportamento e dados **somente** quando conhecidos. Não deduzir jornadas, operações ou estados ocultos da imagem.
7. Validar o contrato: tipos, IDs, referências, propriedades e recursos. Gerar uma prévia no tamanho de referência e comparar visualmente. Testar tamanhos diferentes, acessibilidade e interação quando esses requisitos estiverem definidos.
8. Gerar as implementações com adaptadores específicos. Se um recurso não possuir equivalência direta, sinalizar a limitação ou formalizar um recurso canônico; não inserir código arbitrário em `styles`.

A meta é que diferentes agentes construam **JSONs semanticamente equivalentes**, não necessariamente textos byte a byte iguais. Para garantir consistência são necessários um schema versionado, catálogo de elementos/estilos, regras de nomes e IDs, resolução de componentes/tokens e testes de referência. Uma imagem isolada não determina hierarquia interna única, medidas exatas, comportamento, estados não visíveis, fonte original ou layout responsivo.

## 14. Exemplo único — Recuperação de senha

A referência usada é a página `password_recovery` da coleção e sua implementação no front-end fornecido. O conteúdo observado é o Header público, identificação da recuperação de acesso, título, formulário de e-mail, botão Enviar instruções e acesso Voltar ao login. A separação de estilos globais e de tela é inspirada em `theme.ts`, `global.ts` e `password_recovery.ts`, sem reproduzir seus seletores ou regras de protótipo.

```text
Layout Base
└── slot: page_content
    └── column: n0 (tela)
        ├── componentRef: header (n1)
        └── column: card_area (margem lateral)
            └── column: n5 (card)
                ├── text: n6 (Recuperação de acesso)
                ├── text: n7 (Esqueceu a senha?)
                ├── form: n8
                │   ├── column: n9
                │   │   ├── text: n10 (E-mail cadastrado)
                │   │   └── input: n11
                │   └── button: n12 (Enviar instruções)
                └── link: n13 (Voltar ao login)
```

A seguir está um documento JSON completo quanto à estrutura macro, com Layout Base, a única página escolhida e o Header necessário ao exemplo. É um exemplo de construção da **nova gramática proposta**, não um arquivo de substituição da coleção nem um protótipo já validado visualmente. Alguns valores de estilo e regras responsivas são escolhas ilustrativas (por exemplo, espaçamento, tamanho do título e comportamento a 359 unidades). As demais páginas não são usadas como modelos; `login` e `password_reset` aparecem somente como referências de navegação existentes. O asset do logotipo está no front-end fornecido, mas não é embutido neste Markdown.

```json
{
  "schema": "advogadoja",
  "schemaVersion": "1.0.0-draft",
  "layouts": {
    "base": {
      "identity": {
        "id": "base",
        "type": "layout",
        "name": "Layout Base"
      },
      "structure": {
        "elements": {
          "id": "base",
          "type": "column",
          "styleRefs": [
            "base"
          ],
          "children": [
            {
              "id": "page_content",
              "type": "slot",
              "properties": {
                "name": "page_content"
              },
              "styleRefs": [
                "pageContent"
              ]
            }
          ]
        },
        "styles": {
          "tokens": {
            "primary": "#10233f",
            "primarySoft": "#173c6b",
            "gold": "#b88932",
            "page": "#eef2f6",
            "surface": "#ffffff",
            "line": "#dbe3ee",
            "text": "#172033",
            "muted": "#667085"
          },
          "rules": {
            "base": {
              "width": "100%",
              "height": "100%",
              "backgroundColor": {
                "tokenRef": "page"
              }
            },
            "pageContent": {
              "width": "100%",
              "flex": 1,
              "minHeight": 0
            }
          }
        }
      }
    }
  },
  "pages": {
    "password_recovery": {
      "identity": {
        "id": "password_recovery",
        "type": "page",
        "name": "Recuperação de senha"
      },
      "classification": {
        "profileRef": "common",
        "namespace": [
          "auth",
          "password_recovery"
        ],
        "journeys": [
          {
            "id": "client",
            "order": 1,
            "subjourneys": [
              {
                "id": "password_recovery",
                "order": 4,
                "pageOrder": 2,
                "occurrenceId": "client.password_recovery.password_recovery"
              }
            ]
          },
          {
            "id": "lawyer",
            "order": 2,
            "subjourneys": [
              {
                "id": "password_recovery",
                "order": 4,
                "pageOrder": 2,
                "occurrenceId": "lawyer.password_recovery.password_recovery"
              }
            ]
          }
        ]
      },
      "structure": [
        {
          "id": 0,
          "elements": {
            "id": "n0",
            "type": "column",
            "styleRefs": [
              "screen"
            ],
            "children": [
              {
                "id": "n1",
                "componentRef": "header",
                "properties": {
                  "marca": "AdvogadoJá",
                  "sufixo": "Plus",
                  "logo": "/identidade/aj-header-logo.svg",
                  "subtitulo": "",
                  "notificacoes": 0,
                  "menuVisivel": false
                }
              },
              {
                "id": "card_area",
                "type": "column",
                "styleRefs": [
                  "cardArea"
                ],
                "children": [
                  {
                    "id": "n5",
                    "type": "column",
                    "styleRefs": [
                      "card"
                    ],
                    "children": [
                      {
                        "id": "n6",
                        "type": "text",
                        "styleRefs": [
                          "eyebrow"
                        ],
                        "text": "Recuperação de acesso"
                      },
                      {
                        "id": "n7",
                        "type": "text",
                        "properties": {
                          "role": "heading",
                          "level": 1
                        },
                        "styleRefs": [
                          "heading"
                        ],
                        "text": "Esqueceu a senha?"
                      },
                      {
                        "id": "n8",
                        "type": "form",
                        "styleRefs": [
                          "form"
                        ],
                        "children": [
                          {
                            "id": "n9",
                            "type": "column",
                            "styleRefs": [
                              "field"
                            ],
                            "children": [
                              {
                                "id": "n10",
                                "type": "text",
                                "styleRefs": [
                                  "label"
                                ],
                                "text": "E-mail cadastrado"
                              },
                              {
                                "id": "n11",
                                "type": "input",
                                "properties": {
                                  "name": "email",
                                  "type": "email",
                                  "required": true,
                                  "autocomplete": "email",
                                  "labelRef": "n10"
                                },
                                "styleRefs": [
                                  "input"
                                ],
                                "value": {
                                  "ref": "data.email"
                                }
                              }
                            ]
                          },
                          {
                            "id": "n12",
                            "type": "button",
                            "properties": {
                              "type": "button"
                            },
                            "styleRefs": [
                              "primaryButton"
                            ],
                            "text": "Enviar instruções"
                          }
                        ]
                      },
                      {
                        "id": "n13",
                        "type": "link",
                        "styleRefs": [
                          "back"
                        ],
                        "text": "Voltar ao login"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          "styles": {
            "tokens": {},
            "rules": {
              "screen": {
                "width": "100%",
                "height": "100%",
                "backgroundColor": {
                  "tokenRef": "page"
                },
                "overflowY": "auto"
              },
              "card": {
                "width": "100%",
                "maxWidth": 520,
                "alignSelf": "center",
                "marginTop": 32,
                "marginBottom": 32,
                "padding": 24,
                "gap": 16,
                "backgroundColor": {
                  "tokenRef": "surface"
                },
                "borderRadius": 16,
                "responsive": [
                  {
                    "maxWidth": 359,
                    "style": {
                      "padding": 16,
                      "marginTop": 16
                    }
                  }
                ]
              },
              "eyebrow": {
                "fontSize": 12,
                "fontWeight": 800,
                "letterSpacing": 1.08,
                "textTransform": "uppercase",
                "color": {
                  "tokenRef": "gold"
                }
              },
              "heading": {
                "fontSize": 26,
                "fontWeight": 700,
                "color": {
                  "tokenRef": "primary"
                }
              },
              "form": {
                "gap": 16
              },
              "field": {
                "gap": 8
              },
              "label": {
                "fontSize": 14,
                "color": {
                  "tokenRef": "text"
                }
              },
              "input": {
                "width": "100%",
                "padding": 14,
                "borderWidth": 1,
                "borderColor": {
                  "tokenRef": "line"
                },
                "borderRadius": 10,
                "fontSize": 14,
                "states": {
                  "focus": {
                    "borderColor": {
                      "tokenRef": "gold"
                    }
                  }
                }
              },
              "primaryButton": {
                "width": "100%",
                "minHeight": 54,
                "padding": 14,
                "borderRadius": 13,
                "fontSize": 14,
                "fontWeight": 800,
                "backgroundColor": {
                  "tokenRef": "primary"
                },
                "color": "#ffffff",
                "states": {
                  "disabled": {
                    "opacity": 0.55
                  }
                }
              },
              "back": {
                "fontSize": 14,
                "color": {
                  "tokenRef": "primary"
                },
                "alignSelf": "start",
                "states": {
                  "focus": {
                    "outlineWidth": 3,
                    "outlineColor": {
                      "tokenRef": "gold"
                    }
                  }
                }
              },
              "cardArea": {
                "width": "100%",
                "paddingHorizontal": 16
              }
            }
          }
        }
      ],
      "states": [
        {
          "id": 0,
          "name": "Inicial",
          "conditions": [],
          "structureRef": 0,
          "navigationRef": 0
        }
      ],
      "navigation": [
        {
          "id": 0,
          "contexts": [
            {
              "journeyRef": "client",
              "subjourneyRef": "password_recovery",
              "occurrenceRef": "client.password_recovery.password_recovery"
            },
            {
              "journeyRef": "lawyer",
              "subjourneyRef": "password_recovery",
              "occurrenceRef": "lawyer.password_recovery.password_recovery"
            }
          ],
          "routes": [
            {
              "id": "route_password_recovery",
              "path": "/esqueceu-senha"
            },
            {
              "id": "route_password_reset",
              "path": "/redefinir-senha"
            },
            {
              "id": "route_login",
              "path": "/entrar"
            }
          ],
          "entries": [
            {
              "pageRef": "login",
              "stateRef": 0,
              "eventRef": "recover_password",
              "conditions": [],
              "routeRef": "route_password_recovery"
            }
          ],
          "exits": [
            {
              "id": "send_instructions.0",
              "eventRef": "send_instructions",
              "pageRef": "password_reset",
              "stateRef": 0,
              "routeRef": "route_password_reset",
              "conditions": [],
              "effects": []
            },
            {
              "id": "back_to_login.1",
              "eventRef": "back_to_login",
              "pageRef": "login",
              "stateRef": 0,
              "routeRef": "route_login",
              "conditions": [],
              "effects": []
            }
          ]
        }
      ],
      "interactions": [
        {
          "id": "send_instructions",
          "origin": {
            "nodeRef": "n12",
            "event": "click"
          },
          "conditions": [],
          "actions": [
            {
              "id": 0,
              "type": "navigate",
              "targetRef": "send_instructions"
            }
          ]
        },
        {
          "id": "back_to_login",
          "origin": {
            "nodeRef": "n13",
            "event": "click"
          },
          "conditions": [],
          "actions": [
            {
              "id": 0,
              "type": "navigate",
              "targetRef": "back_to_login"
            }
          ]
        }
      ],
      "data": {
        "values": {
          "email": ""
        },
        "local": {},
        "fields": [
          {
            "id": "field_email_n11",
            "nodeRef": "n11",
            "type": "email",
            "required": true,
            "retainDuringPreview": false,
            "binding": "data.email"
          }
        ],
        "sources": [],
        "operations": []
      },
      "mocks": []
    }
  },
  "components": {
    "header": {
      "identity": {
        "id": "header",
        "type": "component",
        "name": "Header principal"
      },
      "classification": {
        "namespace": [
          "components",
          "header"
        ],
        "scope": "global"
      },
      "properties": [
        {
          "id": "marca",
          "name": "marca",
          "type": "string",
          "required": true,
          "defaultValue": null
        },
        {
          "id": "sufixo",
          "name": "sufixo",
          "type": "string",
          "required": true,
          "defaultValue": null
        },
        {
          "id": "logo",
          "name": "logo",
          "type": "string",
          "required": true,
          "defaultValue": null
        },
        {
          "id": "subtitulo",
          "name": "subtitulo",
          "type": "string",
          "required": true,
          "defaultValue": null
        },
        {
          "id": "notificacoes",
          "name": "notificacoes",
          "type": "number",
          "required": true,
          "defaultValue": null
        },
        {
          "id": "menuVisivel",
          "name": "menuVisivel",
          "type": "boolean",
          "required": true,
          "defaultValue": null
        }
      ],
      "structure": {
        "elements": {
          "id": "n0",
          "type": "row",
          "styleRefs": [
            "header"
          ],
          "children": [
            {
              "id": "n6",
              "type": "image",
              "properties": {
                "source": {
                  "ref": "props.logo"
                },
                "alt": ""
              },
              "styleRefs": [
                "logo"
              ]
            },
            {
              "id": "n7",
              "type": "row",
              "styleRefs": [
                "brand"
              ],
              "children": [
                {
                  "id": "n8",
                  "type": "text",
                  "styleRefs": [
                    "brandName"
                  ],
                  "text": {
                    "ref": "props.marca"
                  }
                },
                {
                  "id": "n9",
                  "type": "text",
                  "styleRefs": [
                    "brandPlus"
                  ],
                  "text": {
                    "ref": "props.sufixo"
                  }
                }
              ]
            }
          ]
        },
        "styles": {
          "tokens": {},
          "rules": {
            "header": {
              "width": "100%",
              "minHeight": 64,
              "paddingHorizontal": 18,
              "paddingVertical": 10,
              "gap": 9,
              "alignItems": "center",
              "backgroundColor": {
                "tokenRef": "primary"
              }
            },
            "logo": {
              "width": 28,
              "height": 28,
              "objectFit": "contain"
            },
            "brand": {
              "alignItems": "start",
              "gap": 2
            },
            "brandName": {
              "fontSize": 16,
              "fontWeight": 800,
              "color": "#ffffff"
            },
            "brandPlus": {
              "fontSize": 10,
              "fontWeight": 800,
              "color": "#d9b65b"
            }
          }
        }
      },
      "states": [
        {
          "id": 0,
          "name": "Padrão",
          "conditions": []
        }
      ],
      "interactions": [],
      "data": {},
      "mocks": []
    }
  }
}
```

## 15. Validação e próximos critérios de fechamento

| Verificação | Regra |
|---|---|
| Estrutura macro | As cinco chaves existem; coleções são mapas por ID. |
| Identidade | Chave de entidade corresponde a `identity.id`; IDs locais são únicos por escopo. |
| Classificação | Namespace é array de segmentos não vazios; nenhuma raiz específica de framework. |
| Árvore | Uma raiz, nós com `type` ou `componentRef`, filhos ordenados e tipos admitidos. |
| Estilos | `styleRefs` locais resolvem; tokens resolvem; propriedades e unidades pertencem ao catálogo. |
| Componentes | Referências resolvem no pacote/coleção; propriedades respeitam o tipo declarado; sem ciclos de composição. |
| Estados | Referências de estrutura e navegação resolvem; estado inicial definido. |
| Interações e dados | Origens e campos resolvem nós; bindings e ações respeitam o contrato. |
| Navegação | Rotas e referências locais válidas; destinos ainda ausentes são relatados como referências não resolvidas, sem estados artificiais. |
| Prévia | Comparar a tela de referência e o resultado renderizado; testar dimensões e comportamento documentados. |

**Decisões que precisam ser aprovadas antes de implementar:** nomes `elements` e `styles`; tipos nativos e suas propriedades; escopo dos tokens; catálogo de medidas e estilos; convenção de responsividade e estados visuais; slot de layout; gramática de bindings e recursos; política de versões e migração. Depois, formalizar um JSON Schema, complementar com validação semântica de referências e testes dos geradores. JSON Schema sozinho não garante equivalência visual entre tecnologias nem resolve todas as relações entre entidades.

## 16. Base de referência e limites

- `colecao_json_2026-12-02.json`: primeiro documento `contrato_aplicacao2.json`, exclusivamente as partes de Layout Base, Recuperação de senha e Header necessárias para explicar a organização.
- `password_recovery_contrato_completo.json`: estrutura macro e instância da tela utilizadas como ponto de partida.
- `advogadoja-frontend.zip`: `src/app/esqueceu-senha/page.tsx`, `src/app/components/Headers/AppHeader.tsx`, `src/app/styles/password_recovery.ts`, `src/app/styles/theme.ts`, `src/app/styles/global.ts` e `src/app/layout.tsx`. Referência de composição e separação de responsabilidades, não de dependência tecnológica para o JSON.

O exemplo foi conferido quanto à sintaxe JSON e às referências locais de estilos, tokens, nós, propriedades e rotas utilizadas. Não foi implementado nem executado em um motor novo; não garante reprodução pixel a pixel. Não houve alteração de arquivos da coleção, motores ou GitHub. Este documento é uma proposta independente destinada à discussão do modelo.
