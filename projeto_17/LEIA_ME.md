# Visualizador de projetos Markdown — Contrato Universal V5

O visualizador é um motor HTML/JavaScript independente criado para o MD reestruturado. Nenhum JavaScript, motor ou visualizador do protótipo antigo foi usado. A fonte editável de cada projeto é seu próprio documento Markdown. O visualizador não altera os documentos.

## Como abrir

### Opção A — abrir diretamente, inclusive sem servidor

1. Extraia a pasta do ZIP.
2. Abra **Visualizador_Offline.html** em um navegador atualizado.
3. Clique em **Adicionar MDs** e selecione um ou vários arquivos .md da pasta markdown.
4. Use a lista **Documento** para alternar entre os projetos. Os catálogos de telas, estados e jornadas mudam junto com o MD.
5. Em navegadores que suportam seleção de diretório, **Abrir pasta** permite escolher a pasta inteira.

O arquivo offline contém somente o código e CSS do visualizador; **não** incorpora uma cópia dos dados dos projetos. A leitura dos arquivos locais depende da seleção do usuário devido às restrições de segurança dos navegadores. Abra o arquivo HTML propriamente dito no navegador, e não apenas a prévia de texto de um gerenciador de arquivos. Alguns navegadores móveis podem restringir a abertura local; nesse caso, hospede a pasta por HTTP.

### Opção B — descobrir automaticamente os MDs colocados na pasta

Com Python 3 disponível, abra o terminal na pasta extraída e execute:

    python servir.py --open

No Windows também é possível usar **ABRIR_VISUALIZADOR.bat**.

O servidor inicia em http://127.0.0.1:8000/ e abre index.html. Ele enumera automaticamente arquivos .md e .markdown da pasta markdown, inclusive subpastas. Ao colocar ou alterar um MD nessa pasta, clique em **Atualizar**. O documento é relido e não é necessário alterar o HTML. O servidor é somente leitura e usa loopback, portanto não expõe arquivos na rede por padrão.

Também funciona com:

    python -m http.server 8000 --bind 127.0.0.1

Isso permite descobrir arquivos MD diretamente em markdown/. Em hospedagens estáticas sem listagem de diretório, adicione os nomes ao arquivo markdown/catalogo.json ou selecione os MDs manualmente.

## Organização

- **index.html** — entrada modular e interface de seleção de documentos.
- **css/visualizador.css** — aparência da ferramenta externa de visualização.
- **css/tela.css** — reset e estilos técnicos do novo motor; as regras visuais do aplicativo vêm do MD.
- **js/leitor-md.js** — parser seletivo e validador de registros visuais.
- **js/motor-visual.js** — novo renderizador declarativo de telas, layouts, slots, componentes, propriedades, tokens, regras, condições, dados, estados e responsividade.
- **js/visualizador.js** — seleção de documento, tela, jornada, estado, contexto, largura/altura e escala.
- **markdown/** — única pasta de edição dos documentos mestres. Inclui o MD reestruturado do AdvogadoJá Plus, sem alterações.
- **servir.py** — servidor local e listagem automática de Markdown.
- **gerar_offline.py** — regenera a entrada autocontida de código após mudanças nos arquivos HTML/CSS/JS. Não copia o MD para HTML.
- **Visualizador_Offline.html** — entrada gerada autocontida no código, com leitor de arquivos locais.
- **testes/validar.cjs** — testes do leitor e renderizador em Node.js.
- **testes/interface.cjs** — teste lógico da seleção de vários MDs e alteração independente do catálogo.
- **documentacao/** — contrato e modelo Markdown de referência, fora da pasta de projetos.

## Registros lidos pelo motor

O motor seleciona os registros visualmente necessários de cada documento V5: manifest (identificação), screen, layout, component, style, token, resource, scenario, journey, assets e referências de apresentação. A seção de decisões, os históricos, as implementações Next.js e contratos de backend não são renderizados nem executados. Somente a parte demonstrativa de contexto do registro source/interacoes, quando existente, é selecionada para a prévia.

As propriedades e os estilos do MD são interpretados por vocabulário declarativo. Não são executados trechos de HTML/JS encontrados no documento. Cada MD tem seu próprio modelo e catálogo, inclusive quando dois projetos reutilizam um ID com nomes iguais. O protótipo é uma prévia visual: não simula login efetivo, transações, persistência, autorizações do backend ou serviços de negócio.

### Estados, tamanhos e mapas

- Selecione telas, estados, jornadas e contextos nos controles externos. O iframe isola a aparência do aplicativo da interface do visualizador.
- Os pontos de quebra são calculados pela largura lógica escolhida, não pela escala externa.
- Menus e seções locais podem abrir se declarados; navegação visual usa referências conhecidas. Nenhuma ação de negócio é executada.
- O mapa ilustrativo declarado no documento é a opção padrão. Em telas com data.locationMap, o controle **Mapa online** permite uma prévia estática usando coordenadas demonstrativas registradas e tiles públicos OpenStreetMap, quando disponíveis. Não utiliza a localização real, não inicializa serviços financeiros nem inventa marcadores. O adaptador interativo Leaflet ainda não foi conciliado/homologado.

## Validação e limites

O MD incluído contém 130 telas, 332 estados, 14 componentes (7 originais + 7 estruturais propostos), 1 layout base e 17 assets. O teste gerou 1.992 combinações tela/estado/resolução (360, 390, 430, 768, 1024, 1440 px) sem referências visuais ausentes. Dois MDs sintéticos foram testados com os mesmos IDs e dados distintos; não houve mistura de telas/cores. Também foi verificada a listagem de um novo arquivo pela API de pasta e o fluxo lógico da interface ao alternar dois arquivos com catálogos diferentes.

A geração e validação em Node.js e a execução do servidor HTTP foram realizadas. Não foi possível abrir o navegador Chromium real no ambiente de desenvolvimento, porque seu executável não estava disponível. Portanto, não se declara equivalência de pixels com o protótipo, funcionamento em todos os navegadores móveis, nem homologação visual/funcional. A primeira versão do novo motor precisa ser conferida visualmente pelo responsável; os dados, IDs e decisões do MD foram preservados.

Para repetir os testes:

    node testes/validar.cjs
    node testes/interface.cjs

A única fonte mestra é cada arquivo MD; qualquer futuro ajuste visual deverá ser documentado nele ou no contrato genérico do motor, conforme a responsabilidade.
