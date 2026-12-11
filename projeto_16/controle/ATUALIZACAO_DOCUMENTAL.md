# Atualização documental vigente — Projeto 16

A Central de decisões é a fonte de aprovações; a Central de evolução registra mudanças e evidências. O Controle mantém suas próprias definições e prévias independentes.

## Situação vigente
- 130 telas, 344 estados, 6 componentes, 1 layout, 15 blocos, 29 jornadas documentais e 110 roteiros preservados.
- 65 decisões oficiais; 57 de 97 questões cobertas, 40 pendentes. Q039 é a próxima.
- Q027–Q037 aprovadas; Q033 complementada pela Q034 (sexto estado Expirada); Q038 e Q040 conciliadas por respostas já aprovadas.
- DEC-ARQ-004: parâmetros e comportamentos necessários definidos antes do encerramento de uma questão.
- As regras aprovadas estão na Central, vinculadas às perguntas e às definições de telas/blocos; o visual vigente não foi modificado.

## Validação
Consultar `VALIDACAO_DOCUMENTAL.json` e o registro da Central de evolução. Testes estruturais e projeções não comprovam implementação das novas regras, entrega de push, custo real ou paridade visual/funcional. Os casos de teste constam dos critérios de aceite das decisões e da política de testes.

## Instalação
Aplicar os arquivos atualizados na raiz do Projeto 16, sobre a base com EVO-000002. A cópia offline é gerada a partir das fontes; não editar `shared/offline.js`. Executar `python governanca/validar_consistencia.py`.
