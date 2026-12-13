# Validação e situação da implementação — Checklist 1

**Base auditada:** frontend contido em `projeto_16.zip`, recebido em 12/12/2026. Atualização exclusivamente documental. O código e os inventários originais permanecem inalterados.

## 1. Escopo e estrutura

- Referência original: 130 telas e 332 estados. Incremento: 119 rotas e 239 estados. As 11 telas e 93 estados excluídos constam de `EXCLUSOES.json` (incluindo estados de telas excluídas). Planos obsoletos, adicionais não aprovados e checkout gratuito foram retirados do incremento. A rota `lawyer_professional` permanece provisória conforme registro anterior; demais rotas derivam dos metadados. A raiz delega à splash.
- JSX/TSX gerado a partir das árvores originais, sem carregar o motor HTML ou JSON visual em runtime. Variantes compartilham subárvores idênticas; consolidação semântica de Header/Drawer/PlanCard ainda parcial. Nenhuma baseline visual alterada.
- IA permanece futura, sem execução ou cobrança de créditos. A indicação comercial e visual nos planos ainda exige revisão; não há novo preço aprovado.

## 2. Evidências verificadas nesta atualização

| Verificação | Resultado |
|---|---|
| Integridade do ZIP recebido | OK (`unzip -tq`) |
| Estrutura (`node scripts/validate.cjs`) | OK: 119 rotas únicas, 239 estados com arquivos e pares page/main |
| Contagem de arquivos do frontend recebido | 538 arquivos; 503 TS/TSX em `src/` |
| Parsing TS/TSX | 503 arquivos, TypeScript 5.8.3 disponível no ambiente, zero diagnósticos de sintaxe |
| Ocorrências literais de ações bloqueadas | 421, compatíveis com `ACOES_PENDENTES_ATUAIS.json` |
| Instalação, lint, typecheck semântico, build e navegador | Não executados nesta atualização |
| Testes de jornadas, responsividade, acessibilidade e regressão visual | Não executados nesta atualização |

`EVIDENCIAS.txt` registra a verificação histórica de 499 arquivos e falha DNS do npm. Esses dados históricos não devem ser confundidos com a contagem atual. A análise de parsing não é compilação nem prova de funcionamento.

## 3. Autenticação e cadastro

| Recurso | Estado do código inspecionado |
|---|---|
| CPF, CEP, telefone | Máscaras e validações locais em `utils/identityValidation.ts` e `components/ScreenRuntime.tsx` |
| Nascimento | Validação local de formato, data interpretável e não futura; validação de calendário estrita ainda deve ser revisada (Date pode normalizar datas inválidas) |
| Senha | Comparação entre campos, componente `PasswordInput` e hook de visibilidade; política definitiva de senha pendente |
| Tipo de conta, etapas, consentimentos e revisão | Interações locais presentes; cobertura integral da jornada não comprovada |
| Foto | Seleção em memória e verificação do MIME JPG/PNG informado pelo cliente; validação segura de arquivo no servidor futura |
| Rascunho | `store/RegistrationDraft.tsx`: dados, senha e foto em memória; não persistidos, não sobrevivem a recarga |
| Login | Handler com tratamento de retorno autenticado, não confirmado ou inválido; depende de gateway configurado |
| Reenvio | Handler e contagem local de 60 s após sucesso ou erro de serviço, exceto gateway ausente; limite efetivo do servidor pendente |
| Recuperação e redefinição | Handlers e leitura de token para redefinição; validade, emissão e entrega de links dependem do servidor |
| Envio de cadastro | Handler com verificação de dados essenciais e consentimento; conclusão condicionada ao retorno do gateway |
| Sessão e acesso privado | Não concluídos: Provider mantém sessão indisponível e ScreenBoundary bloqueia páginas privadas fora da revisão |

O contrato `IdentityGateway` é uma fronteira cliente proposta, sem adapter configurado. O Axios rejeita requisições. Não há autenticação, envio de e-mail, aprovação de pagamento ou liberação de acesso fictícios. O estado de cadastro concluído só é marcado após retorno bem-sucedido do gateway. A splash desconectada navega para boas-vindas; isso não é verificação de sessão.

Ainda faltam conectar sessão/gateway, revisar contratos de retorno e destinos, política de senha, OAuth, limites e validade dos links no servidor, texto jurídico e versão do consentimento. Revisar também a limpeza de dados sensíveis em todos os caminhos de abandono do cadastro, além dos caminhos já implementados. O botão mostrar/ocultar senha foi acrescentado em relação à referência e não teve homologação visual. **Checklist 1 avançado, mas não integralmente concluído.**

## 4. Pendências atuais dos demais módulos

| Área | Ocorrências |
|---|---:|
| Cliente | 260 |
| Advogado | 161 |
| Total | 421 |

Classificação literal: 417 `pending-contract` e 4 `availability`. `ACOES_PENDENTES_ATUAIS.json` é o inventário atual; `ACOES_PENDENTES.json` (433 ocorrências) e `ACOES_PENDENTES_ORIGEM.json` (1050) são registros anteriores. A menção a 812 ocorrências pertence à etapa intermediária, não à base atual. Esses totais não equivalem a funcionalidades únicas, nem indicam que todas as pendências dependem de API. Permanecem parciais navegação, seleções, filtros, mapa, modais, formulários, estados, preferências, componentes e jornadas comerciais. A lista de handlers não comprova cobertura integral.

## 5. Homologação e fronteiras

COMP-001/002 permanece bloqueada conforme matriz histórica: candidato sem resolução final/lockfile; falha DNS anterior, não retestada nesta atualização. Build e homologação serão efetuados localmente conforme orientação do responsável. Não é necessário executar build para escrever o código restante; a dispensa de build não aprova dependências, testes, paridade visual nem funcionalidades faltantes.

Não modificar o protótipo de referência, não fabricar sessão ou respostas de API, não criar Mock interno, não introduzir endpoint não aprovado. Não publicar antes da homologação. Esta exportação substitui somente README.md e docs/VALIDACAO.md; nenhum outro arquivo foi alterado. Não altera o status dos módulos nem os inventários ou evidências históricas.
