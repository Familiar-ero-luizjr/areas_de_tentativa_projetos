# Auditoria visual e estrutural — Projeto 16

Data da execução: 11/12/2026 (America/Sao_Paulo).

## Escopo e resultado

## Referências normativas consultadas

Foram lidos os contratos de `docs/01_Contrato_Canonico.md`, `03_Padrao_Visual_e_Design_System.md`, `04_Macro_Layout_e_Componentes.md`, `05_Motor_de_Telas.md`, `06_Motor_do_Visualizador.md`, `07_Padrao_de_Construcao_de_Telas.md`, `08_Interacoes_Servicos_e_Navegacao.md`, `09_Responsividade.md`, `10_Auditoria_e_Prevencao_de_Regressoes.md`, `11_Decisoes_de_Arquitetura.md` e `12_Processo_de_Exportacao.md`. O registro de auditoria segue uma linha por estado e viewport. As oito larguras incluem `adaptar`; o documento anterior usa sete larguras fixas (245 combinações), e a matriz desta solicitação usa as sete larguras explícitas mais `adaptar` (280 combinações).

Inventário estrutural: 24 telas, 35 estados, 12 roteiros, 6 componentes declarados e 16 assets. A matriz abaixo lista cada estado e as oito larguras solicitadas. `V` indica que a tela/estado foi aberto e observado naquela largura; `C` indica comparação visual antes/depois da correção do Login. `—` significa que aquela combinação não foi percorrida. A observação visual não certifica todas as interações ou todos os conteúdos do estado.

Não foi executada uma varredura exaustiva de 35 × 8 combinações, nem navegação de todos os estados/interações. Portanto, esta entrega não declara homologação visual integral.

As larguras foram escolhidas no seletor do visualizador, que controla o viewport lógico do iframe. A escala externa ficou em “Ajustar à área” nas amostras; a revisão sistemática também em escala 100% e a comparação entre execução modular e HTML offline não foram executadas.

## Matriz por tela, estado e largura

| Tela | Estado | 320 | 360 | 390 | 540 | 720 | 1024 | 1280 | adaptar |
|---|---|---|---|---|---|---|---|---|---|
| lawyer_home | OAB validada · Online | — | — | V | — | — | — | — | — |
| lawyer_home | OAB validada · Offline | — | — | V | — | — | — | — | — |
| lawyer_home | OAB pendente · Acesso restrito | — | — | — | — | — | — | — | — |
| lawyer_home | Sem notificações não lidas | — | — | — | — | — | — | — | — |
| lawyer_onboarding_complete | Advogado · Criar escritório · estado 0 | — | — | — | — | — | — | — | — |
| lawyer_professional | Inicial | — | — | — | — | — | — | — | — |
| lawyer_review | Advogado · Criar escritório · estado 0 | — | — | C | — | — | — | — | — |
| office_create_onboarding | Advogado · Criar escritório · estado 0 | — | — | — | — | — | — | — | — |
| office_intent | Advogado · Criar escritório · estado 0 | — | — | — | — | — | — | — | — |
| client_contact_preferences | Inicial | V | — | C | — | — | — | — | — |
| client_home | Inicial | C | — | C | C | — | C | — | — |
| client_home | Sem plano | — | — | — | — | — | — | — | — |
| client_home | Pagamento pendente | — | — | — | — | — | — | — | — |
| client_home | Plano ativo | — | — | — | — | — | — | — | — |
| client_home | Plano vencido | — | — | — | — | — | — | — | — |
| client_location_confirm | Inicial | — | — | — | — | — | — | — | — |
| client_location_manual | Inicial | — | — | — | — | — | — | — | — |
| client_location_unavailable | Inicial | — | — | — | — | — | — | — | — |
| client_onboarding_complete | Inicial | — | — | — | — | — | — | — | — |
| client_onboarding_location | Inicial | — | — | — | — | — | — | — | — |
| account_type | Inicial | — | — | — | — | — | — | — | — |
| consents | Inicial | — | — | — | — | — | — | — | — |
| identification | Inicial | — | — | — | — | V | — | — | — |
| login | Inicial | C | — | C | — | — | — | — | — |
| login | Credenciais válidas · e-mail não confirmado | — | — | — | — | — | — | — | — |
| login | Reenvio simulado · sucesso e intervalo | — | — | — | — | — | — | — | — |
| login | Intervalo concluído · novo pedido disponível | — | — | — | — | — | — | — | — |
| login | Reenvio simulado · falha e intervalo | — | — | — | — | — | — | — | — |
| password_recovery | Inicial | — | — | — | — | — | — | — | — |
| password_reset | Inicial | — | — | — | — | — | — | — | — |
| registration_complete | Inicial | — | — | — | — | — | — | — | — |
| registration_legal_document | Cliente · Política de privacidade · estado 0 | — | — | V | — | — | — | — | — |
| registration_review | Inicial | — | — | C | — | — | — | — | — |
| splash | Inicial | — | — | V | — | — | — | — | — |
| welcome | Inicial | — | — | V | — | — | — | — | — |

## Achados, origem e ação

| ID | Tela/escopo | Origem | Evidência e ação | Situação |
|---|---|---|---|---|
| A01 | Login — cinco estruturas de estado | Estilo / contrato JSON | O link “Esqueci minha senha” era inline; margens verticais declaradas não criavam o espaçamento esperado antes de “Entrar”. Foi configurado `block: true` na regra compartilhada `style_20` em cada estrutura, mantendo IDs e propriedades restantes. | Corrigido e comparado visualmente em 320 e 390 px. |
| A02 | `client_home` — filtros | Contrato JSON / estilo | Medidas capturadas comprimiam os rótulos na origem. Removidas as larguras fixas de chips e ação; grade de área usa coluna flexível + auto e os rótulos não quebram. | Corrigido; comparado em 320, 390, 540 e 1024 px. Composição desktop ampla segue em A08. |
| A03 | `client_contact_preferences` | Contrato JSON / estilo | A largura capturada (`E-mail`: 57 px) era menor que o conteúdo com padding e bordas. Removida apenas a largura fixa das opções e preservada a quebra do conjunto flexível. | Corrigido; comparado em 320 e 390 px. |
| A04 | `lawyer_review` | Contrato JSON / estilo | O status era texto inline, então a margem vertical não o separava do título; o botão ainda usava largura capturada. Status passou a bloco, linha pode quebrar e ação usa largura intrínseca sem quebra. | Corrigido; comparado antes/depois em 390 px. Ação também observada em 320 px antes do ajuste final do status. |
| A05 | `registration_review` | Estilo e dados de prévia | A ação “Editar” tinha largura capturada de 31 px; passou a usar largura intrínseca e texto sem quebra. Traços nos valores refletem campos sem dados de prévia; não foram substituídos por valores inventados. | Ação corrigida e comparada em 390 px. Dados representativos seguem pendentes. |
| A06 | `registration_legal_document` | Conteúdo/dados ausentes | A estrutura apresenta somente o componente `header` no `main`, deixando o corpo vazio. A decisão C01-P05 aguarda conteúdo legal aprovado; nenhum texto foi inventado. | Pendente de texto aprovado para preencher e validar. |
| A07 | `welcome` | Macro layout / motor de telas (hipótese a investigar) | Hero ocupa a maior parte da altura e o CTA aparece junto ao limite inferior; há rolagem interna aninhada na composição observada em 390 px. | Observado; causa e intenção precisam ser avaliadas em comparação com outras larguras antes de alterar. |
| A08 | Campos e conteúdo desktop | Macro layout / contrato JSON | Em amostra de 720 px, campos de identificação ocupam quase toda a largura útil; `client_home` em 1024 px mantém fluxo de filtros em uma coluna e sem limite de largura efetivo. | Achado amostral; faltam inspeção nas demais telas e decisão de composição tablet/desktop. |
| A09 | Tela legal e header | Dados/asset | Marca e header são visíveis; o vazio abaixo não é erro de carregamento do motor, pois o JSON não declara corpo legal. | Vinculado a A06. |

A orientação sobre dimensões de capturas foi aplicada: medidas fixas foram mantidas quando preservam o padrão visual; somente larguras que comprimiam o próprio conteúdo na resolução de origem foram removidas. Alturas, paddings e identidade visual foram preservados.

## Alterações e arquivos

- `telas/compartilhadas/login.json`: `style_20.block = true` nas cinco estruturas do Login.
- `telas/cliente/client_home.json`, `telas/cliente/client_contact_preferences.json`, `telas/advogado/lawyer_review.json` e `telas/compartilhadas/registration_review.json`: correções de medidas capturadas e fluxo de texto, sem alterar IDs ou conteúdo de negócio.
- `dist/Visualizador_Autocontido.html`: regenerado por `exportar.py` após a alteração do Login.
- `AUDITORIA_VISUAL.md`: este inventário, classificação dos achados e matriz de execução.
- `AGENTS.md`: contrato local do projeto, alinhado às instruções do catálogo.

## Verificações executadas

- `python testes/validar.py`: OK — 24 telas, 12 roteiros, 6 componentes e 16 assets.
- `node --check motores/motor_tela.js`: passou.
- `node --check motores/motor_visualizador.js`: passou.
- Validação do JSON do Login: cinco estados/estruturas; `style_20.block` presente nas cinco.
- Inspeção visual amostral no visualizador: telas e combinações marcadas `V`/`C` na matriz; barra inferior e controles de formato/jornada/telas/estados permaneceram presentes durante as amostras.
- Interação observada: seção “Contato” no cadastro pessoal expandiu e exibiu os campos de e-mail e telefone. As demais seções expansíveis e transições não foram percorridas exaustivamente.

## Lacunas e decisões necessárias

1. Percorrer todas as 280 combinações tela-estado × largura, incluindo `adaptar`, e testar interações de cada estado.
2. Completar o corpo legal após disponibilização/aprovação do texto referente à decisão C01-P05.
3. Corrigir dimensões fixas dos filtros e botões em `client_home`, `client_contact_preferences`, `lawyer_review` e `registration_review`; ajustes foram comparados nas amostras indicadas, mas ainda não cobrem todas as larguras/estados.
4. Reavaliar a composição desktop/tablet para todas as telas, incluindo largura máxima de conteúdo, sem reduzir artificialmente a escala.
5. Confirmar se os valores em branco de `registration_review` são somente dados de prévia ou representam conteúdo obrigatório.
