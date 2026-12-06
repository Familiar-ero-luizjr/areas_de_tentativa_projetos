# Dados do integrante

**ID:** `office_member`
**Área:** escritorio / equipe
**Rota funcional:** `/advogado/escritorio/equipe/dados-do-integrante`

## 1. Finalidade e contexto
Dra. Exemplo · vínculo ativo. As permissões são ilustrativas.

## 2. Acesso e sinais de contexto
Sessão Advogado. Área Escritório com vínculo ativo; estado sem vínculo/convite pode ser exibido no fluxo de aquisição quando desenhado. Permissões de gestão por papel interno ainda não definidas.

## 3. Composição visual e componentes
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header autenticado (marca, subtítulo do perfil e botão menu; sem sino na composição complementar), faixa de título com voltar, conteúdo em card branco. Ação primária azul e secundárias com borda.

- Título da faixa: **Equipe jurídica**.
- Título do card: Dados do integrante
- Texto de apoio: Dra. Exemplo · vínculo ativo. As permissões são ilustrativas.
- Ações em ordem: Voltar à equipe.

## 4. Dados, campos e validações
Sem formulário nesta tela; recebe os dados e status do contexto da jornada.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Integrantes](integrantes.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Voltar à equipe | [Integrantes](integrantes.md) | 0 |

## 7. Estados e variações
- Estado 0: Dados do integrante. Dra. Exemplo · vínculo ativo. As permissões são ilustrativas.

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
- [advogado · Escritório](../../../05-jornadas/advogado/escritorio.md): Equipe jurídica · integrantes (etapa 3/3; estado 0)

---
[Índice geral](../../../README.md)
