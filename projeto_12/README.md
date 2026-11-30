# AdvogadoJá — Biblioteca modular

Abra o projeto pelo índice geral usando o Live Server, com a listagem de pastas habilitada. Como alternativa, execute `INICIAR.cmd` (ou `iniciar.ps1`) no Windows. O servidor opcional requer Python 3.10+ e abre em http://127.0.0.1:8765/.

## Adicionar blocos
Crie uma pasta `bloco_02`, `bloco_04` ou outro `bloco_N` na raiz e coloque seus HTMLs e dependências dentro. No Live Server, são descobertos automaticamente os blocos de 1 a 99 (formas `bloco_01` ou `bloco_1` para 1 a 9) e suas subpastas que fornecem listagem de diretório. A página atualiza a cada 15 segundos; o botão Atualizar também procura alterações. Os números não precisam ser consecutivos. No servidor Python a numeração não tem limite e a descoberta é feita pelo disco.

O `bloco.json` é opcional: sem ele o motor descobre arquivos HTML recursivamente e usa a primeira subpasta como categoria. Para definir rótulos, perfis e modelos, use a estrutura do `bloco_01/bloco.json`: `nome`, `descricao`, `telas` (cada item: `nome`, `categoria`, `perfil`, `modelo`, `id`, `arquivo` relativo ao bloco). HTMLs não cadastrados também aparecem. O manifesto inválido gera aviso, sem esconder os arquivos encontrados. Não coloque dados sensíveis nesta biblioteca.

## Visualização
Clique no card e selecione uma tela pelo menu. Filtre categoria, perfil ou modelo, pesquise pelo nome/ID e alterne a largura de prévia. O botão Abrir original abre o HTML sem a moldura do catálogo. Os 94 HTMLs do Bloco 01 foram preservados byte a byte do pacote anterior; a navegação do catálogo é externa às telas, por iframe, para não modificar os protótipos. Interações internas continuam sujeitas ao comportamento original. `origem.json` preserva a rastreabilidade.

Utilize apenas blocos confiáveis. Abrir `index.html` por duplo clique não permite descoberta automática. No GitHub Pages, a página consulta a árvore pública da branch `main` pela API do GitHub e o botão Atualizar refaz a consulta. Novos blocos precisam estar publicados no repositório; a API pública pode limitar a quantidade de consultas e a publicação pode levar alguns minutos.
