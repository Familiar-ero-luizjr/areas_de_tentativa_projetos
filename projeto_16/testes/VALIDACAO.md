# Verificação da entrega

- JSON recomposto a partir dos arquivos modulares comparado com o modelo integral da edição v1.2: igualdade confirmada na edição v1.0; v1.1 acrescenta somente os três blocos de classificação descritos abaixo. `motor_tela.js` e CSS de prévia preservados; a casca externa foi substituída.
- Sintaxe dos dois motores validada com `node --check`.
- Validação estrutural com `python testes/validar.py`: passou na v1.1 sem avisos. Os três blocos `classification` foram inferidos a partir do padrão da tela `client_onboarding_location` e da participação na jornada C01, confirmada em `dados/jornadas.json`. Agora a presença e o formato de `classification` são obrigatórios em todas as páginas.
- Teste do conteúdo HTML gerado na edição v1.0 no Chromium/Playwright: renderização das 24 telas, expansão/recolhimento no cadastro pessoal (4 seções), cadastro profissional (6 seções), largura real 1280 px, retorno a 390 px, modal técnico, seleção de roteiro A03 e avanço, condições da Home Advogado e viewport móvel de 390 px. Nenhum erro JavaScript observado. Conferência visual de Login e Cadastro profissional.
- A navegação direta por `file://` foi bloqueada pela política do navegador de teste (`ERR_BLOCKED_BY_ADMINISTRATOR`); o teste executou o conteúdo autocontido via `page.set_content`. A execução da variante modular por Live Server não foi testada nesse ambiente. Recomenda-se verificar ambas após extrair o ZIP.
- As operações são simulações e as decisões ainda não aplicadas ao contrato das Homes não foram implementadas neste pacote.

- V1.1: distribuição autocontida regenerada e comparada ao conjunto de JSONs modulares. Motores, CSS, assets, demais páginas e roteiros preservados. Não foi repetida a homologação no navegador nesta revisão exclusivamente de metadados.


## Auditoria visual Projeto 16 — 11/12/2026

- `python testes/validar.py`: passou — 24 telas, 12 roteiros, 6 componentes, 16 assets.
- `python docs/gerar_contrato.py`: passou; `dist/contrato_aplicacao.json` regenerado a partir das fontes (24 páginas).
- `python docs/gerar_contrato.py --check --schema`: passou; equivalência com as fontes e validação do schema confirmadas.
- `python exportar.py`: passou; `dist/Visualizador_Autocontido.html` regenerado após os ajustes visuais (2.023.096 bytes).
- `node --check motores/motor_tela.js` e `node --check motores/motor_visualizador.js`: passaram.
- Revisão visual manual registrada em `AUDITORIA_VISUAL.md`; cobre amostras indicadas na matriz, não todas as 280 combinações nem todas as interações. Escala 100% e equivalência modular/offline não foram verificadas nesta execução.
- Interação manual observada: a seção “Contato” do cadastro pessoal expandiu e apresentou os campos de e-mail e telefone. Não constitui teste das demais seções.
- Correção aplicada: espaçamento do link de recuperação no Login, `style_20.block = true` em suas cinco estruturas.
- A02–A05 corrigidos nas amostras comparadas; A06–A08 permanecem abertos conforme `AUDITORIA_VISUAL.md`; conteúdo legal depende de texto aprovado (C01-P05).
