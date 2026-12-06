# Cabeçalho compartilhado
**ID:** `header`
## Função e composição
Componente compartilhado. A tela informa as propriedades de contexto; preservar identidade e ordem visual.
## Propriedades
| Propriedade | Tipo | Obrigatória |
|---|---|---|
| `subtitle` | string | Não |
| `showMenu` | boolean | Não |
| `showNotifications` | boolean | Não |
| `menuNodeRef` | string | Não |
| `notificationsNodeRef` | string | Não |
| `notificationIcon` | string | Não |
| `notificationCount` | string | Não |

## Estrutura visual e estilo
- `header_root` · row · role: banner · backgroundColor=#10233f, color=#ffffff, gap=10, paddingTop=10, paddingRight=18, paddingBottom=10, paddingLeft=18, minHeight=64, width=100%, alignItems=center
- `menu_button` · button — Abrir menu · accessibleName: Abrir menu · backgroundColor=#ffffff14, color=#ffffff, borderRadius=10, gap=4, height=40, width=40, alignItems=center, justifyContent=center, position=relative
- `line_0` · container · backgroundColor=#ffffff, borderRadius=2, height=2, width=18
- `line_1` · container · backgroundColor=#ffffff, borderRadius=2, height=2, width=18
- `line_2` · container · backgroundColor=#ffffff, borderRadius=2, height=2, width=18
- `header_brand` · brand · subtitle: `props.subtitle`
- `header_space` · container
- `notifications_button` · button — Notificações · accessibleName: Notificações · backgroundColor=#ffffff14, color=#ffffff, borderRadius=10, gap=4, height=40, width=40, alignItems=center, justifyContent=center, position=relative
- `bell` · image · height=22, width=22
- `badge` · text — `props.notificationCount` · backgroundColor=#d9b65b, color=#10233f, fontSize=10, fontWeight=800, borderRadius=10, textAlign=center, position=absolute

## Variações de uso
- Autenticação: marca sem menu e sem notificações, conforme Login e cadastro.
- Sessão ativa: subtítulo do perfil, menu lateral e sino quando previstos na tela; contador de não lidas é dinâmico.
- Telas complementares: header de 64 px, marca e menu; não acrescentar sino onde não está previsto.
- Menu abre overlay sem trocar a tela. Notificações abre a lista de avisos.
