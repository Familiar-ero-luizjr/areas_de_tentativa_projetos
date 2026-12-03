# Projeto 13 — módulos independentes e dados centralizados

Base: Projeto 13 Modular com Dados Centralizados (inclui Homes Contextualizadas, Planos V3, Componentes V4 e Mapa de Definições Documento V2).

## Abrir
Extraia o ZIP. Na pasta `projeto_13`, execute `python -m http.server 8000` e abra `http://localhost:8000/`. Caso a leitura automática dos JSONs seja bloqueada ao abrir arquivos diretamente, use **Abrir pasta** no módulo desejado e selecione `dados/modulo_1` ou `dados/modulo_2`, respectivamente. No módulo 3, caso o JSON não seja carregado automaticamente, use **Importar mapa JSON** e selecione `dados/modulo_3/mapa_master.json`. O servidor HTTP é o modo recomendado.

## Organização
- `index.html`, `estilo.css`, `motor.js`: navegação geral entre módulos.
- `modulo_1/`: Telas e Jornadas; HTML, CSS e motores locais.
- `modulo_2/`: Componentes; HTML, CSS e motores locais.
- `modulo_3/`: Mapa de Definições; `index.html`, `estilo.css`, `motor.js`.
- `dados/modulo_3/`: `mapa_master.json`.
- `dados/modulo_1/`: `contrato_aplicacao.json`, `estudio.json`.
- `dados/modulo_2/`: `componentes.json`, `visoes.json`.
- `docs/`: documentação anterior, preservada como referência histórica (os caminhos antigos nela não descrevem a organização atual).

Cada módulo lê somente seus próprios JSONs, agora agrupados em `dados/`. As definições não são sincronizadas automaticamente. O index principal não lê ou modifica os contratos. Os motores de renderização `motor_tela.js` permanecem idênticos aos da versão anterior; os motores de interface foram ajustados apenas nos caminhos e instruções de carregamento. Auth inclui login, cadastro e recuperação; Splash e Boas-vindas não fazem parte do catálogo de componentes.

## Módulo 3 — Mapa de Definições
O menu principal abre **Mapa de Definições → Árvore e definições**. O mapa contém 82 telas e seis componentes. As definições são exibidas como documentos por módulo, com edição opcional. O JSON do mapa é independente; importa somente `identity` e `classification` do contrato quando o usuário escolhe **Atualizar catálogo**. Os módulos e definições já registrados são preservados nessa operação.

**Salvar alterações** mantém a cópia no navegador (quando o armazenamento local está disponível). **Exportar mapa JSON** gera `mapa_master.json`; para persistir no projeto, substitua manualmente `dados/modulo_3/mapa_master.json` pelo exportado. A cópia local do navegador tem prioridade na abertura, para evitar perder edições; para recuperar uma versão do arquivo, importe-a explicitamente. Não há gravação direta no disco nem sincronização automática com os outros módulos.
