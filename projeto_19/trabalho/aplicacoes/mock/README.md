# Mock — AdvogadoJá Plus V1

O Mock simula integrações externas consumidas pelo Backend. src/integrations.cjs aplica chave privada antes de montar identidade, e-mail, mapas e verificações. Google/Apple cobrem primeiro acesso, retorno, e-mail coincidente, atributos ausentes, relay Apple, não verificado, cancelamento e falha. Produção real recusa a identidade simulada.

src/domain.cjs preserva instância única de persistência, sessões e eventos. src/domain/ organiza conta, onboarding, profissionais, solicitações, disponibilidade, faturamento, escritório, cursos e verificações. src/legal-documents.json espelha os textos v0.1 aprovados. O painel existente permanece protegido e usa a API única, preservando IDs e estados.

Modo Mock direto no Frontend exige seleção explícita em desenvolvimento/homologação. Não usar dados produtivos ou credenciais reais. Esta tarefa não executa testes, builds, servidores, homologação nem migração remota.
