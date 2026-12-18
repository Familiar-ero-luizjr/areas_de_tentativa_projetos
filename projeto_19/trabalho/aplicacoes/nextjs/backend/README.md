# Backend Node/MongoDB — AdvogadoJá Plus V1

API Express/CommonJS /v1 com persistência MongoDB/Mongoose. routes/index.js monta usuários públicos, aplica autenticação e monta conta e comércio. controller/usuarios separa sessão, cadastro/recuperação e autenticação social. controller/comercial separa recursos. Preserve autorização, propriedade, transições condicionais e ordem das rotas.

Google/Apple são simulados pelo Mock somente em ambientes autorizados; o Backend valida respostas privadas e persiste vínculos provider + subject. Contas podem iniciar sem senha. config/legal-content.json guarda os textos v0.1 aprovados; utils/legal.js publica e consulta legal_documents e user_consents.

Configure MongoDB e segredos privados por .env.example antes de operar. Integrações externas usam chave privada do Mock. Implementação sem testes, build, servidor ou homologação nesta tarefa.
