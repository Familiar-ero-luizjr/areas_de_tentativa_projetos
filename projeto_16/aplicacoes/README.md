# AdvogadoJá Plus — aplicações
**Entrega inicial, não homologada.** Extrair esta pasta `aplicacoes/` dentro de `projeto_16/`. O contrato existente é preservado byte a byte. Nenhum arquivo fora desta pasta é substituído.

- `mock/public/painel/index.html`: HTML original autocontido, aberto diretamente no navegador. Sua base local NÃO é compartilhada com o servidor.
- `mock/prova/`: prova Express de saúde e módulo puro de metadados, sem regras comerciais, persistência ou API administrativa.
- `nextjs/frontend/`: código TSX nativo de diagnóstico; `nextjs/backend/`: prova Express de transporte ao Mock. Não são telas do produto.
- `flutter/`: código Dart nativo de diagnóstico, sem WebView. Plataforma e pubspec definitivo dependem do scaffold oficial.
- `docs/`: normas anexadas, matriz, conflitos, cobertura e evidências.

## Execução imediata
Abra `mock/public/painel/index.html`. Para a prova independente de dependências: `cd mock/prova && node --test test/*.test.cjs`.

## Após aprovação da matriz COMP
Resolver versões estáveis em projeto descartável, registrar lockfiles e runtime, validar instalação, lint, typecheck, builds e comunicação. Os arquivos `package.template.json` são inventários de dependências (não manifestos instaláveis); substituir os marcadores por versões aprovadas e gerar manifestos reais apenas após avaliação. Para Flutter, gerar scaffold oficial em diretório temporário, definir organização/app ID e plataformas aprovadas, integrar `lib/` sem sobrescrever fontes; resolver `http` e SDK e executar `flutter analyze`, `flutter test` e builds. Não usar `latest`, overrides ou instalações forçadas.

Prova após instalação aprovada: iniciar Mock em 127.0.0.1:3003, backend em 127.0.0.1:3002, Next em 3000 com `NEXT_PUBLIC_API_URL=http://localhost:3002`; Flutter com `--dart-define=API_URL=http://10.0.2.2:3002` no emulador Android, ajustando host/bind de forma explicitamente autorizada (loopback padrão não acessível em todos os dispositivos). O endpoint `/health` é somente diagnóstico, não valida autenticação nem integração comercial. Nenhum deploy Replit foi feito. Não expor as provas à internet.

A próxima entrega funcional exige resolução das fronteiras, homologação COMP e adequação do protótipo; não usar esta base como aplicação final.
