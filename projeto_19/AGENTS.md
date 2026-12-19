# AGENTS.md — Projeto 19

## Escopo e autoridade
Implementar integralmente Frontend, Backend e Mock em B00, J01–J11, H01 e BF. Acompanhamento é referência somente leitura. A V1 usa Frontend → Backend como padrão, Backend → MongoDB e Mock para integrações externas. Modo Mock direto no Frontend exige configuração explícita em desenvolvimento/homologação. Google e Apple simulados estão habilitados. Flutter permanece preservado. A última decisão expressa aprovada pelo responsável prevalece.

## DEC-V1-AUT-SOC-001
Google/Apple compartilham a estrutura de contas convencionais. Identidade externa vincula pelo par único provider + subject. Primeiro acesso cria conta pendente e direciona à J01. E-mail coincidente exige autenticação na conta existente ou confirmação segura no e-mail previamente verificado; não vincular só por coincidência. E-mail só é verificado quando o adaptador do Backend confirma. Coletar atributos obrigatórios ausentes, aceitar relay Apple e reconhecer acessos posteriores pelo vínculo permanente. Permitir conta sem senha inicial; J02 cria ou redefine senha por token seguro sem remover vínculos. Redirecionar por perfil, cadastro e onboarding. Aceites legais ocorrem somente em J03/J05. Mock contempla cenários alternativos. Simulação é proibida em produção real.

## DEC-V1-LEGAL-001
Termos de Uso e Política de Privacidade atuais para Cliente e Advogado foram aprovados como versão v0.1. Preservar a redação existente. Documentos versionados em legal_documents; aceites por perfil em user_consents.

## Correção B00-R
Aplicar a correção estrutural ao Projeto 19, preservando rotas, contratos, assets, painel e estado. Frontend: page.tsx servidor renderiza main.tsx; layouts compõem AreaGuard, gate e CommercialShell; MainContainer declara largura por tela; separar header, menu, onboarding, leitura legal, transporte e mapa. Backend: manter /v1, rotas públicas antes da autenticação, controladores por domínio, MongoDB e autorização no servidor. Mock: manter uma persistência e painel, separar adaptadores e recursos por domínio, chave privada antes das integrações.

## Procedimento
Ler planejamento/PLANO_GERAL.md e planejamento/CONTEXTO_EXECUCAO.md; consultar apenas matrizes/planos pertinentes ao bloco atual. Não repetir inventário global. Editar formatos nativos em trabalho/aplicacoes; data/files contém wrappers, data/assets contém bytes binários. Sincronizar pelo trabalho/sincronizar.py, preservando IDs, hashes, árvore e manifesto. Não criar aplicativo por jornada, runtime JSON nem código avulso em data. Registrar estado real no contexto e checklist.

## Limites desta tarefa
Não executar testes, builds, instalações, servidores, homologação, deploy ou exportação ZIP. Apenas conferências estáticas. Não declarar implementação validada. Restrições efetivas da plataforma devem ser registradas separadamente de divergências documentais, sem contorno.


## B00-R2
MainContainer compõe título e uma única main, inclusive em PublicPage. A leitura legal do onboarding é uma tela própria dentro do gate; não criar rota candidata duplicada. O domínio auth/onboarding concentra HTTP, Leaflet preserva a instância ao atualizar seleção, e CommercialPage fica apenas como adaptador legado. Registrar R01–R08 individualmente no planejamento. Preservar exceções visuais de splash e boas-vindas.

## Escrita funcional V1
A matriz de estados atual fica em planejamento/MATRIZ_COBERTURA_J01_J11_H01.csv e o registro por bloco F01–F10 em planejamento/REGISTRO_FINAL_IMPLEMENTACAO_V1.md. Código escrito não equivale a teste nem homologação. As regras de distribuição e exclusão estão definidas na seção vigente abaixo; preservar seus contratos e estados. Acompanhamento e Flutter seguem intocados.

## Regras operacionais vigentes — escritório e exclusão
Distribuição Manual mantém solicitação na fila do proprietário até designação. Especialidade considera integrantes com a área jurídica do pedido; Disponibilidade considera integrantes online que atendem o tipo solicitado; Rodízio considera todos os integrantes elegíveis. Todas exigem OAB validada. Entre elegíveis, escolher menos solicitações ativas; empate pela entrada mais antiga na equipe. Registrar atribuição e permitir designação manual por proprietário/administrador.
Após sete dias do pedido de exclusão, anonimizar dados pessoais, preservando registros de terceiros e financeiros. Proprietário deve transferir titularidade ou encerrar o escritório antes da finalização. Pedido pode ser cancelado dentro do prazo. Estas regras foram aprovadas expressamente pelo responsável e integram a V1.
