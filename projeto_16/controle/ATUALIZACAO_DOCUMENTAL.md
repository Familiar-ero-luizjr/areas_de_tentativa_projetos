# Projeto 16 — conciliação do Controle

Base: última versão de `projeto_16.zip` e atualização independente do Controle com 130 telas e 344 estados. A pasta `prototipo` não foi alterada.

- **01 Componentes:** seis componentes, macro layout e CSS conferidos com o contrato vigente; variantes de header obtidas dos pontos de uso; índice de consumidores recalculado. Motor local atualizado para interpretar a estrutura atual, mantendo API de prévia do componente.
- **02 Definições:** contrato independente atualizado; 15 blocos (incluindo paridade), 29 jornadas e 110 roteiros. As 27 jornadas/108 roteiros vigentes são complementadas por dois cenários documentais de acesso e recuperação do Cliente. A recuperação usa o único estado atual. Cinco antigos IDs de páginas passam a referências de seções em `lawyer_professional`. Configurações da conta e Perfis e áreas permanecem requisitos normativos de DEC-NAV-001, não novas telas inventadas. Roteiros reconciliados usam avanço guiado, não associações antigas de ações por nós.
- **03 Central:** 45 registros originais intactos; base comum e três macroseções técnicas. Escopos cruzados mantêm o mesmo ID. A documentação da construção HTML é distinguida de novas decisões técnicas aprovadas.
- **04 Questionário:** 40 perguntas com referência direta às decisões; Q067 conciliada por associação semântica a DEC-ID-001. Q094–Q097 são questões novas abertas. As respostas locais e rascunhos não se tornam aprovações da Central; em caso de conflito, a decisão oficial prevalece e o histórico local permanece consultável. A migração aceita o hash da versão anterior e conserva IDs.
- **05 Revisão visual:** arquivos e prévias preservados integralmente.

## Validação
Validar `VALIDACAO_DOCUMENTAL.json`. Os testes de Chromium usam a composição offline, com armazenamento local simulado para o teste de migração; o ambiente não permitiu acesso direto por servidor ou file://. A migração do armazenamento real do navegador do responsável não foi executada. Não houve nova homologação visual pixel a pixel nem criação de protótipos React ou Flutter.

## Instalação
Faça backup das respostas JSON do Questionário e da pasta Controle. Extraia a pasta `controle` sobre a existente, preservando o restante do Projeto 16. Os dados e a cópia offline foram atualizados; para novas edições, execute `python gerar_offline.py`.
