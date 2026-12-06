# Confirmar contato

**ID:** `call_confirm`
**Área:** cliente / contatos-liberados
**Rota funcional:** `/cliente/contatos-liberados/confirmar-contato`

## 1. Finalidade e contexto
A ligação ocorre fora do aplicativo. Nesta demonstração nenhuma chamada será realizada.

## 2. Acesso e sinais de contexto
Sessão Cliente. Registros, solicitações e contatos são limitados à própria conta; contato somente após aceite quando aplicável.

## 3. Composição visual e componentes
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header autenticado (marca, subtítulo do perfil e botão menu; sem sino na composição complementar), faixa de título com voltar, conteúdo em card branco. Ação primária azul e secundárias com borda.

- Título da faixa: **Ligar para o profissional**.
- Título do card: Confirmar contato
- Texto de apoio: A ligação ocorre fora do aplicativo. Nesta demonstração nenhuma chamada será realizada.
- Ações em ordem: Continuar, Voltar.

## 4. Dados, campos e validações
Sem formulário nesta tela; recebe os dados e status do contexto da jornada.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Detalhe da solicitação](../solicitacoes/detalhe-da-solicitacao.md) | 1 → 0, conforme origem → 0 |
| [Perfil público do profissional](../inicio/perfil-publico-do-profissional.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Continuar | [Retorno ao AdvogadoJá](retorno-ao-advogadoja.md) | 0 |
| Voltar | [Detalhe da solicitação](../solicitacoes/detalhe-da-solicitacao.md) | 1 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Retorno ao AdvogadoJá](retorno-ao-advogadoja.md) | 0 → 0 |

## 7. Estados e variações
- Estado 0: Confirmar contato. A ligação ocorre fora do aplicativo. Nesta demonstração nenhuma chamada será realizada.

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
- [cliente · Contatos liberados](../../../05-jornadas/cliente/contatos-liberados.md): Ligação (etapa 3/4; estado 0)

---
[Índice geral](../../../README.md)
