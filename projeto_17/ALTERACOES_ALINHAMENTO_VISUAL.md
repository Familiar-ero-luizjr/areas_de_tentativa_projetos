# Registro das alterações no alinhamento visual

21/12/2026. Escopo: projeto_17. O frontend permaneceu sem alteração; os ajustes foram no conversor, motor e MD gerado.

## Alterações mantidas
- ferramentas/converter_frontend.cjs: normalização de CRLF ao ler o protótipo, preservando o mapa de rotas e o wrapper comercial; extração do menu comercial como componente compartilhado, com ação local de abrir e fechar e variação por rota; contexto de menu e prévia fictícia Cliente + Estudante, sem dados da sessão real.
- Conversor: mapeamentos de place-items, text-decoration, text-transform, letter-spacing e flex; peso para `strong` no nome do menu; preservação de espaços entre textos JSX. O editor também reformatou o arquivo.
- js/motor-visual.js: suporte a placeItems e textDecoration; flex aceito como valor sem unidade.
- markdown/AdvogadoJa_Frontend_Universal.md: regenerado pelo conversor, incluindo menu compartilhado e prévia fictícia.

## Verificações e limites
node --check do conversor passou; node testes/validar.cjs passou 2388 composições em dois MDs, com 0 avisos. É estrutural, não comparação de pixels nem prova de conformidade integral. O menu abriu em /planos e /advogado/agenda; em /planos/contratar os espaços ficaram separados.

A tentativa de incluir as etapas Client* foi revertida por não renderizá-las; a edição parcial de matrix para o Plus foi descartada. O que falta e como fazer está em PENDENCIAS_ALINHAMENTO_VISUAL.md.