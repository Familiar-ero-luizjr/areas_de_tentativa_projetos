# Projeto 13 — módulos independentes e dados centralizados

Base: Projeto 13 Modular Atualizado (inclui Homes Contextualizadas, Planos V3 e Componentes V4).

## Abrir
Extraia o ZIP. Na pasta `projeto_13`, execute `python -m http.server 8000` e abra `http://localhost:8000/`. Caso a leitura automática dos JSONs seja bloqueada ao abrir arquivos diretamente, use **Abrir pasta** no módulo desejado e selecione `dados/modulo_1` ou `dados/modulo_2`, respectivamente. O servidor HTTP é o modo recomendado.

## Organização
- `index.html`, `estilo.css`, `motor.js`: navegação geral entre módulos.
- `modulo_1/`: Telas e Jornadas; HTML, CSS e motores locais.
- `modulo_2/`: Componentes; HTML, CSS e motores locais.
- `dados/modulo_1/`: `contrato_aplicacao.json`, `estudio.json`.
- `dados/modulo_2/`: `componentes.json`, `visoes.json`.
- `docs/`: documentação anterior, preservada como referência histórica (os caminhos antigos nela não descrevem a organização atual).

Cada módulo lê somente seus próprios JSONs, agora agrupados em `dados/`. As definições não são sincronizadas automaticamente. O index principal não lê ou modifica os contratos. Os motores de renderização `motor_tela.js` permanecem idênticos aos da versão anterior; os motores de interface foram ajustados apenas nos caminhos e instruções de carregamento. Auth inclui login, cadastro e recuperação; Splash e Boas-vindas não fazem parte do catálogo de componentes.
