# Acessar na The Members

**ID:** `course_external`
**Área:** estudante / cursos
**Rota funcional:** `/{perfil}/estudante/cursos/acessar-na-the-members`

## 1. Finalidade e contexto
O conteúdo autorizado será aberto na plataforma de ensino. Neste HTML não há autenticação nem redirecionamento real.

## 2. Acesso e sinais de contexto
Sessão Cliente ou Advogado. Macroitem só aparece com Plano Estudante ativo. Variantes sem plano/pagamento pendente são telas de orientação/contratação, sem liberar conteúdo.

## 3. Composição visual e componentes
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header autenticado (marca, subtítulo do perfil e botão menu; sem sino na composição complementar), faixa de título com voltar, conteúdo em card branco. Ação primária azul e secundárias com borda.

- Título da faixa: **Acesso ao curso**.
- Título do card: Acessar na The Members
- Texto de apoio: O conteúdo autorizado será aberto na plataforma de ensino. Neste HTML não há autenticação nem redirecionamento real.
- Ações em ordem: Voltar aos meus cursos.

## 4. Dados, campos e validações
Sem formulário nesta tela; recebe os dados e status do contexto da jornada.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Módulos do curso](modulos-do-curso.md) | 1 → 0, conforme origem → 0 |
| [Meus cursos](meus-cursos.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Voltar aos meus cursos | [Meus cursos](meus-cursos.md) | 0 |

## 7. Estados e variações
- Estado 0: Acessar na The Members. O conteúdo autorizado será aberto na plataforma de ensino. Neste HTML não há autenticação nem redirecionamento real.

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
- [advogado · Área Estudante](../../../05-jornadas/advogado/area-estudante.md): Início Estudante (etapa 4/4; estado 0); Catálogo · curso autorizado (etapa 3/3; estado 0); Meus cursos (etapa 3/3; estado 0)
- [cliente · Área Estudante](../../../05-jornadas/cliente/area-estudante.md): Início Estudante (etapa 4/4; estado 0); Catálogo · curso autorizado (etapa 3/3; estado 0); Meus cursos (etapa 3/3; estado 0)

---
[Índice geral](../../../README.md)
