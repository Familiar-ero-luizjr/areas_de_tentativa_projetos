# AdvogadoJá — Studio Visual integrado

Biblioteca de referências e inventário estrutural de estados de interface. O pacote contém os 266 HTMLs originais distribuídos nos três blocos do projeto fornecido. Nenhum HTML de tela foi modificado nesta integração.

## Abrir

- **GitHub Pages:** publique esta pasta inteira mantendo a estrutura e abra `index.html` na URL do projeto. Não é necessário um servidor de aplicação ou motor de captura.
- **Local, sem servidor:** abra `index.html` no Chrome ou Edge. Entre na Área 02, use **Selecionar pasta local** e escolha `projeto_12` ou `area_1` para conceder acesso aos arquivos. O seletor de diretório usa a API nativa do navegador (`webkitdirectory`). A leitura ocorre na sessão do navegador, sem upload. Em navegadores que restringirem acesso a iframes no modo `file://`, use GitHub Pages ou uma hospedagem estática de desenvolvimento.
- **Live Server (opcional):** abra a raiz pelo Live Server do VS Code. Não há dependências Python, Node.js, Playwright ou npm para executar este produto.

## Área 01 — Biblioteca

Selecione um bloco, filtre categoria/perfil/modelo e navegue pelas telas originais. O link **Inventariar esta tela** abre a Área 02 com a seleção correspondente.

## Área 02 — Inventário

1. Selecione um bloco e, se desejar, categoria, perfil, modelo e telas. É possível marcar filtradas e selecionar vários blocos em sequência; a seleção é mantida quando os filtros mudam.
2. Escolha a profundidade: **Básica** (inicial + rolagem), **Completa** (até 2 ações encadeadas, 24 estados/65 tentativas por tela), **Profunda** (até 4 ações, 60 estados/180 tentativas) ou personalize os limites. A exploração prioriza controles visíveis e estados simples antes das combinações.
3. Escolha viewport e organização (bloco, bloco/categoria, tela ou seleção inteira), marque a confirmação de que os protótipos são confiáveis e clique em **Gerar documento**.
4. Confira o documento contínuo. Cada estado mantém o DOM renderizado, valores de campos, estilos computados, pseudoelementos suportados e posições de rolagem. Não há rasterização de tela. O botão **Explorar manualmente** permite registrar estados adicionais das telas presentes no lote.
5. Clique em **Imprimir / salvar PDF** ou use Ctrl+P. Selecione A4 retrato, escala 100%, habilite gráficos de plano de fundo se necessário e desative cabeçalhos e rodapés do navegador. O CSS determina uma página por estado e omite os controles da ferramenta.
6. **Exportar HTML** salva o lote atual como documento autocontido com sua própria impressão. O HTML exportado não depende do motor, das pastas originais ou de um servidor para os protótipos autocontidos fornecidos. **Relatório JSON** exporta ações, avisos, falhas, duplicatas e limites da execução.
7. Exporte ou imprima o lote atual antes de clicar em **Próximo lote**. A execução não armazena todos os documentos simultaneamente. Ao avançar, o lote visual atual é substituído. O relatório cumulativo permanece na sessão. Não há persistência automática de estados ao fechar/recarregar a página. Ao interromper, a tela em andamento pode ficar parcial e a próxima etapa avança para as seguintes.

## Controle de volume

- Lote padrão: até 60 estados, sem atravessar a divisão escolhida. Limite adicional de aproximadamente 32 MiB de HTML estrutural por lote, exceto se um único estado ultrapassar o limite (ele permanece indivisível).
- Orçamento por tela: até 180 segundos e aproximadamente 48 MiB de estados estruturais, além dos limites configuráveis de tentativas e profundidade.
- Deduplicação por assinatura visual aproximada de elementos visíveis, texto, posição, valores e propriedades de aparência, dentro de cada tela. Não deduplica modelos diferentes.
- O número de páginas final depende dos estados alcançados. Nenhum número de estados é garantido.

## Novos blocos

Coloque `bloco_04`, `bloco_07` etc. em `area_1/`. Não precisam ser consecutivos. O contrato recomendado está em `area_1/bloco_01/bloco.json`; arquivos HTML não cadastrados são identificados nas descobertas dinâmicas.

- GitHub Pages: a API pública do GitHub lista `area_1/` no repositório publicado. O catálogo compartilhado utiliza um cache de sessão de 90 segundos; **Atualizar blocos / Atualizar catálogo** força uma nova consulta. Se a API estiver indisponível ou limitada, é usado o catálogo distribuído dos três blocos originais.
- Live Server: a descoberta utiliza listagens de diretório e verifica os nomes de 1 a 99 (incluindo `bloco_1`/`bloco_01` para os primeiros nove).
- Modo local: o seletor de pasta encontra todos os nomes `bloco_N` e os HTMLs contidos nela, sem limite de numeração. A autorização é válida para a sessão da página de inventário. A biblioteca usa o catálogo distribuído quando aberta diretamente; para descobrir novos blocos na biblioteca use GitHub Pages ou Live Server.
- Em outra hospedagem estática sem listagem de diretórios ou API de repositório, o navegador não consegue listar pastas arbitrárias. Use a seleção de pasta na Área 02 ou atualize o catálogo distribuído como artefato de publicação.

## Limitações e segurança

- Exploração automática de interfaces arbitrárias não é exaustiva. Eventos dependentes de hardware, hover CSS, diálogos nativos, menus nativos de `select`, arquivos locais, canvas, vídeo, Shadow DOM e integrações externas podem não ser reproduzidos. Opções de `select` são exploradas pelos valores selecionados, não pela janela nativa aberta. O relatório registra falhas e avisos observáveis.
- Os HTMLs de origem são executados em iframe com acesso ao DOM para inspeção. A política de conteúdo e os interceptadores bloqueiam requisições externas, envios de formulário e diálogos/janelas comuns; não constituem isolamento de segurança contra JavaScript malicioso, pois o motor precisa acessar o DOM. Use apenas protótipos confiáveis e dados fictícios. Recursos externos não incorporados podem ser bloqueados. Não use esta ferramenta em aplicações reais com credenciais/dados sensíveis.
- A serialização congela um subconjunto amplo de propriedades CSS computadas. A fidelidade é alta para HTML/CSS convencional, mas estilos especiais e elementos não serializáveis podem divergir. A impressão pode variar por navegador; o Chromium é o alvo principal.
- O modo automático não segue links para outras telas; cada HTML é inventariado separadamente. Navegações internas que substituam o documento podem gerar falhas registradas. Os erros das fontes não foram mascarados nem corrigidos nesta integração.
- Testes de execução foram realizados em Chromium com injeção de arquivos em uma página de teste, pois o ambiente bloqueou a navegação direta para URLs locais/de teste. O fluxo por seleção de pasta, a divisão em lotes, a exportação HTML e a impressão A4 foram verificados; a publicação real e o acesso direto `file://` devem ser conferidos no navegador do usuário. Não foi executado um inventário completo das 266 telas.

## Estrutura

```text
projeto_12/
├── index.html, estilo.css, motor.js
├── compartilhado/
│   ├── catalogo.js                 # descoberta dinâmica e leitura de fontes
│   └── catalogo.dados.js            # catálogo distribuído derivado dos manifestos
├── area_1/                         # biblioteca original preservada
│   ├── index.html, estilo.css, motor.js
│   └── bloco_01/, bloco_02/, bloco_03/
├── area_2/
│   ├── index.html                  # interface e CSS específico de impressão (print-style)
│   ├── estilo.css, motor.js
│   └── engines/
│       ├── explorador.js          # execução limitada das interações
│       ├── serializador.js         # DOM + estilos computados
│       └── documento.js           # montagem, exportação HTML, impressão
├── PLANO.md
└── tests/validacao.json
```

A Área 02 anterior em Python foi substituída, e os inicializadores/servidor Python da Área 01 foram removidos. A versão anterior permanece preservada no ZIP de entrada original.
