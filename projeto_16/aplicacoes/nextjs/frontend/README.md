# AdvogadoJá Plus — Next.js front-end (incremento de revisão)
Entrega independente, sem backend, sem Mock interno, sem integração externa. **Não é release comercial nem implementação funcional completa.**

## Conteúdo
119 rotas de referência, 239 estados convertidos para TSX, componentes JSX deduplicados por variante, Styled Components, Context, Axios bloqueado, validação nativa de campos e navegação parcial. O cadastro tem rascunho volátil de campos não secretos, sem envio; senhas e arquivos não são mantidos entre telas. As telas de dados privados ficam bloqueadas sem sessão/API. Para revisão explícita local, use `?revisao=1&estado=N` em desenvolvimento. Exemplos visuais originais podem conter dados fictícios e não são uma base operável; não publique este código.

## Executar após COMP-001/002
O manifesto `package.candidate.json` é candidato, não aprovado. Confirmar conjunto seguro e suportado, revisar versões concretas, copiar para `package.json`, executar instalação limpa e validar pares/transitivas, SSR, lint, typecheck, build e navegação. Gerar lockfile com npm após resolução e versioná-lo. Não usar `--force` nem `--legacy-peer-deps`. O registro npm estava inacessível neste ambiente. Depois da homologação: `npm run dev`, abrir `http://localhost:3000`; para conferir uma tela de referência em desenvolvimento: `http://localhost:3000/cliente/home?revisao=1&estado=0`. Veja `docs/ROTAS.json` e `docs/INVENTARIO_TELAS.json` para cada ID e estado. O modo revisão não autentica e não executa regras comerciais.

## Validação disponível
`node scripts/validate.cjs` verifica rotas, pares page/main e arquivos do inventário sem dependências. A compilação real, análise de tipos e fidelidade visual não foram verificadas.

## Integração posterior
Manter HTTP centralizado e definir contratos de domínio por operação. Nenhuma credencial, provedor real ou URL de API foi inserida. O interceptor de Axios bloqueia todas as chamadas nesta etapa. Não substitua respostas indisponíveis por sucesso local. Consulte `docs/ACOES_PENDENTES.json` para ações que exigem revisão, decisão ou integração. Não confundir a lista de ações bloqueadas com operações externas exclusivamente: há também interações locais pendentes.
