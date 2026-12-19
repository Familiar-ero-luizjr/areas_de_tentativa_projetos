# Adendo operacional V5 — revisão 4

# AGENTS — manutenção visual incremental

Objetivo: chegar ao visual aprovado pelo cliente e reproduzi-lo no frontend real. O MD é a fonte de referência visual, não substitui APIs nem código funcional.

1. Leia o contrato V5, seu adendo de manutenção e as decisões vigentes do MD antes de editar.
2. Identifique tela/estado e origem (foto, HTML, JSON, código ou descrição). Preserve IDs existentes. Uma foto não comprova comportamento, permissões ou API.
3. Consulte componentes, layouts, estilos e implementações existentes. Compare finalidade, propriedades, variantes e consumidores, não apenas nomes ou aparência.
4. Reutilize equivalentes. Se houver conflito visual relevante, apresente opções: padrão existente, novo padrão global, variante ou componente distinto. Aguarde aprovação quando afetar padrão aprovado ou regra de negócio.
5. Edite a definição compartilhada para mudanças globais; variante para mudanças de família; nó local para mudanças exclusivas. Não copie a definição do componente para a tela.
6. Execute `python ferramentas/visual.py impacto component/header` (ou outro kind/id) antes de alterar um compartilhado. Informe consumidores diretos e transitivos. O índice é derivado, nunca fonte.
7. Para nova tela, use envelope screen com os oito blocos do contrato, IDs locais únicos, estrutura e estados referenciados. Para nova situação, acrescente estado e cenário, reutilizando estrutura quando possível. Não invente estado de negócio.
8. Recursos como modal e notificação: registre contrato visual/comportamental e candidatos de biblioteca por tecnologia; só marque implementação confirmada mediante evidência. Encapsule biblioteca em adaptador compartilhado, não na página. Preserve visual HTML como preferência, organização Next como referência.
9. Registre decisões com ID único, escopo, evidência, status e impacto. Preserve histórico e decisões anteriores; não promova propostas a aprovadas. Use sequência DEC-VIS-INC-0001 em diante, verificando colisões.
10. Valide referências, execute testes do pacote e compare visualmente os estados afetados. Não declare equivalência de navegador sem evidência. Não altere backend, permissões, rotas ou dados reais por ajuste visual.
11. Entregue MD atualizado e resumo de impacto, decisões e pendências. Preserve todos os registros não afetados. Não mantenha cópias editáveis concorrentes.

## Escopo
As tags são primitivas observadas, não novos componentes. O registro resource_candidate não é executado pelo visualizador. As referências de implementação existentes continuam candidatas quando não aprovadas. A propagação no HTML ocorre por referências; no Next.js exige edição do componente correspondente e teste real. Nenhuma biblioteca nova foi instalada.
