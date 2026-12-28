# Telas V3 — piloto Home Cliente

Abra `tecnologias/html/exports/client_home.html` diretamente para prévia autocontida, sem servidor. Para o visualizador modular, execute na raiz `python -m http.server 5521 --bind 127.0.0.1` e abra `http://127.0.0.1:5521/`. O servidor serve apenas arquivos locais.

## Autoridade e edição
- `documentacao/AdvogadoJa_Projeto_Universal.md` preserva os 285 registros da revisão recebida. `data/` é projeção documental regenerável; não é uma segunda fonte de decisões.
- `tecnologias/html/` contém código próprio do protótipo e `prototype.json`, manifesto operacional específico do piloto (não substitui os oito blocos canônicos).
- O piloto possui seis fragmentos e sete cenários locais. A associação entre cenários locais e estados oficiais ainda precisa ser conciliada. Não confundir o catálogo de 130 telas com 130 implementações HTML.
- As demais tecnologias são especificações documentais independentes, sem adaptadores no visualizador. As correspondências verificadas ainda precisam ser preenchidas.
- `historico/v2/` conserva metadados originais para rastreabilidade; não é fonte operacional.
- Depois de editar fontes, `python scripts/exportar.py` regenera a projeção e o HTML autocontido. O script é específico do piloto para a exportação HTML.
- Não executar aplicações reais nem alterar MongoDB nesta tarefa de prototipação.

## Limites
Mapa ilustrativo original, sem Leaflet/OSM ainda; dados fictícios; rotas externas ao piloto sinalizadas como não implementadas. A divisão CSS preserva ordem original; regras responsivas e alguns estilos compartilhados continuam comuns. O motor genérico monta fragmentos, mas os módulos de interação atuais pertencem à Home e Menu; novas telas exigem seus próprios módulos. Não há homologação visual em navegador, nem validação integral de schema.
