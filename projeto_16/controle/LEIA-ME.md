# AdvogadoJá Plus — Controle modular

Abra `index.html` na raiz após extrair todo o ZIP. O menu lateral central apresenta os seis módulos, suas categorias e subitens. O segundo contém somente as definições por bloco.

Cada pasta possui `index.html` (estrutura), `style.css` (visual), `app.js` (comportamento) e `data.json` (dados). Os arquivos compartilhados ficam em `shared/`. Os documentos são fontes da interface de controle; as telas de aplicação continuam isoladas nas prévias.

## Edição
- Edite os arquivos de origem, não `shared/offline.js`.
- Para visualizar imediatamente as alterações nos JSONs e fontes, execute `python -m http.server 8000` nesta pasta e abra `http://localhost:8000`.
- Para atualizar o modo por duplo clique (`file://`), execute `python gerar_offline.py` após alterações. O navegador não permite fetch de JSON local em muitos ambientes. A cópia gerada contorna isso.
- O menu central utiliza adaptadores de navegação internos dos módulos, ocultos no índice. Abertura avulsa de cada módulo mostra sua própria árvore.
- As respostas do questionário continuam armazenadas no navegador conforme a implementação original; exporte um backup antes de mover de local.

Não foram adicionadas regras de negócio ou telas administrativas.

## Revisão visual sincronizada
O módulo 05 (Todas as telas) contém 130 telas e 344 estados do Protótipo vigente no momento da atualização. São prévias HTML independentes, armazenadas no `05_Revisao_Visual/data.json`. A exportação individual incorpora o CSS e o código de revisão local, sem acessar arquivos do Protótipo. As larguras são reais; as quatro faixas responsivas derivam das regras atuais da referência. O catálogo permite abrir menus, seções e navegar por destinos explícitos; não compartilha a sessão simulada do Protótipo. Os demais módulos possuem definições independentes conciliadas com o mesmo inventário visual.

O relatório `VALIDACAO_REVISAO_VISUAL.json` registra as capturas de referência usadas na geração. A geração offline do Controle continua sendo feita com `python gerar_offline.py`.

## Organização das três implementações
A Central de decisões possui uma base comum (produto, identidade visual, estados e permissões) e três macroseções técnicas: HTML/JSON, React/Node e Flutter. Um registro aprovado conserva seu ID e pode ter mais de um escopo. As futuras implementações não precisam reproduzir os motores ou o formato físico do protótipo HTML. Consulte `ARQUITETURA_TRES_PROTOTIPOS.md`.

## Documentação conciliada
- Componentes: seis componentes e um macro layout; consumidores diretos e transitivos atualizados.
- Definições: 130 telas, 344 estados, 15 blocos e 29 jornadas documentais (incluem acesso e recuperação do Cliente).
- Central: 45 registros aprovados preservados, separados por escopo.
- Questionário: 97 questões, 41 cobertas por aprovações (40 referências diretas e uma associação semântica a DEC-ID-001); as demais são abertas, salvo respostas locais do usuário. Q094–Q097 são questões técnicas novas, sem respostas presumidas.
- Respostas locais da base anterior: leitura e migração por ID estável quando o hash é reconhecido; registro aprovado permanece somente leitura. Exportar backup antes de substituir a pasta.
- O módulo 05 permanece exatamente como na atualização visual anterior.

Ver `ATUALIZACAO_DOCUMENTAL.md` e `VALIDACAO_DOCUMENTAL.json` para o escopo da atualização e testes.

## Governança e evolução
A Central de evolução registra mudanças efetivamente realizadas, validações e pendências por ambiente. Use os procedimentos de `../governanca/README.md`. A Central de decisões continua sendo a autoridade de aprovação; o módulo 06 é a linha do tempo única das mudanças.
