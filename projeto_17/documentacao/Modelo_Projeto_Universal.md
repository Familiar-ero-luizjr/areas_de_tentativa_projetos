# Modelo de projeto universal — vazio

Contrato: `Contrato_Universal_V5.md`. Editar por registro, não duplicar IDs. Seção vazia significa ainda não definida.

## 01. Manifesto

### manifest / project

```json
{
  "kind": "manifest",
  "id": "project",
  "status": "draft",
  "source": null,
  "payload": {
    "projectId": null,
    "revision": 0,
    "contractVersion": "5.0.0",
    "nextDecision": 1,
    "status": "empty"
  }
}
```

## 02. Contexto e arquitetura

## 02A. Instruções de agentes

### agent_instructions / visual_maintenance

```json
{
  "kind": "agent_instructions",
  "id": "visual_maintenance",
  "status": "active",
  "source": "Revisão 4 — manutenção visual",
  "payload": {
    "text": "# AGENTS — manutenção visual incremental\n\nObjetivo: chegar ao visual aprovado pelo cliente e reproduzi-lo no frontend real. O MD é a fonte de referência visual, não substitui APIs nem código funcional.\n\n1. Leia o contrato V5, seu adendo de manutenção e as decisões vigentes do MD antes de editar.\n2. Identifique tela/estado e origem (foto, HTML, JSON, código ou descrição). Preserve IDs existentes. Uma foto não comprova comportamento, permissões ou API.\n3. Consulte componentes, layouts, estilos e implementações existentes. Compare finalidade, propriedades, variantes e consumidores, não apenas nomes ou aparência.\n4. Reutilize equivalentes. Se houver conflito visual relevante, apresente opções: padrão existente, novo padrão global, variante ou componente distinto. Aguarde aprovação quando afetar padrão aprovado ou regra de negócio.\n5. Edite a definição compartilhada para mudanças globais; variante para mudanças de família; nó local para mudanças exclusivas. Não copie a definição do componente para a tela.\n6. Execute `python ferramentas/visual.py impacto component/header` (ou outro kind/id) antes de alterar um compartilhado. Informe consumidores diretos e transitivos. O índice é derivado, nunca fonte.\n7. Para nova tela, use envelope screen com os oito blocos do contrato, IDs locais únicos, estrutura e estados referenciados. Para nova situação, acrescente estado e cenário, reutilizando estrutura quando possível. Não invente estado de negócio.\n8. Recursos como modal e notificação: registre contrato visual/comportamental e candidatos de biblioteca por tecnologia; só marque implementação confirmada mediante evidência. Encapsule biblioteca em adaptador compartilhado, não na página. Preserve visual HTML como preferência, organização Next como referência.\n9. Registre decisões com ID único, escopo, evidência, status e impacto. Preserve histórico e decisões anteriores; não promova propostas a aprovadas. Use sequência DEC-VIS-INC-0001 em diante, verificando colisões.\n10. Valide referências, execute testes do pacote e compare visualmente os estados afetados. Não declare equivalência de navegador sem evidência. Não altere backend, permissões, rotas ou dados reais por ajuste visual.\n11. Entregue MD atualizado e resumo de impacto, decisões e pendências. Preserve todos os registros não afetados. Não mantenha cópias editáveis concorrentes.\n"
  }
}
```

## 03. Decisões

## 04. Tokens e estilos

## 04A. Tags

## 05. Layouts

## 06. Componentes

## 07. Recursos

## 07A. Recursos candidatos

## 08. Implementações por tecnologia

## 09. Entidades e campos

## 10. Estados e cenários

## 11. Ações e eventos

## 12. Permissões e rotas

## 13. Jornadas

## 14. Telas

## 15. Matriz de reutilização

## 16. Pendências

## 17. Importações e histórico

## 18. Fontes auxiliares e assets

