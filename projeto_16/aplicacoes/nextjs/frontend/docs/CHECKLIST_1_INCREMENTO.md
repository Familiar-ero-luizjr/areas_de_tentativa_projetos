# Autenticação e cadastro — incremento de código

Base: pasta de trabalho ajfinish, incluindo correções anteriores. Sem build, instalação ou testes de navegador, conforme solicitação.

Código acrescentado: máscara CPF/CEP/telefone, validação CPF e nascimento, confirmação de senha, visibilidade, seleção de conta por rótulo, consentimento, consulta de documentos conforme perfil, revisão com campos corretos, foto em memória, senha em memória durante cadastro, contrato IdentityGateway, ações de login/reenvio/recuperação/redefinição/cadastro, temporizador de reenvio de 60s após resposta ou falha de serviço. Sem resposta fictícia.

Pendente: conectar IdentityGateway e sessão comercial ao Axios; homologar contratos de retorno e destino, regras de senha, limites no servidor, validade de links, OAuth, texto jurídico e versão do consentimento. A proteção de páginas privadas ainda usa a barreira da versão anterior, mesmo após login. Não há homologação visual; botão de visibilidade é adição mínima não presente no protótipo. Outros módulos permanecem parciais. Não declarar checklist 1 integralmente concluído.

Inventário anterior preservado como histórico; ACOES_PENDENTES_ATUAIS.json registra ocorrências literais de bloqueio, não cobertura funcional.
