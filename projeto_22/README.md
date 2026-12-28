# Telas V3 — piloto Home Cliente

Abra `tecnologias/html/exports/client_home.html` diretamente para prévia autocontida, sem servidor. Para o visualizador modular, execute na raiz `python -m http.server 5521 --bind 127.0.0.1` e abra `http://127.0.0.1:5521/`. O servidor serve apenas arquivos locais.

## Autoridade e edição
- `documentacao/AdvogadoJa_Projeto_Universal.md` preserva os 285 registros da revisão recebida. `data/` é projeção documental regenerável; não é uma segunda fonte de decisões.
- `tecnologias/html/` contém código próprio do protótipo e `prototype.json`, manifesto operacional específico do piloto (não substitui os oito blocos canônicos).
- O piloto possui seis fragmentos e sete cenários locais. A associação entre cenários locais e estados oficiais ainda precisa ser conciliada. Não confundir o catálogo de 130 telas com 130 implementações HTML.
- As demais tecnologias são especificações documentais independentes, sem adaptadores no visualizador. As correspondências verificadas ainda precisam ser preenchidas.
- `historico/v2/` conserva metadados originais para rastreabilidade; não é fonte operacional.
- Depois de editar fontes, `python scripts/exportar.py` regenera a projeção e o HTML autocontido da prévia original. A proposta documental é regenerada por `python scripts/exportar_proposta.py` a partir do Markdown V2 e produz `tecnologias/html/exports/client_home_documento.html`.
- Não executar aplicações reais nem alterar MongoDB nesta tarefa de prototipação.

## Limites
Mapa da prévia depende de Leaflet e OpenStreetMap, com alternativa ilustrativa local; dados fictícios; rotas externas ao piloto sinalizadas como não implementadas. A divisão CSS preserva ordem original; regras responsivas e alguns estilos compartilhados continuam comuns. O motor genérico monta fragmentos, mas os módulos de interação atuais pertencem à Home e Menu; novas telas exigem seus próprios módulos. Não há homologação visual em navegador, nem validação integral de schema.

## Proposta documental para revisão

O visualizador oferece client_home_documento como proposta separada para revisão. A proposta usa a revisão V2 em documentacao/propostas/AdvogadoJa_Universal_Piloto_Home_Cliente_V2.md, com 230 registros. Os registros HTML da Home coincidem com a revisão anterior. A cópia anterior foi preservada como histórico. A montagem usa a seção HTML/CSS/JS. O mapa da proposta usa Leaflet 1.9.4 e OpenStreetMap, autorizados para a prévia, e compartilha o filtro com a lista. Se a biblioteca ou os mapas não carregarem, apresenta uma alternativa ilustrativa e permite tentar novamente. A proposta requer homologação visual e conciliação de Menu e estados.

A proposta documental é a seleção inicial do visualizador e oferece estados de carregamento, erro, vazio, filtros, seleção e Menu. O HTML autocontido corresponde à tela selecionada. A interação do raio foi corrigida no Markdown V2 para aceitar valores formatados, como 1.000 km. A proposta continua sujeita à revisão visual e à conciliação de estados.

## Visualizador de telas

O visualizador apresenta a Home Cliente em um quadro com controles inferiores de tela, formato e estado. A prévia carrega a entrada HTML indicada em `tecnologias/html/registry.json`; os cenários são lidos do manifesto da entrada. Quando duas entradas apontam para a mesma tela canônica, a entrada escolhida em `visualizador/active.json` tem preferência. Para incluir uma nova tela, registre seus caminhos e seu manifesto de cenários no catálogo HTML. O botão de HTML autocontido abre a exportação indicada no catálogo, quando existente. A prévia permanece simulada e não constitui homologação visual.
