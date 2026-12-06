# Nenhum resultado na base

**ID:** `ia_empty`
**Área:** ia-juridica / pesquisa
**Rota funcional:** `/advogado/ia-juridica/pesquisa/sem-resultados`

## 1. Finalidade e contexto
A amostra local é limitada. A ausência de resultados não significa que não exista jurisprudência no STJ.

## 2. Acesso e sinais de contexto
Sessão Advogado com plano ativo que inclui IA. Saldo esgotado impede novas pesquisas, sem bloquear histórico e salvos. Não foi definida exigência adicional de OAB validada.

## 3. Composição visual e componentes
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header autenticado (marca, subtítulo do perfil e botão menu; sem sino na composição complementar), faixa de título com voltar, conteúdo em card branco. Ação primária azul e secundárias com borda.

- Título da faixa: **IA Jurídica**.
- Título do card: Nenhum resultado na base
- Texto de apoio: A amostra local é limitada. A ausência de resultados não significa que não exista jurisprudência no STJ.
- Ações em ordem: Refinar pesquisa.

## 4. Dados, campos e validações
Sem formulário nesta tela; recebe os dados e status do contexto da jornada.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [O que você quer descobrir?](nova-pesquisa.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Refinar pesquisa | [O que você quer descobrir?](nova-pesquisa.md) | 0 |

## 7. Estados e variações
- Estado 0: Nenhum resultado na base. A amostra local é limitada. A ausência de resultados não significa que não exista jurisprudência no STJ.

## 8. Feedback e comportamento responsivo
Aplicar o padrão de estados transitórios do documento de componentes. Não apresentar sucesso antes da confirmação da ação. Em erro, preservar os dados editados quando seguro; em restrição, manter explicação e retorno. A área principal deve rolar sem encobrir ações; em mobile, manter os controles em largura adequada.

## 9. Critérios de aceite
- [ ] Título, header e menu respeitam o contexto e a composição descrita.
- [ ] Ordem dos elementos, labels, campos e estados correspondem às variações documentadas.
- [ ] Ações de saída abrem a tela correta com o estado e entidade selecionados.
- [ ] Cancelar/voltar preserva o contexto sem registrar sucesso indevido.
- [ ] Restrições de perfil e assinatura respeitam as regras de acesso.
- [ ] Campos e elementos interativos têm rótulo acessível e feedback claro.

## 10. Jornadas relacionadas
- [advogado · IA Jurídica](../../../05-jornadas/advogado/ia-juridica.md): Refinar pesquisa (etapa 4/4; estado 0)

---
[Índice geral](../../../README.md)
