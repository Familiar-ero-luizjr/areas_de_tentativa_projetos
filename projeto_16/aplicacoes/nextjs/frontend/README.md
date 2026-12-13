# AdvogadoJá Plus — Next.js front-end

**Situação: incremento do Checklist 1 (autenticação e cadastro), base `projeto_16.zip` recebida em 12/12/2026.** Aplicação independente, sem backend conectado, sem Mock interno e sem integrações externas. Não é uma release comercial nem uma implementação funcional integral.

## Conteúdo atual

- 119 rotas de referência e 239 estados visuais convertidos para JSX/TSX nativo, com pares `page.tsx` / `main.tsx`.
- 503 arquivos TS/TSX em `src/`, na base recebida; 538 arquivos no frontend antes desta atualização exclusivamente documental.
- Styled Components, Context/Provider, componentes visuais compartilhados, Axios centralizado e desconectado, navegação e interações locais parciais.
- IA não executável: recurso futuro, indicado nos planos, sem alteração de preços autorizada.

## Checklist 1 — código existente

O cadastro possui máscaras de CPF, CEP e telefone internacional, validações locais de CPF/data de nascimento e campos, confirmação de senha, controle mostrar/ocultar senha, seleção do tipo de conta, navegação entre etapas, consentimentos, consulta aos documentos legais conforme perfil e revisão cadastral. A seleção de foto aceita JPG/PNG pelo tipo informado pelo navegador.

`store/RegistrationDraft.tsx` mantém dados, senha e foto em memória React entre etapas; não usa armazenamento persistente. O rascunho é perdido ao recarregar a aplicação. O código prevê limpeza ao sair por determinados destinos e após cadastro confirmado. A senha não deve ser persistida nem registrada em logs.

`auth/usuarios/index.ts` define o contrato cliente proposto `IdentityGateway` para login, reenvio de confirmação, recuperação, redefinição de senha e cadastro. `components/ScreenRuntime.tsx` contém os handlers, validações e o temporizador local de 60 segundos após retorno de reenvio ou falha do serviço (exceto ausência de gateway). Nenhum resultado de autenticação ou envio é fabricado. O gateway ainda não está configurado; sessão, proteção efetiva e contratos de retorno dependem de integração. Ver [CHECKLIST_1_INCREMENTO.md](docs/CHECKLIST_1_INCREMENTO.md) e [VALIDACAO.md](docs/VALIDACAO.md).

## Execução local após COMP-001/002

O manifesto `package.candidate.json` é candidato, não aprovado. Não há `package.json` definitivo nem lockfile aprovado. Confirmar conjunto seguro e suportado, revisar versões concretas, preparar `package.json` a partir do candidato, instalar dependências, validar pares/transitivas e gerar/versionar o lockfile. Não usar `--force` ou `--legacy-peer-deps`. A matriz registra falha anterior de DNS; não houve nova tentativa de instalação nesta atualização.

Após preparação do ambiente: `npm run dev`, abrir `http://localhost:3000`. Para inspeção explícita em desenvolvimento, usar `http://localhost:3000/cliente/home?revisao=1&estado=0`. Consulte `docs/ROTAS.json` e `docs/INVENTARIO_TELAS.json` para IDs e estados. Modo revisão não autentica, não executa regras comerciais e não constitui uma base de dados operacional. Não publicar o código nesta condição.

## Validação e continuidade

`node scripts/validate.cjs` passou na base recebida: rotas únicas, pares page/main e arquivos dos estados presentes. Análise sintática de 503 arquivos em `src/` com TypeScript 5.8.3 disponível no ambiente: zero diagnósticos de parsing. Isso não comprova tipos, funcionamento, segurança ou fidelidade visual. Build, instalação, lint, typecheck semântico e navegador não executados nesta atualização; homologação local posterior conforme orientação do responsável.

Restam 421 ocorrências literais de ações bloqueadas: 417 `pending-contract` e 4 `availability` (260 na área Cliente, 161 na área Advogado). A fonte atual é `docs/ACOES_PENDENTES_ATUAIS.json`; `ACOES_PENDENTES.json` e `ACOES_PENDENTES_ORIGEM.json` são registros anteriores. O número não mede funcionalidades únicas nem cobertura geral. Outros módulos e a consolidação semântica de componentes permanecem parciais. Interações locais não devem ser adiadas sob justificativa de falta de API.

## Integração posterior

O Axios único rejeita chamadas nesta etapa; o Context de sessão permanece indisponível. Definir contratos de domínio, conectar `IdentityGateway` ao transporte comercial, inicializar sessão real, aplicar proteção de rotas e tratar permissões a partir da API. Não inventar endpoints, credenciais, pagamentos, aprovação de cadastro ou dados privados. Preservar a separação do Mock centralizado e a autoridade do servidor. Consultar `docs/INTEGRACAO.md`, `docs/CONTRATO_MOCK.md`, a matriz de compatibilidade e `AGENTS.md`.
