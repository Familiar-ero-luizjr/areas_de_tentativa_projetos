# Pendências do alinhamento visual do MD ao frontend

Registro de 21/12/2026. Escopo: `markdown/AdvogadoJa_Frontend_Universal.md`, gerado por `ferramentas/converter_frontend.cjs`, e o visualizador de `js/motor-visual.js`. O frontend é referência e não deve ser alterado. O visualizador representa telas e interações locais de apresentação; não deve executar lógica, APIs ou efeitos reais do frontend.

## Situação
O menu comercial abre e fecha nas amostras /planos  /advogado/agenda. A prévia opcional Cliente + Estudante usa dados fictícios. Isso não demonstra equivalência de todas as telas, estados, perfis ou larguras. O teste `node testes/validar.cjs` passou 2388 composições e zero avisos na última geração validada; é estrutural em Node, não compara pixels nem comprova sozinho todo o contrato V5.

## Pendências e execução
1. Inventariar rotas ativas, estados, perfis e permissões; cruzar com IDs e referências do MD. Comparar cada estado equivalente em várias larguras, com dados fictícios, registrando capturas e divergências de layout, fontes, ícones e conteúdo. Não inferir equivalência por contagem.
2. Plus do header: `sourceCss` contém transform matrix, mas a regra traduzida não. Traduzir os seis números finitos para `rule.transform.matrix`, já suportado pelo motor, sem executar JSX/CSS arbitrário. Regenerar e comparar posição e rotação em headers e larguras afetadas. A tentativa parcial foi descartada.
3. Investigar tags não traduzidas, como Main e ClientLegalStep, ClientLocationStep e ClientPreferencesStep. Confirmar uso em rota ativa antes de criar representações e estados visuais estáticos. Não apenas ocultar avisos: a tentativa de adicionar os steps a sharedNames foi revertida porque continuavam não renderizados.
4. Menu e header: comparar perfis e permissões com fixtures explícitas e dados fictícios em estados equivalentes. Preservar o padrão; ajustar itens, avatar, destaque, rodapé e geometria somente no conversor, motor e MD.
5. Contrato V5: auditar nós, referências, primitivas, componentes compartilhados, menu fora de Main e regras por perfil, estado e permissão (§§5–6). Conferir inventário, schema e comparação semântica (§§9–11); não concluir conformidade apenas pelo teste estrutural.
6. Após cada ajuste, em projeto_17: `node --check ferramentas/converter_frontend.cjs`, `node ferramentas/converter_frontend.cjs` e `node testes/validar.cjs`. Registrar resultados; comparar capturas em larguras e estados equivalentes, testar abertura e fechamento do menu e espaços JSX em layouts flex.