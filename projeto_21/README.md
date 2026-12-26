# Projeto 21 · Visualizador Cliente

Prévia modular do piloto Cliente com as abas Telas, Árvore JSON e Markdown.
A aplicação abre o JSON em data e aceita importação e exportação pelo navegador.

| Arquivo | Responsabilidade |
| --- | --- |
| [index.html](index.html) | Estrutura da página, abas e controles. |
| [css/visualizador.css](css/visualizador.css) | Estilos da interface e da prévia. |
| [js/visualizador.js](js/visualizador.js) | Carregamento e validação do JSON, abas, árvore, Markdown, importação e exportação. |
| [js/renderizador-html.js](js/renderizador-html.js) | Componentes HTML, composição das telas, interação local e estados da prévia. |
| [data/Piloto_Jornada_Cliente.json](data/Piloto_Jornada_Cliente.json) | Fonte dos dados lidos pelas três abas. |
| [docs/00_AdvogadoJa_Organizacao_Piloto_Cliente_Proposta.md](docs/00_AdvogadoJa_Organizacao_Piloto_Cliente_Proposta.md) | Recorte da organização da Home e de Solicitações. |
| [docs/00_AdvogadoJa_Projeto_Universal_Piloto_Cliente_V6.md](docs/00_AdvogadoJa_Projeto_Universal_Piloto_Cliente_V6.md) | Referência declarativa V6. |

## Abrir localmente

O navegador precisa servir esta pasta por HTTP para carregar os módulos e o JSON.
Use [Projeto 21 no catálogo local](http://127.0.0.1:5501/areas_de_tentativa_projetos/projeto_21/)
ou execute na pasta do projeto o comando abaixo e abra o endereço exibido.

~~~powershell
python -m http.server 5521 --bind 127.0.0.1
~~~

O formato carregado é advogadoja-piloto-cliente/1. O V6 permanece como
documentação de referência. O adaptador para esse formato é uma etapa futura.
