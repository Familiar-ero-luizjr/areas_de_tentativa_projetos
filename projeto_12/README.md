# AdvogadoJá — Biblioteca modular

Extraia o ZIP. No Windows, execute `INICIAR.cmd` (ou `iniciar.ps1`). Requer Python 3.10+; não usa pip. Em outros sistemas: `python3 servidor.py`. O navegador abre em http://127.0.0.1:8765/. Para outra porta: `python servidor.py --porta 8766`.

## Adicionar blocos
Crie uma pasta `bloco_02`, `bloco_04` ou qualquer `bloco_N` na raiz e coloque seus HTMLs e dependências dentro. O catálogo atualiza automaticamente a cada 3 segundos; o botão Atualizar também relê o disco. Não é necessário alterar o motor. Remover a pasta remove o card. Numeração é ordenada numericamente; não precisa ser consecutiva.

O `bloco.json` é opcional: sem ele o motor descobre arquivos HTML recursivamente e usa a primeira subpasta como categoria. Para definir rótulos, perfis e modelos, use a estrutura do `bloco_01/bloco.json`: `nome`, `descricao`, `telas` (cada item: `nome`, `categoria`, `perfil`, `modelo`, `id`, `arquivo` relativo ao bloco). HTMLs não cadastrados também aparecem. O manifesto inválido gera aviso, sem esconder os arquivos encontrados. Não coloque dados sensíveis nesta biblioteca.

## Visualização
Clique no card e selecione uma tela pelo menu. Filtre categoria, perfil ou modelo, pesquise pelo nome/ID e alterne a largura de prévia. O botão Abrir original abre o HTML sem a moldura do catálogo. Os 94 HTMLs do Bloco 01 foram preservados byte a byte do pacote anterior; a navegação do catálogo é externa às telas, por iframe, para não modificar os protótipos. Interações internas continuam sujeitas ao comportamento original. `origem.json` preserva a rastreabilidade.

O servidor fica restrito a localhost. Utilize apenas blocos confiáveis. O catálogo precisa do servidor para listar as pastas; abrir index.html por duplo clique não permite descoberta automática.
