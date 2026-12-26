# AdvogadoJá Plus — Projeto Universal · Piloto Cliente V4

**Revisão 4 · reorganização declarativa · não homologado**

Esta revisão preserva o piloto de nove telas e organiza a documentação em três partes. As definições reutilizáveis possuem ID estável. As telas compõem essas definições por referências, propriedades, slots e ações. O paralelo tecnológico descreve a implementação nativa sem presumir conversão automática.

**Como navegar:** 01–05 orientação; 06–17 núcleo declarativo exportável; 18–20 controle. As 129 decisões estão individualizadas em 04.01. Os caminhos da API JSON permanecem independentes da numeração visual das seções.

---

**PARTE I — ORIENTAÇÃO DO PROJETO**

## 01. Informações do projeto

### 01.01 Visão geral do AdvogadoJá

A descrição resume o projeto e ajuda a localizar o piloto dentro do produto. Consulte as decisões completas antes de implementar comportamento.

<!-- record: /project/overview -->
```json
{
  "purpose": "Plataforma para aproximar clientes e profissionais de advocacia, acompanhar solicitações e disponibilizar áreas e serviços conforme o vínculo e as permissões.",
  "areas": {
    "publico": "Abertura, cadastro e acesso.",
    "cliente": "Busca, perfil público, solicitações, contatos, perfil, planos e configurações.",
    "advogado": "Perfil profissional, disponibilidade e solicitações, condicionado às regras aplicáveis.",
    "escritorio": "Organização e equipe vinculadas à área profissional autorizada.",
    "estudante": "Acesso acadêmico condicionado ao plano e às regras de elegibilidade.",
    "ia_juridica": "Recurso previsto para planos profissionais elegíveis, sujeito à homologação."
  },
  "pilot": "Home Cliente e oito telas relacionadas. Outras áreas aparecem como dependências ou contexto, sem implementação completa neste documento.",
  "roles": "Cliente e Advogado podem coexistir na mesma conta. Escritório depende de vínculo e Estudante depende de benefício ativo.",
  "status": "Visão sintetizada das decisões importadas. Não representa implementação nem homologação."
}
```

### 01.02 Autoridade e precedência documental

O V3 rege a composição deste piloto. O formato de registros do piloto permanece independente do envelope 5.0.0 do projeto mestre. Relatórios de auditoria, tarefas AJ e capturas servem para comparação.

<!-- record: /project/authority -->
```json
{
  "pilot": "AdvogadoJa_Projeto_Universal_Piloto_Cliente_V2.md",
  "decisions": "data/controle/03_Central_de_Decisoes/data.json (snapshot do ZIP) e registros conciliados do V3",
  "routing": "00_Roteamento_Projeto.md §1",
  "protocol": "Contrato_Universal_V6.md",
  "priority": [
    "Revisão expressa mais recente sobre o mesmo requisito",
    "Decisão aplicável no escopo aprovado",
    "Referência visual e implementação documentada para comparação"
  ],
  "conflict": "Registrar divergências não resolvidas em 19.01 e suspender a promoção do requisito afetado.",
  "sourceOfApproval": "Central de Decisões no snapshot do repositório enviado, consultada documentalmente nesta revisão. Não equivale a homologação."
}
```

## 02. Guia de leitura e contrato universal

### 02.01 Guia de leitura do documento

A seção 01 orienta a leitura. Os registros descrevem o modelo e os textos próximos esclarecem limites e relações.

<!-- record: /project/readingGuide -->
```json
{
  "sections": {
    "01": "Informações do projeto",
    "02": "Guia de leitura e contrato universal",
    "03": "Instruções para agentes",
    "04": "Decisões do projeto",
    "05": "Governança",
    "06": "Dados e contexto",
    "07": "Estilos e design system",
    "08": "Primitivas",
    "09": "Componentes",
    "10": "Layouts",
    "11": "Telas",
    "12": "Recursos e bibliotecas",
    "13": "Tecnologias e estruturas de repositórios",
    "14": "Rotas e navegação",
    "15": "Serviços e integrações",
    "16": "App Mock",
    "17": "Jornadas e estados",
    "18": "Homologação",
    "19": "Pendências",
    "20": "Histórico de alterações"
  },
  "records": "Os marcadores BEGIN/END delimitam o núcleo. Exportar registros exclusivos por JSON Pointer. Ver 02.02.",
  "identities": "IDs apontam para definições únicas. sourceId preserva a origem histórica. Uma referência qualificada depende do catálogo correspondente.",
  "states": "Aprovação da decisão, implementação, execução de testes e homologação visual são situações distintas.",
  "modes": "Prévia estática e interativa usam fixtures. Implementação usa adaptadores autorizados e regras do servidor.",
  "readingOrder": [
    "Consultar partes I e III para regras, contexto e pendências.",
    "Localizar o componente na seção 09, o layout em 10 e a tela em 11.",
    "Consultar tecnologias em 13, rotas em 14 e operações em 15.",
    "Consultar critérios de homologação na seção 18."
  ]
}
```

### 02.02 Exportação em JSON global

O núcleo é uma faixa contínua do documento. Para exportar a especificação integral, usar todos os comentários record, inclusive os de decisão. Para prévia visual, usar somente os registros do núcleo. Não há motor executável incorporado neste MD.

<!-- record: /project/exportContract -->
```json
{
  "format": "JSON Pointer (RFC 6901)",
  "coreStart": "<!-- BEGIN_DECLARATIVE_CORE -->",
  "coreEnd": "<!-- END_DECLARATIVE_CORE -->",
  "profiles": {
    "runtime": "Agregar somente registros entre os marcadores. As decisionRefs são metadados documentais; resolver suas fichas na parte I quando necessário.",
    "complete": "Agregar também todos os registros externos ao núcleo; inclui decisões, orientação e governança. Mantém os mesmos caminhos; nenhuma definição é copiada."
  },
  "steps": [
    "Ler MD UTF-8; localizar marcadores únicos na ordem correta.",
    "Ler comentários record seguidos por bloco JSON; nunca executar código.",
    "Decodificar escapes ~1 e ~0 do JSON Pointer; rejeitar caminhos repetidos ou prefixos conflitantes.",
    "Agregar em objeto vazio; validar IDs/referências e diagnosticar ausências.",
    "Serializar JSON global; consumidores interpretam o contrato de composição."
  ],
  "compatibility": "Estrutura de dados preservada por caminho quando possível; decisões foram individualizadas sem mudar o objeto agregado. Adaptadores novos são metadados, exigem suporte explícito.",
  "status": "proposed_contract_tested_by_static_extraction"
}
```

## 03. Instruções para agentes

### 03.01 Orientação para agentes

Adaptado das instruções do projeto, inclusive as deliberações posteriores. Consulte as fontes na tarefa específica. A presença deste texto no MD não garante que uma ferramenta o carregue automaticamente como AGENTS.md.

<!-- record: /project/agentGuidance -->
```json
{
  "sources": [
    "00_Roteamento_Projeto.md",
    "Contrato_Universal_V6.md",
    "AGENTS.md e README locais quando disponíveis",
    "Atual__AdvogadoJa_Projeto_Universal.md",
    "DECISOES_AGENTS.md"
  ],
  "workflow": [
    "Identificar objetivo, escopo e IDs afetados.",
    "Ler a definição atual e suas dependências, decisões e revisões pertinentes.",
    "Comparar documentação, referência visual e implementação disponível, registrando evidências e conflitos.",
    "Preservar identidade, componentes compartilhados e decisões aplicáveis.",
    "Implementar ou propor apenas mudanças autorizadas, na origem responsável.",
    "Verificar efeitos nos consumidores, executar testes proporcionais e registrar o que foi realmente testado."
  ],
  "decisionPolicy": "Consultar a decisão completa e a revisão expressa mais recente. Uma referência de índice, captura ou implementação não comprova aprovação. Uma lacuna impeditiva de regra de produto deve ser apresentada ao responsável.",
  "visualPolicy": "Preservar Header, identidade e fundo do Menu aprovados, com variantes e autorização por contexto. Composição visual nova requer aprovação conforme as instruções do projeto.",
  "architecturePolicy": "Manter responsabilidades separadas, usar referências a componentes, respeitar a estrutura técnica e evitar substituir tecnologias sem decisão. Flutter permanece suspenso na fase documentada.",
  "environmentPolicy": "Verificar a fase e os contratos atuais. API_DUPLA.md descreve Backend como padrão e modo Mock direto explicitamente selecionado, com conciliação formal pendente. Distinguir prévia local de homologação integrada.",
  "report": "Registrar arquivos e IDs afetados, fontes, decisões, modificações, testes executados, resultados e pendências.",
  "limitations": "Este texto oferece orientação contextual. As instruções locais aplicáveis e as autorizações do usuário devem ser verificadas no ambiente de trabalho.",
  "maintenance": {
    "source": "ADENDO_MANUTENCAO_VISUAL.md (docs(2).zip)",
    "rules": [
      "Identificar tela, estado e origem. Comparar finalidade, propriedades e consumidores antes de reutilizar.",
      "Alterar estilo/token, componente compartilhado, variante ou instância local conforme o alcance.",
      "Relacionar o ID canônico aos arquivos nativos e consultar dependências antes de propagar.",
      "Preservar o HTML como referência visual preferencial, a organização Next como arquitetura nativa e as decisões como autoridade de produto.",
      "Documentar candidatos de biblioteca, preservando as implementações comprovadas.",
      "Validar referências e testar equivalência visual e comportamental; registrar o que foi efetivamente testado."
    ]
  }
}
```

## 04. Decisões do projeto

### 04.01 Decisões por ID

O catálogo reúne 129 decisões da Central do snapshot; 50 possuem formulação aplicada ao piloto no V3. Cada decisão tem uma ficha de conteúdo e metadados de localização. As regras fora do piloto servem como contexto e não ativam funcionalidades.

#### DEC-NAV-001 — Configurações independentes e segregadas

<!-- record: /data/businessRules/DEC-NAV-001 -->
```json
{
  "id": "DEC-NAV-001",
  "title": "Configurações independentes e segregadas",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados.",
  "rules": [
    "Configurações da conta e Perfis e áreas são permanentes.",
    "Configurações de Cliente somente para Cliente; Configurações de Advogado somente para Advogado. Com ambos, mostrar ambas.",
    "Retirar Configurações duplicadas das áreas. Preservar os destinos específicos existentes."
  ],
  "acceptance": [
    "Simular só Cliente, só Advogado e ambos."
  ],
  "sourceRecordMetadata": {
    "category": "design",
    "sourceRefs": [
      "Q007.2"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Conteúdo exato das configurações comuns e de Escritório, centralização de Planos/Meu perfil e novos identificadores não foram aprovados.",
    "visual": "menu"
  }
}
```

<!-- record: /governance/decisionIndex/DEC-NAV-001 -->
```json
{
  "title": "Configurações independentes e segregadas",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-NAV-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-NAV-002 — Home inicial pelo primeiro perfil

<!-- record: /data/businessRules/DEC-NAV-002 -->
```json
{
  "id": "DEC-NAV-002",
  "title": "Home inicial pelo primeiro perfil",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão.",
  "rules": [
    "Cliente inicial → Home Cliente; Advogado inicial → Home Advogado.",
    "A área corrente é independente do perfil inicial."
  ],
  "acceptance": [
    "Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente."
  ],
  "sourceRecordMetadata": {
    "category": "design",
    "sourceRefs": [
      "Discussão posterior à Q007.2"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Não define contingência para perfil inicial indisponível nem deep links.",
    "visual": "home"
  }
}
```

<!-- record: /governance/decisionIndex/DEC-NAV-002 -->
```json
{
  "title": "Home inicial pelo primeiro perfil",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-NAV-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-NAV-003 — Header contextual, sem soma de perfis

<!-- record: /data/businessRules/DEC-NAV-003 -->
```json
{
  "id": "DEC-NAV-003",
  "title": "Header contextual, sem soma de perfis",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo.",
  "rules": [
    "Menu representa todos os acessos autorizados; header representa a tela corrente.",
    "Estudante não aparece no onboarding de Cliente/Advogado.",
    "Preservar cores, fundos, marca, ícones e componentes visuais existentes.",
    "Reutilizar os headers oficiais e o Plus do componente oficial; Splash e Boas-vindas sem header de navegação. Onboarding Cliente usa variante autenticada sem menu/notificações e faixa de título; não repetir o título da faixa em localização manual e conclusão."
  ],
  "acceptance": [
    "Navegar pelas três áreas, mantendo a mesma conta e Home inicial; conferir a mudança do subtítulo."
  ],
  "sourceRecordMetadata": {
    "category": "design",
    "sourceRefs": [
      "Discussão posterior à Q007.2",
      "C01-D03"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Escritório e telas compartilhadas ainda não têm rótulo aprovado. A preferência discutida para onboarding é exibir somente o perfil em ativação; não promover essa preferência a regra fechada.",
    "visual": "header"
  }
}
```

<!-- record: /governance/decisionIndex/DEC-NAV-003 -->
```json
{
  "title": "Header contextual, sem soma de perfis",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-NAV-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SEG-001 — Permissões independentes por área

<!-- record: /data/businessRules/DEC-SEG-001 -->
```json
{
  "id": "DEC-SEG-001",
  "title": "Permissões independentes por área",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "O acesso e as operações dependem das permissões da respectiva área; possuir um perfil não concede todos os direitos de outra área ou de administração de escritório.",
  "rules": [
    "Distinguir identidade, perfil inicial, contexto atual, vínculo, plano e permissão.",
    "Menu/header não substituem autorização da operação no sistema."
  ],
  "acceptance": [
    "Verificar acesso direto não autorizado e restrição de operações internas de escritório."
  ],
  "sourceRecordMetadata": {
    "category": "seguranca",
    "sourceRefs": [
      "Discussão posterior à Q007.2"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Matriz sem OAB: DEC-OAB-002; vínculo exclusivo: DEC-ESC-003; gestão e permissões: DEC-ESC-005 a 008. Endpoints e regras físicas pendentes."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SEG-001 -->
```json
{
  "title": "Permissões independentes por área",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SEG-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-LOC-001 — Localização de busca obrigatória com GPS opcional

<!-- record: /data/businessRules/DEC-LOC-001 -->
```json
{
  "id": "DEC-LOC-001",
  "title": "Localização de busca obrigatória com GPS opcional",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Para concluir o onboarding Cliente, escolher referência de busca por GPS, endereço residencial confirmado ou outro endereço manual.",
  "rules": [
    "Não exigir GPS; se negado ou indisponível, usar uma opção manual."
  ],
  "acceptance": [
    "Concluir com GPS negado, endereço residencial ou endereço distinto."
  ],
  "sourceRecordMetadata": {
    "category": "jornadas",
    "sourceRefs": [
      "Q021",
      "C01-P01"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-LOC-001 -->
```json
{
  "title": "Localização de busca obrigatória com GPS opcional",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-LOC-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-LOC-002 — Geocodificação de endereço completo na V1

<!-- record: /data/businessRules/DEC-LOC-002 -->
```json
{
  "id": "DEC-LOC-002",
  "title": "Geocodificação de endereço completo na V1",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Utilizar coordenadas do GPS ou geocodificação de endereço completo; não adotar o centro do município como referência padrão.",
  "rules": [
    "ViaCEP para apoio ao endereço brasileiro e Geoapify na camada de geocodificação, com prioridade ao plano gratuito.",
    "Reutilizar coordenadas até alteração do endereço; permitir ajuste do ponto no mapa se impreciso."
  ],
  "acceptance": [
    "Testar endereço completo, cache, ajuste do ponto e indisponibilidade do provedor."
  ],
  "sourceRecordMetadata": {
    "category": "arquitetura",
    "sourceRefs": [
      "Q022",
      "C01-P02",
      "Q022.1"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Cotas, chaves, privacidade e condições vigentes devem ser verificadas antes de integrar; sem contratação automática."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-LOC-002 -->
```json
{
  "title": "Geocodificação de endereço completo na V1",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-LOC-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-CLI-001 — Preferências de contato opcionais sem seleção inicial

<!-- record: /data/businessRules/DEC-CLI-001 -->
```json
{
  "id": "DEC-CLI-001",
  "title": "Preferências de contato opcionais sem seleção inicial",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "WhatsApp, ligação e e-mail opcionais, múltipla escolha, sem canal selecionado por padrão.",
  "rules": [
    "Não autoriza marketing nem exposição automática do contato."
  ],
  "acceptance": [
    "Concluir sem canais e com múltiplos canais."
  ],
  "sourceRecordMetadata": {
    "category": "jornadas",
    "sourceRefs": [
      "Q023",
      "C01-P03"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CLI-001 -->
```json
{
  "title": "Preferências de contato opcionais sem seleção inicial",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CLI-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-BUS-001 — Atualização eficiente da Home Cliente

<!-- record: /data/businessRules/DEC-BUS-001 -->
```json
{
  "id": "DEC-BUS-001",
  "title": "Atualização eficiente da Home Cliente",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Ao entrar ou retornar à Home, atualizar os resultados conforme necessidade e validade dos dados, mantendo localização e filtros. Enquanto visível, atualizar disponibilidade por consultas leves a cada 30 segundos, intervalo inicial configurável, quando não houver comunicação por eventos.",
  "rules": [
    "Preservar mapa e lista sincronizados, posição do mapa e interação; não recriar o mapa nem buscar todos os dados em cada atualização. Carregar mapa apenas quando visível e reutilizar a instância quando possível.",
    "Aplicar filtros imediatamente; reaproveitar coordenadas e dados válidos; suspender consultas periódicas quando em segundo plano. Falha de conexão: conservar últimos resultados e indicar desatualização.",
    "HTML/JSON/JS: dados fictícios e atualização simulada local, sem serviço pago. React/Node/MongoDB: consulta leve de disponibilidade e busca própria, separadas da renderização do mapa. Flutter/Firebase: cache local e consulta restrita à disponibilidade necessária, sem reler dados estáticos; avaliar custo de consultas versus eventos.",
    "Não consumir APIs externas por simples renderização ou alteração de marcadores; monitorar consumo e cotas conforme provedor.",
    "A disponibilidade profissional é derivada da agenda/ação manual (DEC-BUS-004), sem heartbeat do advogado; a consulta leve da Home não mede presença técnica. Referência GPS segue DEC-BUS-005, sem periodicidade de localização."
  ],
  "acceptance": [
    "Entrar, retornar, aplicar filtros, aguardar intervalo, colocar em segundo plano e simular falha; verificar mapa/lista e filtros preservados.",
    "Verificar número de consultas, leituras e carregamentos do mapa; comparar alternativas por plataforma antes da produção."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q024"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Não presume fornecedor de mapas nem adoção de comunicação em tempo real. Implementação e medições pendentes."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-BUS-001 -->
```json
{
  "title": "Atualização eficiente da Home Cliente",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-BUS-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-BUS-002 — Combinação e persistência dos filtros

<!-- record: /data/businessRules/DEC-BUS-002 -->
```json
{
  "id": "DEC-BUS-002",
  "title": "Combinação e persistência dos filtros",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Combinar áreas jurídicas por OU, tipo de atendimento e raio com os demais critérios por E, preservando filtros durante a sessão.",
  "rules": [
    "Aplicar filtro atualiza mapa e lista com o mesmo conjunto. Limpar restaura Todas as áreas, Todos os tipos e 10 km. Nova sessão inicia com padrões.",
    "Exibir disponibilidade online/offline sem excluir automaticamente profissionais offline; envio e alcance conforme DEC-BUS-004 e DEC-DISP-003.",
    "HTML/JSON/JS: filtrar dados locais. React/Node/MongoDB: filtrar localmente dados válidos quando suficientes; usar consulta própria e indexada quando necessário. Flutter/Firebase: filtrar em Dart dentro da cobertura válida do cache; consultar apenas dados regionais insuficientes ou vencidos."
  ],
  "acceptance": [
    "Selecionar duas áreas e um tipo; verificar união das áreas e interseção do tipo/raio.",
    "Navegar e voltar, limpar e iniciar nova sessão; verificar consistência mapa/lista e ausência de consultas redundantes."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q025"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Não aprova regra de solicitação a profissional offline. Preservar DEC-DISP-003: atendimento online sem limite de distância; não aplicar raio presencial como impedimento de atendimento online."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-BUS-002 -->
```json
{
  "title": "Combinação e persistência dos filtros",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-BUS-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-BUS-003 — Raio de busca e distância geográfica

<!-- record: /data/businessRules/DEC-BUS-003 -->
```json
{
  "id": "DEC-BUS-003",
  "title": "Raio de busca e distância geográfica",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "A Home Cliente usa raio de busca inteiro de 0 a 4.178 km, com 10 km inicial. A barra dá maior precisão nos primeiros 20 km e o campo numérico permite qualquer valor exato. Distância em linha reta entre as coordenadas do Cliente e do profissional, sem API de rotas. A alteração aplica imediatamente o mesmo recorte à lista e ao mapa.",
  "rules": [
    "O raio da Home Cliente se aplica a profissionais elegíveis Online e Offline. A disponibilidade e o raio de atendimento presencial do profissional seguem as decisões próprias; a busca não altera filtros sem ação do Cliente.",
    "HTML/JSON/JS: cálculo local de distância com coordenadas fictícias. React/Node/MongoDB: índice geoespacial 2dsphere para busca regional; reutilizar dados válidos, calcular/ordenar localmente quando suficiente.",
    "Flutter/Firebase: consultar apenas a região necessária com índices, mantendo cache de cobertura e validade; calcular distância em Dart (Haversine), filtrar e ordenar localmente; consultar novamente somente se insuficiente ou desatualizado. Não baixar toda a coleção para filtrar.",
    "A estratégia de consulta regional (incluindo eventual Geohash) deve ser validada por volume, falsos positivos e leituras faturáveis; não é obrigatório usar Geohash."
  ],
  "acceptance": [
    "Testar 0, 5, 10, 20 e 4.178 km; valores exatos no campo numérico; seleção na barra; marcador e cartão derivados das mesmas coordenadas; ausência de resultado e ampliação explícita.",
    "Comparar resultados de referência entre as três tecnologias; verificar contagem de leituras, transferência e latência em volumes representativos."
  ],
  "revision": "2026-12-22",
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q026"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Cache não substitui verificação de autorização ou disponibilidade atual para operações críticas. Estratégia regional final sujeita a medição. Revisão aprovada pelo responsável em 22/12/2026: substitui as três opções fixas na Home Cliente por barra 0–4.178 km e campo numérico. Limite baseado na distância aproximada em linha reta Oiapoque–Chuí."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-BUS-003 -->
```json
{
  "title": "Raio de busca e distância geográfica",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-BUS-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-BUS-004 — Disponibilidade para novas solicitações e notificações por evento

<!-- record: /data/businessRules/DEC-BUS-004 -->
```json
{
  "id": "DEC-BUS-004",
  "title": "Disponibilidade para novas solicitações e notificações por evento",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Online representa disponibilidade profissional, não conexão do aplicativo. Exibir profissionais elegíveis Online e Offline; Offline impede novas solicitações, mas não interrompe atendimentos iniciados.",
  "rules": [
    "Aplicar DEC-DISP-001/002 e DEC-OAB-002: agenda semanal alterna estados; ação manual prevalece até próxima transição programada; OAB não validada impede Online e busca. Segundo plano, aplicativo fechado ou perda de conexão não tornam o profissional Offline.",
    "Notificar solicitações reais por evento, com push (FCM como canal principal quando suportado), notificação interna e e-mail conforme preferências. Envio seguro pelo servidor; entrega não garantida. Não exigir app em execução nem heartbeat de presença.",
    "HTML/JSON/JS: simular agenda, controle manual e avisos localmente. React/Node/MongoDB: persistir agenda/preferências, calcular disponibilidade sob demanda e disparar eventos. Flutter/Firebase: calcular agenda em Dart para exibição, usar cache e FCM; validar disponibilidade efetiva no ambiente confiável antes de criar solicitação.",
    "Não gravar estados no banco a cada transição horária, nem fazer polling para detectar conexão do advogado. A atualização leve da Home em DEC-BUS-001 permanece aplicável aos clientes se não houver eventos."
  ],
  "acceptance": [
    "Testar início/fim de intervalos, fuso, comando manual até próxima transição, OAB inválida, app fechado/em segundo plano, perda de rede, push desativado; verificar elegibilidade da busca e bloqueio de novo pedido Offline sem afetar atendimento existente.",
    "Verificar que nenhuma escrita periódica ou heartbeat é necessário; medir leituras, execução do disparo e entrega por canal."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q027"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "FCM não cobra por mensagem; funções, banco, infraestrutura e e-mail podem gerar custos. Não confundir disponibilidade declarada com presença técnica."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-BUS-004 -->
```json
{
  "title": "Disponibilidade para novas solicitações e notificações por evento",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-BUS-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-BUS-005 — Atualização da referência de localização do Cliente

<!-- record: /data/businessRules/DEC-BUS-005 -->
```json
{
  "id": "DEC-BUS-005",
  "title": "Atualização da referência de localização do Cliente",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Verificar GPS somente ao abrir ou retornar ao aplicativo no contexto Cliente, se modo GPS autorizado e última medição válida tiver idade de pelo menos 5 minutos; nunca monitorar continuamente.",
  "rules": [
    "Antes de 5 minutos, reutilizar medição. A partir de 5 minutos, tentar obter GPS por até 10 segundos; aceitar precisão de até 100 metros. Em falha, permissão negada, precisão insuficiente ou ausência de internet/GPS, manter última referência válida.",
    "Comparar coordenadas com referência vigente: deslocamento inferior a 500 m mantém referência; a partir de 500 m, solicitar confirmação antes de mudar. Recusa mantém referência. Validade da medição é distinta da referência confirmada.",
    "Não verificar periodicamente com app aberto nem em segundo plano. Endereço manual permanece até alteração explícita. Atualização manual sempre disponível, independentemente dos 5 minutos.",
    "HTML/JSON/JS: Geolocation API quando aplicável, armazenamento local e Haversine; simular permissões. React/Node/MongoDB: localização e comparação no navegador, persistir somente mudança necessária. Flutter/Firebase: GPS e Haversine em Dart, cache local, atualizar Firebase apenas quando referência mudar.",
    "Não fazer geocodificação nem chamar API de mapas ou Firebase apenas para verificar deslocamento. Reaproveitar coordenadas segundo DEC-LOC-001/002."
  ],
  "acceptance": [
    "Testar idade 4min59s/5min/5min01s, distância 499/500/501m, precisão 100m e acima, timeout 10s, autorização/negação, ausência de GPS/rede, confirmar/recusar, endereço manual e atualização manual.",
    "Manter app aberto além de 5min e verificar zero consultas automáticas de GPS; retornar em modo GPS e verificar apenas uma tentativa elegível. Contar chamadas externas e operações no banco; nenhuma para mera comparação."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q028"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-BUS-005 -->
```json
{
  "title": "Atualização da referência de localização do Cliente",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-BUS-005",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-BUS-006 — Recuperação de busca sem resultados

<!-- record: /data/businessRules/DEC-BUS-006 -->
```json
{
  "id": "DEC-BUS-006",
  "title": "Recuperação de busca sem resultados",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Oferecer sugestões progressivas sem alterar filtros nem executar nova busca até escolha do Cliente.",
  "rules": [
    "Raio 5km: sugerir 10km; raio 10km: sugerir 20km; raio 20km: sugerir revisão das áreas ou busca de atendimento online, sem limite geográfico (DEC-DISP-003). Preservar Alterar filtros.",
    "Busca online paginada em 20 profissionais por página. Não baixar toda a coleção. Nenhum filtro muda automaticamente.",
    "HTML/JSON/JS: gerar sugestões localmente; React/Node/MongoDB: sugestões no React e consulta indexada quando necessária; Flutter/Firebase: sugestões em Dart, cache e consulta paginada apenas quando necessária."
  ],
  "acceptance": [
    "Testar resultado vazio em 5/10/20km, escolha e recusa das sugestões, busca online com mais de 20 registros, preservação dos filtros e ausência de chamadas remotas antes de ação explícita."
  ],
  "scopeNote": "As sugestões citadas valem para os respectivos pontos de referência. Não extrapolar para outros valores nem alterar o raio automaticamente.",
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q029"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-BUS-006 -->
```json
{
  "title": "Recuperação de busca sem resultados",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-BUS-006",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-BUS-007 — Visibilidade do perfil profissional

<!-- record: /data/businessRules/DEC-BUS-007 -->
```json
{
  "id": "DEC-BUS-007",
  "title": "Visibilidade do perfil profissional",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Separar dados públicos obrigatórios, públicos opcionais e privados; nunca expor contato antes de aceite e autorização bilateral.",
  "rules": [
    "Públicos obrigatórios: nome profissional, OAB validada, áreas, modalidades, disponibilidade e localização aproximada. OAB não validada não entra na busca.",
    "Públicos opcionais, conforme escolha do advogado: foto, biografia, formação e experiência. Avaliações seguem Q042. Cadastro e apresentação continuam conforme DEC-CAD-007 e DEC-PRO-002.",
    "Privados: CPF, endereço residencial, coordenadas exatas, telefone, WhatsApp, e-mail pessoal e documentos de validação. Site e redes sociais restritos até aceite; contatos somente conforme DEC-SOL-006.",
    "HTML/JSON/JS: dados fictícios separados, permissões simuladas. React/Node/MongoDB: API retorna somente campos autorizados. Flutter/Firebase: documentos públicos e privados separados, regras específicas e cache apenas para dados públicos conforme validade."
  ],
  "acceptance": [
    "Testar perfil mínimo e sem opcionais, alterações de visibilidade, tentativa direta de obter campos privados antes do aceite e por terceiros, acesso autorizado após aceite e revogação quando aplicável; inspecionar payloads e regras, não apenas UI."
  ],
  "sourceRecordMetadata": {
    "category": "seguranca",
    "sourceRefs": [
      "Q030"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Obrigatoriedade de preenchimento anterior preservada. Avaliações: DEC-SOL-010, com revisão jurídica antes de divulgação comercial. Reciprocidade: DEC-SOL-006."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-BUS-007 -->
```json
{
  "title": "Visibilidade do perfil profissional",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-BUS-007",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SOL-001 — Contato prioritário e Consultoria

<!-- record: /data/businessRules/DEC-SOL-001 -->
```json
{
  "id": "DEC-SOL-001",
  "title": "Contato prioritário e Consultoria",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Contato prioritário busca contato mais rápido, com prioridade na lista de pendências; Consultoria segue ordem cronológica normal no seu grupo. Nenhum tipo garante resposta imediata.",
  "rules": [
    "Notificar imediatamente; prazos de expiração conforme DEC-SOL-004. Dados obrigatórios: profissional escolhido, área jurídica, tipo. Descrição opcional até 500 caracteres, sem exigir relato sensível ou detalhado.",
    "Canais liberados apenas após aceite e autorização bilateral. Não cobrar honorários pelo aplicativo nesse fluxo.",
    "HTML/JSON/JS: simular solicitação, notificações e ordenação. React/Node/MongoDB: registro, consultas indexadas e eventos. Flutter/Firebase: FCM, ordenar em Dart dados disponíveis e validar criação/permissões em ambiente confiável."
  ],
  "acceptance": [
    "Testar ambos os tipos, campos mínimos, descrição vazia/500/501 caracteres, prioridade e ausência de cobrança, sigilo e envio de notificação sem duplicidade."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q031"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-001 -->
```json
{
  "title": "Contato prioritário e Consultoria",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SOL-002 — Uma solicitação ativa por par Cliente–Advogado

<!-- record: /data/businessRules/DEC-SOL-002 -->
```json
{
  "id": "DEC-SOL-002",
  "title": "Uma solicitação ativa por par Cliente–Advogado",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Permitir somente uma solicitação ativa por par Cliente–Advogado, independentemente de área ou tipo, com idempotência e proteção contra concorrência.",
  "rules": [
    "Pendente: acompanhar ou cancelar existente. Aceita: acessar atendimento existente. Recusada, Cancelada, Encerrada ou Expirada: permitir nova solicitação com novo ID, se elegível.",
    "Impedir cliques repetidos, duplicidade de registros/notificações e nova criação por retry após falha de conexão. Considerar prazo efetivo da pendente (DEC-SOL-004) na operação atômica, mesmo sem tarefa de expiração.",
    "HTML/JSON/JS: verificação local e bloqueio de repetição. React/Node/MongoDB: índice único parcial para ativas e idempotência; liberar controle de ativa expirada atomicamente. Flutter/Firebase: identificador determinístico para controle da ativa do par, operação atômica e validação segura; não reutilizar ID do histórico."
  ],
  "acceptance": [
    "Testar clique repetido, duas sessões simultâneas, perda de resposta após gravação e retry, API direta, tipo/área distintos, nova solicitação após cada estado final e expiração sem limpeza agendada. Esperar uma ativa e um evento por criação efetiva."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q032"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-002 -->
```json
{
  "title": "Uma solicitação ativa por par Cliente–Advogado",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SOL-003 — Ciclo único de solicitação e atendimento

<!-- record: /data/businessRules/DEC-SOL-003 -->
```json
{
  "id": "DEC-SOL-003",
  "title": "Ciclo único de solicitação e atendimento",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Um registro compartilhado com seis estados: Pendente, Aceita, Recusada, Cancelada, Encerrada e Expirada. Aceita equivale a atendimento em andamento, sem segunda ação.",
  "rules": [
    "Pendente → Aceita ou Recusada por advogado; Pendente → Cancelada por cliente; Pendente → Expirada ao atingir prazo. Aceita → Encerrada por cliente ou advogado. Estados finais não reabrem; nova solicitação tem novo ID.",
    "Cancelar somente antes do aceite e dentro do prazo; após aceite utilizar encerramento. Registrar data, horário e responsável de cada mudança (sistema na expiração). Encerrar na plataforma não encerra necessariamente relação jurídica externa.",
    "HTML/JSON/JS: máquina de estados local e permissões simuladas. React/Node/MongoDB: registro único, atualizações atômicas e índices. Flutter/Firebase: documento único por solicitação, UI em Dart, validação confiável de transições e FCM por evento.",
    "Expiração complementa Q033 por aprovação da Q034; não criar segundo registro de atendimento nem reabrir estado final. A regra detalhada de motivo/notificação de encerramento segue Q041; conflitos concorrentes seguem Q043."
  ],
  "acceptance": [
    "Testar matriz completa de transições permitidas/proibidas, papéis, ações concorrentes, contato após aceite, estado final e novo ID; verificar expiração e histórico nas duas áreas."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q033",
      "Q040"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-003 -->
```json
{
  "title": "Ciclo único de solicitação e atendimento",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SOL-004 — Expiração de solicitações sem resposta

<!-- record: /data/businessRules/DEC-SOL-004 -->
```json
{
  "id": "DEC-SOL-004",
  "title": "Expiração de solicitações sem resposta",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Contato prioritário expira em 30 minutos; Consultoria em 24 horas. Sem aceite dentro do prazo, a solicitação pendente fica Expirada e permite novo envio.",
  "rules": [
    "Enviar notificação imediata, sem lembretes periódicos. Armazenar horário de expiração a partir da criação confiável. No instante em que agora >= expiresAt, a pendente é efetivamente Expirada; bloquear aceite fora do prazo.",
    "Contagem regressiva no dispositivo, sem consultas contínuas. Não exigir tarefa a cada minuto; calcular estado efetivo sob demanda e materializar quando necessário, preservando histórico e instante efetivo de expiração. Liberar atomicamente a chave ativa para novo pedido.",
    "HTML/JSON/JS: relógio simulado e cálculo local. React/Node/MongoDB: React calcula exibição; Node valida prazo pela hora confiável. Flutter/Firebase: Dart calcula exibição; regra/serviço confiável valida prazo e transição, sem confiar no relógio do aparelho."
  ],
  "acceptance": [
    "Testar 29min59s/30min/30min01s e 23h59min59s/24h/24h01s; tentativa de aceite no limite e depois, app fechado, relógio local alterado e nova criação após expiração; histórico permanece e nenhuma leitura por segundo."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q034",
      "Q033",
      "Q040"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Substitui a proposta rejeitada de lembretes sem expiração. Não implica notificação de expiração por tarefa agendada, que não foi aprovada."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-004 -->
```json
{
  "title": "Expiração de solicitações sem resposta",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SOL-006 — Autorização bilateral por canal

<!-- record: /data/businessRules/DEC-SOL-006 -->
```json
{
  "id": "DEC-SOL-006",
  "title": "Autorização bilateral por canal",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Somente liberar canais mutuamente autorizados após aceite. Exigir pelo menos um canal em comum tanto no envio quanto no aceite; nunca selecionar automaticamente.",
  "rules": [
    "WhatsApp, ligação e e-mail permanecem opcionais no cadastro (DEC-CLI-001). Antes do envio, exibir somente os tipos disponibilizados pelo advogado, nunca os dados de contato.",
    "Sem interseção, informar incompatibilidade e permitir autorização explícita de canal compatível. Revalidar interseção no aceite; disponibilizar às duas partes exclusivamente os dados dos canais em comum.",
    "HTML/JSON/JS: calcular interseção localmente. React/Node/MongoDB: calcular no React e validar no backend. Flutter/Firebase: calcular em Dart a partir dos dados disponíveis sem leitura por seleção; validar no ambiente confiável antes da liberação, proteger documentos privados.",
    "Não expor CPF/endereço residencial. A plataforma controla liberação dos dados, não o uso externo de número já conhecido."
  ],
  "acceptance": [
    "Testar todas as combinações de subconjuntos de WhatsApp/ligação/e-mail para ambas as partes (8 × 8); somente interseção não vazia permite envio/aceite. Testar mudança de autorização antes do aceite, acesso direto por terceiros, ausência de pré-seleção e nenhum dado antes do aceite."
  ],
  "sourceRecordMetadata": {
    "category": "seguranca",
    "sourceRefs": [
      "Q036"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Preferências de cadastro não equivalem a autorização automática de atendimento. Não confundir site/redes sociais com os três canais de contato aprovados."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-006 -->
```json
{
  "title": "Autorização bilateral por canal",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-006",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SOL-007 — Abertura de canais externos sem alterar atendimento

<!-- record: /data/businessRules/DEC-SOL-007 -->
```json
{
  "id": "DEC-SOL-007",
  "title": "Abertura de canais externos sem alterar atendimento",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Abrir exclusivamente canais autorizados, usando aplicativos externos; abrir, fechar ou retornar não altera o estado do atendimento e não comprova conversa. Não registrar cada clique no banco.",
  "rules": [
    "WhatsApp: abrir conversa diretamente, sem API comercial. Ligação: abrir discador com número preenchido para confirmação pelo usuário. E-mail: abrir aplicativo com destinatário preenchido.",
    "Manter aviso de saída: honorários, documentos e condições tratados diretamente pelas partes. Oferecer copiar contato autorizado normalmente e em falha detectada; informar falha quando detectável. Preservar tela e atendimento ao retornar.",
    "HTML/JSON/JS: simulação local e links externos na versão funcional. React/Node/MongoDB: abrir no navegador sem chamadas adicionais se dados autorizados já estiverem disponíveis e válidos. Flutter/Firebase: abrir externamente por código Flutter, sem operações Firebase exclusivas para abertura.",
    "Validar autorização segundo DEC-SOL-006; nenhuma API paga de comunicação necessária para este fluxo."
  ],
  "acceptance": [
    "Testar cada canal autorizado/não autorizado, aplicativos instalados/ausentes, contato inválido, falha detectável, cópia, confirmação do discador, retorno e estado inalterado; contar operações remotas durante abertura/retorno."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q037",
      "Q038"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Nem toda falha de abertura externa é detectável no navegador. Q038 conciliada pela aprovação explícita da Q037."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-007 -->
```json
{
  "title": "Abertura de canais externos sem alterar atendimento",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-007",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SOL-008 — Recusa privada

<!-- record: /data/businessRules/DEC-SOL-008 -->
```json
{
  "id": "DEC-SOL-008",
  "title": "Recusa privada",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Motivo obrigatório e privado ao advogado responsável; cliente recebe aviso genérico e pode buscar outro profissional.",
  "rules": [
    "Opções: Não atuo nesta matéria; Indisponibilidade de agenda; Conflito de interesse; Outro motivo.",
    "Recusa final distinta da expiração; impedir recusar solicitação expirada.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Recusa sem motivo bloqueada; motivo invisível ao cliente; aviso único; expirada não pode ser recusada."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q039",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-008 -->
```json
{
  "title": "Recusa privada",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-008",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SOL-009 — Encerramento bilateral independente

<!-- record: /data/businessRules/DEC-SOL-009 -->
```json
{
  "id": "DEC-SOL-009",
  "title": "Encerramento bilateral independente",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Qualquer parte encerra atendimento aceito de forma independente, com motivo e observação opcionais e privados.",
  "rules": [
    "Notificação genérica única à outra parte; mesmo ID e histórico de ambas; encerramento na plataforma não encerra necessariamente contrato jurídico.",
    "Reutilizar cinco motivos existentes do cliente; no advogado preservar confirmação, seletor opcional com componentes existentes.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Encerramento por cada parte e concorrente; privacidade; histórico único e aviso único."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q041",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-009 -->
```json
{
  "title": "Encerramento bilateral independente",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-009",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SOL-010 — Avaliação da experiência

<!-- record: /data/businessRules/DEC-SOL-010 -->
```json
{
  "id": "DEC-SOL-010",
  "title": "Avaliação da experiência",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Manter avaliações e estrelas do protótipo; avaliação opcional pelo cliente após encerramento de atendimento aceito.",
  "rules": [
    "Uma por ID; nota geral 1–5 obrigatória para enviar; clareza e tempo de resposta opcionais; comentário privado até 600 caracteres.",
    "Avaliar depois pelo histórico; editar ou excluir própria avaliação; agregados incrementais sem varredura integral.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Bloquear antes do encerramento e duplicatas; editar/excluir próprias; comentário privado; limite 600; agregação correta."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q042",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Publicação comercial sujeita a revisão jurídica/TED-OAB; não constitui autorização jurídica. Moderação detalhada não definida."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-010 -->
```json
{
  "title": "Avaliação da experiência",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-010",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-SOL-011 — Concorrência de transições

<!-- record: /data/businessRules/DEC-SOL-011 -->
```json
{
  "id": "DEC-SOL-011",
  "title": "Concorrência de transições",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Primeira operação válida confirmada pelo servidor prevalece.",
  "rules": [
    "Controle otimista de versão; validar prazo/estado no servidor; atualizar interface em conflito com alertas existentes.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Aceite versus cancelamento, expiração no limite e encerramentos concorrentes."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q043",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-011 -->
```json
{
  "title": "Concorrência de transições",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-011",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-PER-001 — Edição de identidade e perfil

<!-- record: /data/businessRules/DEC-PER-001 -->
```json
{
  "id": "DEC-PER-001",
  "title": "Edição de identidade e perfil",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Validação inicial da OAB manual e revalidação quando necessária; demais alterações ordinárias automatizadas.",
  "rules": [
    "CPF não editável diretamente, suporte excepcional; nome civil com reautenticação e revisão somente se divergente da OAB validada; nascimento com reautenticação e validação.",
    "Telefone/e-mail com confirmação; demais campos automáticos; identidade compartilhada; sem revalidação periódica ou fila administrativa ordinária.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "CPF bloqueado; divergência OAB; confirmação de contato; propagação entre perfis."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q044",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PER-001 -->
```json
{
  "title": "Edição de identidade e perfil",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PER-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-PER-002 — Troca segura de e-mail

<!-- record: /data/businessRules/DEC-PER-002 -->
```json
{
  "id": "DEC-PER-002",
  "title": "Troca segura de e-mail",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Manter login antigo até novo e-mail confirmado e disponível.",
  "rules": [
    "Reautenticação e unicidade; link de uso único, 24h no Node, reenvio 60s e cinco/hora; Firebase respeita limites nativos.",
    "Notificar endereço antigo; revogar outras sessões; expiração preserva endereço antigo; ID, CPF, perfis, permissões, assinaturas e histórico inalterados.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Duplicidade, token expirado/reutilizado, concorrência, sessão revogada, identidade preservada."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q045",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PER-002 -->
```json
{
  "title": "Troca segura de e-mail",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PER-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-PER-003 — Publicação de perfil

<!-- record: /data/businessRules/DEC-PER-003 -->
```json
{
  "id": "DEC-PER-003",
  "title": "Publicação de perfil",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Publicar automaticamente campos públicos autorizados após salvar; campos validados somente após aprovação.",
  "rules": [
    "Preservar privacidade Q030; OAB/UF exige revalidação; dados acadêmicos opcionais; atualizar parcialmente e invalidar cache seletivamente.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Alteração pública imediata; campo privado não exposto; OAB pendente não publicada."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q046",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PER-003 -->
```json
{
  "title": "Publicação de perfil",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PER-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-PLA-001 — Catálogo comercial aprovado

<!-- record: /data/businessRules/DEC-PLA-001 -->
```json
{
  "id": "DEC-PLA-001",
  "title": "Catálogo comercial aprovado",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Seis planos definidos; IA exclusiva dos dois Plus profissionais, condicionada à homologação.",
  "rules": [
    "Cliente Essencial gratuito: busca mapa/lista/proximidade, filtros, disponibilidade, perfis, avaliações, consultoria, contato prioritário, acompanhamento, histórico, WhatsApp/ligação/e-mail após aceite bilateral, avaliação, notificações e suporte.",
    "Advogado Essencial R$ 29,90/mês: perfil e visibilidade, disponibilidade e agenda, solicitações, gestão de atendimentos, comunicação, avaliações, notificações e suporte básico.",
    "Advogado Plus R$ 99,90/mês: Essencial + pesquisa jurisprudencial IA, resultados/leitura, histórico, julgados salvos, controle de consumo e créditos.",
    "Ouro / Sociedade R$ 139,90/mês (referência): Essencial + perfil/visibilidade da equipe, solicitações, atendimentos, gestão escritório/equipe/convites/vínculos, distribuição interna e regras, suporte básico; sem IA.",
    "Sociedade Plus R$ 199,90/mês (referência): Ouro / Sociedade + funcionalidades IA do Advogado Plus.",
    "Estudante R$ 19,90/mês, independente e acumulável: catálogo, detalhes/módulos, Meus Cursos e Meus Acessos, plataforma parceira, progresso.",
    "Excluir Cliente Plus e Ouro/Executivo individual do catálogo inicial. Preservar header original; retirar títulos redundantes da main, comparação somente no advogado.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Conferir seis planos, preços, benefícios, perfil correto, header original e ausência de planos retirados."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q061",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Complementado por DEC-PLA-007 (limites provisórios); homologação comercial e parâmetros dos adicionais pendentes."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PLA-001 -->
```json
{
  "title": "Catálogo comercial aprovado",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PLA-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-CFG-001 — Salvamento manual de preferências

<!-- record: /data/businessRules/DEC-CFG-001 -->
```json
{
  "id": "DEC-CFG-001",
  "title": "Salvamento manual de preferências",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Alterações locais; Salvar somente quando houver mudanças; enviar campos modificados em uma requisição por salvamento.",
  "rules": [
    "Avisar ao sair sem salvar; falha preserva rascunho e último valor confirmado; sincronizar após confirmação; preferências comuns compartilhadas e específicas segregadas.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar cinco alterações em um envio, zero gravação sem mudança, falha e sincronização."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q085",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CFG-001 -->
```json
{
  "title": "Salvamento manual de preferências",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CFG-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-NOT-001 — Eventos e canais de notificação

<!-- record: /data/businessRules/DEC-NOT-001 -->
```json
{
  "id": "DEC-NOT-001",
  "title": "Eventos e canais de notificação",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Internas como canal principal; e-mail para eventos essenciais/obrigatórios; preferências para opcionais.",
  "rules": [
    "Solicitações, OAB, conta, escritório e assinaturas; eventos idempotentes, sem polling desnecessário ou push pago adicional; preservar FCM previsto em DEC-BUS-004. Matriz evento/canal a detalhar.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar eventos, preferências, duplicidade e canais obrigatórios."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q086",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-NOT-001 -->
```json
{
  "title": "Eventos e canais de notificação",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-NOT-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-NOT-002 — Leitura de notificações

<!-- record: /data/businessRules/DEC-NOT-002 -->
```json
{
  "id": "DEC-NOT-002",
  "title": "Leitura de notificações",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Marcar como lida ao abrir ou individualmente; marcar todas em lote; persistir por conta.",
  "rules": [
    "Contador local, sincronização entre dispositivos; não regravar lidas; aviso para destino indisponível ou sem permissão. Retenção pendente.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar leitura, lote, contador, destino inválido e isolamento."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q087",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-NOT-002 -->
```json
{
  "title": "Leitura de notificações",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-NOT-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-CFG-002 — Autorizações opcionais

<!-- record: /data/businessRules/DEC-CFG-002 -->
```json
{
  "id": "DEC-CFG-002",
  "title": "Autorizações opcionais",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Usuário controla permissões opcionais e comunicações promocionais; avisos essenciais permanecem.",
  "rules": [
    "GPS opcional e alternativa manual; revogação interrompe tratamento baseado no consentimento; manter base legal válida; registrar finalidade/data/histórico, salvar preferências manualmente; respeitar revogação nativa do SO. Matriz jurídica pendente.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar revogação, GPS negado, avisos essenciais e auditoria."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q088",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CFG-002 -->
```json
{
  "title": "Autorizações opcionais",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CFG-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-AUTH-007 — Encerramento seguro de sessão

<!-- record: /data/businessRules/DEC-AUTH-007 -->
```json
{
  "id": "DEC-AUTH-007",
  "title": "Encerramento seguro de sessão",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Sair apenas do dispositivo atual; invalidar credenciais renováveis conforme tecnologia; limpar dados sensíveis locais e manter cache público.",
  "rules": [
    "Avisar alterações não salvas; preservar dados persistidos e outras sessões; opção separada sair de todos; evitar gravações e consultas desnecessárias. Revogação individual Firebase exige validação.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar logout, cache, múltiplos dispositivos e acesso com credencial antiga."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Q091",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-AUTH-007 -->
```json
{
  "title": "Encerramento seguro de sessão",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-AUTH-007",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-JOR-003 — Estrutura oficial de onze jornadas

<!-- record: /data/businessRules/DEC-JOR-003 -->
```json
{
  "id": "DEC-JOR-003",
  "title": "Estrutura oficial de onze jornadas",
  "date": "2026-12-14",
  "sourceStatus": "approved",
  "decision": "Adotar J01–J11 como estrutura principal oficial comum aos três ambientes; H01 é homologação transversal, não jornada de navegação.",
  "rules": [
    "Preservar roteiros válidos, IDs de origem, telas e estados; separar alternativas incompatíveis.",
    "Manter ordem dos menus, sem repetir login entre funcionalidades na execução contínua; roteiros isolados não comprovam continuidade.",
    "Mapear pré/pós-condições, eventos externos, Mock multiator e rastreabilidade; manter blocos como visão complementar."
  ],
  "acceptance": [
    "11 jornadas oficiais e H01 separado; nenhum par tela/estado anteriormente referenciado perdido.",
    "Homologar transições, restrições OAB, dois contextos Estudante, entrada IA e equivalência entre ambientes."
  ],
  "sourceRecordMetadata": {
    "category": "arquitetura",
    "sourceRefs": [
      "Aprovação explícita em conversa de 14/12/2026",
      "AdvogadoJa_Definicao_11_Jornadas.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Organização documental aprovada; execução integral e integração dos protótipos pendentes."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-JOR-003 -->
```json
{
  "title": "Estrutura oficial de onze jornadas",
  "date": "2026-12-14",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-JOR-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-01 — Conciliação individual das fontes (D)

<!-- record: /data/businessRules/DEC-V9-01 -->
```json
{
  "id": "DEC-V9-01",
  "title": "Conciliação individual das fontes (D)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Comparar planejamento, decisões, catálogo HTML/JSON e implementação existente, discutindo a melhor solução entre as disponíveis. Nenhuma fonte tem precedência absoluta por padrão. Preservar decisões expressamente mantidas neste documento.",
  "rules": [
    "**Execução:** identificar divergências por ID de decisão, componente, tela e jornada; apresentar evidências e impactos; registrar a solução aprovada e sincronizar as representações correspondentes. Não promover uma divergência de código a decisão oficial automaticamente."
  ],
  "acceptance": [
    "cada divergência resolvida possui origem, justificativa, solução e referências rastreáveis; pendências permanecem explícitas."
  ],
  "sourceRecordMetadata": {
    "category": "arquitetura",
    "sourceRefs": [
      "QV9-01",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": []
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-01 -->
```json
{
  "title": "Conciliação individual das fontes (D)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-01",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-02 — Arquitetura definitiva e ambientes isolados (C)

<!-- record: /data/businessRules/DEC-V9-02 -->
```json
{
  "id": "DEC-V9-02",
  "title": "Arquitetura definitiva e ambientes isolados (C)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Frontend Next.js, Backend Node.js e MongoDB com persistência real constituem a arquitetura preparada para produção. O Mock é uma aplicação auxiliar temporária para integrações externas, operações administrativas e assistência aos testes. Separar homologação e produção, incluindo configuração, credenciais e dados.",
  "rules": [
    "O usuário que recebe o endereço do Frontend deve poder utilizar o produto normalmente, sem conhecer o Mock. Cadastro, autenticação, onboarding, validações, interações e persistência devem seguir os fluxos normais. A substituição futura das integrações externas e da interface administrativa não deve exigir reconstrução do produto."
  ],
  "acceptance": [
    "um novo usuário consegue percorrer as jornadas aplicáveis sem atalhos de teste; controles de homologação não aparecem no Frontend; dados e credenciais dos ambientes não se misturam."
  ],
  "sourceRecordMetadata": {
    "category": "arquitetura",
    "sourceRefs": [
      "QV9-02",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": [
      "DEC-ARQ-002"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-02 -->
```json
{
  "title": "Arquitetura definitiva e ambientes isolados (C)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-02",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-03 — População inicial fictícia e realista (definição personalizada)

<!-- record: /data/businessRules/DEC-V9-03 -->
```json
{
  "id": "DEC-V9-03",
  "title": "População inicial fictícia e realista (definição personalizada)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Criar uma população coerente de usuários e entidades persistidos no MongoDB. Não limitar a base às contas usadas pelo responsável pelos testes. Aproveitar preferencialmente os nomes e personagens já apresentados nas telas, inclusive os advogados da Home do Cliente. Preservar registros existentes adequados e substituir ou complementar os demais conforme necessário.",
  "rules": [
    "- Utilizar nomes e sobrenomes plausíveis, sem rótulos visíveis como “Advogado Teste 01”.\n- Todos os profissionais exibidos devem possuir registros reais no banco de homologação, mesmo que nunca façam login.\n- Preencher perfis, fotos adequadas, OAB fictícia, especialidades, localização, disponibilidade e demais atributos previstos.\n- Manter relações coerentes entre clientes, advogados, escritórios, planos, solicitações, atendimentos, avaliações e históricos, conforme o modelo aprovado.\n- Dados pessoais devem ser fictícios; não copiar dados pessoais reais para simular realismo. Credenciais e chaves continuam protegidas.\n- Frontend consulta o Backend; não manter listas paralelas fixas de profissionais.\n- Identificar inequivocamente os integrantes da população inicial para permitir o reset restrito da questão 06. Novos cadastros não integram automaticamente essa população."
  ],
  "acceptance": [
    "abrir um profissional da Home apresenta seu perfil persistido e permite interações reais; as relações são consistentes; nomes e dados visíveis parecem naturais; usuários novos coexistem com a população inicial."
  ],
  "sourceRecordMetadata": {
    "category": "dados",
    "sourceRefs": [
      "QV9-03",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": []
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-03 -->
```json
{
  "title": "População inicial fictícia e realista (definição personalizada)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-03",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-04 — Mock ampliado (B)

<!-- record: /data/businessRules/DEC-V9-04 -->
```json
{
  "id": "DEC-V9-04",
  "title": "Mock ampliado (B)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "O Mock simula serviços externos (por exemplo, pagamentos, e-mails e Google), executa operações administrativas temporárias e permite representar participantes de jornadas para facilitar testes. A assistência não substitui a homologação completa entre usuários reais do Frontend.",
  "rules": [
    "A ampliação não autoriza duplicar o produto dentro do Mock, criar regras de negócio alternativas ou falsificar resultados locais. As ações que afetam o produto devem passar pelo Backend."
  ],
  "acceptance": [
    "uma ação assistida produz o mesmo efeito de negócio e persistência que a ação equivalente normal, respeitando autorização e validação."
  ],
  "sourceRecordMetadata": {
    "category": "arquitetura",
    "sourceRefs": [
      "QV9-04",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": []
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-04 -->
```json
{
  "title": "Mock ampliado (B)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-04",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-05 — Mock como consumidor das APIs do Backend (definição personalizada)

<!-- record: /data/businessRules/DEC-V9-05 -->
```json
{
  "id": "DEC-V9-05",
  "title": "Mock como consumidor das APIs do Backend (definição personalizada)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "A camada de assistência fica no Mock. Ele consulta registros existentes, permite escolher o participante representado e executa requisições necessárias às jornadas usando as APIs normais do Backend. Não acessa diretamente o MongoDB, não mantém uma base operacional paralela e não exige rotas exclusivas para simular ações dos usuários.",
  "rules": [
    "Exemplo:\n1. Um cliente entra normalmente no Frontend e solicita contato a um advogado da Home.\n2. O Backend persiste a solicitação.\n3. O Mock consulta a solicitação pela API e permite representar o advogado.\n4. O operador aceita a solicitação pelo Mock usando a operação normal correspondente.\n5. O Backend aplica as regras, persiste a mudança e o Frontend apresenta o novo estado e os contatos conforme as permissões aprovadas.",
    "Não presumir que a atualização precisa ser por WebSocket: verificar o mecanismo existente e a necessidade real. A autenticação e a representação do participante devem respeitar os contratos e permissões do Backend; não contornar autorização."
  ],
  "acceptance": [
    "o fluxo funciona com registros existentes e novos usuários; o Mock não precisa reproduzir todas as telas do produto; a mudança é observável no Frontend e no banco."
  ],
  "sourceRecordMetadata": {
    "category": "api",
    "sourceRefs": [
      "QV9-05",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": [
      "DEC-ARQ-006"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-05 -->
```json
{
  "title": "Mock como consumidor das APIs do Backend (definição personalizada)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-05",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-06 — Restauração individual coordenada pelo Mock (definição personalizada)

<!-- record: /data/businessRules/DEC-V9-06 -->
```json
{
  "id": "DEC-V9-06",
  "title": "Restauração individual coordenada pelo Mock (definição personalizada)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Cada integrante da população inicial terá no Mock um botão “Restaurar estado inicial”. O Mock preserva uma referência dos dados originais e coordena consultas e atualizações pelas APIs normais do Backend. Para o Backend, são operações usuais de atualização, não uma nova regra de negócio.",
  "rules": [
    "- Restaurar os valores originais, mantendo os IDs dos registros quando suportado pelos contratos.\n- Estado inicial não significa necessariamente vazio: preservar o histórico e os relacionamentos que já existiam na referência original.\n- Tratar os relacionamentos afetados sem sobrescrever indiscriminadamente dados de terceiros.\n- Somente usuários da população inicial podem ser resetados. Usuários cadastrados posteriormente podem aparecer no Mock e participar de operações, mas não recebem essa funcionalidade.\n- Não criar endpoint de reset, estados artificiais, acesso direto ao banco ou lógica específica de restauração no Backend.\n- Não foi aprovada uma restauração geral da base.",
    "**Limite técnico:** atualizações comuns podem não permitir desfazer transições irreversíveis, recriar registros com o mesmo ID ou remover relações posteriores. Inventariar a cobertura das APIs e relatar impedimentos antes de executar restaurações parciais ou destrutivas. Não contornar validações nem prometer restauração integral sem comprovação."
  ],
  "acceptance": [
    "restaurar um usuário elegível por operações normais, verificar os valores e relações resultantes e comprovar que novos usuários e seus dados não foram indevidamente alterados."
  ],
  "sourceRecordMetadata": {
    "category": "dados",
    "sourceRefs": [
      "QV9-06",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": []
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-06 -->
```json
{
  "title": "Restauração individual coordenada pelo Mock (definição personalizada)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-06",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-07 — Cobertura das etapas de cadastro e validação (C)

<!-- record: /data/businessRules/DEC-V9-07 -->
```json
{
  "id": "DEC-V9-07",
  "title": "Cobertura das etapas de cadastro e validação (C)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Combinar população inicial posicionada em diferentes etapas das jornadas existentes com cadastros novos realizados pelo Frontend. Distinguir cadastro incompleto, onboarding pendente, validação profissional pendente, aprovada ou rejeitada e demais estados efetivamente previstos. Não criar estados exclusivos de homologação.",
  "rules": [],
  "acceptance": [
    "testar etapas isoladas com usuários preparados e percorrer jornadas completas a partir de um cadastro novo, inclusive o onboarding do advogado antes da validação da OAB."
  ],
  "sourceRecordMetadata": {
    "category": "jornadas",
    "sourceRefs": [
      "QV9-07",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": []
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-07 -->
```json
{
  "title": "Cobertura das etapas de cadastro e validação (C)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-07",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-08 — Duas modalidades de homologação (C)

<!-- record: /data/businessRules/DEC-V9-08 -->
```json
{
  "id": "DEC-V9-08",
  "title": "Duas modalidades de homologação (C)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Permitir tanto sessões independentes do Frontend (por exemplo, navegador normal e anônimo) quanto testes assistidos pelo Mock. Ambas utilizam o mesmo Backend, MongoDB e regras de negócio.",
  "rules": [
    "Qualquer pessoa que receba o endereço da aplicação deve conseguir utilizá-la normalmente, sem instruções sobre o Mock. Novos usuários podem ser consultados pelo Mock, mas nunca resetados. A população inicial serve para facilitar os testes, não para limitar o produto."
  ],
  "acceptance": [
    "executar solicitação e resposta entre duas sessões reais e repetir em modalidade assistida; verificar persistência, permissões e atualização das telas de ambos os participantes."
  ],
  "sourceRecordMetadata": {
    "category": "infra",
    "sourceRefs": [
      "QV9-08",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": []
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-08 -->
```json
{
  "title": "Duas modalidades de homologação (C)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-08",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-11 — Operações administrativas necessárias às jornadas (B)

<!-- record: /data/businessRules/DEC-V9-11 -->
```json
{
  "id": "DEC-V9-11",
  "title": "Operações administrativas necessárias às jornadas (B)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Disponibilizar no Mock as operações administrativas previstas nas jornadas aprovadas, não apenas aprovação/rejeição de OAB e validação acadêmica. A aplicação administrativa definitiva será desenvolvida posteriormente.",
  "rules": [
    "Distinguir operações administrativas legítimas do produto, que devem existir no Backend quando necessárias, de endpoints artificiais de teste, que não foram autorizados. Se uma operação legítima ainda não existir, identificar o contrato e a decisão que a fundamentam antes de implementar. Não inventar funcionalidades administrativas fora das jornadas aprovadas."
  ],
  "acceptance": [
    "inventário das intervenções administrativas por jornada, cobertura das APIs correspondentes e execução pelo Mock com permissões adequadas."
  ],
  "sourceRecordMetadata": {
    "category": "api",
    "sourceRefs": [
      "QV9-11",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": []
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-11 -->
```json
{
  "title": "Operações administrativas necessárias às jornadas (B)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-11",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-12 — Conciliação visual e estrutural HTML/JSON e Next.js (D)

<!-- record: /data/businessRules/DEC-V9-12 -->
```json
{
  "id": "DEC-V9-12",
  "title": "Conciliação visual e estrutural HTML/JSON e Next.js (D)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Não escolher antecipadamente uma versão como superior. O HTML/JSON possui soluções visuais aprovadas; o Next.js possui organização funcional e componentes reutilizáveis. A correspondência estrutural entre eles ainda precisa ser auditada.",
  "rules": [
    "Processo aprovado:\n1. Inventariar componentes, variantes e telas das duas representações.\n2. Comparar primeiro componentes compartilhados e depois telas individuais, usando renderização real do Next.js.\n3. Apresentar diferenças visuais, estruturais e funcionais para escolha do usuário, permitindo combinar soluções.\n4. Consolidar componentes e padrões aprovados, evitando ajustes repetidos por tela.\n5. Reorganizar progressivamente o HTML/JSON conforme a estrutura conceitual consolidada e sincronizar o Next.js, preservando o caráter autocontido do visualizador.",
    "Não substituir o design do HTML pelo Next.js nem reconstruir o Next.js a partir do HTML sem análise. Preservar versões de referência até a aprovação da conciliação."
  ],
  "acceptance": [
    "comparações rastreáveis, escolhas aprovadas, componentes equivalentes documentados e uma referência visual consolidada, sem versões finais concorrentes."
  ],
  "sourceRecordMetadata": {
    "category": "design",
    "sourceRefs": [
      "QV9-12",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": [
      "DEC-ARQ-008"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-12 -->
```json
{
  "title": "Conciliação visual e estrutural HTML/JSON e Next.js (D)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-12",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-13 — Componentes compartilhados com variantes (C)

<!-- record: /data/businessRules/DEC-V9-13 -->
```json
{
  "id": "DEC-V9-13",
  "title": "Componentes compartilhados com variantes (C)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Adotar padrões reutilizáveis de tipografia, cores, espaçamento, títulos, containers, formulários, cards, botões, listas e demais elementos. Permitir variantes conforme finalidade: cadastro, listagem, detalhes, dashboard, confirmação e outras existentes.",
  "rules": [
    "Priorizar a área Main e a organização compartilhada. Preservar Header e Menu aprovados, salvo alterações expressamente deliberadas. Alinhar conceitualmente o catálogo HTML/JSON e o Next.js sem presumir que precisam compartilhar literalmente o mesmo código."
  ],
  "acceptance": [
    "alterações de um padrão compartilhado propagam-se às telas correspondentes; variantes têm finalidade definida; verificar responsividade, alinhamento, hierarquia e ausência de regressões funcionais."
  ],
  "sourceRecordMetadata": {
    "category": "design",
    "sourceRefs": [
      "QV9-13",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": []
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-13 -->
```json
{
  "title": "Componentes compartilhados com variantes (C)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-13",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-V9-14 — Preservação das decisões originais de menu e navegação (A)

<!-- record: /data/businessRules/DEC-V9-14 -->
```json
{
  "id": "DEC-V9-14",
  "title": "Preservação das decisões originais de menu e navegação (A)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Corrigir o Next.js conforme as regras originais aprovadas de menu, ordenação, visibilidade, perfil, validação profissional e benefícios contratados. Não promover o menu atual a referência oficial por conveniência.",
  "rules": [
    "Recuperar as decisões aplicáveis (incluindo DEC-ID-001, DEC-NAV-003 e DEC-SEG-001) e construir matriz de visibilidade por perfil e condição. Preservar a estrutura visual aprovada. A ocultação de itens não substitui autorização no Backend."
  ],
  "acceptance": [
    "comparar menus de cada perfil e condição com a matriz oficial, incluindo validação OAB e benefícios ativos; verificar acesso direto às rotas e permissões de API."
  ],
  "sourceRecordMetadata": {
    "category": "design",
    "sourceRefs": [
      "QV9-14",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": [
      "DEC-ID-001",
      "DEC-NAV-003",
      "DEC-SEG-001"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-14 -->
```json
{
  "title": "Preservação das decisões originais de menu e navegação (A)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-14",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-CLI-002 — Contatos alternativos e períodos preferidos do Cliente

<!-- record: /data/businessRules/DEC-CLI-002 -->
```json
{
  "id": "DEC-CLI-002",
  "title": "Contatos alternativos e períodos preferidos do Cliente",
  "date": "2026-12-22",
  "sourceStatus": "approved",
  "decision": "O Cliente pode escolher vários períodos entre Manhã, Tarde e Noite. WhatsApp e e-mail alternativos são opcionais; quando vazios, usar telefone e e-mail da conta. O e-mail alternativo não exige confirmação adicional.",
  "rules": [
    "Canais e períodos são opcionais, sem pré-seleção; permitir Agora não.",
    "Ligação continua usando o telefone da conta.",
    "Contatos alternativos são privados e somente podem ser liberados após aceite e autorização bilateral do canal, conforme DEC-SOL-006.",
    "Preservar valores legados de melhor horário sem usá-los para pré-selecionar períodos não reconhecidos."
  ],
  "acceptance": [
    "Salvar nenhum, um ou vários canais e períodos; revisar nas Configurações do Cliente.",
    "Liberar contato alternativo do Cliente somente no canal em comum após aceite; campo vazio usa o contato da conta.",
    "Validar formato de e-mail alternativo e número internacional de WhatsApp, sem confirmação de e-mail adicional."
  ],
  "sourceRecordMetadata": {
    "category": "jornadas",
    "sourceRefs": [
      "Aprovação expressa do responsável em 2026-12-22"
    ],
    "scopes": [
      "J03",
      "Configurações do Cliente",
      "Solicitações"
    ],
    "notes": "Composição visual aprovada: cartões de canais e períodos, campos alternativos condicionais, aviso de privacidade e ações Salvar e continuar, Agora não e Voltar."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CLI-002 -->
```json
{
  "title": "Contatos alternativos e períodos preferidos do Cliente",
  "date": "2026-12-22",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CLI-002",
  "scope": [
    "J03",
    "Configurações do Cliente",
    "Solicitações"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-EDU-006 — Área Estudante concedida pelo plano

<!-- record: /data/businessRules/DEC-EDU-006 -->
```json
{
  "id": "DEC-EDU-006",
  "title": "Área Estudante concedida pelo plano",
  "date": "2026-12-21",
  "sourceStatus": "approved",
  "decision": "Estudante não é um perfil isolado. A conta mantém perfil Cliente ou Advogado; o plano Estudante ativo concede acesso à Área Estudante em qualquer dos dois casos.",
  "rules": [
    "Mostrar a seção Estudante no menu somente enquanto o plano Estudante estiver ativo; manter as seções dos perfis próprios da conta e a ordem visual aprovada.",
    "Antes da ativação, permitir a consulta e o envio dos dados acadêmicos a partir de Planos, sem expor a Área Estudante no menu.",
    "Preservar a validação acadêmica exigida para contratação e acesso aos cursos; verificar a vigência do plano na API e na sessão."
  ],
  "acceptance": [
    "Cliente e Advogado com plano ativo alcançam a Área Estudante sem adquirir perfil Estudante; contas sem plano ativo não recebem a seção nem acesso aos cursos; dados acadêmicos continuam acessíveis pelos Planos."
  ],
  "sourceRecordMetadata": {
    "category": "produto",
    "sourceRefs": [
      "Esclarecimento expresso do responsável nesta conversa em 2026-12-21"
    ],
    "scopes": [
      "J11",
      "navegação",
      "frontend",
      "backend",
      "mock"
    ],
    "notes": "Revisa a interpretação de perfil Estudante em DEC-ID-001 e complementa DEC-EDU-005. A prévia estática de estados do protótipo continua disponível para inspeção, sem conceder autorização comercial.",
    "relatedDecisions": [
      "DEC-ID-001",
      "DEC-NAV-003",
      "DEC-EDU-005"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-EDU-006 -->
```json
{
  "title": "Área Estudante concedida pelo plano",
  "date": "2026-12-21",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-EDU-006",
  "scope": [
    "J11",
    "navegação",
    "frontend",
    "backend",
    "mock"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-VIS-J03-001 — Composição e atualização do raio na Home Cliente

<!-- record: /data/businessRules/DEC-VIS-J03-001 -->
```json
{
  "id": "DEC-VIS-J03-001",
  "title": "Composição e atualização do raio na Home Cliente",
  "date": "2026-12-21",
  "sourceStatus": "approved",
  "decision": "Manter Início como title header, usar uma única introdução curta, remover visualmente os dois textos explicativos repetidos e separar melhor filtros, mapa e resultados. Aplicar imediatamente a seleção do raio aos resultados apresentados.",
  "rules": [
    "Manter o indicador, a contagem, o mapa e a lista sincronizados. Os demais filtros preservam Aplicar filtro."
  ],
  "acceptance": [
    "Verificar a composição e o raio conforme DEC-BUS-003."
  ],
  "scopeNote": "Trecho de valores fixos superado pela revisão de 22/12/2026.",
  "sourceRecordMetadata": {
    "category": "design",
    "sourceRefs": [
      "Proposta visual aprovada expressamente pelo responsável nesta conversa em 2026-12-21"
    ],
    "scopes": [
      "client_home",
      "J03",
      "J04",
      "H01",
      "frontend",
      "prototipo",
      "visualizador V5"
    ],
    "notes": "Aprovação visual da composição não comprova homologação do Backend ou de dados reais.",
    "relatedDecisions": [
      "DEC-BUS-002",
      "DEC-BUS-003",
      "DEC-V9-13"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-VIS-J03-001 -->
```json
{
  "title": "Composição e atualização do raio na Home Cliente",
  "date": "2026-12-21",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-VIS-J03-001",
  "scope": [
    "client_home",
    "J03",
    "J04",
    "H01",
    "frontend",
    "prototipo",
    "visualizador V5"
  ],
  "revisionNote": "Trecho de opções fixas de raio superado pela revisão DEC-BUS-003 de 22/12/2026.",
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true,
  "sourceDifferenceFields": [
    "rules",
    "acceptance"
  ],
  "sourceDifferenceNote": "Formulação do V3 preservada; consultar texto integral da Central antes de alterar escopo. Revisões expressas registradas em 04.04."
}
```

#### DEC-0001 — Preservação do Header e Menu aprovados; visibilidade e expansão das áreas

<!-- record: /data/businessRules/DEC-0001 -->
```json
{
  "id": "DEC-0001",
  "title": "Preservação do Header e Menu aprovados; visibilidade e expansão das áreas",
  "date": "2026-12-23",
  "sourceStatus": "approved",
  "decision": "Preservar os três padrões de Header aprovados e a identidade visual/fundo do Menu. Corrigir a implementação do Menu para representar somente áreas autorizadas e organizar as áreas de forma colapsável. Não reabrir decisões visuais já aprovadas.",
  "rules": [
    "H1, H2 e H3 são as configurações documentadas; H0 é ausência de Header compartilhado, não um quarto padrão. Preservar as condições de uso conforme DEC-NAV-003 e documentação de macro layout.",
    "Cliente e Advogado podem coexistir na mesma identidade. Escritório é subordinado à Área Profissional e só é exibido após criação ou vínculo efetivo, sujeito a OAB validada e permissões do vínculo. Estudante não é perfil independente: Cliente ou Advogado com plano Estudante ativo recebe a área; antes da ativação, a consulta e os dados acadêmicos continuam acessíveis conforme DEC-EDU-006.",
    "Preservar Configurações independentes, ordenação, opções condicionais, Home inicial, estados, marca, ícones e demais definições vigentes. Ocultar UI não substitui autorização do Backend.",
    "Padronizar por equivalência de finalidade, responsabilidade e contrato, preservando variantes e contextos; um botão de login e um link do Menu não são necessariamente equivalentes."
  ],
  "acceptance": [
    "Critérios técnicos de verificação: conferir H0/H1/H2/H3 e fundo existente; expandir/recolher áreas autorizadas sem alterar a sessão ou o direito de acesso; testar Cliente, Advogado, ambos, OAB pendente/validada/revogação, vínculo de escritório e plano Estudante ativo/inativo; preservar acessos autorizados e rejeitar acesso direto indevido."
  ],
  "sourceRecordMetadata": {
    "category": "design",
    "sourceRefs": [
      "Esclarecimento expresso do responsável nesta conversa de 2026-12-23: três padrões de Header já aprovados, fundo do Menu correto, áreas colapsáveis ainda pendentes; Escritório deriva de Advogado; Estudante condicionado ao plano.",
      "DEC-ID-001",
      "DEC-NAV-001",
      "DEC-NAV-003",
      "DEC-SEG-001",
      "DEC-OAB-002",
      "DEC-ESC-001",
      "DEC-EDU-006",
      "DEC-V9-13",
      "DEC-V9-14",
      "prototipo/docs/04_Macro_Layout_e_Componentes.md §3",
      "prototipo/docs/03_Padrao_Visual_e_Design_System.md §1"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Consolida esclarecimentos explícitos do responsável; não substitui decisões relacionadas nem altera regras de negócio. A organização colapsável e a visibilidade foram relatadas como pendências de implementação, não como falhas verificadas por teste de navegador nesta entrega. Critérios de teste não estabelecem novos defaults de expansão."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-0001 -->
```json
{
  "title": "Preservação do Header e Menu aprovados; visibilidade e expansão das áreas",
  "date": "2026-12-23",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-0001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": true
}
```

#### DEC-AUTH-001 — Intervalo de reenvio da confirmação

<!-- record: /data/businessRules/DEC-AUTH-001 -->
```json
{
  "id": "DEC-AUTH-001",
  "title": "Intervalo de reenvio da confirmação",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Intervalo mínimo de 60 segundos entre reenvios de confirmação de e-mail.",
  "rules": [
    "Apresentar a espera antes de disponibilizar novo reenvio.",
    "Preservar as demais regras de confirmação existentes."
  ],
  "acceptance": [
    "Verificar intervalo de 60 segundos e que a nova tentativa respeita os demais limites."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q001",
      "C01-D13"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Detalhes de armazenamento do controle e contador devem ser conciliados com C01-D13; não implicam aprovação de schema."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-AUTH-001 -->
```json
{
  "title": "Intervalo de reenvio da confirmação",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-AUTH-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-AUTH-002 — Limite de reenvios por conta

<!-- record: /data/businessRules/DEC-AUTH-002 -->
```json
{
  "id": "DEC-AUTH-002",
  "title": "Limite de reenvios por conta",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Limite de 5 envios por hora por conta no Node.js, respeitando os limites nativos no Firebase.",
  "rules": [
    "Controle por conta no Node.",
    "Preservar cotas e mecanismos nativos do Firebase."
  ],
  "acceptance": [
    "Verificar o bloqueio da sexta tentativa no período e respeito às cotas do provedor."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q002",
      "C01-D13"
    ],
    "scopes": [
      "node",
      "firebase"
    ],
    "notes": "A janela, atomicidade e persistência do limite são detalhes técnicos a definir."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-AUTH-002 -->
```json
{
  "title": "Limite de reenvios por conta",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-AUTH-002",
  "scope": [
    "node",
    "firebase"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-AUTH-003 — Validade do link de confirmação

<!-- record: /data/businessRules/DEC-AUTH-003 -->
```json
{
  "id": "DEC-AUTH-003",
  "title": "Validade do link de confirmação",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Link de confirmação de e-mail válido por 24 horas no Node.",
  "rules": [
    "Separar confirmação de e-mail da recuperação de senha.",
    "Não liberar acesso protegido sem confirmação válida.",
    "Confirmação obrigatória antes do primeiro acesso, inclusive onboarding e Home. Após confirmar o e-mail, retornar ao Login e autenticar normalmente, sem login automático ou escolha de perfil adicional."
  ],
  "acceptance": [
    "Conferir o tratamento de links válidos e expirados."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q003",
      "C01-D10",
      "C01-D13"
    ],
    "scopes": [
      "node"
    ],
    "notes": "O prazo nativo do Firebase não é redefinido aqui."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-AUTH-003 -->
```json
{
  "title": "Validade do link de confirmação",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-AUTH-003",
  "scope": [
    "node"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-AUTH-004 — Feedback do reenvio

<!-- record: /data/businessRules/DEC-AUTH-004 -->
```json
{
  "id": "DEC-AUTH-004",
  "title": "Feedback do reenvio",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Informar envio aceito, orientar caixa de entrada e spam e tratar erro com nova tentativa.",
  "rules": [
    "Não afirmar entrega efetiva do e-mail apenas pela aceitação da solicitação.",
    "Nova tentativa respeita intervalo e limite.",
    "Preservar formulário e mensagens aprovadas: e-mail vazio “Informe seu e-mail.”; e-mail inválido “Informe um e-mail válido.”; senha vazia “Informe sua senha.”; credenciais incorretas “E-mail ou senha incorretos.”; conta não confirmada após credenciais válidas “Confirme seu e-mail para acessar sua conta.”; falha de conexão “Não foi possível conectar. Tente novamente.”; carregamento bloqueia cliques repetidos. Não revelar existência da conta; permitir reenvio após credenciais válidas."
  ],
  "acceptance": [
    "Simular sucesso, falha e nova tentativa."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q004",
      "C01-D13",
      "C01-D11"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-AUTH-004 -->
```json
{
  "title": "Feedback do reenvio",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-AUTH-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-AUTH-005 — Links expirados, inválidos ou já confirmados

<!-- record: /data/businessRules/DEC-AUTH-005 -->
```json
{
  "id": "DEC-AUTH-005",
  "title": "Links expirados, inválidos ou já confirmados",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login.",
  "rules": [
    "Não liberar acesso a partir de link inválido.",
    "Reenvio condicionado a credenciais válidas e limites aplicáveis."
  ],
  "acceptance": [
    "Conferir os três cenários de link."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q005",
      "C01-D13"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Redação final e proteção contra enumeração de contas devem ser conciliadas com as regras de segurança."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-AUTH-005 -->
```json
{
  "title": "Links expirados, inválidos ou já confirmados",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-AUTH-005",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-AUTH-006 — Validade da recuperação de senha

<!-- record: /data/businessRules/DEC-AUTH-006 -->
```json
{
  "id": "DEC-AUTH-006",
  "title": "Validade da recuperação de senha",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Manter 60 minutos no Node e aceitar a validade nativa do Firebase, evitando Cloud Functions.",
  "rules": [
    "Não forçar 60 minutos no Firebase.",
    "Preservar as regras de recuperação existentes."
  ],
  "acceptance": [
    "Verificar expiração de 60 minutos no Node e comportamento nativo no Firebase."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q006",
      "C01-D09"
    ],
    "scopes": [
      "node",
      "firebase"
    ],
    "notes": "Nenhuma ativação de serviço pago; prazo nativo exato não foi auditado."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-AUTH-006 -->
```json
{
  "title": "Validade da recuperação de senha",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-AUTH-006",
  "scope": [
    "node",
    "firebase"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ID-001 — Identidade única e perfis simultâneos

<!-- record: /data/businessRules/DEC-ID-001 -->
```json
{
  "id": "DEC-ID-001",
  "title": "Identidade única e perfis simultâneos",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo.",
  "rules": [
    "Uma conta, uma sessão, sem duplicação de identidade ou credenciais.",
    "Escritório é subordinado à Área Profissional; Estudante é uma área independente por direito de acesso.",
    "Ativar outro perfil não altera a identidade."
  ],
  "acceptance": [
    "Conta com Cliente, Advogado ou ambos; acesso a Escritório e Estudante conforme elegibilidade."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q007"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Campos obrigatórios DEC-CAD-001 a DEC-CAD-010. Permissões de escritório: DEC-ESC-005 a 008; catálogo e IA: DEC-PLA-001/007 e DEC-IA-001 a 006 (provisórias).",
    "visual": "identity"
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ID-001 -->
```json
{
  "title": "Identidade única e perfis simultâneos",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ID-001",
  "scope": [
    "geral"
  ],
  "revisionNote": "Consultar também DEC-EDU-006 quanto ao acesso Estudante.",
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-JOR-001 — Onboarding independente por perfil

<!-- record: /data/businessRules/DEC-JOR-001 -->
```json
{
  "id": "DEC-JOR-001",
  "title": "Onboarding independente por perfil",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis.",
  "rules": [
    "Vale tanto Cliente → Advogado quanto Advogado → Cliente.",
    "Tentativa de novo cadastro com identidade existente deve orientar acesso à conta existente, não duplicá-la.",
    "A habilitação acontece após autenticação válida; não vincular perfil só com CPF/e-mail informado.",
    "Interromper o onboarding adicional não bloqueia áreas concluídas."
  ],
  "acceptance": [
    "Novo Cliente; novo Advogado; ativação nos dois sentidos; interrupção; tentativa de cadastro duplicado."
  ],
  "sourceRecord": {
    "category": "jornadas",
    "sourceRefs": [
      "Q007.1",
      "Q007"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Retomada definida em DEC-JOR-002; escritório opcional em DEC-ESC-001. Destino imediato após conclusão adicional ainda não fechado.",
    "visual": "onboard"
  }
}
```

<!-- record: /governance/decisionIndex/DEC-JOR-001 -->
```json
{
  "title": "Onboarding independente por perfil",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-JOR-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-001 — Identificação pessoal no cadastro comum

<!-- record: /data/businessRules/DEC-CAD-001 -->
```json
{
  "id": "DEC-CAD-001",
  "title": "Identificação pessoal no cadastro comum",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Nome, sobrenome, CPF e nascimento obrigatórios; nome do meio, nome social, gênero, foto, nacionalidade e estado civil opcionais.",
  "rules": [
    "Nome e sobrenome aceitam termos compostos. Nome completo é derivado, sem campo independente.",
    "RG não é solicitado no cadastro comum."
  ],
  "acceptance": [
    "Cadastrar com campos mínimos; aceitar nome composto e ausência dos opcionais."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q008",
      "C01-P05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Campos adicionais de perfis não são automaticamente obrigatórios."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-001 -->
```json
{
  "title": "Identificação pessoal no cadastro comum",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-002 — Identificador de acesso sem username

<!-- record: /data/businessRules/DEC-CAD-002 -->
```json
{
  "id": "DEC-CAD-002",
  "title": "Identificador de acesso sem username",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Remover nome de usuário do cadastro; utilizar e-mail para login e ID interno para referência da conta.",
  "rules": [],
  "acceptance": [
    "Não exigir nem exibir campo username no cadastro."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q009",
      "C01-P05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-002 -->
```json
{
  "title": "Identificador de acesso sem username",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-003 — CPF obrigatório, único e validado matematicamente

<!-- record: /data/businessRules/DEC-CAD-003 -->
```json
{
  "id": "DEC-CAD-003",
  "title": "CPF obrigatório, único e validado matematicamente",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "CPF único por identidade, normalizado e validado por dígitos verificadores, sem consulta oficial paga nem prova de titularidade na V1.",
  "rules": [
    "Compartilhar CPF entre os perfis de uma conta.",
    "Validação matemática não comprova titularidade; tratar duplicidade sem vincular contas automaticamente."
  ],
  "acceptance": [
    "Rejeitar CPF inválido e duplicado inclusive em criação concorrente."
  ],
  "sourceRecord": {
    "category": "seguranca",
    "sourceRefs": [
      "Q010",
      "C01-P05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Controles de risco antes do lançamento; evolução em docs/AdvogadoJa_Q010_Validacao_CPF_Evolucao_Pos_V1.md."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-003 -->
```json
{
  "title": "CPF obrigatório, único e validado matematicamente",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-004 — Idade mínima de 18 anos

<!-- record: /data/businessRules/DEC-CAD-004 -->
```json
{
  "id": "DEC-CAD-004",
  "title": "Idade mínima de 18 anos",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Na V1, todos os perfis exigem idade mínima de 18 anos.",
  "rules": [],
  "acceptance": [
    "Bloquear cadastro de menor de 18 anos e aceitar a partir do aniversário de 18 anos."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q011",
      "C01-P05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-004 -->
```json
{
  "title": "Idade mínima de 18 anos",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-005 — Telefone com DDI sem verificação SMS

<!-- record: /data/businessRules/DEC-CAD-005 -->
```json
{
  "id": "DEC-CAD-005",
  "title": "Telefone com DDI sem verificação SMS",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Celular obrigatório, Brasil como padrão, formato internacional E.164; sem autenticação ou verificação por SMS na V1.",
  "rules": [
    "Validação de formato por biblioteca gratuita; permitir outros DDIs.",
    "Confirmação de e-mail permanece independente."
  ],
  "acceptance": [
    "Validar números nacionais e internacionais; fluxo sem SMS."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q012",
      "C01-P05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Bibliotecas discutidas, sem dependência instalada: libphonenumber-js e alternativas Flutter phone_form_field/phone_numbers_parser."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-005 -->
```json
{
  "title": "Telefone com DDI sem verificação SMS",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-005",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-006 — Endereço residencial e reaproveitamento independente

<!-- record: /data/businessRules/DEC-CAD-006 -->
```json
{
  "id": "DEC-CAD-006",
  "title": "Endereço residencial e reaproveitamento independente",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Endereço residencial obrigatório e privado, com estrutura internacional; reutilização de endereço em outros contextos depende de confirmação e gera cópia independente.",
  "rules": [
    "País, CEP/código postal, logradouro, número ou S/N, complemento, bairro/distrito, região/UF e cidade conforme contexto do país.",
    "ViaCEP no Brasil com preenchimento manual quando indisponível.",
    "Endereço residencial não é automaticamente localização de busca, profissional, escritório ou fiscal."
  ],
  "acceptance": [
    "Alterar uma cópia sem alterar as demais; confirmar reutilização e testar fallback manual."
  ],
  "sourceRecord": {
    "category": "dados",
    "sourceRefs": [
      "Q013",
      "C01-P05",
      "Q013.1",
      "Q013.2",
      "Q013.3"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-006 -->
```json
{
  "title": "Endereço residencial e reaproveitamento independente",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-006",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-007 — Foto única da conta

<!-- record: /data/businessRules/DEC-CAD-007 -->
```json
{
  "id": "DEC-CAD-007",
  "title": "Foto única da conta",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Foto pessoal opcional e compartilhada entre áreas; iniciais quando ausente. Imagem institucional do escritório independente.",
  "rules": [],
  "acceptance": [
    "Trocar foto da conta e verificar reflexo em Cliente e Advogado sem alterar logo do escritório."
  ],
  "sourceRecord": {
    "category": "identidade",
    "sourceRefs": [
      "Q014",
      "C01-P05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-007 -->
```json
{
  "title": "Foto única da conta",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-007",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-008 — Política de senha V1

<!-- record: /data/businessRules/DEC-CAD-008 -->
```json
{
  "id": "DEC-CAD-008",
  "title": "Política de senha V1",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Mínimo de oito caracteres, sem exigências de composição e sem troca periódica obrigatória; 2FA fora da V1.",
  "rules": [
    "Permitir colar, mostrar/ocultar, usar gerenciadores e confirmar a senha.",
    "Manter recuperação por e-mail conforme decisões de autenticação.",
    "Na V1, acesso comercial por e-mail e senha. Em homologação, Google pode simular cadastro e autenticação pelo Mock, mediado pelo Backend. Preservar o separador e os botões. Apple permanece desabilitado nesta definição."
  ],
  "acceptance": [
    "Validar limite mínimo e confirmação; não bloquear senha válida por ausência de símbolos."
  ],
  "sourceRecord": {
    "category": "seguranca",
    "sourceRefs": [
      "Q015",
      "C01-P05",
      "C01-D12",
      "Responsável · revisão do Login nesta sessão"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "",
    "historico_revisao": {
      "rules": [
        "Permitir colar, mostrar/ocultar, usar gerenciadores e confirmar a senha.",
        "Manter recuperação por e-mail conforme decisões de autenticação.",
        "V1 somente e-mail e senha; preservar botões Google e Apple, separador, textos e layout, desabilitados e sem chamadas externas. Login social adiado, não autorizado nesta versão."
      ],
      "sourceRefs": [
        "Q015",
        "C01-P05",
        "C01-D12"
      ]
    }
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-008 -->
```json
{
  "title": "Política de senha V1",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-008",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-009 — Aceites obrigatórios e versionados

<!-- record: /data/businessRules/DEC-CAD-009 -->
```json
{
  "id": "DEC-CAD-009",
  "title": "Aceites obrigatórios e versionados",
  "date": "2026-12-14",
  "sourceStatus": "approved",
  "decision": "Os Termos de Uso e a ciência da Política de Privacidade são obrigatórios no onboarding especializado (J03 Cliente e J05 Advogado), após autenticação e antes de concluir o onboarding. O cadastro comum J01 não exige esses aceites. Exibir os documentos específicos do perfil e registrar os aceites separadamente.",
  "rules": [
    "Botão de aceite disponível sem exigir rolagem; marcar checkbox ao aceitar.",
    "Registrar versão, data/hora e conta para cada documento.",
    "Sem marketing, notícias ou ofertas na V1.",
    "Aplicar após login, no onboarding correspondente ao perfil; não bloquear criação da conta."
  ],
  "acceptance": [
    "Permitir criar a conta sem aceites dos documentos do onboarding.",
    "Impedir conclusão do onboarding sem ambos os aceites do perfil; verificar versões e registros separados."
  ],
  "sourceRecord": {
    "category": "seguranca",
    "sourceRefs": [
      "Q016",
      "C01-P05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Alteração expressa do usuário em 2026-12-14: os aceites foram transferidos do cadastro comum para o onboarding especializado. Preservados versionamento, registro individual e ausência de marketing na V1. Aviso de tratamento inicial de dados no cadastro permanece a detalhar; não pressupõe aceite obrigatório dos documentos. Minutas jurídicas não vigentes; implementação funcional ainda pendente.",
    "historico_anterior": {
      "date": "2026-12-08",
      "decision": "Termos e Política de Privacidade obrigatórios; exibir cada documento em modal e registrar aceites separadamente.",
      "rules": [
        "Botão de aceite disponível sem exigir rolagem; marcar checkbox ao aceitar.",
        "Registrar versão, data/hora e conta para cada documento.",
        "Sem marketing, notícias ou ofertas na V1."
      ],
      "acceptance": [
        "Impedir conclusão sem ambos os aceites; verificar versões e registros separados."
      ],
      "notes": ""
    },
    "questionJourneys": [
      "J03",
      "J05",
      "J04",
      "J06",
      "J07"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-009 -->
```json
{
  "title": "Aceites obrigatórios e versionados",
  "date": "2026-12-14",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-009",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-010 — Documentos legais sob responsabilidade do responsável pelo produto

<!-- record: /data/businessRules/DEC-CAD-010 -->
```json
{
  "id": "DEC-CAD-010",
  "title": "Documentos legais sob responsabilidade do responsável pelo produto",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Dispensar uma definição funcional adicional para autoria/publicação de documentos legais: o responsável pelo produto escreverá e alterará os textos.",
  "rules": [
    "A aplicação exibe os documentos e registra os aceites conforme DEC-CAD-009."
  ],
  "acceptance": [
    "Confirmar disponibilidade dos textos oficiais antes da publicação."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q017",
      "C01-P05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Q017 dispensada como pergunta adicional, não como obrigação legal; textos não foram produzidos nem publicados."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-010 -->
```json
{
  "title": "Documentos legais sob responsabilidade do responsável pelo produto",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-010",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-011 — Editar bloco e retornar à revisão

<!-- record: /data/businessRules/DEC-CAD-011 -->
```json
{
  "id": "DEC-CAD-011",
  "title": "Editar bloco e retornar à revisão",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Abrir a tela original do bloco escolhido na revisão; ao continuar com dados válidos, retornar diretamente à revisão.",
  "rules": [
    "Preservar os demais blocos. Aplicar também na revisão profissional."
  ],
  "acceptance": [
    "Editar bloco sem percorrer novamente todas as etapas."
  ],
  "sourceRecord": {
    "category": "jornadas",
    "sourceRefs": [
      "Q018",
      "C01-P05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-011 -->
```json
{
  "title": "Editar bloco e retornar à revisão",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-011",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-CAD-012 — Falha e duplicidade no cadastro

<!-- record: /data/businessRules/DEC-CAD-012 -->
```json
{
  "id": "DEC-CAD-012",
  "title": "Falha e duplicidade no cadastro",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Preservar dados preenchidos em falha e permitir nova tentativa segura, sem duplicar conta.",
  "rules": [
    "Erros de campo retornam ao bloco afetado; duplicidade orienta login ou recuperação.",
    "Bloquear envios concorrentes e permitir continuidade segura."
  ],
  "acceptance": [
    "Simular falha transitória, erro de campo e envio duplo."
  ],
  "sourceRecord": {
    "category": "jornadas",
    "sourceRefs": [
      "Q019",
      "C01-P05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-CAD-012 -->
```json
{
  "title": "Falha e duplicidade no cadastro",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-CAD-012",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-JOR-002 — Retomada por etapas concluídas

<!-- record: /data/businessRules/DEC-JOR-002 -->
```json
{
  "id": "DEC-JOR-002",
  "title": "Retomada por etapas concluídas",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional.",
  "rules": [
    "Etapa incompleta pode precisar ser preenchida novamente.",
    "Outro perfil já habilitado continua utilizável."
  ],
  "acceptance": [
    "Interromper uma etapa e retomar; verificar que perfil concluído permanece acessível."
  ],
  "sourceRecord": {
    "category": "jornadas",
    "sourceRefs": [
      "Q020",
      "C01-P04"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Substitui a premissa anterior de rascunho local e gravação apenas ao final; persistência física e mecanismo de retomada a conciliar com C01-D02/D08."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-JOR-002 -->
```json
{
  "title": "Retomada por etapas concluídas",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-JOR-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PRO-001 — Formação acadêmica opcional no onboarding

<!-- record: /data/businessRules/DEC-PRO-001 -->
```json
{
  "id": "DEC-PRO-001",
  "title": "Formação acadêmica opcional no onboarding",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Todos os dados acadêmicos do advogado são opcionais na V1; podem ser preenchidos posteriormente.",
  "rules": [],
  "acceptance": [
    "Concluir onboarding sem formação preenchida."
  ],
  "sourceRecord": {
    "category": "jornadas",
    "sourceRefs": [
      "Q047",
      "A01"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Não define obrigatoriedade interna de campos de uma formação adicionada."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PRO-001 -->
```json
{
  "title": "Formação acadêmica opcional no onboarding",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PRO-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PRO-002 — Dados e apresentação profissional

<!-- record: /data/businessRules/DEC-PRO-002 -->
```json
{
  "id": "DEC-PRO-002",
  "title": "Dados e apresentação profissional",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento.",
  "rules": [
    "Descrição, biografia, experiência, ano inicial, site, LinkedIn e Instagram opcionais."
  ],
  "acceptance": [
    "Concluir com os mínimos e sem foto ou biografia."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q048",
      "A01"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Seleção e catálogo de áreas permanecem conforme implementação existente (DEC-PRO-004)."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PRO-002 -->
```json
{
  "title": "Dados e apresentação profissional",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PRO-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PRO-003 — Inscrições OAB principal e suplementares

<!-- record: /data/businessRules/DEC-PRO-003 -->
```json
{
  "id": "DEC-PRO-003",
  "title": "Inscrições OAB principal e suplementares",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "A inscrição principal é necessária para validar e habilitar operações profissionais, mas pode ser informada após onboarding. Inscrições suplementares são opcionais, múltiplas e validadas individualmente.",
  "rules": [
    "Número e UF identificam a inscrição; impedir duplicidade; status controlado pelo sistema.",
    "Comprovação adicional quando necessária; sem inscrição principal validada não criar nem receber atendimentos."
  ],
  "acceptance": [
    "Onboarding sem OAB; validação independente de suplementares; impedir inscrição duplicada."
  ],
  "sourceRecord": {
    "category": "seguranca",
    "sourceRefs": [
      "Q049",
      "A01/A02"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PRO-003 -->
```json
{
  "title": "Inscrições OAB principal e suplementares",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PRO-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PRO-004 — Preservar áreas e especialidades implementadas

<!-- record: /data/businessRules/DEC-PRO-004 -->
```json
{
  "id": "DEC-PRO-004",
  "title": "Preservar áreas e especialidades implementadas",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Preservar o catálogo, a seleção de áreas de atuação e as especialidades já implementadas; não substituir por catálogo do HTML cadastral auxiliar.",
  "rules": [],
  "acceptance": [
    "Comparar catálogo e regras existentes antes e depois da futura implementação."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q050",
      "A01"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Não aprova novos limites, área principal ou subáreas; implementação existente não foi auditada neste lote."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PRO-004 -->
```json
{
  "title": "Preservar áreas e especialidades implementadas",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PRO-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PRO-005 — Conclusão profissional independente da OAB

<!-- record: /data/businessRules/DEC-PRO-005 -->
```json
{
  "id": "DEC-PRO-005",
  "title": "Conclusão profissional independente da OAB",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Permitir concluir onboarding e acessar Home Advogado sem OAB validada, com acesso profissional restrito.",
  "rules": [
    "Editar dados e acompanhar validação; revisão conforme DEC-CAD-011.",
    "Criar ou ingressar em escritório somente com OAB validada."
  ],
  "acceptance": [
    "Concluir sem OAB e verificar bloqueios, mantendo perfil Cliente utilizável."
  ],
  "sourceRecord": {
    "category": "jornadas",
    "sourceRefs": [
      "Q051",
      "A01"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PRO-005 -->
```json
{
  "title": "Conclusão profissional independente da OAB",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PRO-005",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ESC-001 — Escritório opcional e ingresso somente por convite

<!-- record: /data/businessRules/DEC-ESC-001 -->
```json
{
  "id": "DEC-ESC-001",
  "title": "Escritório opcional e ingresso somente por convite",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite.",
  "rules": [
    "Sem solicitação espontânea de ingresso.",
    "Mostrar módulo Escritório apenas após criação ou vínculo efetivo.",
    "OAB validada obrigatória para ambos."
  ],
  "acceptance": [
    "Pular etapa, bloquear criação sem validação, liberar módulo após vínculo."
  ],
  "sourceRecord": {
    "category": "jornadas",
    "sourceRefs": [
      "Q052",
      "A01/A10/A11"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ESC-001 -->
```json
{
  "title": "Escritório opcional e ingresso somente por convite",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ESC-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-OAB-001 — Validação manual da OAB na V1

<!-- record: /data/businessRules/DEC-OAB-001 -->
```json
{
  "id": "DEC-OAB-001",
  "title": "Validação manual da OAB na V1",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Administração realiza validação manual por fonte oficial gratuita, sem contratação de serviços pagos na V1.",
  "rules": [
    "Conferir dados e situação da inscrição; solicitar comprovação adicional quando necessária.",
    "Consulta cadastral isolada não comprova titularidade."
  ],
  "acceptance": [
    "Registrar análise e resultado manual; verificar comprovação quando exigida."
  ],
  "sourceRecord": {
    "category": "seguranca",
    "sourceRefs": [
      "Q053",
      "A02"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Referência discutida: Cadastro Nacional dos Advogados (https://cna.oab.org.br/); sem integração automática."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-OAB-001 -->
```json
{
  "title": "Validação manual da OAB na V1",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-OAB-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-OAB-002 — Matriz de acesso sem OAB validada

<!-- record: /data/businessRules/DEC-OAB-002 -->
```json
{
  "id": "DEC-OAB-002",
  "title": "Matriz de acesso sem OAB validada",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório.",
  "rules": [
    "Perfil Cliente permanece independente.",
    "Aplicar autorização real, não somente ocultação na interface."
  ],
  "acceptance": [
    "Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada."
  ],
  "sourceRecord": {
    "category": "seguranca",
    "sourceRefs": [
      "Q054",
      "A02/A03"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-OAB-002 -->
```json
{
  "title": "Matriz de acesso sem OAB validada",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-OAB-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-OAB-003 — Resultado, correção e reenvio da OAB

<!-- record: /data/businessRules/DEC-OAB-003 -->
```json
{
  "id": "DEC-OAB-003",
  "title": "Resultado, correção e reenvio da OAB",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Notificar aprovação ou reprovação; justificativa de reprovação obrigatória e exibida ao advogado.",
  "rules": [
    "Notificação direciona à validação; preservar dados, permitir correção e reenvio sem novo onboarding.",
    "Manter restrições até aprovação.",
    "Justificativa de 3 a 500 caracteres, conforme contrato auditado."
  ],
  "acceptance": [
    "Testar aprovação, rejeição sem justificativa (bloqueada), rejeição válida e reenvio."
  ],
  "sourceRecord": {
    "category": "jornadas",
    "sourceRefs": [
      "Q055",
      "A02",
      "QV9-09"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "\nRevisão V9: DEC-V9-09; implementação não comprovada.",
    "historico_v9_anterior": {
      "sourceId": "DEC-OAB-003",
      "category": "jornadas",
      "title": "Resultado, correção e reenvio da OAB",
      "status": "approved",
      "date": "2026-12-08",
      "sourceRefs": [
        "Q055",
        "A02"
      ],
      "scopes": [
        "geral"
      ],
      "decision": "Notificar aprovação ou reprovação; motivo da reprovação é opcional para a administração e exibido quando informado.",
      "rules": [
        "Notificação direciona à validação; preservar dados, permitir correção e reenvio sem novo onboarding.",
        "Manter restrições até aprovação."
      ],
      "acceptance": [
        "Testar aprovação, reprovação com e sem motivo e reenvio."
      ],
      "notes": ""
    }
  }
}
```

<!-- record: /governance/decisionIndex/DEC-OAB-003 -->
```json
{
  "title": "Resultado, correção e reenvio da OAB",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-OAB-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-OAB-004 — Revalidação e revogação da OAB

<!-- record: /data/businessRules/DEC-OAB-004 -->
```json
{
  "id": "DEC-OAB-004",
  "title": "Revalidação e revogação da OAB",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Alteração de número/UF principal exige revalidação; alteração suplementar revalida somente essa inscrição. Administração pode revogar validação manualmente, com notificação. Administração também pode solicitar nova validação manualmente; ambas as operações administrativas exigem justificativa.",
  "rules": [
    "Alterar foto/biografia não exige revalidação.",
    "Irregularidade da principal suspende permissões profissionais; nova aprovação restabelece permissões aplicáveis.",
    "Sem consulta automática periódica na V1.",
    "Mock opera temporariamente via API administrativa legítima."
  ],
  "acceptance": [
    "Testar alterações, suspensão, notificação e restabelecimento."
  ],
  "sourceRecord": {
    "category": "seguranca",
    "sourceRefs": [
      "Q056",
      "A02/A08",
      "QV9-10"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "\nRevisão V9: DEC-V9-10; implementação não comprovada.",
    "historico_v9_anterior": {
      "sourceId": "DEC-OAB-004",
      "category": "seguranca",
      "title": "Revalidação e revogação da OAB",
      "status": "approved",
      "date": "2026-12-08",
      "sourceRefs": [
        "Q056",
        "A02/A08"
      ],
      "scopes": [
        "geral"
      ],
      "decision": "Alteração de número/UF principal exige revalidação; alteração suplementar revalida somente essa inscrição. Administração pode revogar validação manualmente, com notificação.",
      "rules": [
        "Alterar foto/biografia não exige revalidação.",
        "Irregularidade da principal suspende permissões profissionais; nova aprovação restabelece permissões aplicáveis.",
        "Sem consulta automática periódica na V1."
      ],
      "acceptance": [
        "Testar alterações, suspensão, notificação e restabelecimento."
      ],
      "notes": ""
    }
  }
}
```

<!-- record: /governance/decisionIndex/DEC-OAB-004 -->
```json
{
  "title": "Revalidação e revogação da OAB",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-OAB-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-DISP-001 — Disponibilidade automática e manual

<!-- record: /data/businessRules/DEC-DISP-001 -->
```json
{
  "id": "DEC-DISP-001",
  "title": "Disponibilidade automática e manual",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Agenda semanal alterna Online no início e Offline no fim; advogado pode mudar manualmente para qualquer estado a qualquer momento, inclusive fora da agenda, até a próxima transição programada.",
  "rules": [
    "Alteração manual não muda a agenda.",
    "Sem OAB validada, não fica Online.",
    "Atendimentos já iniciados continuam; Offline impede novas solicitações."
  ],
  "acceptance": [
    "Testar mudança manual nos dois sentidos, próxima transição, ausência de validação e atendimento existente."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q057",
      "A04"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-DISP-001 -->
```json
{
  "title": "Disponibilidade automática e manual",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-DISP-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-DISP-002 — Agenda semanal por intervalos e fuso

<!-- record: /data/businessRules/DEC-DISP-002 -->
```json
{
  "id": "DEC-DISP-002",
  "title": "Agenda semanal por intervalos e fuso",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Configurar dias, múltiplos intervalos por dia, horários diferentes, cópia para outros dias e fuso horário.",
  "rules": [
    "Impedir sobreposição."
  ],
  "acceptance": [
    "Testar dois turnos, cópia, conflito e transição no fuso configurado."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q058",
      "A04"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Tratamento técnico de virada do dia e horário de verão a especificar."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-DISP-002 -->
```json
{
  "title": "Agenda semanal por intervalos e fuso",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-DISP-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-DISP-003 — Modalidades e raio presencial livre

<!-- record: /data/businessRules/DEC-DISP-003 -->
```json
{
  "id": "DEC-DISP-003",
  "title": "Modalidades e raio presencial livre",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Na V1, raio presencial definido livremente pelo advogado, sem teto de produto; online sem restrição de distância; híbrido aplica raio apenas ao presencial.",
  "rules": [
    "Preferências editáveis posteriormente."
  ],
  "acceptance": [
    "Testar raio configurável e busca online sem limitação geográfica."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q059",
      "A04"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-DISP-003 -->
```json
{
  "title": "Modalidades e raio presencial livre",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-DISP-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-DISP-004 — Referência de localização profissional

<!-- record: /data/businessRules/DEC-DISP-004 -->
```json
{
  "id": "DEC-DISP-004",
  "title": "Referência de localização profissional",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Utilizar endereço profissional cadastrado, GPS ou outro endereço manual como referência do raio presencial.",
  "rules": [
    "Não expor publicamente coordenadas exatas."
  ],
  "acceptance": [
    "Testar três origens de localização e cálculo do raio."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q060",
      "A04"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-DISP-004 -->
```json
{
  "title": "Referência de localização profissional",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-DISP-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ESC-002 — Escritório individual, coletivo, físico ou digital

<!-- record: /data/businessRules/DEC-ESC-002 -->
```json
{
  "id": "DEC-ESC-002",
  "title": "Escritório individual, coletivo, físico ou digital",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Advogado com OAB validada pode criar escritório individual ou coletivo, físico ou exclusivamente digital; criação na plataforma não constitui sociedade formal.",
  "rules": [
    "Nome e advogado responsável obrigatórios; outros advogados opcionais.",
    "Endereço de atendimento obrigatório apenas se houver presencial; telefone, e-mail, WhatsApp institucionais opcionais, com possibilidade de reutilizar contatos profissionais.",
    "CNPJ opcional no cadastro; registro da sociedade na OAB exigido quando cadastrado como sociedade formal; logo e descrição opcionais."
  ],
  "acceptance": [
    "Criar escritório digital individual sem telefone institucional; exigir endereço para presencial e registro quando sociedade formal."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q072",
      "A10/A11"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Requisitos jurídicos de uma sociedade formal devem ser verificados antes da implementação."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ESC-002 -->
```json
{
  "title": "Escritório individual, coletivo, físico ou digital",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ESC-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ESC-003 — Vínculo exclusivo e papéis do escritório

<!-- record: /data/businessRules/DEC-ESC-003 -->
```json
{
  "id": "DEC-ESC-003",
  "title": "Vínculo exclusivo e papéis do escritório",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada.",
  "rules": [
    "Encerrar vínculo anterior antes de ingressar em outro."
  ],
  "acceptance": [
    "Impedir segundo vínculo ativo inclusive em concorrência."
  ],
  "sourceRecord": {
    "category": "seguranca",
    "sourceRefs": [
      "Q073",
      "A10/A11"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Papéis, saída do proprietário e transferência: DEC-ESC-005; acesso a solicitações: DEC-ESC-007."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ESC-003 -->
```json
{
  "title": "Vínculo exclusivo e papéis do escritório",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ESC-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ESC-004 — Convite por OAB e ingresso automático em 72 horas

<!-- record: /data/businessRules/DEC-ESC-004 -->
```json
{
  "id": "DEC-ESC-004",
  "title": "Convite por OAB e ingresso automático em 72 horas",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "decision": "Convite por número da OAB + UF (principal ou suplementar validada) e e-mail, válido por 72 horas a partir do envio; ingresso automático quando requisitos são atendidos dentro do prazo.",
  "rules": [
    "Aceitar convite a pessoa ainda não cadastrada; encaminhar para cadastro/onboarding. Conta existente pode receber notificação interna.",
    "Não exigir CPF para convidar; vínculo definitivo referencia ID interno do advogado.",
    "Exigir inscrição correspondente validada, OAB principal validada para acesso profissional e ausência de outro vínculo ativo.",
    "Convite expirado ou cancelado não gera vínculo. Reenvio inicia novo prazo de 72 horas; se validação demorar, requer novo convite.",
    "Sem aceite manual adicional para efetivar ingresso."
  ],
  "acceptance": [
    "Testar não cadastrado, já validado, inscrição suplementar, expiração, cancelamento, reenvio, inscrição divergente e vínculo concorrente."
  ],
  "sourceRecord": {
    "category": "jornadas",
    "sourceRefs": [
      "Q074",
      "A10/A11"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Envio e gestão: DEC-ESC-005/007. Validar identidade autenticada e correspondência da inscrição; não confiar no e-mail ou número isolado."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ESC-004 -->
```json
{
  "title": "Convite por OAB e ingresso automático em 72 horas",
  "date": "2026-12-08",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ESC-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ARQ-001 — Otimização de custo sem perda de qualidade

<!-- record: /data/businessRules/DEC-ARQ-001 -->
```json
{
  "id": "DEC-ARQ-001",
  "title": "Otimização de custo sem perda de qualidade",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Otimizar custos de infraestrutura, APIs externas, processamento e transferência de dados sem comprometer qualidade, segurança ou experiência do usuário.",
  "rules": [
    "Reutilizar recursos e resultados válidos; evitar renderizações, consultas e transferências redundantes. Monitorar consumo, configurar alertas de orçamento e cotas quando disponíveis.",
    "HTML/JSON: simulação sem serviços externos pagos. React/Node/MongoDB: consultas eficientes, índices, cache e payloads adequados. Flutter/Firebase: minimizar leituras, escritas, listeners, funções remotas e tráfego desnecessários, sem enfraquecer regras de segurança."
  ],
  "acceptance": [
    "Registrar operações por jornada, volume estimado, latência, consumo e custo medido quando aplicável; verificar qualidade e segurança antes de adotar otimização."
  ],
  "sourceRecord": {
    "category": "arquitetura",
    "sourceRefs": [
      "Aprovação em conversa de 2026-12-11"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Nenhum orçamento, tarifa ou teto monetário foi aprovado. Não assumir que serviço gratuito ou cache seja sempre mais barato."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ARQ-001 -->
```json
{
  "title": "Otimização de custo sem perda de qualidade",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ARQ-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ARQ-002 — Três implementações e estratégia por tecnologia

<!-- record: /data/businessRules/DEC-ARQ-002 -->
```json
{
  "id": "DEC-ARQ-002",
  "title": "Três implementações e estratégia por tecnologia",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Next.js/Node/MongoDB constitui a arquitetura funcional preparada para produção, com homologação isolada. HTML/JSON preservado como referência em conciliação; Flutter/Firebase permanece estratégia futura, sem reconstrução obrigatória do produto.",
  "rules": [
    "Cada nova decisão deve declarar regra comum e estratégia apropriada para cada uma das três tecnologias, considerando custo, desempenho, segurança, escala e manutenção.",
    "HTML/JSON/JS: contrato declarativo, motores independentes, simulação e dados locais. React/Node/MongoDB: componentes, estado, APIs e persistência próprios. Flutter/Firebase: widgets, estado, serviços e persistência próprios.",
    "Não duplicar regras comuns nem forçar uma biblioteca ou formato de implementação nas três plataformas.",
    "Priorizar a aplicação funcional e conciliar HTML/JSON conforme DEC-V9-12."
  ],
  "acceptance": [
    "Definir critérios de aceite comuns por tela, estado, contexto e resolução; registrar evidência de cada plataforma separadamente."
  ],
  "sourceRecord": {
    "category": "arquitetura",
    "sourceRefs": [
      "Aprovação em conversa de 2026-12-11",
      "QV9-02"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Estratégias de cenários, Mock/API, Firebase e paridade: DEC-ARQ-005 a 008. Biblioteca de estado, fornecedor de mapas, ferramentas e parâmetros técnicos específicos permanecem pendentes.\nRevisão V9: DEC-V9-02; implementação não comprovada.",
    "historico_v9_anterior": {
      "sourceId": "DEC-ARQ-002",
      "category": "arquitetura",
      "title": "Três implementações e estratégia por tecnologia",
      "status": "approved",
      "date": "2026-12-11",
      "sourceRefs": [
        "Aprovação em conversa de 2026-12-11"
      ],
      "scopes": [
        "geral"
      ],
      "decision": "Manter HTML/JSON/JavaScript, React/Node/MongoDB e Flutter/Firebase como implementações independentes, com mesma definição de produto, design e estados; protótipos servirão de base para a produção.",
      "rules": [
        "Cada nova decisão deve declarar regra comum e estratégia apropriada para cada uma das três tecnologias, considerando custo, desempenho, segurança, escala e manutenção.",
        "HTML/JSON/JS: contrato declarativo, motores independentes, simulação e dados locais. React/Node/MongoDB: componentes, estado, APIs e persistência próprios. Flutter/Firebase: widgets, estado, serviços e persistência próprios.",
        "Não duplicar regras comuns nem forçar uma biblioteca ou formato de implementação nas três plataformas."
      ],
      "acceptance": [
        "Definir critérios de aceite comuns por tela, estado, contexto e resolução; registrar evidência de cada plataforma separadamente."
      ],
      "notes": "Estratégias de cenários, Mock/API, Firebase e paridade: DEC-ARQ-005 a 008. Biblioteca de estado, fornecedor de mapas, ferramentas e parâmetros técnicos específicos permanecem pendentes."
    }
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ARQ-002 -->
```json
{
  "title": "Três implementações e estratégia por tecnologia",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ARQ-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ARQ-003 — Processamento local prioritário

<!-- record: /data/businessRules/DEC-ARQ-003 -->
```json
{
  "id": "DEC-ARQ-003",
  "title": "Processamento local prioritário",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Priorizar processamento local quando tecnicamente adequado, seguro e economicamente vantajoso; usar serviços remotos apenas quando necessários.",
  "rules": [
    "Calcular, filtrar, ordenar, formatar, validar preliminarmente e gerenciar estados no código quando possível; reutilizar cache com cobertura, validade e escopo definidos.",
    "HTML/JSON/JS: simulação local. React: processamento no cliente quando suficiente; Node/MongoDB para consultas seletivas e operações confiáveis. Flutter/Dart: processamento local, Firebase para persistência, consulta seletiva, autenticação e autorização confiável.",
    "Não baixar dados excessivos nem confiar no cliente para pagamento, permissões e autorização. Validar operações críticas no servidor ou regras/serviços confiáveis do Firebase."
  ],
  "acceptance": [
    "Comparar volume de leituras, escritas, transferência e tempo de resposta; testar cache vencido, insuficiente e revogação de acesso; verificar impossibilidade de burlar autorização pelo cliente."
  ],
  "sourceRecord": {
    "category": "arquitetura",
    "sourceRefs": [
      "Aprovação em conversa de 2026-12-11"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Não exige remover toda operação remota; medir alternativas e proteger dados."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ARQ-003 -->
```json
{
  "title": "Processamento local prioritário",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ARQ-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-INF-001 — Testes registrados e publicação gradual

<!-- record: /data/businessRules/DEC-INF-001 -->
```json
{
  "id": "DEC-INF-001",
  "title": "Testes registrados e publicação gradual",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Adotar testes locais, validação pré-publicação, produção de acesso restrito e produção pública, sem exigir duas infraestruturas pagas permanentes.",
  "rules": [
    "Testes locais: HTML/JSON contrato, estados, navegação e renderização; React/Node/MongoDB componentes, API e banco isolado; Flutter/Firebase Dart, widgets e Firebase Emulator Suite com regras de segurança.",
    "Antes de publicar funcionalidade real: verificar segurança, permissões, desempenho, dados, falhas, consumo de APIs e equivalência. Medir custo real quando aplicável; emulador não reproduz cobrança e desempenho real.",
    "Produção restrita: acesso controlado aos clientes convidados, infraestrutura definitiva, monitoramento de falhas e custos, backups. Testes destrutivos e pagamentos simulados permanecem isolados dos dados reais.",
    "Produção pública: liberar acesso e verificar DNS, HTTPS, autenticação, redirecionamentos e integrações; Flutter nativo exige verificar distribuição além do DNS.",
    "Cada funcionalidade tem casos, procedimento, resultado esperado/obtido, evidência e situação por tecnologia. Falhas críticas bloqueiam publicação; testes manuais exigem aprovação registrada."
  ],
  "acceptance": [
    "Executar os casos aplicáveis à finalidade da entrega, registrar evidências, testar bloqueio de falha crítica, verificar acesso restrito e checklist de liberação pública."
  ],
  "sourceRecord": {
    "category": "infra",
    "sourceRefs": [
      "Aprovação em conversa de 2026-12-11"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Produção restrita não substitui testes prévios. A definição de ferramentas de automação e tolerâncias específicas continua na Q097."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-INF-001 -->
```json
{
  "title": "Testes registrados e publicação gradual",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-INF-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-INF-002 — Distribuição incremental do APK Flutter

<!-- record: /data/businessRules/DEC-INF-002 -->
```json
{
  "id": "DEC-INF-002",
  "title": "Distribuição incremental do APK Flutter",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Permitir APK demonstrativo com dados simulados quando navegável; APK de produção restrita após validações técnicas aplicáveis; versão pública após aprovação dos clientes convidados.",
  "rules": [
    "APK demonstrativo: avaliar design, telas e jornadas sem depender de infraestrutura definitiva ou funcionalidades críticas reais.",
    "APK restrito: Firebase real e funcionalidades validadas, acesso por convite. APK público: distribuição ampliada, inclusive Google Play se escolhida.",
    "Desde a primeira versão de produção restrita, preservar applicationId, assinatura e versionamento, protegendo chaves. Incrementar versão de build para atualização; usar endereço HTTPS estável para APIs próprias quando possível.",
    "HTML/JSON e React/Node: disponibilizar demonstração e produção restrita conforme finalidade; APK é específico do Flutter/Android."
  ],
  "acceptance": [
    "Instalar APK demonstrativo em dispositivo de teste e validar fluxos anunciados. Para versão restrita, validar autenticação, autorização e atualização sobre versão anterior assinada; verificar versão, HTTPS e configuração do ambiente."
  ],
  "sourceRecord": {
    "category": "infra",
    "sourceRefs": [
      "Aprovação em conversa de 2026-12-11"
    ],
    "scopes": [
      "flutter",
      "firebase",
      "infra"
    ],
    "notes": "Não implica publicação imediata na loja, nem aprovação de serviços reais não testados."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-INF-002 -->
```json
{
  "title": "Distribuição incremental do APK Flutter",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-INF-002",
  "scope": [
    "flutter",
    "firebase",
    "infra"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-SOL-005 — Ordenação das pendências do Advogado

<!-- record: /data/businessRules/DEC-SOL-005 -->
```json
{
  "id": "DEC-SOL-005",
  "title": "Ordenação das pendências do Advogado",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Contato prioritário primeiro, depois Consultoria; em cada grupo, mais antigas primeiro. Expiradas saem das pendências e permanecem no histórico.",
  "rules": [
    "Contagem regressiva atualizada localmente a cada segundo somente enquanto visível; atualizar só elementos afetados, sem recarregar a tela. Ordenação fixa na Home.",
    "HTML/JSON/JS: ordenar e atualizar componentes localmente. React/Node/MongoDB: consultas indexadas e paginadas em 20 registros por página; atualização pontual. Flutter/Firebase: consultas indexadas e paginadas em 20, cache e cálculo em Dart, sem leituras por segundo.",
    "A paginação deve manter a prioridade global e excluir pendências efetivamente expiradas, mesmo que o estado persistido ainda não tenha sido materializado."
  ],
  "acceptance": [
    "Testar mistura de tipos e datas, desempate por antiguidade, mais de 20 registros e continuidade entre páginas, expiração enquanto visível e histórico; contar consultas durante contagem regressiva (nenhuma por tick)."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q035"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SOL-005 -->
```json
{
  "title": "Ordenação das pendências do Advogado",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SOL-005",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ARQ-004 — Decisões sem parâmetros ou comportamentos indefinidos

<!-- record: /data/businessRules/DEC-ARQ-004 -->
```json
{
  "id": "DEC-ARQ-004",
  "title": "Decisões sem parâmetros ou comportamentos indefinidos",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "decision": "Não considerar uma questão concluída enquanto houver parâmetro, limite ou comportamento funcional necessário indefinido.",
  "rules": [
    "Definir valores iniciais, condições de fronteira e exceções; parâmetros podem ser configuráveis, mas devem possuir valor inicial aprovado. Distinguir decisão de produto de implementação e validação ainda pendentes.",
    "Aplicar nos três ambientes, com estratégia técnica e testes reproduzíveis conforme DEC-ARQ-001/002/003 e DEC-INF-001. Não reabrir decisões já aprovadas; conciliar perguntas cobertas pela mesma regra."
  ],
  "acceptance": [
    "Revisar cada nova questão e critérios de aceite: nenhum valor indispensável indefinido ou presumido; identificar claramente decisões efetivamente abertas antes de encerrá-las."
  ],
  "sourceRecord": {
    "category": "arquitetura",
    "sourceRefs": [
      "Aprovação em conversa de 2026-12-11",
      "Q028"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "97 questões respondidas não significam especificações integralmente completas. Parâmetros funcionais necessários ainda abertos permanecem pendentes de definição; consultar Central de Evolução. Aprovação não comprova custo ou desempenho."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ARQ-004 -->
```json
{
  "title": "Decisões sem parâmetros ou comportamentos indefinidos",
  "date": "2026-12-11",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ARQ-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PLA-002 — Provedor de pagamentos

<!-- record: /data/businessRules/DEC-PLA-002 -->
```json
{
  "id": "DEC-PLA-002",
  "title": "Provedor de pagamentos",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Stripe Checkout como provedor inicial, cartão recorrente mensal autorizado e Pix manual mensal; sem boleto inicialmente.",
  "rules": [
    "Não armazenar dados de cartão; webhook; homologação simulada antes de cobrança real; validar taxas e regras das lojas para Flutter.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Aprovado, recusado, pendente, Pix expirado, webhook duplicado e interrupção."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q062",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Viabilidade comercial e regras das lojas pendentes de homologação."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PLA-002 -->
```json
{
  "title": "Provedor de pagamentos",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PLA-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PLA-003 — Confirmação e liberação

<!-- record: /data/businessRules/DEC-PLA-003 -->
```json
{
  "id": "DEC-PLA-003",
  "title": "Confirmação e liberação",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Benefícios pagos liberados somente após confirmação segura pelo backend; Cliente Essencial gratuito.",
  "rules": [
    "Validar autenticidade do webhook e idempotência; pendente aguarda; recusado/expirado permite nova tentativa; reconciliar falha automaticamente; retorno do checkout não autoriza.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Webhook falso/duplicado, pendência, recusa, conexão interrompida, liberação indevida."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q063",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PLA-003 -->
```json
{
  "title": "Confirmação e liberação",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PLA-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PLA-004 — Renovação e cancelamento

<!-- record: /data/businessRules/DEC-PLA-004 -->
```json
{
  "id": "DEC-PLA-004",
  "title": "Renovação e cancelamento",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Cancelamento comum a qualquer momento, sem suporte; manter benefícios até fim do período pago.",
  "rules": [
    "Cartão automático autorizado; Pix manual; reativar após novo pagamento se vencido; preservar dados; estudante e profissional independentes.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Cancelar, renovar, reativar e manter outra assinatura; fim do período."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q064",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Reembolsos e contestações ainda não definidos."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PLA-004 -->
```json
{
  "title": "Renovação e cancelamento",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PLA-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PLA-005 — Vencimento e falha de cobrança

<!-- record: /data/businessRules/DEC-PLA-005 -->
```json
{
  "id": "DEC-PLA-005",
  "title": "Vencimento e falha de cobrança",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Sem tolerância após vencimento; suspender benefícios pagos automaticamente.",
  "rules": [
    "Notificar antes do vencimento e na falha; permitir regularizar; sem outro direito válido suspender visibilidade profissional e novas solicitações; preservar atendimentos aceitos e histórico.",
    "Estudante mantém catálogo/progresso e perde conteúdo protegido; pagamento confirmado restaura; preservar OAB, conta e demais assinaturas.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Vencimento exato, falha, outra assinatura válida, continuidade de atendimento, restauração."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q065",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Antecedência do lembrete não definida na conversa; definir antes de implementar."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PLA-005 -->
```json
{
  "title": "Vencimento e falha de cobrança",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PLA-005",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PLA-006 — Histórico financeiro

<!-- record: /data/businessRules/DEC-PLA-006 -->
```json
{
  "id": "DEC-PLA-006",
  "title": "Histórico financeiro",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Histórico automático acessível mesmo após vencimento.",
  "rules": [
    "Plano, valor, forma, data, vigência, status, comprovante do provedor quando disponível, cancelamentos e reembolsos; guardar dados essenciais e referências, sem duplicar documentos.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Histórico após vencimento, comprovante indisponível, acesso de terceiros bloqueado."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q066",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Retenção e emissão fiscal pendentes."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PLA-006 -->
```json
{
  "title": "Histórico financeiro",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PLA-006",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-EDU-001 — Comprovação estudantil inicial

<!-- record: /data/businessRules/DEC-EDU-001 -->
```json
{
  "id": "DEC-EDU-001",
  "title": "Comprovação estudantil inicial",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Exigir vínculo estudantil comprovado somente antes da primeira contratação; sem revalidação periódica.",
  "rules": [
    "Instituição, curso, período e comprovante; validação manual inicial antes de cobrar; liberar automaticamente após aprovação e pagamento.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Sem comprovante, análise, recusa, aprovação, renovação sem nova análise."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q068",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-EDU-001 -->
```json
{
  "title": "Comprovação estudantil inicial",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-EDU-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-EDU-002 — Direitos de acesso a cursos

<!-- record: /data/businessRules/DEC-EDU-002 -->
```json
{
  "id": "DEC-EDU-002",
  "title": "Direitos de acesso a cursos",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Acesso automático a todos os cursos incluídos no plano ativo, sem matrícula individual obrigatória ou limite de quantidade.",
  "rules": [
    "Catálogo consultável sem assinatura; Meus Cursos contém iniciados; Meus Acessos contém disponibilizados; vencimento bloqueia conteúdo, preserva histórico/progresso; renovar restaura.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Catálogo sem assinatura; acesso ativo, vencido e renovado; sem aprovação por curso."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q069",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-EDU-002 -->
```json
{
  "title": "Direitos de acesso a cursos",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-EDU-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-EDU-003 — Integração The Members

<!-- record: /data/businessRules/DEC-EDU-003 -->
```json
{
  "id": "DEC-EDU-003",
  "title": "Integração The Members",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "AdvogadoJá Plus controla assinatura, validação, catálogo e direitos; The Members hospeda aulas e materiais.",
  "rules": [
    "Ativar/suspender/restaurar por eventos de assinatura; priorizar autenticação integrada quando suportada; preservar progresso; evitar duplicar conteúdos.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Homologar concessão/revogação, autenticação, sincronização, falha e repetição de eventos."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q070",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "API, SSO e progresso dependem de homologação; não comprovados."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-EDU-003 -->
```json
{
  "title": "Integração The Members",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-EDU-003",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-EDU-004 — Preservação de registros acadêmicos

<!-- record: /data/businessRules/DEC-EDU-004 -->
```json
{
  "id": "DEC-EDU-004",
  "title": "Preservação de registros acadêmicos",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Preservar histórico e progresso após cancelamento/vencimento; reativação sem nova comprovação.",
  "rules": [
    "Catálogo disponível; restringir funcionalidades exclusivas e aulas após vigência; respeitar direitos independentes contratualmente previstos; sem exclusão automática por cancelamento.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Cancelar, vencer, reativar, recuperar progresso e respeitar acesso independente."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q071",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Recuperação depende da integração."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-EDU-004 -->
```json
{
  "title": "Preservação de registros acadêmicos",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-EDU-004",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ESC-005 — Hierarquia de escritório

<!-- record: /data/businessRules/DEC-ESC-005 -->
```json
{
  "id": "DEC-ESC-005",
  "title": "Hierarquia de escritório",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Proprietário controla gestão e define administradores; administrador autorizado gerencia equipe, convites e distribuição; integrante gerencia próprios atendimentos e pode sair.",
  "rules": [
    "Proprietário só sai após transferência para advogado elegível ou encerramento; preservar histórico; operações auditáveis e automatizadas.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Permissões por papel, saída, transferência e encerramento."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q075",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ESC-005 -->
```json
{
  "title": "Hierarquia de escritório",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ESC-005",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ESC-006 — Distribuição interna

<!-- record: /data/businessRules/DEC-ESC-006 -->
```json
{
  "id": "DEC-ESC-006",
  "title": "Distribuição interna",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Quatro estratégias: manual (inicial), especialidade, disponibilidade e rodízio entre elegíveis.",
  "rules": [
    "Responsável pode mudar estratégia; sem elegível fica na fila do responsável e notifica; impedir atribuições conflitantes; histórico.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Quatro estratégias, ausência de elegível, concorrência e alteração de configuração."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q076",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Desempates e algoritmo exato não aprovados; definir antes da implementação."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ESC-006 -->
```json
{
  "title": "Distribuição interna",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ESC-006",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ESC-007 — Permissões de solicitações

<!-- record: /data/businessRules/DEC-ESC-007 -->
```json
{
  "id": "DEC-ESC-007",
  "title": "Permissões de solicitações",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Acesso mínimo por função e responsabilidade, com autorização no backend.",
  "rules": [
    "Proprietário e administrador autorizado só dados necessários à gestão; integrantes somente próprias solicitações; designado analisa dados necessários; contatos após aceite e autorização bilateral.",
    "Redistribuição/desligamento revogam permissões correspondentes; preservar histórico pertinente; auditoria de acessos e alterações relevantes.",
    "Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes."
  ],
  "acceptance": [
    "Acesso direto indevido, antes/depois do aceite, redistribuição, desligamento e auditoria."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q077",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": ""
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ESC-007 -->
```json
{
  "title": "Permissões de solicitações",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ESC-007",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-PLA-007 — Cotas e capacidade comercial (provisória)

<!-- record: /data/businessRules/DEC-PLA-007 -->
```json
{
  "id": "DEC-PLA-007",
  "title": "Cotas e capacidade comercial (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "100 créditos/mês Advogado Plus; 200 compartilhados Sociedade Plus; até cinco advogados por escritório (incluindo responsável, interpretação a confirmar). Demais planos sem IA.",
  "rules": [
    "Renovação por ciclo, sem acumular franquia mensal; compra manual de créditos adicionais, sem cobrança automática. Limites de processamento e parâmetros no backend; cache público sem dados sigilosos. Valores R$139,90/R$199,90 continuam referência; preço e validade dos adicionais, custo real, limites técnicos e homologação antes de venda.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar saldo individual/coletivo, concorrência, reposição, falha, limite de equipe e ausência de cobrança automática."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q061",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Aprovação provisória, revisável. Implementação e testes funcionais pendentes.",
    "provisional": true
  }
}
```

<!-- record: /governance/decisionIndex/DEC-PLA-007 -->
```json
{
  "title": "Cotas e capacidade comercial (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-PLA-007",
  "scope": [
    "geral"
  ],
  "qualification": "provisória, apesar do status importado; consultar registro integral",
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ESC-008 — Edição cadastral do escritório

<!-- record: /data/businessRules/DEC-ESC-008 -->
```json
{
  "id": "DEC-ESC-008",
  "title": "Edição cadastral do escritório",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Nome, modalidade física/digital e CNPJ opcional: proprietário; contato e endereço: proprietário ou administrador autorizado.",
  "rules": [
    "Confirmar novo e-mail/telefone; verificar CNPJ quando aplicável, condicionado à homologação; reautenticar alterações sensíveis; autorização backend, auditoria e suporte excepcional.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar autorização por campo, confirmação, falha e auditoria."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q078",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ESC-008 -->
```json
{
  "title": "Edição cadastral do escritório",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ESC-008",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-IA-001 — Pesquisa jurídica fundamentada (provisória)

<!-- record: /data/businessRules/DEC-IA-001 -->
```json
{
  "id": "DEC-IA-001",
  "title": "Pesquisa jurídica fundamentada (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Pesquisar jurisprudência em fontes confiáveis e sintetizar com citações verificáveis e acesso à decisão original.",
  "rules": [
    "Filtros tribunal, período e área conforme cobertura; não inventar precedentes; orientar contra dados pessoais ou sigilosos. Provedor, fontes e custos dependem de homologação.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Validar citações contra documentos recuperados, filtros e ausência de fonte."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q079",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Aprovação provisória, revisável. Implementação e testes funcionais pendentes.",
    "provisional": true
  }
}
```

<!-- record: /governance/decisionIndex/DEC-IA-001 -->
```json
{
  "title": "Pesquisa jurídica fundamentada (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-IA-001",
  "scope": [
    "geral"
  ],
  "qualification": "provisória, apesar do status importado; consultar registro integral",
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-IA-002 — Pesquisa sem resultados (provisória)

<!-- record: /data/businessRules/DEC-IA-002 -->
```json
{
  "id": "DEC-IA-002",
  "title": "Pesquisa sem resultados (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Sugerir termos, filtros e fontes alternativas sem inventar jurisprudência.",
  "rules": [
    "Não expandir para serviços pagos sem autorização; identificar cobertura e ausência de resultado.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar zero resultados, fonte indisponível e ausência de referências fabricadas."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q080",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Aprovação provisória, revisável. Implementação e testes funcionais pendentes.",
    "provisional": true
  }
}
```

<!-- record: /governance/decisionIndex/DEC-IA-002 -->
```json
{
  "title": "Pesquisa sem resultados (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-IA-002",
  "scope": [
    "geral"
  ],
  "qualification": "provisória, apesar do status importado; consultar registro integral",
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-IA-003 — Leitura e exportação de julgados (provisória)

<!-- record: /data/businessRules/DEC-IA-003 -->
```json
{
  "id": "DEC-IA-003",
  "title": "Leitura e exportação de julgados (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Apresentar fontes oficiais, referências, metadados disponíveis, síntese e opções de exportação.",
  "rules": [
    "Distinguir síntese de texto original, indicar campos ausentes; texto integral conforme disponibilidade/licença.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Verificar referência, link, metadados ausentes e exportação."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q081",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Aprovação provisória, revisável. Implementação e testes funcionais pendentes.",
    "provisional": true
  }
}
```

<!-- record: /governance/decisionIndex/DEC-IA-003 -->
```json
{
  "title": "Leitura e exportação de julgados (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-IA-003",
  "scope": [
    "geral"
  ],
  "qualification": "provisória, apesar do status importado; consultar registro integral",
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-IA-004 — Privacidade de pesquisas (provisória)

<!-- record: /data/businessRules/DEC-IA-004 -->
```json
{
  "id": "DEC-IA-004",
  "title": "Privacidade de pesquisas (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Histórico privado e opcional; favoritos salvos explicitamente; permitir exclusão.",
  "rules": [
    "Acesso por conta; não compartilhar cache sigiloso; política de retenção ainda sujeita a revisão jurídica.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar isolamento, desativação do histórico, exclusão individual e geral."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q082",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Aprovação provisória, revisável. Implementação e testes funcionais pendentes.",
    "provisional": true
  }
}
```

<!-- record: /governance/decisionIndex/DEC-IA-004 -->
```json
{
  "title": "Privacidade de pesquisas (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-IA-004",
  "scope": [
    "geral"
  ],
  "qualification": "provisória, apesar do status importado; consultar registro integral",
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-IA-005 — Consumo de créditos (provisória)

<!-- record: /data/businessRules/DEC-IA-005 -->
```json
{
  "id": "DEC-IA-005",
  "title": "Consumo de créditos (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Uma consulta concluída com sucesso consome crédito; franquia configurável por plano conforme DEC-PLA-007.",
  "rules": [
    "Controlar saldo e concorrência no backend; falhas não consomem crédito; evitar duplicidade e controlar custo por consulta.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar falhas, repetição idempotente, concorrência, saldo e reposição."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q083",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Aprovação provisória, revisável. Implementação e testes funcionais pendentes.",
    "provisional": true
  }
}
```

<!-- record: /governance/decisionIndex/DEC-IA-005 -->
```json
{
  "title": "Consumo de créditos (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-IA-005",
  "scope": [
    "geral"
  ],
  "qualification": "provisória, apesar do status importado; consultar registro integral",
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-IA-006 — Limite de créditos (provisória)

<!-- record: /data/businessRules/DEC-IA-006 -->
```json
{
  "id": "DEC-IA-006",
  "title": "Limite de créditos (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Informar saldo e próxima reposição, oferecer consulta de planos/adicionais e manter histórico e favoritos.",
  "rules": [
    "Sem contratação automática; acesso aos recursos sem consumo permanece autorizado conforme plano vigente.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar saldo zero, histórico e ausência de cobrança automática."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q084",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Aprovação provisória, revisável. Implementação e testes funcionais pendentes.",
    "provisional": true
  }
}
```

<!-- record: /governance/decisionIndex/DEC-IA-006 -->
```json
{
  "title": "Limite de créditos (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-IA-006",
  "scope": [
    "geral"
  ],
  "qualification": "provisória, apesar do status importado; consultar registro integral",
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-SUP-001 — Suporte humano por e-mail

<!-- record: /data/businessRules/DEC-SUP-001 -->
```json
{
  "id": "DEC-SUP-001",
  "title": "Suporte humano por e-mail",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Central de Ajuda e formulário Falar com Suporte encaminhado ao e-mail oficial; respostas por e-mail.",
  "rules": [
    "Protocolo automático; sem WhatsApp ou telefone inicialmente; dispensar Meus Chamados e sistema interno de acompanhamento. Adequação das telas e jornadas pendente.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar envio, confirmação, continuidade pelo e-mail e ausência de dependência de chamados internos."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q089",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SUP-001 -->
```json
{
  "title": "Suporte humano por e-mail",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SUP-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-SUP-002 — Fluxo de suporte

<!-- record: /data/businessRules/DEC-SUP-002 -->
```json
{
  "id": "DEC-SUP-002",
  "title": "Fluxo de suporte",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Assunto e mensagem obrigatórios; nome e e-mail autenticado preenchidos; protocolo único, confirmação imediata por e-mail, primeira resposta em até dois dias úteis.",
  "rules": [
    "Responder na mesma conversa; histórico no serviço de e-mail sem duplicar mensagens no banco; sem anexos no formulário. Capacidade operacional e serviço de e-mail a homologar.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar campos, envio, falha, protocolo e prazo operacional."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q090",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-SUP-002 -->
```json
{
  "title": "Fluxo de suporte",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-SUP-002",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ACC-001 — Exclusão de conta

<!-- record: /data/businessRules/DEC-ACC-001 -->
```json
{
  "id": "DEC-ACC-001",
  "title": "Exclusão de conta",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Reautenticação e confirmação; sete dias de desistência; exclusão automatizada quando elegível, abrangendo todos os perfis.",
  "rules": [
    "Impedir novas cobranças e cancelar renovações; confirmação por e-mail no pedido e conclusão; retenção legal mínima; suporte excepcional. Critérios jurídicos pendentes.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar desistência, prazo, cobranças, perfis e conclusão."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q092",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ACC-001 -->
```json
{
  "title": "Exclusão de conta",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ACC-001",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ACC-002 — Vínculos na exclusão (provisória)

<!-- record: /data/businessRules/DEC-ACC-002 -->
```json
{
  "id": "DEC-ACC-002",
  "title": "Vínculos na exclusão (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Cancelar solicitações pendentes, retirar advogado das buscas, notificar partes de atendimentos ativos, preservar registros necessários.",
  "rules": [
    "Cancelar assinatura e acesso estudante; encerrar vínculo de integrante; proprietário pode transferir titularidade ou encerrar escritório sem impedir indevidamente exclusão; excluir/anonimizar dados sem base legal; não apagar dados de terceiros. Revisão jurídica e casos de sucessão pendentes.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar cada perfil, atendimento em curso, titularidade, retenção e terceiros."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Q093",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Aprovação provisória, revisável. Implementação e testes funcionais pendentes.",
    "provisional": true
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ACC-002 -->
```json
{
  "title": "Vínculos na exclusão (provisória)",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ACC-002",
  "scope": [
    "geral"
  ],
  "qualification": "provisória, apesar do status importado; consultar registro integral",
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ARQ-005 — Cenários HTML reutilizáveis

<!-- record: /data/businessRules/DEC-ARQ-005 -->
```json
{
  "id": "DEC-ARQ-005",
  "title": "Cenários HTML reutilizáveis",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Sessão simulada em memória; importação/exportação manual JSON de cenários fictícios; manter reinício de sessão.",
  "rules": [
    "Validar versão/compatibilidade; sem servidor ou banco; formato versionado a definir.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar round-trip, incompatibilidade, arquivo inválido e reinício."
  ],
  "sourceRecord": {
    "category": "arquitetura",
    "sourceRefs": [
      "Q094",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ARQ-005 -->
```json
{
  "title": "Cenários HTML reutilizáveis",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ARQ-005",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ARQ-006 — React Mock e API Node

<!-- record: /data/businessRules/DEC-ARQ-006 -->
```json
{
  "id": "DEC-ARQ-006",
  "title": "React Mock e API Node",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Frontend Next.js usa Backend Node e MongoDB reais. Mock separado consome APIs normais para assistência multiator e operações administrativas, além de simular serviços externos.",
  "rules": [
    "Não duplicar regras, dados operacionais ou estados do produto no Mock.",
    "Não acessar MongoDB diretamente nem criar rotas artificiais de teste/reset.",
    "Impedir acesso ao Mock em produção; respeitar autenticação e autorização.",
    "Preservar contratos comuns e adaptadores de serviços externos."
  ],
  "acceptance": [
    "Testar jornadas reais e assistidas, persistência e autorização; verificar bloqueio em produção."
  ],
  "sourceRecord": {
    "category": "arquitetura",
    "sourceRefs": [
      "Q095",
      "Aprovação em conversa de 2026-12-12",
      "QV9-05"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.\nRevisão V9: DEC-V9-05; implementação não comprovada.",
    "provisional": false,
    "historico_v9_anterior": {
      "sourceId": "DEC-ARQ-006",
      "category": "arquitetura",
      "title": "React Mock e API Node",
      "status": "approved",
      "date": "2026-12-12",
      "sourceRefs": [
        "Q095",
        "Aprovação em conversa de 2026-12-12"
      ],
      "scopes": [
        "geral"
      ],
      "decision": "Aplicação React/Next única; Mock/API por configuração, contratos TypeScript comuns e integração progressiva por módulo.",
      "rules": [
        "Mock simula regras e ações de outros atores/eventos externos; separar dados, regras, eventos, cenários e painel central exclusivo de desenvolvimento/testes. Selecionar ator, registro e evento; rastrear origem/transição; notificações e estado compartilhado consistentes. Pagamento, OAB, convite, estudante e vencimento simuláveis. Impedir Mock/painel em produção.",
        "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
      ],
      "acceptance": [
        "Testar cliente envia e advogado específico aceita/recusa, pagamento, validações, convites, rastreabilidade, troca de adaptador e bloqueio em produção."
      ],
      "notes": "Implementação e testes funcionais pendentes.",
      "provisional": false
    }
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ARQ-006 -->
```json
{
  "title": "React Mock e API Node",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ARQ-006",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ARQ-007 — Flutter Mock e Firebase

<!-- record: /data/businessRules/DEC-ARQ-007 -->
```json
{
  "id": "DEC-ARQ-007",
  "title": "Flutter Mock e Firebase",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "decision": "Aplicação Flutter única com repositórios simulados/reais e integração progressiva Firebase; estado atualiza só componentes afetados.",
  "rules": [
    "Painel de eventos externos exclusivo de desenvolvimento/testes; mesmos contratos, cenários e aceites; sem listeners permanentes sem finalidade; biblioteca de estado a definir.",
    "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
  ],
  "acceptance": [
    "Testar cenário multiator, paridade, troca de repositório, cache e bloqueio em produção."
  ],
  "sourceRecord": {
    "category": "arquitetura",
    "sourceRefs": [
      "Q096",
      "Aprovação em conversa de 2026-12-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.",
    "provisional": false
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ARQ-007 -->
```json
{
  "title": "Flutter Mock e Firebase",
  "date": "2026-12-12",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ARQ-007",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-ARQ-008 — Equivalência automatizada

<!-- record: /data/businessRules/DEC-ARQ-008 -->
```json
{
  "id": "DEC-ARQ-008",
  "title": "Equivalência automatizada",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Conciliação progressiva HTML/JSON e Next.js, sem precedência visual automática; IDs comuns e componentes conceitualmente alinhados.",
  "rules": [
    "Comparar componentes compartilhados e telas efetivamente renderizadas antes de aprovar mudanças.",
    "Preservar referências até aprovação; manter evidências e critérios comuns.",
    "Ferramentas e tolerâncias permanecem a definir."
  ],
  "acceptance": [
    "Comparar IDs, resultados funcionais, capturas e evidências; falha de paridade impede homologação."
  ],
  "sourceRecord": {
    "category": "arquitetura",
    "sourceRefs": [
      "Q097",
      "Aprovação em conversa de 2026-12-12",
      "QV9-12"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Implementação e testes funcionais pendentes.\nRevisão V9: DEC-V9-12; implementação não comprovada.",
    "provisional": false,
    "historico_v9_anterior": {
      "sourceId": "DEC-ARQ-008",
      "category": "arquitetura",
      "title": "Equivalência automatizada",
      "status": "approved",
      "date": "2026-12-12",
      "sourceRefs": [
        "Q097",
        "Aprovação em conversa de 2026-12-12"
      ],
      "scopes": [
        "geral"
      ],
      "decision": "HTML como referência visual e comportamental; IDs comuns, especificação central e motores independentes.",
      "rules": [
        "Mesmos cenários fictícios, eventos e jornadas; capturas nas mesmas resoluções, tolerâncias justificadas; evidências, divergências e regressões centralizadas no Controle. Ferramentas e tolerâncias a definir.",
        "Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações."
      ],
      "acceptance": [
        "Comparar IDs, resultados funcionais, capturas e evidências; falha de paridade impede homologação."
      ],
      "notes": "Implementação e testes funcionais pendentes.",
      "provisional": false
    }
  }
}
```

<!-- record: /governance/decisionIndex/DEC-ARQ-008 -->
```json
{
  "title": "Equivalência automatizada",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-ARQ-008",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-VIS-J01-001 — Layouts de apresentação e entrada compacta da J01

<!-- record: /data/businessRules/DEC-VIS-J01-001 -->
```json
{
  "id": "DEC-VIS-J01-001",
  "title": "Layouts de apresentação e entrada compacta da J01",
  "date": "2026-12-14",
  "sourceStatus": "approved",
  "decision": "Boas-vindas utiliza o Layout A. Login, Criar conta e telas compactas da J01 compartilham o Layout B.",
  "rules": [
    "Apresentação em duas colunas iguais a partir de 768 px. A imagem ocupa a metade esquerda e a mensagem e a ação ocupam a metade direita. Em larguras menores, a imagem precede o conteúdo em uma coluna.",
    "A Central de Padrões Visuais define o Layout B da J01. O container é fluido e centralizado, com largura máxima de 640 px. A main reserva 18 px de cada lado. O card ocupa toda a largura disponível do container e inclui borda e padding nessa medida.",
    "Aplicar apenas às telas do Layout B. Preservar Header, Menu, cores, funcionalidades e as demais famílias."
  ],
  "acceptance": [
    "Verificar duas metades no desktop em Boas-vindas. Em Login e Criar conta, conferir o mesmo início de conteúdo, a largura fluida até 640 px e as margens em telas pequenas."
  ],
  "sourceRecord": {
    "category": "arquitetura",
    "sourceRefs": [
      "Definição expressa do responsável para a J01 em 14/12/2026",
      "Escolha expressa da opção 1 em 15/12/2026",
      "central_padroes_visuais/data.json#j01_macro_layout"
    ],
    "scopes": [
      "html",
      "next"
    ],
    "notes": "Referência de implementação escolhida em 15/12/2026. A homologação visual permanece pendente."
  }
}
```

<!-- record: /governance/decisionIndex/DEC-VIS-J01-001 -->
```json
{
  "title": "Layouts de apresentação e entrada compacta da J01",
  "date": "2026-12-14",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-VIS-J01-001",
  "scope": [
    "html",
    "next"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-V9-09 — Justificativa obrigatória de rejeição da OAB (B, resposta final)

<!-- record: /data/businessRules/DEC-V9-09 -->
```json
{
  "id": "DEC-V9-09",
  "title": "Justificativa obrigatória de rejeição da OAB (B, resposta final)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "A resposta inicial A foi substituída por B. Atualizar DEC-OAB-003 para tornar a justificativa obrigatória, mantendo a regra auditada do Backend (3 a 500 caracteres) e apresentando o motivo ao advogado. O Mock deve respeitar o mesmo contrato.",
  "rules": [],
  "acceptance": [
    "rejeição sem justificativa válida não é concluída; rejeição válida é persistida e o motivo é apresentado ao advogado. Verificar os limites e mensagens efetivamente implementados."
  ],
  "sourceRecord": {
    "category": "jornadas",
    "sourceRefs": [
      "QV9-09",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": [
      "DEC-OAB-003"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-09 -->
```json
{
  "title": "Justificativa obrigatória de rejeição da OAB (B, resposta final)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-09",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-V9-10 — Revalidação e revogação administrativa manual da OAB (B)

<!-- record: /data/businessRules/DEC-V9-10 -->
```json
{
  "id": "DEC-V9-10",
  "title": "Revalidação e revogação administrativa manual da OAB (B)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Permitir à administração solicitar nova validação ou revogar uma aprovação anterior mediante justificativa. A operação será disponibilizada temporariamente pelo Mock e posteriormente pela aplicação administrativa definitiva. Atualizar ou complementar DEC-OAB-004 conforme a decisão aprovada.",
  "rules": [
    "Não foi aprovada revalidação periódica automática. As consequências sobre disponibilidade, acesso e atendimentos devem respeitar as regras já aprovadas; lacunas devem ser submetidas à deliberação."
  ],
  "acceptance": [
    "testar solicitação de revalidação e revogação com justificativa, persistência, autorização administrativa e reflexos nos acessos aplicáveis."
  ],
  "sourceRecord": {
    "category": "seguranca",
    "sourceRefs": [
      "QV9-10",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": [
      "DEC-OAB-004"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-10 -->
```json
{
  "title": "Revalidação e revogação administrativa manual da OAB (B)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-10",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-V9-15 — Aceites legais durante o onboarding (A)

<!-- record: /data/businessRules/DEC-V9-15 -->
```json
{
  "id": "DEC-V9-15",
  "title": "Aceites legais durante o onboarding (A)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "decision": "Preservar DEC-CAD-009. Cadastro comum sem aceite obrigatório; após autenticação, durante o onboarding aplicável, exigir separadamente Termos de Uso e Política de Privacidade. Persistir cada aceite individualmente e de forma versionada no MongoDB.",
  "rules": [],
  "acceptance": [
    "cadastro comum não exige os aceites; onboarding não é concluído sem os aceites exigidos; cada documento possui registro de aceite e versão; verificar jornadas de cliente e advogado e comportamento após novo login."
  ],
  "sourceRecord": {
    "category": "seguranca",
    "sourceRefs": [
      "QV9-15",
      "AdvogadoJa_V9_Definicoes_01_a_15.md"
    ],
    "scopes": [
      "geral"
    ],
    "notes": "Deliberação final V9. Implementação e homologação pendentes.",
    "relatedDecisions": [
      "DEC-CAD-009"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-V9-15 -->
```json
{
  "title": "Aceites legais durante o onboarding (A)",
  "date": "2026-12-19",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-V9-15",
  "scope": [
    "geral"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-EDU-005 — Catálogo no aplicativo e conteúdo na The Members

<!-- record: /data/businessRules/DEC-EDU-005 -->
```json
{
  "id": "DEC-EDU-005",
  "title": "Catálogo no aplicativo e conteúdo na The Members",
  "date": "2026-12-21",
  "sourceStatus": "approved",
  "decision": "A contratação dos planos permanece no AdvogadoJá Plus. O aplicativo apresenta a lista de cursos e direciona o usuário autorizado à The Members. Vídeos, materiais, módulos e progresso dos cursos ficam na The Members, sem reprodução dessas funções no aplicativo.",
  "rules": [
    "Preservar a consulta ao catálogo no aplicativo e o controle de acesso ligado ao plano; retirar da interface interna a lista de módulos, a indicação de progresso e o registro de conclusão.",
    "O destino externo depende da integração autorizada com a The Members; o Mock pode simular a resposta sem acessar o serviço real."
  ],
  "acceptance": [
    "Catálogo consultável no aplicativo; contratação dos planos mantida; acesso autorizado encaminhado à The Members; nenhuma tela interna apresenta módulos, vídeos, materiais ou progresso do curso."
  ],
  "sourceRecord": {
    "category": "produto",
    "sourceRefs": [
      "Definição do responsável nesta conversa em 2026-12-21"
    ],
    "scopes": [
      "J11",
      "frontend",
      "backend",
      "mock"
    ],
    "notes": "Revisa DEC-EDU-002 e DEC-EDU-003 apenas quanto à localização de módulos e progresso. Integração real, autenticação e sincronização com a The Members permanecem pendentes de homologação.",
    "relatedDecisions": [
      "DEC-EDU-002",
      "DEC-EDU-003"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-EDU-005 -->
```json
{
  "title": "Catálogo no aplicativo e conteúdo na The Members",
  "date": "2026-12-21",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-EDU-005",
  "scope": [
    "J11",
    "frontend",
    "backend",
    "mock"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

#### DEC-VIS-J05-001 — Hierarquia existente da Home Advogado

<!-- record: /data/businessRules/DEC-VIS-J05-001 -->
```json
{
  "id": "DEC-VIS-J05-001",
  "title": "Hierarquia existente da Home Advogado",
  "date": "2026-12-21",
  "sourceStatus": "approved",
  "decision": "Reproduzir na rota /advogado a composição existente de lawyer_home: Início como título da Home; saudação, disponibilidade e resumo de Novas solicitações na main. A lista completa permanece em Atendimentos. Não tratar Novas solicitações como título da Home.",
  "rules": [
    "Preservar a distinção entre o título Início e a seção Novas solicitações.",
    "Preservar os estados existentes de OAB validada Online ou Offline e OAB pendente.",
    "Usar as mesmas APIs e regras vigentes para disponibilidade e solicitações."
  ],
  "acceptance": [
    "Conferir a Home em 390, 768 e 1440 px e nos estados OAB validada e pendente.",
    "Confirmar navegação para detalhe e lista de Atendimentos."
  ],
  "sourceRecord": {
    "category": "design",
    "sourceRefs": [
      "Confirmação do responsável nesta conversa: a main da Home no protótipo já está correta; Início é a Home e Novas solicitações tem outro papel"
    ],
    "scopes": [
      "lawyer_home",
      "J05",
      "J06",
      "J07",
      "frontend",
      "prototipo",
      "visualizador V5"
    ],
    "notes": "Confirmação da hierarquia já existente no protótipo; não presume homologação visual integral nem integração real aprovada.",
    "relatedDecisions": [
      "DEC-OAB-002",
      "DEC-SOL-005",
      "DEC-BUS-004",
      "DEC-V9-12",
      "DEC-V9-13"
    ]
  }
}
```

<!-- record: /governance/decisionIndex/DEC-VIS-J05-001 -->
```json
{
  "title": "Hierarquia existente da Home Advogado",
  "date": "2026-12-21",
  "sourceStatus": "approved",
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "detailLocation": "/data/businessRules/DEC-VIS-J05-001",
  "scope": [
    "lawyer_home",
    "J05",
    "J06",
    "J07",
    "frontend",
    "prototipo",
    "visualizador V5"
  ],
  "snapshotSource": "data/controle/03_Central_de_Decisoes/data.json",
  "pilotSelected": false
}
```

### 04.02 Localização e escopo das decisões

Cada decisão está individualizada em 04.01. O índice de localização acompanha a própria decisão, no caminho /governance/decisionIndex/{DEC-ID}. Consulte o registro canônico e as revisões registradas; decisões provisórias mantêm essa ressalva.

### 04.03 Rastreabilidade das decisões

<!-- record: /governance/trace -->
```json
{
  "source": "Atual__AdvogadoJa_Projeto_Universal.md §03",
  "catalog": "/data/businessRules",
  "screenBindings": "requirements.decisionRefs",
  "exceptions": [
    {
      "subject": "Raio",
      "selected": "DEC-BUS-003 revisada em 22/12/2026",
      "superseded": "Somente as opções fixas de DEC-VIS-J03-001 e AJ06_Mapa_Busca.md."
    },
    {
      "subject": "Rotas",
      "selected": "FE-PAGE-001 do padrão v1.1",
      "superseded": "Opcionalidade de main.tsx em FE-01.2 do anexo."
    },
    {
      "subject": "Mock",
      "selected": "DEC-V9-02 e DEC-V9-05",
      "superseded": "Base operacional paralela nas sessões integradas."
    }
  ],
  "recordChange": [
    "ID",
    "origem e revisão",
    "motivo",
    "consumidores",
    "teste",
    "resultado",
    "responsável pela aprovação"
  ]
}
```

### 04.04 Conflitos e revisões

Estas conciliações registram o alcance das revisões identificadas. Elas não substituem a leitura das fontes nem resolvem conflitos ainda pendentes.

<!-- record: /governance/revisions -->
```json
{
  "radius": {
    "prior": "DEC-VIS-J03-001 e AJ06 citam opções 5, 10 e 20 km.",
    "current": "DEC-BUS-003 revisada em 22/12/2026 define inteiro de 0 a 4.178 km, campo exato e aplicação imediata.",
    "retained": "Os demais critérios visuais aplicáveis continuam sujeitos à conciliação."
  },
  "student": {
    "prior": "Interpretações anteriores tratam Estudante como perfil.",
    "current": "DEC-EDU-006 condiciona a área ao plano ativo e complementa DEC-ID-001."
  },
  "api": {
    "prior": "AGENTS.md inclui trecho histórico de Mock direto como única integração.",
    "current": "Deliberações V9 e API_DUPLA.md apresentam Backend como padrão e Mock direto por seleção explícita.",
    "pending": "A própria API_DUPLA registra conciliação formal pendente. Confirmar ambiente e fase antes de implementar."
  },
  "page": {
    "prior": "AJ-ARQ-001 admite main.tsx opcional.",
    "current": "Padrão genérico v1.1 do ZIP define FE-PAGE-001 e exige page.tsx e main.tsx em todas as páginas."
  },
  "sourceGovernance": {
    "pending": "A transição para MD como fonte editável única depende de migração e homologação. Central de Decisões e projeto operacional não foram consultados diretamente nesta revisão."
  }
}
```

## 05. Governança

### 05.01 Decisões e regras

<!-- record: /governance/rules -->
```json
{
  "architecture": [
    "Definir uma vez, referenciar por ID; estados têm proprietário único.",
    "O layout monta regiões compartilhadas; a tela fornece conteúdo local.",
    "Nenhuma seção prototype por tela.",
    "As tecnologias implementam o contrato, não definem regras de produto."
  ],
  "businessDecisions": [
    "DEC-NAV-001",
    "DEC-NAV-002",
    "DEC-NAV-003",
    "DEC-SEG-001",
    "DEC-LOC-001",
    "DEC-LOC-002",
    "DEC-CLI-001",
    "DEC-BUS-001",
    "DEC-BUS-002",
    "DEC-BUS-003",
    "DEC-BUS-004",
    "DEC-BUS-005",
    "DEC-BUS-006",
    "DEC-BUS-007",
    "DEC-SOL-001",
    "DEC-SOL-002",
    "DEC-SOL-003",
    "DEC-SOL-004",
    "DEC-SOL-006",
    "DEC-SOL-007",
    "DEC-SOL-008",
    "DEC-SOL-009",
    "DEC-SOL-010",
    "DEC-SOL-011",
    "DEC-PER-001",
    "DEC-PER-002",
    "DEC-PER-003",
    "DEC-PLA-001",
    "DEC-CFG-001",
    "DEC-NOT-001",
    "DEC-NOT-002",
    "DEC-CFG-002",
    "DEC-AUTH-007",
    "DEC-JOR-003",
    "DEC-V9-01",
    "DEC-V9-02",
    "DEC-V9-03",
    "DEC-V9-04",
    "DEC-V9-05",
    "DEC-V9-06",
    "DEC-V9-07",
    "DEC-V9-08",
    "DEC-V9-11",
    "DEC-V9-12",
    "DEC-V9-13",
    "DEC-V9-14",
    "DEC-CLI-002",
    "DEC-EDU-006",
    "DEC-VIS-J03-001",
    "DEC-0001"
  ]
}
```

### 05.02 Matriz de impacto e regressão

<!-- record: /governance/impact -->
```json
{
  "components": "/components/reuseMatrix",
  "changes": {
    "layout.client_shell": "Revisar as nove telas, foco, menu, título e rolagem.",
    "entity.professional": "Revisar filtros, raio, mapa, cartão, seleção e perfil público.",
    "entity.request": "Revisar lista, detalhe, permissões, contatos e testes H01.",
    "entity.account": "Revisar sessão, menu, dados privados, planos e preferências."
  },
  "regenerate": [
    "matriz de consumidores",
    "cenários e jornadas afetados",
    "prévia e exportações",
    "relatório de validação"
  ]
}
```

### 05.03 Limites do piloto e expansão

O índice geral cobre decisões de outras áreas para consulta. A composição detalhada continua limitada ao piloto Cliente.

<!-- record: /governance/pilotBoundary -->
```json
{
  "inside": [
    "Nove telas listadas em 11.",
    "Modelo declarativo, fixtures e cenários existentes.",
    "Contratos lógicos e decisões selecionadas relativas ao Cliente."
  ],
  "external": [
    "Cadastro e autenticação completos.",
    "Área do Advogado, Escritório, Estudante e IA Jurídica.",
    "Checkout, integrações reais e demais telas externas das jornadas.",
    "Implementação do motor, Backend, Flutter e painel Mock."
  ],
  "expansion": [
    "Consultar fonte e decisões completas por ID.",
    "Conciliar IDs e dependências com os catálogos existentes.",
    "Adicionar apenas registros e ações dentro do escopo solicitado.",
    "Atualizar jornadas, matriz de reutilização, cenários, evidências e testes."
  ],
  "qualification": "Referências externas em jornadas ou contratos não comprovam que os recursos estejam implementados."
}
```

---

**PARTE II — NÚCLEO DECLARATIVO · JSON GLOBAL**

<!-- BEGIN_DECLARATIVE_CORE -->

## 06. Dados e contexto

Cada bloco tem um caminho absoluto e exclusivo. A chave do catálogo e o ID devem coincidir quando aplicável. IDs de nó identificam declarações; a identidade da instância é o caminho do pai, o ID do nó e a chave de repetição. sourceId conserva o identificador histórico.

### 06.01 Identidade

<!-- record: /project/identity -->
```json
{
  "id": "project.advogadoja",
  "name": "AdvogadoJá Plus",
  "scope": "Home Cliente e telas relacionadas",
  "status": "piloto declarativo; não homologado",
  "initialScreenRef": "screen.client_home",
  "revision": 4
}
```

### 06.02 Arquitetura

<!-- record: /project/architecture -->
```json
{
  "id": "architecture.universal",
  "source": "markdown",
  "definitionPolicy": "single_definition",
  "composition": "qualified_ids_and_named_slots",
  "state": "owned_reactive_state",
  "consumers": [
    "static",
    "interactive",
    "editor",
    "implementation"
  ],
  "modelVersion": "4.0-pilot-proposed"
}
```

**Semântica de consumo.**

- `props` pertence à instância, `local` à tela, `layout` à instância do layout, `context` à sessão, `data` ao provedor autorizado; `item` e `event` são escopos transitórios. `screen` lê a definição da tela. `ref` nunca executa código.
- Resolver `data.<id>` e `context.<id>` pela origem única; `data.navigation.client.*` deriva do catálogo de navegação. Leituras ausentes são diagnóstico, exceto campos opcionais de entidades, propriedades opcionais (`?`), sondagens `exists` e `previewFallback`, que é permitido apenas em prévia. Propriedade opcional ausente resolve para null ou seu default declarado; `exists` retorna falso para campo ausente ou null. `null`, `false`, `0` e vazio são valores distintos.
- Ordem: dados do provedor → contexto inicial → estado do layout/tela → cenário de prévia → valores derivados → propriedades → composição → estilos. Dependências derivadas são avaliadas topologicamente; ciclos são erro. Override de cenário atua só na sessão de teste.
- `children` é composição interna; `slots` na instância fornece nós no escopo do chamador, `prim.slot` insere esses nós. `prim.repeat` cria escopo `item`, chave estável e eventos por item. `prim.conditional` monta somente se `when` for verdadeiro.
- `on` vincula o evento do nó ao `actionRef` do proprietário ou reemite `emit` ao chamador. `payload` é avaliado no emissor; o receptor lê esse valor como `event`. `event.value` é o valor de um controle nativo; `event` de um componente pode ser o valor ou registro já normalizado. Não disparar evento na inicialização.
- Operações de expressão permitidas: `eq`, `not`, `and`/`or` com curto-circuito, `lte`, `in`, `empty`, `exists`, `length`, `join`, `format`, `copy`, `lookup`, `findById`, `filter`, `sortBy`. `lookup` avalia somente o valor correspondente à chave (aceita referências); sem chave gera diagnóstico, `findById` sem seleção retorna null; `sortBy` é estável. `format` substitui marcadores numéricos, não executa expressões.
- Ações: `set`, `reset`, `navigate`, `diagnostic`; avaliar guarda primeiro, aplicar efeitos em ordem e publicar uma revisão reativa após a transação. `reset` restaura a inicialização em ordem de dependência. `navigate` resolve o ID e verifica acesso antes de alterar a tela; operação dinâmica sem destino válido é bloqueada. O consumidor deve bloquear operações desconhecidas.
- Estado derivado não é editável; mudanças em dependências invalidam apenas consumidores. A seleção compartilhada usa ID de fixture, não cópia do objeto. Estado visual de menu é local ao layout, não à sessão global.
- Estilos: token → regra do componente → regra estrutural do nó → variante → ajuste local permitido. `styleRefs` são aplicados na ordem declarada; `conditionalStyles` aplica regras quando a condição for verdadeira. Estilos do componente incidem no primeiro nó visual de sua estrutura. A animação de overlay é única e compartilhada; sem especificação de duração, a transição imediata é uma proposta explícita. Ausência de definição visual não autoriza inventar fidelidade. Unidades CSS são referência para adaptadores, não equivalência automática em pontos lógicos Flutter.
- Cada adaptação deve preservar foco, teclado, acessibilidade, eventos, estados e dados, além da geometria. A conformidade de biblioteca exige verificação separada.

### 06.03 Módulos

<!-- record: /project/modules -->
```json
{
  "module.client": {
    "id": "module.client",
    "label": "Cliente",
    "screenRefs": [
      "screen.client_home",
      "screen.professional_profile",
      "screen.client_requests",
      "screen.client_request_detail",
      "screen.client_contacts",
      "screen.client_profile",
      "screen.plans",
      "screen.client_settings",
      "screen.client_location"
    ]
  }
}
```

### 06.04 Modos

<!-- record: /project/modes -->
```json
{
  "static": {
    "eventsEnabled": false,
    "dataProvider": "fixture"
  },
  "interactive": {
    "eventsEnabled": true,
    "dataProvider": "fixture",
    "productionWrites": false
  },
  "editor": {
    "edits": "canonical_definition",
    "dataProvider": "fixture"
  },
  "implementation": {
    "dataProvider": "authorized_adapter",
    "productionWrites": "server_authorized_only"
  }
}
```

### 06.05 Leitura, resolução e renderização

As ações continuam no registro proprietário. Regras de negócio, roteiros, operações externas e critérios de aceite descrevem comportamentos esperados. Um consumidor só pode executar efeitos declarados e suportados.

<!-- record: /project/reader -->
```json
{
  "order": [
    "parse_records",
    "check_paths_and_ids",
    "resolve_catalogs",
    "load_authorized_context",
    "apply_preview_scenario",
    "evaluate_dependencies",
    "project_slots",
    "bind_events",
    "apply_styles",
    "render"
  ],
  "reject": [
    "duplicate_path",
    "prefix_collision",
    "duplicate_id",
    "missing_required_reference",
    "derived_cycle",
    "unknown_operation"
  ],
  "extensions": {
    "intersects": "Dois arrays compartilham pelo menos um valor por igualdade estrita.",
    "integerBetween": "O valor numérico é inteiro e pertence ao intervalo fechado indicado pelos dois limites."
  },
  "capabilityPolicy": "Se o adaptador não reconhecer uma extensão, emitir diagnóstico antes da execução.",
  "nonExecutable": [
    "requirements",
    "acceptance",
    "sourcePaths",
    "repositoryTrees",
    "operationContracts"
  ]
}
```

### 06.06 Entidades

<!-- record: /data/entities -->
```json
{
  "entity.account": {
    "id": "entity.account",
    "fields": {
      "name": {
        "type": "string"
      },
      "initials": {
        "type": "string"
      },
      "area": {
        "type": "string"
      }
    },
    "status": "inferred_from_pilot_not_database_schema"
  },
  "entity.professional": {
    "id": "entity.professional",
    "fields": {
      "initials": {
        "type": "string"
      },
      "title": {
        "type": "string"
      },
      "detail": {
        "type": "string"
      },
      "areas": {
        "type": "array"
      },
      "types": {
        "type": "array"
      },
      "status": {
        "type": "string"
      },
      "distanceKm": {
        "type": "number"
      },
      "point": {
        "type": "array"
      },
      "screenRef": {
        "type": "string"
      },
      "id": {
        "type": "string",
        "scope": "fixture_identity"
      }
    },
    "status": "inferred_from_pilot_not_database_schema"
  },
  "entity.request": {
    "id": "entity.request",
    "fields": {
      "title": {
        "type": "string"
      },
      "detail": {
        "type": "string"
      },
      "status": {
        "type": "string"
      },
      "screenRef": {
        "type": "string"
      },
      "id": {
        "type": "string",
        "scope": "fixture_identity"
      }
    },
    "status": "inferred_from_pilot_not_database_schema"
  },
  "entity.menu_item": {
    "id": "entity.menu_item",
    "fields": {
      "label": {
        "type": "string"
      },
      "screenRef": {
        "type": "string",
        "optional": true
      },
      "id": {
        "type": "string",
        "scope": "fixture_identity"
      },
      "previewOnly": {
        "type": "boolean",
        "optional": true
      }
    },
    "status": "inferred_from_pilot_not_database_schema"
  }
}
```

### 06.07 Campos e fontes

<!-- record: /data/sources -->
```json
{
  "data.menuItems": {
    "id": "data.menuItems",
    "entityRef": "entity.menu_item",
    "fixtureRef": "fixture.menuItems",
    "productionProvider": null
  },
  "data.professionals": {
    "id": "data.professionals",
    "entityRef": "entity.professional",
    "fixtureRef": "fixture.professionals",
    "productionProvider": null
  },
  "data.requests": {
    "id": "data.requests",
    "entityRef": "entity.request",
    "fixtureRef": "fixture.requests",
    "productionProvider": null
  },
  "data.account": {
    "id": "data.account",
    "entityRef": "entity.account",
    "fixtureRef": "fixture.account",
    "productionProvider": null
  },
  "data.menuSettings": {
    "id": "data.menuSettings",
    "entityRef": "entity.menu_item",
    "fixtureRef": "fixture.menuSettings",
    "productionProvider": null
  },
  "data.menuFooter": {
    "id": "data.menuFooter",
    "entityRef": "entity.menu_item",
    "fixtureRef": "fixture.menuFooter",
    "productionProvider": null
  }
}
```

### 06.08 Estados compartilhados

<!-- record: /data/context -->
```json
{
  "context.account": {
    "id": "context.account",
    "owner": "session",
    "initial": {
      "ref": "data.account"
    }
  },
  "context.activeArea": {
    "id": "context.activeArea",
    "owner": "session",
    "initial": {
      "ref": "context.account.area"
    },
    "status": "fixed_client_in_preview"
  },
  "context.enabledAreas": {
    "id": "context.enabledAreas",
    "owner": "session",
    "initial": [
      "Cliente"
    ],
    "status": "fixture_client_only_authorized_session_required_in_implementation"
  },
  "context.selectedProfessionalId": {
    "id": "context.selectedProfessionalId",
    "owner": "session",
    "initial": null
  },
  "context.selectedRequestId": {
    "id": "context.selectedRequestId",
    "owner": "session",
    "initial": null
  },
  "context.selectedProfessional": {
    "id": "context.selectedProfessional",
    "owner": "session",
    "derived": {
      "op": "findById",
      "items": {
        "ref": "data.professionals"
      },
      "id": {
        "ref": "context.selectedProfessionalId"
      }
    }
  },
  "context.selectedRequest": {
    "id": "context.selectedRequest",
    "owner": "session",
    "derived": {
      "op": "findById",
      "items": {
        "ref": "data.requests"
      },
      "id": {
        "ref": "context.selectedRequestId"
      }
    }
  },
  "context.navigation": {
    "id": "context.navigation",
    "owner": "session",
    "derived": {
      "op": "lookup",
      "table": {
        "Cliente": {
          "ref": "data.navigation.client"
        }
      },
      "key": {
        "ref": "context.activeArea"
      },
      "missing": "diagnostic"
    }
  }
}
```

## 07. Estilos e design system

### 07.01 Tokens

<!-- record: /styles/tokens -->
```json
{
  "tok.navy": {
    "id": "tok.navy",
    "value": "#10233f"
  },
  "tok.ink": {
    "id": "tok.ink",
    "value": "#122746"
  },
  "tok.muted": {
    "id": "tok.muted",
    "value": "#536782"
  },
  "tok.canvas": {
    "id": "tok.canvas",
    "value": "#eef2f6"
  },
  "tok.white": {
    "id": "tok.white",
    "value": "#ffffff"
  },
  "tok.line": {
    "id": "tok.line",
    "value": "#d6e1ee"
  },
  "tok.soft": {
    "id": "tok.soft",
    "value": "#e8f0fb"
  },
  "tok.accent": {
    "id": "tok.accent",
    "value": "#d9b65b"
  },
  "tok.drawer": {
    "id": "tok.drawer",
    "value": "#394675"
  },
  "tok.radius": {
    "id": "tok.radius",
    "value": "13px"
  },
  "tok.gap": {
    "id": "tok.gap",
    "value": "16px"
  },
  "tok.pageWidth": {
    "id": "tok.pageWidth",
    "value": "960px"
  },
  "tok.dashboardWidth": {
    "id": "tok.dashboardWidth",
    "value": "1120px"
  }
}
```

### 07.02 Temas

<!-- record: /styles/themes -->
```json
{
  "theme.default": {
    "id": "theme.default",
    "tokenRefs": [
      "tok.navy",
      "tok.ink",
      "tok.muted",
      "tok.canvas",
      "tok.white",
      "tok.line",
      "tok.soft",
      "tok.accent",
      "tok.drawer",
      "tok.radius",
      "tok.gap",
      "tok.pageWidth",
      "tok.dashboardWidth"
    ]
  }
}
```

### 07.03 Regras globais e estruturais

<!-- record: /styles/rules -->
```json
{
  "style.app": {
    "id": "style.app",
    "declarations": {
      "backgroundColor": {
        "tokenRef": "tok.canvas"
      },
      "color": {
        "tokenRef": "tok.ink"
      }
    },
    "status": "source"
  },
  "style.header": {
    "id": "style.header",
    "declarations": {
      "backgroundColor": {
        "tokenRef": "tok.navy"
      },
      "color": {
        "tokenRef": "tok.white"
      },
      "minHeight": "64px",
      "paddingInline": "16px",
      "gap": "12px"
    },
    "status": "source"
  },
  "style.brand": {
    "id": "style.brand",
    "declarations": {
      "color": {
        "tokenRef": "tok.white"
      },
      "gap": "7px"
    },
    "status": "source"
  },
  "style.title": {
    "id": "style.title",
    "declarations": {
      "backgroundColor": {
        "tokenRef": "tok.white"
      },
      "paddingInline": "18px",
      "minHeight": "40px",
      "fontSize": "13px"
    },
    "status": "source"
  },
  "style.menu": {
    "id": "style.menu",
    "declarations": {
      "backgroundColor": {
        "tokenRef": "tok.drawer"
      },
      "color": {
        "tokenRef": "tok.white"
      },
      "width": "300px",
      "padding": "16px"
    },
    "status": "source"
  },
  "style.headline": {
    "id": "style.headline",
    "declarations": {
      "fontSize": "22px",
      "lineHeight": "1.2",
      "fontWeight": "750"
    },
    "status": "source"
  },
  "style.bodyText": {
    "id": "style.bodyText",
    "declarations": {
      "color": {
        "tokenRef": "tok.muted"
      },
      "fontSize": "14px",
      "lineHeight": "1.55"
    },
    "status": "source"
  },
  "style.stack": {
    "id": "style.stack",
    "declarations": {
      "gap": "12px"
    },
    "status": "source"
  },
  "style.card": {
    "id": "style.card",
    "declarations": {
      "backgroundColor": {
        "tokenRef": "tok.white"
      },
      "borderColor": {
        "tokenRef": "tok.line"
      },
      "borderRadius": {
        "tokenRef": "tok.radius"
      },
      "padding": "16px",
      "gap": "12px"
    },
    "status": "source"
  },
  "style.row": {
    "id": "style.row",
    "declarations": {
      "gap": "8px"
    },
    "status": "source"
  },
  "style.button": {
    "id": "style.button",
    "declarations": {
      "borderRadius": "8px",
      "minHeight": "40px"
    },
    "status": "source"
  },
  "style.field": {
    "id": "style.field",
    "declarations": {
      "backgroundColor": {
        "tokenRef": "tok.white"
      },
      "borderColor": {
        "tokenRef": "tok.line"
      },
      "borderRadius": "8px",
      "minHeight": "43px"
    },
    "status": "source"
  },
  "style.choices": {
    "id": "style.choices",
    "declarations": {
      "gap": "8px"
    },
    "status": "source"
  },
  "style.map": {
    "id": "style.map",
    "declarations": {
      "minHeight": "180px",
      "borderRadius": {
        "tokenRef": "tok.radius"
      },
      "borderColor": {
        "tokenRef": "tok.line"
      }
    },
    "status": "source"
  },
  "style.brandPlus": {
    "id": "style.brandPlus",
    "declarations": {
      "color": {
        "tokenRef": "tok.accent"
      },
      "fontSize": "10px",
      "fontWeight": 800,
      "rotationDegrees": -16,
      "translateYPx": -4
    },
    "status": "source"
  },
  "style.layout.shell": {
    "id": "style.layout.shell",
    "declarations": {
      "display": "flex",
      "flexDirection": "column",
      "minHeight": "100dvh"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.layout.main": {
    "id": "style.layout.main",
    "declarations": {
      "flex": "1 1 auto",
      "minWidth": 0,
      "width": "100%",
      "marginInline": "auto",
      "boxSizing": "border-box",
      "padding": {
        "tokenRef": "tok.gap"
      }
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.layout.row": {
    "id": "style.layout.row",
    "declarations": {
      "display": "flex",
      "alignItems": "center"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.layout.column": {
    "id": "style.layout.column",
    "declarations": {
      "display": "flex",
      "flexDirection": "column"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.menu.content": {
    "id": "style.menu.content",
    "declarations": {
      "minHeight": "100%",
      "boxSizing": "border-box"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.card.selected": {
    "id": "style.card.selected",
    "declarations": {
      "outlineColor": {
        "tokenRef": "tok.accent"
      },
      "outlineStyle": "solid",
      "outlineWidth": "2px"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.overlay.root": {
    "id": "style.overlay.root",
    "declarations": {
      "position": "fixed",
      "inset": 0,
      "zIndex": 100
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.overlay.backdrop": {
    "id": "style.overlay.backdrop",
    "declarations": {
      "position": "absolute",
      "inset": 0,
      "backgroundColor": "rgba(0,0,0,0.45)"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.drawer.panel": {
    "id": "style.drawer.panel",
    "declarations": {
      "position": "absolute",
      "insetBlock": 0,
      "insetInlineStart": 0,
      "maxWidth": "100%",
      "overflowY": "auto",
      "boxSizing": "border-box"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.modal.panel": {
    "id": "style.modal.panel",
    "declarations": {
      "position": "relative",
      "margin": "auto",
      "maxWidth": "100%",
      "maxHeight": "90dvh",
      "overflowY": "auto"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.list.item": {
    "id": "style.list.item",
    "declarations": {
      "display": "flex",
      "flexDirection": "column",
      "gap": "8px"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.avatar": {
    "id": "style.avatar",
    "declarations": {
      "borderRadius": "50%"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.map.point": {
    "id": "style.map.point",
    "declarations": {
      "position": "absolute"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.map.canvas": {
    "id": "style.map.canvas",
    "declarations": {
      "position": "relative",
      "overflow": "hidden"
    },
    "status": "proposed_structural_not_visual_approval"
  },
  "style.map.background": {
    "id": "style.map.background",
    "declarations": {
      "width": "100%",
      "height": "100%",
      "objectFit": "fill"
    },
    "status": "proposed_structural_not_visual_approval"
  }
}
```

### 07.04 Responsividade

<!-- record: /styles/responsiveness -->
```json
{
  "profiles": {
    "standard": {
      "maxWidth": {
        "tokenRef": "tok.pageWidth"
      }
    },
    "dashboard": {
      "maxWidth": {
        "tokenRef": "tok.dashboardWidth"
      }
    }
  },
  "breakpoints": {},
  "status": "review_widths_only_breakpoints_pending",
  "reviewWidths": [
    320,
    360,
    390,
    540,
    720,
    1024,
    1280
  ]
}
```

### 07.05 Acessibilidade

As larguras de 07.04 são casos de teste. Os pontos de quebra dependem da validação do conteúdo.

<!-- record: /styles/accessibility -->
```json
{
  "controls": "Nome acessível, rótulo associado, erro junto ao campo e foco visível.",
  "overlay": "Mover o foco para a camada aberta, conter Tab no modal, permitir fechar e devolver o foco à origem.",
  "results": "Anunciar contagem sem deslocar foco. Oferecer a mesma seleção na lista e no mapa.",
  "status": "Usar texto além de cor. Respeitar redução de movimento e ampliação de texto.",
  "review": "Verificar teclado, leitor de tela, zoom e conteúdo longo em todas as larguras de revisão."
}
```

## 08. Primitivas

### 08.01 Primitivas universais

São capacidades genéricas de renderização, não componentes de domínio ocultos no motor. `input` admite também radioGroup e checkboxGroup, com valores e eventos normalizados. `overlay` garante comportamento modal acessível; o fundo, painel e conteúdo são nós compostos.

<!-- record: /components/primitives -->
```json
{
  "prim.container": {
    "id": "prim.container",
    "contract": "generic container; style controls flow"
  },
  "prim.text": {
    "id": "prim.text",
    "contract": "text; escaped, no arbitrary HTML"
  },
  "prim.heading": {
    "id": "prim.heading",
    "contract": "heading with semantic level"
  },
  "prim.image": {
    "id": "prim.image",
    "contract": "assetRef or asset binding, alt text"
  },
  "prim.icon": {
    "id": "prim.icon",
    "contract": "iconRef or known icon name"
  },
  "prim.button": {
    "id": "prim.button",
    "contract": "button; emits activate"
  },
  "prim.input": {
    "id": "prim.input",
    "contract": "text/select/date/textarea/checkbox/range/number/radioGroup/checkboxGroup; value and change; range and number emit normalized numeric values"
  },
  "prim.slot": {
    "id": "prim.slot",
    "contract": "insert consumer content in consumer scope"
  },
  "prim.repeat": {
    "id": "prim.repeat",
    "contract": "repeat children for items; item and index scope; keyField"
  },
  "prim.conditional": {
    "id": "prim.conditional",
    "contract": "mount children only when condition true"
  },
  "prim.overlay": {
    "id": "prim.overlay",
    "contract": "modal layer, focus, Escape and inert background when active"
  },
  "prim.map_surface": {
    "id": "prim.map_surface",
    "contract": "specialized map surface, delegated to map resource adapter"
  }
}
```

## 09. Componentes

Cada componente é uma ficha única com ID, propriedades, estrutura, estilos, slots, variantes, estados, eventos e correspondência tecnológica. As telas referenciam estas fichas por componentRef. Definições globais são alteradas aqui; ajustes exclusivos ficam na instância ou variante.

### 09.01 Componentes base

#### cmp.text.heading — Título de conteúdo

<!-- record: /components/cmp.text.heading -->
```json
{
  "id": "cmp.text.heading",
  "label": "Título de conteúdo",
  "level": "base",
  "properties": {
    "text": {
      "type": "string"
    },
    "level": {
      "type": "integer",
      "default": 2
    }
  },
  "structure": {
    "id": "node.cmp.text.heading.heading",
    "primitiveRef": "prim.heading",
    "props": {
      "text": {
        "ref": "props.text"
      },
      "level": {
        "ref": "props.level"
      }
    }
  },
  "styles": {
    "styleRef": "style.headline"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "sourceId": "headline",
  "implementation": {
    "html": {
      "elementStrategy": "h1–h6",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "título semântico e estilo compartilhado",
      "observedPaths": [],
      "status": "proposed_adapter",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.text.body — Texto descritivo

<!-- record: /components/cmp.text.body -->
```json
{
  "id": "cmp.text.body",
  "label": "Texto descritivo",
  "level": "base",
  "properties": {
    "text": {
      "type": "string"
    }
  },
  "structure": {
    "id": "node.cmp.text.body.text",
    "primitiveRef": "prim.text",
    "props": {
      "text": {
        "ref": "props.text"
      }
    }
  },
  "styles": {
    "styleRef": "style.bodyText"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "sourceId": "text",
  "implementation": {
    "html": {
      "elementStrategy": "p/span",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "texto semântico e tema",
      "observedPaths": [],
      "status": "proposed_adapter",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.container.section — Agrupamento

<!-- record: /components/cmp.container.section -->
```json
{
  "id": "cmp.container.section",
  "label": "Agrupamento",
  "level": "base",
  "properties": {},
  "structure": {
    "id": "node.cmp.container.section.root",
    "primitiveRef": "prim.container",
    "props": {},
    "children": [
      {
        "id": "node.cmp.container.section.slot_content",
        "primitiveRef": "prim.slot",
        "props": {
          "name": "content"
        }
      }
    ],
    "styleRef": "style.layout.column"
  },
  "styles": {
    "styleRef": "style.stack"
  },
  "slots": {
    "content": {
      "accepts": "node[]"
    }
  },
  "variants": {},
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "sourceId": "section",
  "implementation": {
    "html": {
      "elementStrategy": "section/div",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "agrupamento por finalidade",
      "observedPaths": [],
      "status": "proposed_adapter",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.container.row — Fila de controles

<!-- record: /components/cmp.container.row -->
```json
{
  "id": "cmp.container.row",
  "label": "Fila de controles",
  "level": "base",
  "properties": {},
  "structure": {
    "id": "node.cmp.container.row.root",
    "primitiveRef": "prim.container",
    "props": {},
    "children": [
      {
        "id": "node.cmp.container.row.slot_content",
        "primitiveRef": "prim.slot",
        "props": {
          "name": "content"
        }
      }
    ],
    "styleRef": "style.layout.row"
  },
  "styles": {
    "styleRef": "style.row"
  },
  "slots": {
    "content": {
      "accepts": "node[]"
    }
  },
  "variants": {},
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "sourceId": "row",
  "implementation": {
    "html": {
      "elementStrategy": "div com flex",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "Row de forms.ts",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/styles/forms.ts"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.card.base — Superfície de conteúdo

<!-- record: /components/cmp.card.base -->
```json
{
  "id": "cmp.card.base",
  "label": "Superfície de conteúdo",
  "level": "base",
  "properties": {
    "align": {
      "type": "string?"
    }
  },
  "structure": {
    "id": "node.cmp.card.base.root",
    "primitiveRef": "prim.container",
    "props": {
      "align": {
        "ref": "props.align"
      }
    },
    "children": [
      {
        "id": "node.cmp.card.base.slot_content",
        "primitiveRef": "prim.slot",
        "props": {
          "name": "content"
        }
      }
    ],
    "styleRef": "style.layout.column"
  },
  "styles": {
    "styleRef": "style.card"
  },
  "slots": {
    "content": {
      "accepts": "node[]"
    }
  },
  "variants": {
    "search": {
      "status": "source_name_style_not_defined"
    }
  },
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "sourceId": "card",
  "implementation": {
    "html": {
      "elementStrategy": "div/article",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "Card de forms.ts",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/styles/forms.ts"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.button.action — Botão de ação

<!-- record: /components/cmp.button.action -->
```json
{
  "id": "cmp.button.action",
  "label": "Botão de ação",
  "level": "base",
  "properties": {
    "label": {
      "type": "string"
    },
    "icon": {
      "type": "string?"
    },
    "previewOnly": {
      "type": "boolean?",
      "default": false
    }
  },
  "structure": {
    "id": "node.cmp.button.action.button",
    "primitiveRef": "prim.button",
    "props": {
      "label": {
        "ref": "props.label"
      },
      "disabled": {
        "op": "eq",
        "args": [
          {
            "ref": "props.previewOnly"
          },
          true
        ]
      },
      "icon": {
        "ref": "props.icon"
      }
    },
    "on": {
      "activate": {
        "emit": "activate",
        "payload": {
          "ref": "event"
        }
      }
    }
  },
  "styles": {
    "styleRef": "style.button"
  },
  "slots": {},
  "variants": {
    "secondary": {
      "status": "source_name_style_not_defined"
    }
  },
  "states": {},
  "events": {
    "activate": {
      "payload": "event"
    }
  },
  "status": "normalized_proposal",
  "sourceId": "action",
  "implementation": {
    "html": {
      "elementStrategy": "button",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "Button/Secondary de forms.ts",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/styles/forms.ts"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.field.base — Campo de formulário

<!-- record: /components/cmp.field.base -->
```json
{
  "id": "cmp.field.base",
  "label": "Campo de formulário",
  "level": "base",
  "properties": {
    "label": {
      "type": "string"
    },
    "type": {
      "type": "string?",
      "default": "text"
    },
    "min": {
      "type": "number?"
    },
    "max": {
      "type": "number?"
    },
    "value": {
      "type": "any"
    },
    "unit": {
      "type": "string?"
    },
    "name": {
      "type": "string?"
    },
    "options": {
      "type": "array?"
    },
    "step": {
      "type": "number?"
    },
    "scale": {
      "type": "string?"
    }
  },
  "structure": {
    "id": "node.cmp.field.base.root",
    "primitiveRef": "prim.container",
    "children": [
      {
        "id": "node.cmp.field.base.label",
        "primitiveRef": "prim.text",
        "props": {
          "text": {
            "ref": "props.label"
          }
        }
      },
      {
        "id": "node.cmp.field.base.control",
        "primitiveRef": "prim.input",
        "props": {
          "type": {
            "ref": "props.type"
          },
          "min": {
            "ref": "props.min"
          },
          "max": {
            "ref": "props.max"
          },
          "value": {
            "ref": "props.value"
          },
          "unit": {
            "ref": "props.unit"
          },
          "name": {
            "ref": "props.name"
          },
          "options": {
            "ref": "props.options"
          },
          "step": {
            "ref": "props.step"
          },
          "scale": {
            "ref": "props.scale"
          }
        },
        "on": {
          "change": {
            "emit": "change",
            "payload": {
              "ref": "event.value"
            }
          }
        }
      }
    ],
    "styleRef": "style.layout.column"
  },
  "styles": {
    "styleRef": "style.field"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {
    "change": {
      "payload": "value"
    }
  },
  "status": "normalized_proposal",
  "sourceId": "field",
  "implementation": {
    "html": {
      "elementStrategy": "label + input/select/textarea",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "controles HTML nativos em React e forms.ts",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/styles/forms.ts"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.choices.single — Grupo de opções

<!-- record: /components/cmp.choices.single -->
```json
{
  "id": "cmp.choices.single",
  "label": "Grupo de opções",
  "level": "base",
  "properties": {
    "label": {
      "type": "string"
    },
    "options": {
      "type": "array"
    },
    "value": {
      "type": "string?"
    },
    "previewOnly": {
      "type": "boolean?",
      "default": false
    }
  },
  "structure": {
    "id": "node.cmp.choices.single.root",
    "primitiveRef": "prim.container",
    "children": [
      {
        "id": "node.cmp.choices.single.label",
        "primitiveRef": "prim.text",
        "props": {
          "text": {
            "ref": "props.label"
          }
        }
      },
      {
        "id": "node.cmp.choices.single.control",
        "primitiveRef": "prim.input",
        "props": {
          "type": "radioGroup",
          "options": {
            "ref": "props.options"
          },
          "value": {
            "ref": "props.value"
          },
          "disabled": {
            "ref": "props.previewOnly"
          }
        },
        "on": {
          "change": {
            "emit": "change",
            "payload": {
              "ref": "event.value"
            }
          }
        }
      }
    ],
    "styleRef": "style.layout.column"
  },
  "styles": {
    "styleRef": "style.choices"
  },
  "slots": {},
  "variants": {
    "serviceTypes": {
      "status": "source_name_style_not_defined"
    }
  },
  "states": {},
  "events": {
    "change": {
      "payload": "value"
    }
  },
  "status": "normalized_proposal",
  "sourceId": "choices",
  "implementation": {
    "html": {
      "elementStrategy": "radio/select",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "controle React com value/onChange",
      "observedPaths": [],
      "status": "proposed_adapter",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.overlay.base — Camada de sobreposição

<!-- record: /components/cmp.overlay.base -->
```json
{
  "id": "cmp.overlay.base",
  "label": "Camada de sobreposição",
  "level": "base",
  "properties": {
    "open": {
      "type": "boolean"
    },
    "dismissible": {
      "type": "boolean"
    }
  },
  "structure": {
    "id": "node.cmp.overlay.base.layer",
    "primitiveRef": "prim.overlay",
    "props": {
      "open": {
        "ref": "props.open"
      },
      "dismissible": {
        "ref": "props.dismissible"
      },
      "focusPolicy": "trap_restore",
      "escape": "dismiss_if_allowed"
    },
    "children": [
      {
        "id": "node.cmp.overlay.base.backdrop",
        "primitiveRef": "prim.button",
        "props": {
          "label": "Fechar",
          "decorativeBackdrop": true
        },
        "styleRef": "style.overlay.backdrop",
        "on": {
          "activate": {
            "emit": "dismiss",
            "payload": {
              "ref": "event"
            }
          }
        },
        "visibleWhen": {
          "ref": "props.dismissible"
        }
      },
      {
        "id": "node.cmp.overlay.base.slot_panel",
        "primitiveRef": "prim.slot",
        "props": {
          "name": "panel"
        }
      }
    ],
    "styleRef": "style.overlay.root",
    "on": {
      "dismiss": {
        "emit": "dismiss",
        "payload": {
          "ref": "event"
        }
      }
    },
    "visibleWhen": {
      "ref": "props.open"
    }
  },
  "styles": {},
  "slots": {
    "panel": {
      "accepts": "node[]"
    }
  },
  "variants": {},
  "states": {
    "derived": {
      "open": {
        "ref": "props.open"
      }
    }
  },
  "events": {
    "dismiss": {
      "payload": "event"
    }
  },
  "status": "normalized_proposal",
  "transition": {
    "owner": "overlay_instance",
    "trigger": {
      "ref": "props.open"
    },
    "phases": [
      "closed",
      "opening",
      "open",
      "closing"
    ],
    "animation": {
      "status": "not_defined",
      "fallback": "immediate"
    },
    "policy": "one_shared_transition_for_backdrop_and_panel; reduced_motion_respected",
    "status": "proposed"
  },
  "implementation": {
    "html": {
      "elementStrategy": "camada posicionada + foco",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "adaptador de camada React",
      "observedPaths": [],
      "status": "proposed_adapter",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.drawer.base — Painel lateral base

<!-- record: /components/cmp.drawer.base -->
```json
{
  "id": "cmp.drawer.base",
  "label": "Painel lateral base",
  "level": "base",
  "properties": {
    "open": {
      "type": "boolean"
    },
    "dismissible": {
      "type": "boolean"
    }
  },
  "structure": {
    "id": "node.cmp.drawer.base.overlay",
    "componentRef": "cmp.overlay.base",
    "props": {
      "open": {
        "ref": "props.open"
      },
      "dismissible": {
        "ref": "props.dismissible"
      }
    },
    "slots": {
      "panel": [
        {
          "id": "node.cmp.drawer.base.panel",
          "primitiveRef": "prim.container",
          "children": [
            {
              "id": "node.cmp.drawer.base.slot_content",
              "primitiveRef": "prim.slot",
              "props": {
                "name": "content"
              }
            }
          ],
          "styleRef": "style.drawer.panel"
        }
      ]
    },
    "on": {
      "dismiss": {
        "emit": "dismiss",
        "payload": {
          "ref": "event"
        }
      }
    }
  },
  "styles": {},
  "slots": {
    "content": {
      "accepts": "node[]"
    }
  },
  "variants": {},
  "states": {
    "derived": {
      "open": {
        "ref": "props.open"
      }
    }
  },
  "events": {
    "dismiss": {
      "payload": "event"
    }
  },
  "status": "normalized_proposal",
  "implementation": {
    "html": {
      "elementStrategy": "aside + overlay",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "adaptador de menu; comparar CommercialMenu",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/components/navigation/CommercialMenu.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.modal.base — Modal base

<!-- record: /components/cmp.modal.base -->
```json
{
  "id": "cmp.modal.base",
  "label": "Modal base",
  "level": "base",
  "properties": {
    "open": {
      "type": "boolean"
    },
    "dismissible": {
      "type": "boolean"
    }
  },
  "structure": {
    "id": "node.cmp.modal.base.overlay",
    "componentRef": "cmp.overlay.base",
    "props": {
      "open": {
        "ref": "props.open"
      },
      "dismissible": {
        "ref": "props.dismissible"
      }
    },
    "slots": {
      "panel": [
        {
          "id": "node.cmp.modal.base.panel",
          "primitiveRef": "prim.container",
          "children": [
            {
              "id": "node.cmp.modal.base.slot_content",
              "primitiveRef": "prim.slot",
              "props": {
                "name": "content"
              }
            }
          ],
          "styleRef": "style.modal.panel"
        }
      ]
    },
    "on": {
      "dismiss": {
        "emit": "dismiss",
        "payload": {
          "ref": "event"
        }
      }
    }
  },
  "styles": {},
  "slots": {
    "content": {
      "accepts": "node[]"
    }
  },
  "variants": {},
  "states": {
    "derived": {
      "open": {
        "ref": "props.open"
      }
    }
  },
  "events": {
    "dismiss": {
      "payload": "event"
    }
  },
  "status": "normalized_proposal",
  "implementation": {
    "html": {
      "elementStrategy": "dialog ou overlay acessível",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract",
      "mappingPointer": "/technologies/tech.html_css_js/componentMappings/cmp.modal.base"
    },
    "next": {
      "strategy": "Dialog React compartilhado; Radix candidato, não instalado",
      "observedPaths": [],
      "status": "proposed_adapter",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components.",
      "mappingPointer": "/technologies/tech.nextjs_node_mongodb/componentMappings/cmp.modal.base"
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase",
      "mappingPointer": "/technologies/tech.flutter_firebase/componentMappings/cmp.modal.base"
    }
  }
}
```

### 09.02 Componentes compostos

#### cmp.account.summary — Identificação da conta

<!-- record: /components/cmp.account.summary -->
```json
{
  "id": "cmp.account.summary",
  "label": "Identificação da conta",
  "level": "composite",
  "properties": {
    "account": {
      "type": "object"
    },
    "area": {
      "type": "string"
    }
  },
  "structure": {
    "id": "node.cmp.account.summary.root",
    "primitiveRef": "prim.container",
    "children": [
      {
        "id": "node.cmp.account.summary.initials",
        "primitiveRef": "prim.text",
        "props": {
          "text": {
            "ref": "props.account.initials"
          }
        }
      },
      {
        "id": "node.cmp.account.summary.name",
        "primitiveRef": "prim.text",
        "props": {
          "text": {
            "ref": "props.account.name"
          }
        }
      },
      {
        "id": "node.cmp.account.summary.area",
        "primitiveRef": "prim.text",
        "props": {
          "text": {
            "ref": "props.area"
          }
        }
      }
    ],
    "styleRef": "style.layout.column"
  },
  "styles": {},
  "slots": {},
  "variants": {},
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "implementation": {
    "html": {
      "elementStrategy": "div + texto",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "bloco reutilizável de conta; comparar CommercialMenu",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/components/navigation/CommercialMenu.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.menu.items — Lista de navegação

<!-- record: /components/cmp.menu.items -->
```json
{
  "id": "cmp.menu.items",
  "label": "Lista de navegação",
  "level": "composite",
  "properties": {
    "items": {
      "type": "array"
    }
  },
  "structure": {
    "id": "node.cmp.menu.items.items",
    "primitiveRef": "prim.repeat",
    "props": {
      "items": {
        "ref": "props.items"
      },
      "keyField": "id"
    },
    "children": [
      {
        "id": "node.cmp.menu.items.item",
        "componentRef": "cmp.button.action",
        "props": {
          "label": {
            "ref": "item.label"
          },
          "previewOnly": {
            "ref": "item.previewOnly"
          }
        },
        "on": {
          "activate": {
            "emit": "select",
            "payload": {
              "ref": "item"
            }
          }
        }
      }
    ]
  },
  "styles": {},
  "slots": {},
  "variants": {},
  "states": {},
  "events": {
    "select": {
      "payload": "menu_item"
    }
  },
  "status": "normalized_proposal",
  "implementation": {
    "html": {
      "elementStrategy": "nav/ul + links",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "Next Link e segmentos autorizados",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/components/navigation/CommercialMenu.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.menu.navigation — Menu compartilhado

<!-- record: /components/cmp.menu.navigation -->
```json
{
  "id": "cmp.menu.navigation",
  "label": "Menu compartilhado",
  "level": "composite",
  "properties": {
    "open": {
      "type": "boolean"
    },
    "area": {
      "type": "string"
    },
    "account": {
      "type": "object"
    },
    "items": {
      "type": "array"
    },
    "settings": {
      "type": "array"
    },
    "footer": {
      "type": "array"
    }
  },
  "structure": {
    "id": "node.cmp.menu.navigation.drawer",
    "componentRef": "cmp.drawer.base",
    "props": {
      "open": {
        "ref": "props.open"
      },
      "dismissible": true
    },
    "slots": {
      "content": [
        {
          "id": "node.cmp.menu.navigation.content",
          "primitiveRef": "prim.container",
          "children": [
            {
              "id": "node.cmp.menu.navigation.account",
              "componentRef": "cmp.account.summary",
              "props": {
                "account": {
                  "ref": "props.account"
                },
                "area": {
                  "ref": "props.area"
                }
              }
            },
            {
              "id": "node.cmp.menu.navigation.navigation",
              "componentRef": "cmp.menu.items",
              "props": {
                "items": {
                  "ref": "props.items"
                }
              },
              "on": {
                "select": {
                  "emit": "select",
                  "payload": {
                    "ref": "event"
                  }
                }
              }
            },
            {
              "id": "node.cmp.menu.navigation.settings",
              "componentRef": "cmp.menu.items",
              "props": {
                "items": {
                  "ref": "props.settings"
                }
              },
              "on": {
                "select": {
                  "emit": "select",
                  "payload": {
                    "ref": "event"
                  }
                }
              }
            },
            {
              "id": "node.cmp.menu.navigation.footer",
              "componentRef": "cmp.menu.items",
              "props": {
                "items": {
                  "ref": "props.footer"
                }
              },
              "on": {
                "select": {
                  "emit": "select",
                  "payload": {
                    "ref": "event"
                  }
                }
              }
            }
          ],
          "styleRefs": [
            "style.layout.column",
            "style.menu",
            "style.menu.content"
          ]
        }
      ]
    },
    "on": {
      "dismiss": {
        "emit": "dismiss",
        "payload": {
          "ref": "event"
        }
      }
    }
  },
  "styles": {},
  "slots": {},
  "variants": {},
  "states": {
    "derived": {
      "open": {
        "ref": "props.open"
      },
      "closed": {
        "op": "not",
        "args": [
          {
            "ref": "props.open"
          }
        ]
      }
    }
  },
  "events": {
    "dismiss": {
      "payload": "event"
    },
    "select": {
      "payload": "menu_item"
    }
  },
  "status": "normalized_proposal",
  "sourceId": "menu_drawer",
  "implementation": {
    "html": {
      "elementStrategy": "nav/aside",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "CommercialMenu",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/components/navigation/CommercialMenu.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.brand.identity — Marca, símbolo e área

<!-- record: /components/cmp.brand.identity -->
```json
{
  "id": "cmp.brand.identity",
  "label": "Marca, símbolo e área",
  "level": "composite",
  "properties": {
    "name": {
      "type": "string"
    },
    "emphasis": {
      "type": "string"
    },
    "symbol": {
      "type": "string"
    },
    "area": {
      "type": "string"
    }
  },
  "structure": {
    "id": "node.cmp.brand.identity.root",
    "primitiveRef": "prim.container",
    "children": [
      {
        "id": "node.cmp.brand.identity.symbol",
        "primitiveRef": "prim.image",
        "props": {
          "assetRef": {
            "ref": "props.symbol"
          },
          "alt": {
            "ref": "props.name"
          }
        }
      },
      {
        "id": "node.cmp.brand.identity.names",
        "primitiveRef": "prim.container",
        "children": [
          {
            "id": "node.cmp.brand.identity.name",
            "primitiveRef": "prim.text",
            "props": {
              "text": {
                "ref": "props.name"
              }
            }
          },
          {
            "id": "node.cmp.brand.identity.plus",
            "primitiveRef": "prim.text",
            "props": {
              "text": {
                "ref": "props.emphasis"
              }
            },
            "styleRef": "style.brandPlus"
          },
          {
            "id": "node.cmp.brand.identity.area",
            "primitiveRef": "prim.text",
            "props": {
              "text": {
                "ref": "props.area"
              }
            }
          }
        ],
        "styleRef": "style.layout.column"
      }
    ],
    "styleRef": "style.layout.row"
  },
  "styles": {
    "styleRef": "style.brand"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "sourceId": "brand",
  "implementation": {
    "html": {
      "elementStrategy": "img/texto",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "Brand",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/components/Headers/Brand.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.header.shared — Cabeçalho compartilhado

<!-- record: /components/cmp.header.shared -->
```json
{
  "id": "cmp.header.shared",
  "label": "Cabeçalho compartilhado",
  "level": "composite",
  "properties": {
    "area": {
      "type": "string"
    }
  },
  "structure": {
    "id": "node.cmp.header.shared.root",
    "primitiveRef": "prim.container",
    "children": [
      {
        "id": "node.cmp.header.shared.open_menu",
        "componentRef": "cmp.button.action",
        "props": {
          "label": "Menu",
          "icon": "menu"
        },
        "on": {
          "activate": {
            "emit": "openMenu",
            "payload": {
              "ref": "event"
            }
          }
        }
      },
      {
        "id": "node.cmp.header.shared.identity",
        "componentRef": "cmp.brand.identity",
        "props": {
          "name": "AdvogadoJá",
          "emphasis": "Plus",
          "symbol": "asset.brand_symbol",
          "area": {
            "ref": "props.area"
          }
        }
      },
      {
        "id": "node.cmp.header.shared.notifications",
        "componentRef": "cmp.button.action",
        "props": {
          "label": "Notificações",
          "icon": "asset.notifications",
          "previewOnly": true
        }
      }
    ],
    "styleRef": "style.layout.row"
  },
  "styles": {
    "styleRef": "style.header"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {
    "openMenu": {
      "payload": "event"
    }
  },
  "status": "normalized_proposal",
  "sourceId": "header",
  "implementation": {
    "html": {
      "elementStrategy": "header",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "CommercialHeader",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/components/Headers/CommercialHeader.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.header.title — Faixa de título

<!-- record: /components/cmp.header.title -->
```json
{
  "id": "cmp.header.title",
  "label": "Faixa de título",
  "level": "composite",
  "properties": {
    "title": {
      "type": "string"
    }
  },
  "structure": {
    "id": "node.cmp.header.title.title",
    "primitiveRef": "prim.text",
    "props": {
      "text": {
        "ref": "props.title"
      }
    }
  },
  "styles": {
    "styleRef": "style.title"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "sourceId": "title_header",
  "implementation": {
    "html": {
      "elementStrategy": "heading",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "Título por contexto do shell",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/components/layouts/CommercialShell.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.record.card — Cartão de registro

<!-- record: /components/cmp.record.card -->
```json
{
  "id": "cmp.record.card",
  "label": "Cartão de registro",
  "level": "composite",
  "properties": {
    "record": {
      "type": "object"
    },
    "selected": {
      "type": "boolean?",
      "default": false
    }
  },
  "structure": {
    "id": "node.cmp.record.card.card",
    "componentRef": "cmp.card.base",
    "props": {},
    "slots": {
      "content": [
        {
          "id": "node.cmp.record.card.title",
          "componentRef": "cmp.text.heading",
          "props": {
            "text": {
              "ref": "props.record.title"
            },
            "level": 2
          }
        },
        {
          "id": "node.cmp.record.card.detail",
          "componentRef": "cmp.text.body",
          "props": {
            "text": {
              "ref": "props.record.detail"
            }
          }
        },
        {
          "id": "node.cmp.record.card.status",
          "componentRef": "cmp.text.body",
          "props": {
            "text": {
              "ref": "props.record.status"
            }
          }
        },
        {
          "id": "node.cmp.record.card.open",
          "componentRef": "cmp.button.action",
          "props": {
            "label": "Ver detalhes"
          },
          "on": {
            "activate": {
              "emit": "open",
              "payload": {
                "ref": "props.record"
              }
            }
          }
        }
      ]
    },
    "conditionalStyles": [
      {
        "when": {
          "ref": "props.selected"
        },
        "styleRef": "style.card.selected"
      }
    ]
  },
  "styles": {},
  "slots": {},
  "variants": {},
  "states": {
    "derived": {
      "selected": {
        "ref": "props.selected"
      }
    }
  },
  "events": {
    "open": {
      "payload": "record"
    }
  },
  "status": "normalized_proposal",
  "implementation": {
    "html": {
      "elementStrategy": "article/card",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "Card; comparar RequestList",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/components/RequestList.tsx",
        "aplicacoes/nextjs/frontend/src/app/styles/forms.ts"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.list.records — Lista de cartões

<!-- record: /components/cmp.list.records -->
```json
{
  "id": "cmp.list.records",
  "label": "Lista de cartões",
  "level": "composite",
  "properties": {
    "items": {
      "type": "array"
    },
    "empty": {
      "type": "string"
    }
  },
  "structure": {
    "id": "node.cmp.list.records.root",
    "primitiveRef": "prim.container",
    "children": [
      {
        "id": "node.cmp.list.records.empty",
        "primitiveRef": "prim.conditional",
        "props": {
          "when": {
            "op": "empty",
            "args": [
              {
                "ref": "props.items"
              }
            ]
          }
        },
        "children": [
          {
            "id": "node.cmp.list.records.message",
            "primitiveRef": "prim.text",
            "props": {
              "text": {
                "ref": "props.empty"
              }
            }
          }
        ]
      },
      {
        "id": "node.cmp.list.records.records",
        "primitiveRef": "prim.repeat",
        "props": {
          "items": {
            "ref": "props.items"
          },
          "keyField": "id"
        },
        "children": [
          {
            "id": "node.cmp.list.records.record",
            "componentRef": "cmp.record.card",
            "props": {
              "record": {
                "ref": "item"
              }
            },
            "on": {
              "open": {
                "emit": "open",
                "payload": {
                  "ref": "event"
                }
              }
            }
          }
        ]
      }
    ],
    "styleRef": "style.layout.column"
  },
  "styles": {
    "styleRef": "style.stack"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {
    "open": {
      "payload": "record"
    }
  },
  "status": "normalized_proposal",
  "sourceId": "list",
  "implementation": {
    "html": {
      "elementStrategy": "ul/div com repetição",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "RequestList e renderização com key",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/components/RequestList.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

### 09.03 Componentes de domínio

#### cmp.choices.areas — Seleção de áreas

<!-- record: /components/cmp.choices.areas -->
```json
{
  "id": "cmp.choices.areas",
  "label": "Seleção de áreas",
  "level": "domain",
  "properties": {
    "label": {
      "type": "string"
    },
    "options": {
      "type": "array"
    },
    "value": {
      "type": "array"
    }
  },
  "structure": {
    "id": "node.cmp.choices.areas.root",
    "primitiveRef": "prim.container",
    "children": [
      {
        "id": "node.cmp.choices.areas.label",
        "primitiveRef": "prim.text",
        "props": {
          "text": {
            "ref": "props.label"
          }
        }
      },
      {
        "id": "node.cmp.choices.areas.control",
        "primitiveRef": "prim.input",
        "props": {
          "type": "checkboxGroup",
          "options": {
            "ref": "props.options"
          },
          "value": {
            "ref": "props.value"
          }
        },
        "on": {
          "change": {
            "emit": "change",
            "payload": {
              "ref": "event.value"
            }
          }
        }
      }
    ],
    "styleRef": "style.layout.column"
  },
  "styles": {
    "styleRef": "style.stack"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {
    "change": {
      "payload": "value"
    }
  },
  "status": "normalized_proposal",
  "sourceId": "area_filter",
  "implementation": {
    "html": {
      "elementStrategy": "fieldset e checkbox",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "seleção controlada da Home",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/cliente/main.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.professional.card — Cartão de profissional

<!-- record: /components/cmp.professional.card -->
```json
{
  "id": "cmp.professional.card",
  "label": "Cartão de profissional",
  "level": "domain",
  "properties": {
    "record": {
      "type": "object"
    },
    "selected": {
      "type": "boolean?",
      "default": false
    }
  },
  "structure": {
    "id": "node.cmp.professional.card.card",
    "componentRef": "cmp.card.base",
    "props": {},
    "slots": {
      "content": [
        {
          "id": "node.cmp.professional.card.initials",
          "primitiveRef": "prim.text",
          "props": {
            "text": {
              "ref": "props.record.initials"
            }
          }
        },
        {
          "id": "node.cmp.professional.card.title",
          "componentRef": "cmp.text.heading",
          "props": {
            "text": {
              "ref": "props.record.title"
            },
            "level": 2
          }
        },
        {
          "id": "node.cmp.professional.card.detail",
          "componentRef": "cmp.text.body",
          "props": {
            "text": {
              "ref": "props.record.detail"
            }
          }
        },
        {
          "id": "node.cmp.professional.card.status",
          "componentRef": "cmp.text.body",
          "props": {
            "text": {
              "ref": "props.record.status"
            }
          }
        },
        {
          "id": "node.cmp.professional.card.open",
          "componentRef": "cmp.button.action",
          "props": {
            "label": "Ver detalhes"
          },
          "on": {
            "activate": {
              "emit": "open",
              "payload": {
                "ref": "props.record"
              }
            }
          }
        }
      ]
    },
    "conditionalStyles": [
      {
        "when": {
          "ref": "props.selected"
        },
        "styleRef": "style.card.selected"
      }
    ]
  },
  "styles": {},
  "slots": {},
  "variants": {},
  "states": {
    "derived": {
      "selected": {
        "ref": "props.selected"
      }
    }
  },
  "events": {
    "open": {
      "payload": "record"
    }
  },
  "status": "normalized_proposal",
  "implementation": {
    "html": {
      "elementStrategy": "article",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "extrair cartão local da Home se equivalência confirmada",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/cliente/main.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.list.professionals — Lista de profissionais

<!-- record: /components/cmp.list.professionals -->
```json
{
  "id": "cmp.list.professionals",
  "label": "Lista de profissionais",
  "level": "domain",
  "properties": {
    "items": {
      "type": "array"
    },
    "empty": {
      "type": "string"
    },
    "selectedId": {
      "type": "string?"
    }
  },
  "structure": {
    "id": "node.cmp.list.professionals.root",
    "primitiveRef": "prim.container",
    "children": [
      {
        "id": "node.cmp.list.professionals.empty",
        "primitiveRef": "prim.conditional",
        "props": {
          "when": {
            "op": "empty",
            "args": [
              {
                "ref": "props.items"
              }
            ]
          }
        },
        "children": [
          {
            "id": "node.cmp.list.professionals.message",
            "primitiveRef": "prim.text",
            "props": {
              "text": {
                "ref": "props.empty"
              }
            }
          }
        ]
      },
      {
        "id": "node.cmp.list.professionals.records",
        "primitiveRef": "prim.repeat",
        "props": {
          "items": {
            "ref": "props.items"
          },
          "keyField": "id"
        },
        "children": [
          {
            "id": "node.cmp.list.professionals.record",
            "componentRef": "cmp.professional.card",
            "props": {
              "record": {
                "ref": "item"
              },
              "selected": {
                "op": "eq",
                "args": [
                  {
                    "ref": "item.id"
                  },
                  {
                    "ref": "props.selectedId"
                  }
                ]
              }
            },
            "on": {
              "open": {
                "emit": "open",
                "payload": {
                  "ref": "event"
                }
              }
            }
          }
        ]
      }
    ],
    "styleRef": "style.layout.column"
  },
  "styles": {
    "styleRef": "style.stack"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {
    "open": {
      "payload": "record"
    }
  },
  "status": "normalized_proposal",
  "sourceId": "professional_list",
  "implementation": {
    "html": {
      "elementStrategy": "lista + repetição",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "lista da Home com key estável",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/cliente/main.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.results.heading — Título e contagem de resultados

<!-- record: /components/cmp.results.heading -->
```json
{
  "id": "cmp.results.heading",
  "label": "Título e contagem de resultados",
  "level": "domain",
  "properties": {
    "title": {
      "type": "string"
    },
    "description": {
      "type": "string"
    },
    "items": {
      "type": "array"
    }
  },
  "structure": {
    "id": "node.cmp.results.heading.root",
    "primitiveRef": "prim.container",
    "children": [
      {
        "id": "node.cmp.results.heading.title",
        "componentRef": "cmp.text.heading",
        "props": {
          "text": {
            "ref": "props.title"
          },
          "level": 2
        }
      },
      {
        "id": "node.cmp.results.heading.count",
        "primitiveRef": "prim.text",
        "props": {
          "text": {
            "op": "length",
            "args": [
              {
                "ref": "props.items"
              }
            ]
          }
        }
      },
      {
        "id": "node.cmp.results.heading.description",
        "componentRef": "cmp.text.body",
        "props": {
          "text": {
            "ref": "props.description"
          }
        }
      }
    ],
    "styleRef": "style.layout.column"
  },
  "styles": {
    "styleRef": "style.stack"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "sourceId": "results_heading",
  "implementation": {
    "html": {
      "elementStrategy": "heading + contador",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "composição local da Home",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/cliente/main.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.filters.summary — Resumo dos filtros

<!-- record: /components/cmp.filters.summary -->
```json
{
  "id": "cmp.filters.summary",
  "label": "Resumo dos filtros",
  "level": "domain",
  "properties": {
    "filters": {
      "type": "object"
    }
  },
  "structure": {
    "id": "node.cmp.filters.summary.root",
    "primitiveRef": "prim.container",
    "children": [
      {
        "id": "node.cmp.filters.summary.type",
        "primitiveRef": "prim.text",
        "props": {
          "text": {
            "ref": "props.filters.serviceType"
          }
        }
      },
      {
        "id": "node.cmp.filters.summary.radius",
        "primitiveRef": "prim.text",
        "props": {
          "text": {
            "op": "format",
            "template": "{0} km",
            "args": [
              {
                "ref": "props.filters.radius"
              }
            ]
          }
        }
      },
      {
        "id": "node.cmp.filters.summary.areas",
        "primitiveRef": "prim.text",
        "props": {
          "text": {
            "op": "join",
            "args": [
              {
                "ref": "props.filters.areas"
              },
              ", "
            ]
          }
        }
      },
      {
        "id": "node.cmp.filters.summary.online",
        "primitiveRef": "prim.conditional",
        "props": {
          "when": {
            "ref": "props.filters.online"
          }
        },
        "children": [
          {
            "id": "node.cmp.filters.summary.label",
            "primitiveRef": "prim.text",
            "props": {
              "text": "Somente online"
            }
          }
        ]
      }
    ],
    "styleRef": "style.layout.row"
  },
  "styles": {
    "styleRef": "style.row"
  },
  "slots": {},
  "variants": {},
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "sourceId": "applied_filters",
  "implementation": {
    "html": {
      "elementStrategy": "div + texto",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "resumo de filtros da Home",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/cliente/main.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.results.sort — Resumo de ordenação

<!-- record: /components/cmp.results.sort -->
```json
{
  "id": "cmp.results.sort",
  "label": "Resumo de ordenação",
  "level": "domain",
  "properties": {
    "title": {
      "type": "string"
    },
    "items": {
      "type": "array"
    }
  },
  "structure": {
    "id": "node.cmp.results.sort.card",
    "componentRef": "cmp.card.base",
    "props": {},
    "slots": {
      "content": [
        {
          "id": "node.cmp.results.sort.title",
          "primitiveRef": "prim.text",
          "props": {
            "text": {
              "ref": "props.title"
            }
          }
        }
      ]
    }
  },
  "styles": {},
  "slots": {},
  "variants": {},
  "states": {},
  "events": {},
  "status": "normalized_proposal",
  "sourceId": "sort_summary",
  "implementation": {
    "html": {
      "elementStrategy": "texto de ordenação",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract"
    },
    "next": {
      "strategy": "lista ordenada da Home",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/cliente/main.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components."
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase"
    }
  }
}
```

#### cmp.map.location — Mapa da busca

<!-- record: /components/cmp.map.location -->
```json
{
  "id": "cmp.map.location",
  "label": "Mapa da busca",
  "level": "domain",
  "properties": {
    "professionals": {
      "type": "array"
    },
    "radiusKm": {
      "type": "number"
    },
    "selectedId": {
      "type": "string?"
    }
  },
  "structure": {
    "id": "node.cmp.map.location.map",
    "primitiveRef": "prim.map_surface",
    "props": {
      "resourceRef": "resource.map.location",
      "items": {
        "ref": "props.professionals"
      },
      "radiusKm": {
        "ref": "props.radiusKm"
      },
      "selectedId": {
        "ref": "props.selectedId"
      }
    },
    "on": {
      "select": {
        "emit": "select",
        "payload": {
          "ref": "event"
        }
      }
    }
  },
  "styles": {
    "styleRef": "style.map"
  },
  "slots": {},
  "variants": {},
  "states": {
    "derived": {
      "with_results": {
        "op": "not",
        "args": [
          {
            "op": "empty",
            "args": [
              {
                "ref": "props.professionals"
              }
            ]
          }
        ]
      },
      "no_results": {
        "op": "empty",
        "args": [
          {
            "ref": "props.professionals"
          }
        ]
      }
    }
  },
  "events": {
    "select": {
      "payload": "record"
    }
  },
  "status": "normalized_proposal",
  "sourceId": "location_map",
  "implementation": {
    "html": {
      "elementStrategy": "adapter Leaflet",
      "source": "structure + properties + slots + styles + events",
      "technology": "tech.html_css_js",
      "status": "rendering_contract",
      "mappingPointer": "/technologies/tech.html_css_js/componentMappings/cmp.map.location"
    },
    "next": {
      "strategy": "LocationMap; Leaflet 1.9.4 carregado por CDN no snapshot",
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/components/LocationMap.tsx"
      ],
      "status": "correspondence_candidate",
      "technology": "tech.nextjs_node_mongodb",
      "contract": "Reutilizar propriedades, variantes e eventos do ID; comparar geometria, estado e acessibilidade. Estilo compartilhado em Styled Components.",
      "mappingPointer": "/technologies/tech.nextjs_node_mongodb/componentMappings/cmp.map.location"
    },
    "flutter": {
      "strategy": "Compor a árvore com a tabela de primitivas Flutter; respeitar propriedades, slots e eventos.",
      "status": "suspended_reference_only",
      "technology": "tech.flutter_firebase",
      "mappingPointer": "/technologies/tech.flutter_firebase/componentMappings/cmp.map.location"
    }
  }
}
```

### 09.04 Matriz de reutilização de componentes

Matriz derivada da composição. `uses` lista dependências diretas e `screens` inclui o layout e dependências transitivas. Recalcular a cada mudança. Lista vazia indica ausência de instância nas nove telas.

<!-- record: /components/reuseMatrix -->
```json
{
  "cmp.text.heading": {
    "uses": [],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.text.body": {
    "uses": [],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.container.section": {
    "uses": [],
    "screens": [
      "screen.client_home"
    ]
  },
  "cmp.container.row": {
    "uses": [],
    "screens": [
      "screen.client_home"
    ]
  },
  "cmp.card.base": {
    "uses": [],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_location",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.button.action": {
    "uses": [],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_location",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.field.base": {
    "uses": [],
    "screens": [
      "screen.client_home",
      "screen.client_profile",
      "screen.client_settings",
      "screen.professional_profile"
    ]
  },
  "cmp.choices.single": {
    "uses": [],
    "screens": [
      "screen.client_home",
      "screen.client_requests",
      "screen.plans"
    ]
  },
  "cmp.overlay.base": {
    "uses": [],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_location",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.drawer.base": {
    "uses": [
      "cmp.overlay.base"
    ],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_location",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.modal.base": {
    "uses": [
      "cmp.overlay.base"
    ],
    "screens": []
  },
  "cmp.account.summary": {
    "uses": [],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_location",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.menu.items": {
    "uses": [
      "cmp.button.action"
    ],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_location",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.menu.navigation": {
    "uses": [
      "cmp.account.summary",
      "cmp.drawer.base",
      "cmp.menu.items"
    ],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_location",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.brand.identity": {
    "uses": [],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_location",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.header.shared": {
    "uses": [
      "cmp.brand.identity",
      "cmp.button.action"
    ],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_location",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.header.title": {
    "uses": [],
    "screens": [
      "screen.client_contacts",
      "screen.client_home",
      "screen.client_location",
      "screen.client_profile",
      "screen.client_request_detail",
      "screen.client_requests",
      "screen.client_settings",
      "screen.plans",
      "screen.professional_profile"
    ]
  },
  "cmp.record.card": {
    "uses": [
      "cmp.button.action",
      "cmp.card.base",
      "cmp.text.body",
      "cmp.text.heading"
    ],
    "screens": [
      "screen.client_requests"
    ]
  },
  "cmp.list.records": {
    "uses": [
      "cmp.record.card"
    ],
    "screens": [
      "screen.client_requests"
    ]
  },
  "cmp.choices.areas": {
    "uses": [],
    "screens": [
      "screen.client_home"
    ]
  },
  "cmp.professional.card": {
    "uses": [
      "cmp.button.action",
      "cmp.card.base",
      "cmp.text.body",
      "cmp.text.heading"
    ],
    "screens": [
      "screen.client_home"
    ]
  },
  "cmp.list.professionals": {
    "uses": [
      "cmp.professional.card"
    ],
    "screens": [
      "screen.client_home"
    ]
  },
  "cmp.results.heading": {
    "uses": [
      "cmp.text.body",
      "cmp.text.heading"
    ],
    "screens": [
      "screen.client_home"
    ]
  },
  "cmp.filters.summary": {
    "uses": [],
    "screens": [
      "screen.client_home"
    ]
  },
  "cmp.results.sort": {
    "uses": [
      "cmp.card.base"
    ],
    "screens": [
      "screen.client_home"
    ]
  },
  "cmp.map.location": {
    "uses": [],
    "screens": [
      "screen.client_home"
    ]
  }
}
```

## 10. Layouts

O layout é proprietário do Header, título, menu e demais regiões compartilhadas. A tela injeta seu conteúdo local por slot.

### 10.01 layout.client_shell

<!-- record: /layouts/layout.client_shell -->
```json
{
  "id": "layout.client_shell",
  "sourceId": "client_shell",
  "label": "Layout interno Cliente",
  "structure": {
    "rootStyleRefs": [
      "style.app",
      "style.layout.shell"
    ],
    "mainStyleRef": "style.layout.main",
    "widthProfile": {
      "ref": "screen.structure.widthProfile"
    },
    "regionOrder": [
      "header",
      "title",
      "main",
      "overlay"
    ],
    "regions": {
      "header": {
        "owner": "layout",
        "node": {
          "id": "node.layout.client_shell.header",
          "componentRef": "cmp.header.shared",
          "props": {
            "area": {
              "ref": "context.activeArea"
            }
          },
          "on": {
            "openMenu": {
              "actionRef": "act.layout.client_shell.open"
            }
          }
        }
      },
      "title": {
        "owner": "layout",
        "node": {
          "id": "node.layout.client_shell.title",
          "componentRef": "cmp.header.title",
          "props": {
            "title": {
              "ref": "screen.identity.title"
            }
          }
        }
      },
      "main": {
        "owner": "screen",
        "slot": "main"
      },
      "overlay": {
        "owner": "layout",
        "node": {
          "id": "node.layout.client_shell.menu",
          "componentRef": "cmp.menu.navigation",
          "props": {
            "open": {
              "ref": "layout.menuOpen"
            },
            "area": {
              "ref": "context.activeArea"
            },
            "account": {
              "ref": "context.account"
            },
            "items": {
              "ref": "context.navigation.items"
            },
            "settings": {
              "ref": "context.navigation.settings"
            },
            "footer": {
              "ref": "context.navigation.footer"
            }
          },
          "on": {
            "dismiss": {
              "actionRef": "act.layout.client_shell.close"
            },
            "select": {
              "actionRef": "act.layout.client_shell.navigate",
              "payload": {
                "ref": "event"
              }
            }
          }
        }
      }
    }
  },
  "states": {
    "layout.menuOpen": {
      "id": "state.layout.client_shell.menuOpen",
      "type": "boolean",
      "initial": false,
      "scope": "layout_instance"
    }
  },
  "actions": {
    "act.layout.client_shell.open": {
      "id": "act.layout.client_shell.open",
      "effects": [
        {
          "op": "set",
          "target": "layout.menuOpen",
          "value": true
        }
      ]
    },
    "act.layout.client_shell.close": {
      "id": "act.layout.client_shell.close",
      "effects": [
        {
          "op": "set",
          "target": "layout.menuOpen",
          "value": false
        }
      ]
    },
    "act.layout.client_shell.navigate": {
      "id": "act.layout.client_shell.navigate",
      "effects": [
        {
          "op": "navigate",
          "screenRef": {
            "ref": "event.screenRef"
          }
        },
        {
          "op": "set",
          "target": "layout.menuOpen",
          "value": false
        }
      ],
      "guard": {
        "op": "and",
        "args": [
          {
            "op": "exists",
            "args": [
              {
                "ref": "event.screenRef"
              }
            ]
          },
          {
            "op": "not",
            "args": [
              {
                "op": "eq",
                "args": [
                  {
                    "ref": "event.previewOnly"
                  },
                  true
                ]
              }
            ]
          }
        ]
      }
    }
  },
  "status": "pilot_client_only_shared_components_ready_for_other_areas",
  "headerVariant": "H3",
  "implementation": {
    "html": {
      "strategy": "Regiões ordenadas, menu e header compartilhados. Montar somente main da tela."
    },
    "next": {
      "observedPaths": [
        "aplicacoes/nextjs/frontend/src/app/cliente/layout.tsx",
        "aplicacoes/nextjs/frontend/src/app/components/layouts/CommercialShell.tsx",
        "aplicacoes/nextjs/frontend/src/app/components/layouts/MainContainer.tsx",
        "aplicacoes/nextjs/frontend/src/app/components/Providers.tsx"
      ],
      "strategy": "Layout da área envolve Main; Context e providers controlam sessão; comparar H3 e variantes.",
      "status": "paths_observed_equivalence_pending"
    },
    "flutter": {
      "status": "suspended_reference_only"
    }
  }
}
```

### 10.02 Variantes e regiões dos layouts

As nove telas usam H3. As outras configurações documentam o limite de reutilização. H0 representa ausência de cabeçalho. O sino permanece em prévia até haver destino autorizado.

<!-- record: /layouts/policy -->
```json
{
  "header": {
    "H0": "Abertura sem cabeçalho compartilhado",
    "H1": "Acesso e cadastro comum, sem subtítulo ou ações de sessão",
    "H2": "Onboarding com área, sem menu nem notificações",
    "H3": "Área interna com subtítulo contextual, menu e notificações conforme acesso"
  },
  "regions": {
    "header": "Compartilhado pelo layout",
    "title": "Título independente",
    "main": "Conteúdo local com rolagem e sem padding duplicado",
    "footer": "Opcional, sem reserva vazia. Ausente no piloto.",
    "overlay": "Sobreposição com foco controlado"
  },
  "menu": "Preservar fundo, ordem e marca. Áreas autorizadas recolhíveis, Configurações independente. Expandir não troca a sessão.",
  "decisionRefs": [
    "DEC-0001",
    "DEC-NAV-001",
    "DEC-NAV-003"
  ]
}
```

## 11. Telas

Cada registro mantém a estrutura e as ações locais. O bloco `requirements` aponta para 04.01 e 15.01 e descreve os testes por tela. A presença de uma operação no contrato não habilita botões de prévia. No cenário de Configurações, os canais marcados representam uma conta com preferências anteriores. Em uma conta nova, todos começam desmarcados.

| Tela | Comportamento esperado | Verificação |
|---|---|---|
| Início | Aplicar o raio imediatamente. Preservar as demais escolhas em edição até Aplicar filtro. Manter uma lista única para contagem, cartões e marcadores. | Alterar o raio com um tipo em edição. Só o raio deve mudar no filtro efetivo. Testar retorno à Home, conexão indisponível e resultado vazio. |
| Perfil profissional | Mostrar opções do profissional selecionado, exigir área, tipo e canal em comum. Descrição opcional até 500 caracteres. Bloquear envio offline ou duplicado. | Um profissional indisponível continua visível. Antes do aceite, nenhum contato privado é exibido. Testar dois envios simultâneos. |
| Minhas solicitações | Filtrar o histórico pelos seis estados da mesma solicitação. Diferenciar lista vazia de erro de consulta. | Conferir as sete opções, incluindo Todas, e abrir o detalhe pelo ID selecionado. |
| Detalhes da solicitação | Oferecer cancelamento para pendente, encerramento para aceita e avaliação opcional após encerramento. Preservar a privacidade do motivo de recusa. | Na disputa entre aceite e cancelamento, refletir a primeira transição válida confirmada. Exibir aviso e recarregar em conflito. |
| Contatos liberados | Exibir apenas canais com autorização bilateral após aceite. Abrir o aplicativo externo sem alterar o atendimento. | Testar ausência de contatos, canal sem interseção, retorno do discador e usuário sem vínculo. |
| Meu perfil | Manter CPF protegido. Exigir reautenticação para alterações sensíveis. Preservar o e-mail anterior enquanto a mudança aguarda confirmação. | Validar erros sem perder a edição e confirmar que o perfil só muda após sucesso. |
| Planos | Preservar Cliente Essencial gratuito. Separar oferta de Estudante, dados acadêmicos e benefício ativo. | Sem assinatura ativa, a Área Estudante permanece oculta. Não conceder acesso ao selecionar uma oferta. |
| Configurações | Salvar somente diferenças. Permitir múltiplos canais e períodos, contatos alternativos e aviso de saída com alterações. | Distinguir conta nova sem pré-seleção das preferências salvas. Em falha, preservar rascunho e último valor confirmado. |
| Minha localização | Oferecer GPS opcional, endereço confirmado ou manual e ajuste do ponto. Manter referência anterior se a atualização falhar. | Testar permissão negada, precisão insuficiente, atualização manual e deslocamento a partir de 500 m. |


Cada registro contém identidade, layout, composição, dados locais, estados, ações e navegação. Não existe composição paralela para o protótipo.

### 11.01 screen.client_home — Início

<!-- record: /screens/screen.client_home -->
```json
{
  "id": "screen.client_home",
  "sourceId": "client_home",
  "identity": {
    "title": "Início",
    "label": "Home Cliente",
    "moduleRef": "module.client"
  },
  "layoutRef": "layout.client_shell",
  "structure": {
    "widthProfile": "dashboard",
    "regions": {
      "main": [
        {
          "id": "node.screen.client_home.home_intro",
          "componentRef": "cmp.text.heading",
          "props": {
            "text": "Encontre profissionais perto de você"
          }
        },
        {
          "id": "node.screen.client_home.professional_filters",
          "componentRef": "cmp.card.base",
          "props": {},
          "variant": "search",
          "slots": {
            "content": [
              {
                "id": "node.screen.client_home.filter_title",
                "componentRef": "cmp.text.heading",
                "props": {
                  "text": "Filtrar profissionais",
                  "level": 2
                }
              },
              {
                "id": "node.screen.client_home.service_type",
                "componentRef": "cmp.choices.single",
                "props": {
                  "label": "Tipo de atendimento",
                  "options": [
                    "Todos",
                    "Contato prioritário",
                    "Consultoria"
                  ],
                  "value": {
                    "ref": "local.draftFilters.serviceType"
                  }
                },
                "variant": "serviceTypes",
                "on": {
                  "change": {
                    "actionRef": "act.client_home.change_serviceType",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.client_home.practice_areas",
                "componentRef": "cmp.choices.areas",
                "props": {
                  "label": "Áreas",
                  "options": [
                    "Cível",
                    "Trabalhista",
                    "Família",
                    "Criminal",
                    "Consumidor",
                    "Previdenciário",
                    "Tributário",
                    "Empresarial",
                    "Imobiliário",
                    "Bancário",
                    "Trânsito",
                    "Direito Intelectual"
                  ],
                  "value": {
                    "ref": "local.draftFilters.areas"
                  }
                },
                "on": {
                  "change": {
                    "actionRef": "act.client_home.change_areas",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.client_home.search_radius",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "Raio de busca",
                  "type": "range",
                  "min": 0,
                  "max": 4178,
                  "unit": "km",
                  "name": "radius",
                  "value": {
                    "ref": "local.draftFilters.radius"
                  },
                  "step": 1,
                  "scale": "fine_first_20_km"
                },
                "on": {
                  "change": {
                    "actionRef": "act.client_home.change_radius",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.client_home.search_radius_exact",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "Raio exato em km",
                  "type": "number",
                  "min": 0,
                  "max": 4178,
                  "unit": "km",
                  "name": "radiusExact",
                  "value": {
                    "ref": "local.draftFilters.radius"
                  },
                  "step": 1
                },
                "on": {
                  "change": {
                    "actionRef": "act.client_home.change_radius",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.client_home.online_only",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "Somente online",
                  "type": "checkbox",
                  "name": "online",
                  "value": {
                    "ref": "local.draftFilters.online"
                  }
                },
                "on": {
                  "change": {
                    "actionRef": "act.client_home.change_online",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.client_home.filter_actions",
                "componentRef": "cmp.container.row",
                "props": {},
                "slots": {
                  "content": [
                    {
                      "id": "node.screen.client_home.apply_filters",
                      "componentRef": "cmp.button.action",
                      "props": {
                        "label": "Aplicar filtro"
                      },
                      "on": {
                        "activate": {
                          "actionRef": "act.client_home.applyFilters"
                        }
                      }
                    },
                    {
                      "id": "node.screen.client_home.reset_filters",
                      "componentRef": "cmp.button.action",
                      "props": {
                        "label": "Limpar filtros"
                      },
                      "variant": "secondary",
                      "on": {
                        "activate": {
                          "actionRef": "act.client_home.resetFilters"
                        }
                      }
                    }
                  ]
                }
              }
            ]
          }
        },
        {
          "id": "node.screen.client_home.search_results",
          "componentRef": "cmp.container.section",
          "props": {},
          "slots": {
            "content": [
              {
                "id": "node.screen.client_home.results_title",
                "componentRef": "cmp.results.heading",
                "props": {
                  "title": "Profissionais próximos",
                  "description": "Mapa e lista usam sempre o mesmo recorte.",
                  "items": {
                    "ref": "local.results"
                  }
                }
              },
              {
                "id": "node.screen.client_home.results_map",
                "componentRef": "cmp.map.location",
                "props": {
                  "professionals": {
                    "ref": "local.results"
                  },
                  "radiusKm": {
                    "ref": "local.appliedFilters.radius"
                  },
                  "selectedId": {
                    "ref": "context.selectedProfessionalId"
                  }
                },
                "on": {
                  "select": {
                    "actionRef": "act.client_home.selectProfessional",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.client_home.applied_filters",
                "componentRef": "cmp.filters.summary",
                "props": {
                  "filters": {
                    "ref": "local.appliedFilters"
                  }
                }
              },
              {
                "id": "node.screen.client_home.results_order",
                "componentRef": "cmp.results.sort",
                "props": {
                  "title": "Ordenado por proximidade",
                  "items": {
                    "ref": "local.results"
                  }
                }
              },
              {
                "id": "node.screen.client_home.professional_cards",
                "componentRef": "cmp.list.professionals",
                "props": {
                  "empty": "Nenhum profissional encontrado. Experimente ampliar o raio.",
                  "items": {
                    "ref": "local.results"
                  },
                  "selectedId": {
                    "ref": "context.selectedProfessionalId"
                  }
                },
                "on": {
                  "open": {
                    "actionRef": "act.client_home.openProfessional",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              }
            ]
          }
        }
      ]
    }
  },
  "data": {
    "local": {
      "draftFilters": {
        "id": "state.client_home.draftFilters",
        "scope": "screen_instance",
        "initial": {
          "serviceType": "Todos",
          "radius": 10,
          "online": false,
          "areas": []
        }
      },
      "appliedFilters": {
        "id": "state.client_home.appliedFilters",
        "scope": "screen_instance",
        "initial": {
          "op": "copy",
          "args": [
            {
              "ref": "local.draftFilters"
            }
          ]
        }
      },
      "results": {
        "id": "state.client_home.results",
        "scope": "derived",
        "derived": {
          "op": "sortBy",
          "items": {
            "op": "filter",
            "items": {
              "ref": "data.professionals"
            },
            "where": {
              "op": "and",
              "args": [
                {
                  "op": "lte",
                  "args": [
                    {
                      "ref": "item.distanceKm"
                    },
                    {
                      "ref": "local.appliedFilters.radius"
                    }
                  ]
                },
                {
                  "op": "or",
                  "args": [
                    {
                      "op": "not",
                      "args": [
                        {
                          "ref": "local.appliedFilters.online"
                        }
                      ]
                    },
                    {
                      "op": "eq",
                      "args": [
                        {
                          "ref": "item.status"
                        },
                        "Online"
                      ]
                    }
                  ]
                },
                {
                  "op": "or",
                  "args": [
                    {
                      "op": "empty",
                      "args": [
                        {
                          "ref": "local.appliedFilters.areas"
                        }
                      ]
                    },
                    {
                      "op": "intersects",
                      "args": [
                        {
                          "ref": "local.appliedFilters.areas"
                        },
                        {
                          "ref": "item.areas"
                        }
                      ]
                    }
                  ]
                },
                {
                  "op": "or",
                  "args": [
                    {
                      "op": "eq",
                      "args": [
                        {
                          "ref": "local.appliedFilters.serviceType"
                        },
                        "Todos"
                      ]
                    },
                    {
                      "op": "in",
                      "args": [
                        {
                          "ref": "local.appliedFilters.serviceType"
                        },
                        {
                          "ref": "item.types"
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          },
          "key": "distanceKm",
          "direction": "asc"
        },
        "status": "specified_fixture_filters"
      }
    },
    "persistence": "session_required_for_applied_filters_preview_instance_only"
  },
  "states": {
    "state.client_home.initial": {
      "id": "state.client_home.initial",
      "label": "Inicial · 10 km",
      "overrides": {
        "local.draftFilters": {
          "radius": 10
        },
        "local.appliedFilters": {
          "radius": 10
        }
      },
      "scope": "preview_scenario",
      "merge": "object_patch"
    },
    "state.client_home.expanded_radius": {
      "id": "state.client_home.expanded_radius",
      "label": "Raio ampliado · 13 km",
      "overrides": {
        "local.draftFilters": {
          "radius": 13
        },
        "local.appliedFilters": {
          "radius": 13
        }
      },
      "scope": "preview_scenario",
      "merge": "object_patch"
    },
    "state.client_home.online_only": {
      "id": "state.client_home.online_only",
      "label": "Somente online",
      "overrides": {
        "local.draftFilters": {
          "radius": 10,
          "online": true
        },
        "local.appliedFilters": {
          "radius": 10,
          "online": true
        }
      },
      "scope": "preview_scenario",
      "merge": "object_patch"
    },
    "state.client_home.no_results": {
      "id": "state.client_home.no_results",
      "label": "Sem resultados · 0 km",
      "overrides": {
        "local.draftFilters": {
          "radius": 0
        },
        "local.appliedFilters": {
          "radius": 0
        }
      },
      "scope": "preview_scenario",
      "merge": "object_patch"
    },
    "state.client_home.combined": {
      "id": "state.client_home.combined",
      "label": "Duas áreas e Consultoria",
      "overrides": {
        "local.draftFilters": {
          "areas": [
            "Cível",
            "Criminal"
          ],
          "serviceType": "Consultoria"
        },
        "local.appliedFilters": {
          "areas": [
            "Cível",
            "Criminal"
          ],
          "serviceType": "Consultoria"
        }
      },
      "scope": "preview_scenario",
      "merge": "object_patch"
    }
  },
  "actions": {
    "act.client_home.change_serviceType": {
      "id": "act.client_home.change_serviceType",
      "effects": [
        {
          "op": "set",
          "target": "local.draftFilters.serviceType",
          "value": {
            "ref": "event"
          }
        }
      ],
      "status": "proposed_binding"
    },
    "act.client_home.change_areas": {
      "id": "act.client_home.change_areas",
      "effects": [
        {
          "op": "set",
          "target": "local.draftFilters.areas",
          "value": {
            "ref": "event"
          }
        }
      ],
      "status": "proposed_binding"
    },
    "act.client_home.change_radius": {
      "id": "act.client_home.change_radius",
      "effects": [
        {
          "op": "set",
          "target": "local.draftFilters.radius",
          "value": {
            "ref": "event"
          }
        },
        {
          "op": "set",
          "target": "local.appliedFilters.radius",
          "value": {
            "ref": "event"
          }
        },
        {
          "op": "set",
          "target": "context.selectedProfessionalId",
          "value": null
        }
      ],
      "status": "specified_preview",
      "guard": {
        "op": "integerBetween",
        "args": [
          {
            "ref": "event"
          },
          0,
          4178
        ]
      },
      "onGuardFailure": {
        "op": "diagnostic",
        "code": "RADIUS_OUT_OF_RANGE"
      }
    },
    "act.client_home.change_online": {
      "id": "act.client_home.change_online",
      "effects": [
        {
          "op": "set",
          "target": "local.draftFilters.online",
          "value": {
            "ref": "event"
          }
        }
      ],
      "status": "proposed_binding"
    },
    "act.client_home.applyFilters": {
      "id": "act.client_home.applyFilters",
      "effects": [
        {
          "op": "set",
          "target": "local.appliedFilters",
          "value": {
            "op": "copy",
            "args": [
              {
                "ref": "local.draftFilters"
              }
            ]
          }
        },
        {
          "op": "set",
          "target": "context.selectedProfessionalId",
          "value": null
        }
      ],
      "status": "proposed_preview_only"
    },
    "act.client_home.resetFilters": {
      "id": "act.client_home.resetFilters",
      "effects": [
        {
          "op": "reset",
          "targets": [
            "local.draftFilters",
            "local.appliedFilters"
          ]
        },
        {
          "op": "set",
          "target": "context.selectedProfessionalId",
          "value": null
        }
      ],
      "status": "proposed_preview_only"
    },
    "act.client_home.selectProfessional": {
      "id": "act.client_home.selectProfessional",
      "effects": [
        {
          "op": "set",
          "target": "context.selectedProfessionalId",
          "value": {
            "ref": "event.id"
          }
        }
      ]
    },
    "act.client_home.openProfessional": {
      "id": "act.client_home.openProfessional",
      "effects": [
        {
          "op": "set",
          "target": "context.selectedProfessionalId",
          "value": {
            "ref": "event.id"
          }
        },
        {
          "op": "navigate",
          "screenRef": {
            "ref": "event.screenRef"
          }
        }
      ]
    }
  },
  "navigation": {
    "exits": [
      {
        "actionRef": "act.client_home.openProfessional",
        "screenRef": "screen.professional_profile"
      }
    ],
    "menu": "layout_owned"
  },
  "requirements": {
    "decisionRefs": [
      "DEC-BUS-001",
      "DEC-BUS-002",
      "DEC-BUS-003",
      "DEC-BUS-004",
      "DEC-BUS-005",
      "DEC-BUS-006",
      "DEC-BUS-007",
      "DEC-VIS-J03-001"
    ],
    "operationRefs": [
      "operation.search"
    ],
    "expected": "Aplicar o raio imediatamente. Preservar as demais escolhas em edição até Aplicar filtro. Manter uma lista única para contagem, cartões e marcadores.",
    "acceptance": "Alterar o raio com um tipo em edição. Só o raio deve mudar no filtro efetivo. Testar retorno à Home, conexão indisponível e resultado vazio.",
    "status": "specified_not_homologated",
    "radiusScale": "Maior precisão nos primeiros 20 km. A curva da barra requer validação. O campo exato cobre todos os inteiros do intervalo."
  },
  "implementation": {
    "html": {
      "entry": "prototipo/index.html",
      "mount": "Resolver tela pelo ID e montar layout + slots + nós locais pelo contrato; prévia por fixtures.",
      "status": "rendering_contract"
    },
    "next": {
      "route": "/cliente",
      "page": "aplicacoes/nextjs/frontend/src/app/cliente/page.tsx",
      "main": "aplicacoes/nextjs/frontend/src/app/cliente/main.tsx",
      "clientDirectiveObserved": true,
      "layoutPolicy": "Usar shell correspondente e providers; ler layout da área antes de compor.",
      "loadingPolicy": "Usar o padrão compartilhado de Loading/RemoteStatus quando necessário; preservar erro, vazio e nova tentativa.",
      "dataPolicy": "Operações autorizadas da tela pelo gateway, sem fixture operacional no front.",
      "status": "paths_observed_equivalence_pending"
    },
    "flutter": {
      "status": "suspended_reference_only",
      "routePolicy": "Mapear o mesmo ID para rota nativa futura; preservar contrato."
    }
  }
}
```

### 11.02 screen.professional_profile — Perfil profissional

<!-- record: /screens/screen.professional_profile -->
```json
{
  "id": "screen.professional_profile",
  "sourceId": "professional_profile",
  "identity": {
    "title": "Perfil profissional",
    "label": "Profissional",
    "moduleRef": "module.client"
  },
  "layoutRef": "layout.client_shell",
  "structure": {
    "widthProfile": "standard",
    "regions": {
      "main": [
        {
          "id": "node.screen.professional_profile.card_1",
          "componentRef": "cmp.card.base",
          "props": {},
          "slots": {
            "content": [
              {
                "id": "node.screen.professional_profile.headline_1_1",
                "componentRef": "cmp.text.heading",
                "props": {
                  "text": {
                    "ref": "context.selectedProfessional.title",
                    "previewFallback": "Rafael Costa"
                  }
                }
              },
              {
                "id": "node.screen.professional_profile.text_1_2",
                "componentRef": "cmp.text.body",
                "props": {
                  "text": {
                    "ref": "context.selectedProfessional.detail",
                    "previewFallback": "OAB SP 445566 · Criminal · Trabalhista"
                  }
                }
              },
              {
                "id": "node.screen.professional_profile.text_1_3",
                "componentRef": "cmp.text.body",
                "props": {
                  "text": {
                    "ref": "context.selectedProfessional.status",
                    "previewFallback": "Online"
                  }
                }
              }
            ]
          }
        },
        {
          "id": "node.screen.professional_profile.card_2",
          "componentRef": "cmp.card.base",
          "props": {},
          "slots": {
            "content": [
              {
                "id": "node.screen.professional_profile.field_2_1",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "Tipo de atendimento",
                  "options": {
                    "ref": "context.selectedProfessional.types",
                    "previewFallback": [
                      "Consultoria",
                      "Contato prioritário"
                    ]
                  },
                  "type": "select",
                  "value": {
                    "ref": "local.field_2_1"
                  }
                },
                "on": {
                  "change": {
                    "actionRef": "act.professional_profile.change_field_2_1",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.professional_profile.field_2_2",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "Área",
                  "options": {
                    "ref": "context.selectedProfessional.areas",
                    "previewFallback": [
                      "Selecione",
                      "Criminal",
                      "Trabalhista"
                    ]
                  },
                  "type": "select",
                  "value": {
                    "ref": "local.field_2_2"
                  }
                },
                "on": {
                  "change": {
                    "actionRef": "act.professional_profile.change_field_2_2",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.professional_profile.field_2_3",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "Descrição (opcional)",
                  "type": "textarea",
                  "value": {
                    "ref": "local.field_2_3"
                  }
                },
                "on": {
                  "change": {
                    "actionRef": "act.professional_profile.change_field_2_3",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.professional_profile.action_2_4",
                "componentRef": "cmp.button.action",
                "props": {
                  "label": "Solicitar atendimento",
                  "previewOnly": true
                }
              }
            ]
          }
        }
      ]
    }
  },
  "data": {
    "local": {
      "field_2_1": {
        "id": "state.professional_profile.field_2_1",
        "initial": null,
        "scope": "screen_instance"
      },
      "field_2_2": {
        "id": "state.professional_profile.field_2_2",
        "initial": null,
        "scope": "screen_instance"
      },
      "field_2_3": {
        "id": "state.professional_profile.field_2_3",
        "initial": null,
        "scope": "screen_instance"
      }
    },
    "persistence": "not_defined"
  },
  "states": {},
  "actions": {
    "act.professional_profile.change_field_2_1": {
      "id": "act.professional_profile.change_field_2_1",
      "effects": [
        {
          "op": "set",
          "target": "local.field_2_1",
          "value": {
            "ref": "event"
          }
        }
      ]
    },
    "act.professional_profile.change_field_2_2": {
      "id": "act.professional_profile.change_field_2_2",
      "effects": [
        {
          "op": "set",
          "target": "local.field_2_2",
          "value": {
            "ref": "event"
          }
        }
      ]
    },
    "act.professional_profile.change_field_2_3": {
      "id": "act.professional_profile.change_field_2_3",
      "effects": [
        {
          "op": "set",
          "target": "local.field_2_3",
          "value": {
            "ref": "event"
          }
        }
      ]
    }
  },
  "navigation": {
    "exits": [],
    "menu": "layout_owned"
  },
  "requirements": {
    "decisionRefs": [
      "DEC-BUS-004",
      "DEC-BUS-007",
      "DEC-SOL-001",
      "DEC-SOL-002",
      "DEC-SOL-003",
      "DEC-SOL-006"
    ],
    "operationRefs": [
      "operation.submit"
    ],
    "expected": "Mostrar opções do profissional selecionado, exigir área, tipo e canal em comum. Descrição opcional até 500 caracteres. Bloquear envio offline ou duplicado.",
    "acceptance": "Um profissional indisponível continua visível. Antes do aceite, nenhum contato privado é exibido. Testar dois envios simultâneos.",
    "status": "specified_not_homologated"
  },
  "implementation": {
    "html": {
      "entry": "prototipo/index.html",
      "mount": "Resolver tela pelo ID e montar layout + slots + nós locais pelo contrato; prévia por fixtures.",
      "status": "rendering_contract"
    },
    "next": {
      "route": "/cliente/profissional",
      "page": "aplicacoes/nextjs/frontend/src/app/cliente/profissional/page.tsx",
      "main": "aplicacoes/nextjs/frontend/src/app/cliente/profissional/main.tsx",
      "clientDirectiveObserved": true,
      "layoutPolicy": "Usar shell correspondente e providers; ler layout da área antes de compor.",
      "loadingPolicy": "Usar o padrão compartilhado de Loading/RemoteStatus quando necessário; preservar erro, vazio e nova tentativa.",
      "dataPolicy": "Operações autorizadas da tela pelo gateway, sem fixture operacional no front.",
      "status": "paths_observed_equivalence_pending"
    },
    "flutter": {
      "status": "suspended_reference_only",
      "routePolicy": "Mapear o mesmo ID para rota nativa futura; preservar contrato."
    }
  }
}
```

### 11.03 screen.client_requests — Minhas solicitações

<!-- record: /screens/screen.client_requests -->
```json
{
  "id": "screen.client_requests",
  "sourceId": "client_requests",
  "identity": {
    "title": "Minhas solicitações",
    "label": "Solicitações",
    "moduleRef": "module.client"
  },
  "layoutRef": "layout.client_shell",
  "structure": {
    "widthProfile": "standard",
    "regions": {
      "main": [
        {
          "id": "node.screen.client_requests.text_1",
          "componentRef": "cmp.text.body",
          "props": {
            "text": "Acompanhe solicitações pendentes, aceitas e recusadas."
          }
        },
        {
          "id": "node.screen.client_requests.choices_2",
          "componentRef": "cmp.choices.single",
          "props": {
            "label": "Status da solicitação",
            "options": [
              "Todas",
              "Pendentes",
              "Aceitas",
              "Recusadas",
              "Canceladas",
              "Encerradas",
              "Expiradas"
            ],
            "value": {
              "ref": "local.requestStatus"
            }
          },
          "on": {
            "change": {
              "actionRef": "act.client_requests.changeStatus",
              "payload": {
                "ref": "event"
              }
            }
          }
        },
        {
          "id": "node.screen.client_requests.list_3",
          "componentRef": "cmp.list.records",
          "props": {
            "empty": "Nenhuma solicitação neste status.",
            "items": {
              "ref": "local.filteredRequests"
            }
          },
          "on": {
            "open": {
              "actionRef": "act.client_requests.openRequest",
              "payload": {
                "ref": "event"
              }
            }
          }
        }
      ]
    }
  },
  "data": {
    "local": {
      "requestStatus": {
        "id": "state.client_requests.requestStatus",
        "scope": "screen_instance",
        "initial": "Todas"
      },
      "filteredRequests": {
        "id": "state.client_requests.filteredRequests",
        "scope": "derived",
        "derived": {
          "op": "filter",
          "items": {
            "ref": "data.requests"
          },
          "where": {
            "op": "or",
            "args": [
              {
                "op": "eq",
                "args": [
                  {
                    "ref": "local.requestStatus"
                  },
                  "Todas"
                ]
              },
              {
                "op": "eq",
                "args": [
                  {
                    "ref": "item.status"
                  },
                  {
                    "op": "lookup",
                    "table": {
                      "Pendentes": "Pendente",
                      "Aceitas": "Aceita",
                      "Recusadas": "Recusada",
                      "Canceladas": "Cancelada",
                      "Encerradas": "Encerrada",
                      "Expiradas": "Expirada"
                    },
                    "key": {
                      "ref": "local.requestStatus"
                    },
                    "missing": "diagnostic"
                  }
                ]
              }
            ]
          }
        },
        "status": "six_states_mapped"
      }
    },
    "persistence": "preview_instance"
  },
  "states": {
    "state.client_requests.history": {
      "id": "state.client_requests.history",
      "label": "Com histórico",
      "overrides": {},
      "scope": "preview_scenario",
      "merge": "object_patch"
    },
    "state.client_requests.empty": {
      "id": "state.client_requests.empty",
      "label": "Sem solicitações",
      "overrides": {
        "data.requests": []
      },
      "scope": "preview_scenario",
      "merge": "object_patch"
    },
    "state.client_requests.lifecycle": {
      "id": "state.client_requests.lifecycle",
      "label": "Seis estados de solicitação",
      "overrides": {
        "data.requests": [
          {
            "id": "sample.request.1",
            "title": "Consultoria",
            "detail": "Caso simulado 1",
            "status": "Pendente",
            "screenRef": "screen.client_request_detail"
          },
          {
            "id": "sample.request.2",
            "title": "Consultoria",
            "detail": "Caso simulado 2",
            "status": "Aceita",
            "screenRef": "screen.client_request_detail"
          },
          {
            "id": "sample.request.3",
            "title": "Consultoria",
            "detail": "Caso simulado 3",
            "status": "Recusada",
            "screenRef": "screen.client_request_detail"
          },
          {
            "id": "sample.request.4",
            "title": "Consultoria",
            "detail": "Caso simulado 4",
            "status": "Cancelada",
            "screenRef": "screen.client_request_detail"
          },
          {
            "id": "sample.request.5",
            "title": "Consultoria",
            "detail": "Caso simulado 5",
            "status": "Encerrada",
            "screenRef": "screen.client_request_detail"
          },
          {
            "id": "sample.request.6",
            "title": "Consultoria",
            "detail": "Caso simulado 6",
            "status": "Expirada",
            "screenRef": "screen.client_request_detail"
          }
        ]
      },
      "scope": "preview_scenario",
      "merge": "object_patch"
    }
  },
  "actions": {
    "act.client_requests.changeStatus": {
      "id": "act.client_requests.changeStatus",
      "effects": [
        {
          "op": "set",
          "target": "local.requestStatus",
          "value": {
            "ref": "event"
          }
        }
      ],
      "guard": {
        "op": "in",
        "args": [
          {
            "ref": "event"
          },
          [
            "Todas",
            "Pendentes",
            "Aceitas",
            "Recusadas",
            "Canceladas",
            "Encerradas",
            "Expiradas"
          ]
        ]
      },
      "onGuardFailure": {
        "op": "diagnostic",
        "code": "UNKNOWN_REQUEST_STATUS"
      }
    },
    "act.client_requests.openRequest": {
      "id": "act.client_requests.openRequest",
      "effects": [
        {
          "op": "set",
          "target": "context.selectedRequestId",
          "value": {
            "ref": "event.id"
          }
        },
        {
          "op": "navigate",
          "screenRef": {
            "ref": "event.screenRef"
          }
        }
      ]
    }
  },
  "navigation": {
    "exits": [
      {
        "actionRef": "act.client_requests.openRequest",
        "screenRef": "screen.client_request_detail"
      }
    ],
    "menu": "layout_owned"
  },
  "requirements": {
    "decisionRefs": [
      "DEC-SOL-002",
      "DEC-SOL-003",
      "DEC-SOL-004",
      "DEC-SOL-011"
    ],
    "operationRefs": [
      "operation.listRequests"
    ],
    "expected": "Filtrar o histórico pelos seis estados da mesma solicitação. Diferenciar lista vazia de erro de consulta.",
    "acceptance": "Conferir as sete opções, incluindo Todas, e abrir o detalhe pelo ID selecionado.",
    "status": "specified_not_homologated"
  },
  "implementation": {
    "html": {
      "entry": "prototipo/index.html",
      "mount": "Resolver tela pelo ID e montar layout + slots + nós locais pelo contrato; prévia por fixtures.",
      "status": "rendering_contract"
    },
    "next": {
      "route": "/cliente/solicitacoes",
      "page": "aplicacoes/nextjs/frontend/src/app/cliente/solicitacoes/page.tsx",
      "main": "aplicacoes/nextjs/frontend/src/app/cliente/solicitacoes/main.tsx",
      "clientDirectiveObserved": false,
      "layoutPolicy": "Usar shell correspondente e providers; ler layout da área antes de compor.",
      "loadingPolicy": "Usar o padrão compartilhado de Loading/RemoteStatus quando necessário; preservar erro, vazio e nova tentativa.",
      "dataPolicy": "Operações autorizadas da tela pelo gateway, sem fixture operacional no front.",
      "status": "paths_observed_equivalence_pending"
    },
    "flutter": {
      "status": "suspended_reference_only",
      "routePolicy": "Mapear o mesmo ID para rota nativa futura; preservar contrato."
    }
  }
}
```

### 11.04 screen.client_request_detail — Detalhes da solicitação

<!-- record: /screens/screen.client_request_detail -->
```json
{
  "id": "screen.client_request_detail",
  "sourceId": "client_request_detail",
  "identity": {
    "title": "Detalhes da solicitação",
    "label": "Detalhe",
    "moduleRef": "module.client"
  },
  "layoutRef": "layout.client_shell",
  "structure": {
    "widthProfile": "standard",
    "regions": {
      "main": [
        {
          "id": "node.screen.client_request_detail.card_1",
          "componentRef": "cmp.card.base",
          "props": {},
          "slots": {
            "content": [
              {
                "id": "node.screen.client_request_detail.headline_1_1",
                "componentRef": "cmp.text.heading",
                "props": {
                  "text": {
                    "ref": "context.selectedRequest.title",
                    "previewFallback": "Cível"
                  }
                }
              },
              {
                "id": "node.screen.client_request_detail.text_1_2",
                "componentRef": "cmp.text.body",
                "props": {
                  "text": {
                    "ref": "context.selectedRequest.detail",
                    "previewFallback": "Ravi Simulação · Consultoria"
                  }
                }
              },
              {
                "id": "node.screen.client_request_detail.headline_1_3",
                "componentRef": "cmp.text.heading",
                "props": {
                  "text": {
                    "ref": "context.selectedRequest.status",
                    "previewFallback": "Expirada"
                  },
                  "level": 2
                }
              },
              {
                "id": "node.screen.client_request_detail.text_1_4",
                "componentRef": "cmp.text.body",
                "props": {
                  "text": "Solicitação fictícia para homologação"
                }
              }
            ]
          }
        },
        {
          "id": "node.screen.client_request_detail.action_2",
          "componentRef": "cmp.button.action",
          "props": {
            "label": "Voltar às solicitações"
          },
          "variant": "secondary",
          "on": {
            "activate": {
              "actionRef": "act.client_request_detail.navigate_action_2"
            }
          }
        }
      ]
    }
  },
  "data": {
    "local": {},
    "persistence": "not_defined"
  },
  "states": {},
  "actions": {
    "act.client_request_detail.navigate_action_2": {
      "id": "act.client_request_detail.navigate_action_2",
      "effects": [
        {
          "op": "navigate",
          "screenRef": "screen.client_requests"
        }
      ]
    }
  },
  "navigation": {
    "exits": [
      {
        "actionRef": "act.client_request_detail.navigate_action_2",
        "screenRef": "screen.client_requests"
      }
    ],
    "menu": "layout_owned"
  },
  "requirements": {
    "decisionRefs": [
      "DEC-SOL-002",
      "DEC-SOL-003",
      "DEC-SOL-004",
      "DEC-SOL-006",
      "DEC-SOL-007",
      "DEC-SOL-008",
      "DEC-SOL-009",
      "DEC-SOL-010",
      "DEC-SOL-011"
    ],
    "operationRefs": [
      "operation.readRequest",
      "operation.cancel",
      "operation.close",
      "operation.review"
    ],
    "expected": "Oferecer cancelamento para pendente, encerramento para aceita e avaliação opcional após encerramento. Preservar a privacidade do motivo de recusa.",
    "acceptance": "Na disputa entre aceite e cancelamento, refletir a primeira transição válida confirmada. Exibir aviso e recarregar em conflito.",
    "status": "specified_not_homologated"
  },
  "implementation": {
    "html": {
      "entry": "prototipo/index.html",
      "mount": "Resolver tela pelo ID e montar layout + slots + nós locais pelo contrato; prévia por fixtures.",
      "status": "rendering_contract"
    },
    "next": {
      "route": "/cliente/solicitacoes/detalhe",
      "page": "aplicacoes/nextjs/frontend/src/app/cliente/solicitacoes/detalhe/page.tsx",
      "main": "aplicacoes/nextjs/frontend/src/app/cliente/solicitacoes/detalhe/main.tsx",
      "clientDirectiveObserved": false,
      "layoutPolicy": "Usar shell correspondente e providers; ler layout da área antes de compor.",
      "loadingPolicy": "Usar o padrão compartilhado de Loading/RemoteStatus quando necessário; preservar erro, vazio e nova tentativa.",
      "dataPolicy": "Operações autorizadas da tela pelo gateway, sem fixture operacional no front.",
      "status": "paths_observed_equivalence_pending"
    },
    "flutter": {
      "status": "suspended_reference_only",
      "routePolicy": "Mapear o mesmo ID para rota nativa futura; preservar contrato."
    }
  }
}
```

### 11.05 screen.client_contacts — Contatos liberados

<!-- record: /screens/screen.client_contacts -->
```json
{
  "id": "screen.client_contacts",
  "sourceId": "client_contacts",
  "identity": {
    "title": "Contatos liberados",
    "label": "Contatos",
    "moduleRef": "module.client"
  },
  "layoutRef": "layout.client_shell",
  "structure": {
    "widthProfile": "standard",
    "regions": {
      "main": [
        {
          "id": "node.screen.client_contacts.text_1",
          "componentRef": "cmp.text.body",
          "props": {
            "text": "Acompanhe os contatos aceitos e liberados."
          }
        },
        {
          "id": "node.screen.client_contacts.card_2",
          "componentRef": "cmp.card.base",
          "props": {
            "align": "center"
          },
          "slots": {
            "content": [
              {
                "id": "node.screen.client_contacts.headline_2_1",
                "componentRef": "cmp.text.heading",
                "props": {
                  "text": "Nenhum contato liberado.",
                  "level": 2
                }
              },
              {
                "id": "node.screen.client_contacts.text_2_2",
                "componentRef": "cmp.text.body",
                "props": {
                  "text": "As solicitações aparecerão aqui quando forem criadas."
                }
              }
            ]
          }
        }
      ]
    }
  },
  "data": {
    "local": {},
    "persistence": "not_defined"
  },
  "states": {},
  "actions": {},
  "navigation": {
    "exits": [],
    "menu": "layout_owned"
  },
  "requirements": {
    "decisionRefs": [
      "DEC-SOL-006",
      "DEC-SOL-007",
      "DEC-CLI-002"
    ],
    "operationRefs": [
      "operation.listContacts",
      "operation.openChannel"
    ],
    "expected": "Exibir apenas canais com autorização bilateral após aceite. Abrir o aplicativo externo sem alterar o atendimento.",
    "acceptance": "Testar ausência de contatos, canal sem interseção, retorno do discador e usuário sem vínculo.",
    "status": "specified_not_homologated"
  },
  "implementation": {
    "html": {
      "entry": "prototipo/index.html",
      "mount": "Resolver tela pelo ID e montar layout + slots + nós locais pelo contrato; prévia por fixtures.",
      "status": "rendering_contract"
    },
    "next": {
      "route": "/cliente/contatos",
      "page": "aplicacoes/nextjs/frontend/src/app/cliente/contatos/page.tsx",
      "main": "aplicacoes/nextjs/frontend/src/app/cliente/contatos/main.tsx",
      "clientDirectiveObserved": false,
      "layoutPolicy": "Usar shell correspondente e providers; ler layout da área antes de compor.",
      "loadingPolicy": "Usar o padrão compartilhado de Loading/RemoteStatus quando necessário; preservar erro, vazio e nova tentativa.",
      "dataPolicy": "Operações autorizadas da tela pelo gateway, sem fixture operacional no front.",
      "status": "paths_observed_equivalence_pending"
    },
    "flutter": {
      "status": "suspended_reference_only",
      "routePolicy": "Mapear o mesmo ID para rota nativa futura; preservar contrato."
    }
  }
}
```

### 11.06 screen.client_profile — Meu perfil

<!-- record: /screens/screen.client_profile -->
```json
{
  "id": "screen.client_profile",
  "sourceId": "client_profile",
  "identity": {
    "title": "Meu perfil",
    "label": "Perfil",
    "moduleRef": "module.client"
  },
  "layoutRef": "layout.client_shell",
  "structure": {
    "widthProfile": "standard",
    "regions": {
      "main": [
        {
          "id": "node.screen.client_profile.card_1",
          "componentRef": "cmp.card.base",
          "props": {},
          "slots": {
            "content": [
              {
                "id": "node.screen.client_profile.headline_1_1",
                "componentRef": "cmp.text.heading",
                "props": {
                  "text": "Identidade"
                }
              },
              {
                "id": "node.screen.client_profile.field_1_2",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "Nome civil",
                  "value": {
                    "ref": "local.field_1_2"
                  }
                },
                "on": {
                  "change": {
                    "actionRef": "act.client_profile.change_field_1_2",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.client_profile.field_1_3",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "Data de nascimento",
                  "type": "date",
                  "value": {
                    "ref": "local.field_1_3"
                  }
                },
                "on": {
                  "change": {
                    "actionRef": "act.client_profile.change_field_1_3",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.client_profile.text_1_4",
                "componentRef": "cmp.text.body",
                "props": {
                  "text": "CPF não pode ser alterado por esta tela."
                }
              }
            ]
          }
        }
      ]
    }
  },
  "data": {
    "local": {
      "field_1_2": {
        "id": "state.client_profile.field_1_2",
        "initial": {
          "ref": "context.account.name"
        },
        "scope": "screen_instance"
      },
      "field_1_3": {
        "id": "state.client_profile.field_1_3",
        "initial": "1990-01-01",
        "scope": "screen_instance"
      }
    },
    "persistence": "not_defined"
  },
  "states": {},
  "actions": {
    "act.client_profile.change_field_1_2": {
      "id": "act.client_profile.change_field_1_2",
      "effects": [
        {
          "op": "set",
          "target": "local.field_1_2",
          "value": {
            "ref": "event"
          }
        }
      ]
    },
    "act.client_profile.change_field_1_3": {
      "id": "act.client_profile.change_field_1_3",
      "effects": [
        {
          "op": "set",
          "target": "local.field_1_3",
          "value": {
            "ref": "event"
          }
        }
      ]
    }
  },
  "navigation": {
    "exits": [],
    "menu": "layout_owned"
  },
  "requirements": {
    "decisionRefs": [
      "DEC-PER-001",
      "DEC-PER-002",
      "DEC-PER-003"
    ],
    "operationRefs": [
      "operation.saveProfile"
    ],
    "expected": "Manter CPF protegido. Exigir reautenticação para alterações sensíveis. Preservar o e-mail anterior enquanto a mudança aguarda confirmação.",
    "acceptance": "Validar erros sem perder a edição e confirmar que o perfil só muda após sucesso.",
    "status": "specified_not_homologated"
  },
  "implementation": {
    "html": {
      "entry": "prototipo/index.html",
      "mount": "Resolver tela pelo ID e montar layout + slots + nós locais pelo contrato; prévia por fixtures.",
      "status": "rendering_contract"
    },
    "next": {
      "route": "/conta/perfil",
      "page": "aplicacoes/nextjs/frontend/src/app/conta/perfil/page.tsx",
      "main": "aplicacoes/nextjs/frontend/src/app/conta/perfil/main.tsx",
      "clientDirectiveObserved": true,
      "layoutPolicy": "Usar shell correspondente e providers; ler layout da área antes de compor.",
      "loadingPolicy": "Usar o padrão compartilhado de Loading/RemoteStatus quando necessário; preservar erro, vazio e nova tentativa.",
      "dataPolicy": "Operações autorizadas da tela pelo gateway, sem fixture operacional no front.",
      "status": "paths_observed_equivalence_pending"
    },
    "flutter": {
      "status": "suspended_reference_only",
      "routePolicy": "Mapear o mesmo ID para rota nativa futura; preservar contrato."
    }
  }
}
```

### 11.07 screen.plans — Planos

<!-- record: /screens/screen.plans -->
```json
{
  "id": "screen.plans",
  "sourceId": "plans",
  "identity": {
    "title": "Planos",
    "label": "Planos",
    "moduleRef": "module.client"
  },
  "layoutRef": "layout.client_shell",
  "structure": {
    "widthProfile": "standard",
    "regions": {
      "main": [
        {
          "id": "node.screen.plans.choices_1",
          "componentRef": "cmp.choices.single",
          "props": {
            "label": "Visão de planos",
            "options": [
              "Disponíveis",
              "Meus planos",
              "Histórico"
            ],
            "previewOnly": true,
            "value": "Disponíveis"
          }
        },
        {
          "id": "node.screen.plans.card_2",
          "componentRef": "cmp.card.base",
          "props": {},
          "slots": {
            "content": [
              {
                "id": "node.screen.plans.headline_2_1",
                "componentRef": "cmp.text.heading",
                "props": {
                  "text": "Cliente Essencial"
                }
              },
              {
                "id": "node.screen.plans.headline_2_2",
                "componentRef": "cmp.text.heading",
                "props": {
                  "text": "Gratuito",
                  "level": 2
                }
              },
              {
                "id": "node.screen.plans.text_2_3",
                "componentRef": "cmp.text.body",
                "props": {
                  "text": "Busca de profissionais · Solicitações e histórico · Contatos liberados"
                }
              }
            ]
          }
        }
      ]
    }
  },
  "data": {
    "local": {},
    "persistence": "not_defined"
  },
  "states": {},
  "actions": {},
  "navigation": {
    "exits": [],
    "menu": "layout_owned"
  },
  "requirements": {
    "decisionRefs": [
      "DEC-PLA-001",
      "DEC-EDU-006"
    ],
    "operationRefs": [
      "operation.listPlans"
    ],
    "expected": "Preservar Cliente Essencial gratuito. Separar oferta de Estudante, dados acadêmicos e benefício ativo.",
    "acceptance": "Sem assinatura ativa, a Área Estudante permanece oculta. Não conceder acesso ao selecionar uma oferta.",
    "status": "specified_not_homologated"
  },
  "implementation": {
    "html": {
      "entry": "prototipo/index.html",
      "mount": "Resolver tela pelo ID e montar layout + slots + nós locais pelo contrato; prévia por fixtures.",
      "status": "rendering_contract"
    },
    "next": {
      "route": "/planos",
      "page": "aplicacoes/nextjs/frontend/src/app/planos/page.tsx",
      "main": "aplicacoes/nextjs/frontend/src/app/planos/main.tsx",
      "clientDirectiveObserved": true,
      "layoutPolicy": "Usar shell correspondente e providers; ler layout da área antes de compor.",
      "loadingPolicy": "Usar o padrão compartilhado de Loading/RemoteStatus quando necessário; preservar erro, vazio e nova tentativa.",
      "dataPolicy": "Operações autorizadas da tela pelo gateway, sem fixture operacional no front.",
      "status": "paths_observed_equivalence_pending"
    },
    "flutter": {
      "status": "suspended_reference_only",
      "routePolicy": "Mapear o mesmo ID para rota nativa futura; preservar contrato."
    }
  }
}
```

### 11.08 screen.client_settings — Configurações

<!-- record: /screens/screen.client_settings -->
```json
{
  "id": "screen.client_settings",
  "sourceId": "client_settings",
  "identity": {
    "title": "Configurações",
    "label": "Configurações",
    "moduleRef": "module.client"
  },
  "layoutRef": "layout.client_shell",
  "structure": {
    "widthProfile": "standard",
    "regions": {
      "main": [
        {
          "id": "node.screen.client_settings.card_1",
          "componentRef": "cmp.card.base",
          "props": {},
          "slots": {
            "content": [
              {
                "id": "node.screen.client_settings.headline_1_1",
                "componentRef": "cmp.text.heading",
                "props": {
                  "text": "Como prefere ser contatado?"
                }
              },
              {
                "id": "node.screen.client_settings.text_1_2",
                "componentRef": "cmp.text.body",
                "props": {
                  "text": "Escolha os canais que funcionam para você."
                }
              },
              {
                "id": "node.screen.client_settings.field_1_3",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "WhatsApp",
                  "type": "checkbox",
                  "value": {
                    "ref": "local.field_1_3"
                  }
                },
                "on": {
                  "change": {
                    "actionRef": "act.client_settings.change_field_1_3",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.client_settings.field_1_4",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "Ligação",
                  "type": "checkbox",
                  "value": {
                    "ref": "local.field_1_4"
                  }
                },
                "on": {
                  "change": {
                    "actionRef": "act.client_settings.change_field_1_4",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              },
              {
                "id": "node.screen.client_settings.field_1_5",
                "componentRef": "cmp.field.base",
                "props": {
                  "label": "E-mail",
                  "type": "checkbox",
                  "value": {
                    "ref": "local.field_1_5"
                  }
                },
                "on": {
                  "change": {
                    "actionRef": "act.client_settings.change_field_1_5",
                    "payload": {
                      "ref": "event"
                    }
                  }
                }
              }
            ]
          }
        }
      ]
    }
  },
  "data": {
    "local": {
      "field_1_3": {
        "id": "state.client_settings.field_1_3",
        "initial": true,
        "scope": "screen_instance"
      },
      "field_1_4": {
        "id": "state.client_settings.field_1_4",
        "initial": false,
        "scope": "screen_instance"
      },
      "field_1_5": {
        "id": "state.client_settings.field_1_5",
        "initial": true,
        "scope": "screen_instance"
      }
    },
    "persistence": "not_defined"
  },
  "states": {},
  "actions": {
    "act.client_settings.change_field_1_3": {
      "id": "act.client_settings.change_field_1_3",
      "effects": [
        {
          "op": "set",
          "target": "local.field_1_3",
          "value": {
            "ref": "event"
          }
        }
      ]
    },
    "act.client_settings.change_field_1_4": {
      "id": "act.client_settings.change_field_1_4",
      "effects": [
        {
          "op": "set",
          "target": "local.field_1_4",
          "value": {
            "ref": "event"
          }
        }
      ]
    },
    "act.client_settings.change_field_1_5": {
      "id": "act.client_settings.change_field_1_5",
      "effects": [
        {
          "op": "set",
          "target": "local.field_1_5",
          "value": {
            "ref": "event"
          }
        }
      ]
    }
  },
  "navigation": {
    "exits": [],
    "menu": "layout_owned"
  },
  "requirements": {
    "decisionRefs": [
      "DEC-CFG-001",
      "DEC-CFG-002",
      "DEC-CLI-001",
      "DEC-CLI-002",
      "DEC-NOT-001",
      "DEC-NOT-002"
    ],
    "operationRefs": [
      "operation.savePreferences"
    ],
    "expected": "Salvar somente diferenças. Permitir múltiplos canais e períodos, contatos alternativos e aviso de saída com alterações.",
    "acceptance": "Distinguir conta nova sem pré-seleção das preferências salvas. Em falha, preservar rascunho e último valor confirmado.",
    "status": "specified_not_homologated"
  },
  "implementation": {
    "html": {
      "entry": "prototipo/index.html",
      "mount": "Resolver tela pelo ID e montar layout + slots + nós locais pelo contrato; prévia por fixtures.",
      "status": "rendering_contract"
    },
    "next": {
      "route": "/conta/configuracoes",
      "page": "aplicacoes/nextjs/frontend/src/app/conta/configuracoes/page.tsx",
      "main": "aplicacoes/nextjs/frontend/src/app/conta/configuracoes/main.tsx",
      "clientDirectiveObserved": true,
      "layoutPolicy": "Usar shell correspondente e providers; ler layout da área antes de compor.",
      "loadingPolicy": "Usar o padrão compartilhado de Loading/RemoteStatus quando necessário; preservar erro, vazio e nova tentativa.",
      "dataPolicy": "Operações autorizadas da tela pelo gateway, sem fixture operacional no front.",
      "status": "paths_observed_equivalence_pending"
    },
    "flutter": {
      "status": "suspended_reference_only",
      "routePolicy": "Mapear o mesmo ID para rota nativa futura; preservar contrato."
    }
  }
}
```

### 11.09 screen.client_location — Minha localização

<!-- record: /screens/screen.client_location -->
```json
{
  "id": "screen.client_location",
  "sourceId": "client_location",
  "identity": {
    "title": "Minha localização",
    "label": "Localização",
    "moduleRef": "module.client"
  },
  "layoutRef": "layout.client_shell",
  "structure": {
    "widthProfile": "standard",
    "regions": {
      "main": [
        {
          "id": "node.screen.client_location.card_1",
          "componentRef": "cmp.card.base",
          "props": {},
          "slots": {
            "content": [
              {
                "id": "node.screen.client_location.action_1_1",
                "componentRef": "cmp.button.action",
                "props": {
                  "label": "Usar localização atual",
                  "previewOnly": true
                }
              }
            ]
          }
        }
      ]
    }
  },
  "data": {
    "local": {},
    "persistence": "not_defined"
  },
  "states": {},
  "actions": {},
  "navigation": {
    "exits": [],
    "menu": "layout_owned"
  },
  "requirements": {
    "decisionRefs": [
      "DEC-LOC-001",
      "DEC-LOC-002",
      "DEC-BUS-005"
    ],
    "operationRefs": [
      "operation.saveLocation"
    ],
    "expected": "Oferecer GPS opcional, endereço confirmado ou manual e ajuste do ponto. Manter referência anterior se a atualização falhar.",
    "acceptance": "Testar permissão negada, precisão insuficiente, atualização manual e deslocamento a partir de 500 m.",
    "status": "specified_not_homologated"
  },
  "implementation": {
    "html": {
      "entry": "prototipo/index.html",
      "mount": "Resolver tela pelo ID e montar layout + slots + nós locais pelo contrato; prévia por fixtures.",
      "status": "rendering_contract"
    },
    "next": {
      "route": "/cliente/localizacao",
      "page": "aplicacoes/nextjs/frontend/src/app/cliente/localizacao/page.tsx",
      "main": "aplicacoes/nextjs/frontend/src/app/cliente/localizacao/main.tsx",
      "clientDirectiveObserved": true,
      "layoutPolicy": "Usar shell correspondente e providers; ler layout da área antes de compor.",
      "loadingPolicy": "Usar o padrão compartilhado de Loading/RemoteStatus quando necessário; preservar erro, vazio e nova tentativa.",
      "dataPolicy": "Operações autorizadas da tela pelo gateway, sem fixture operacional no front.",
      "status": "paths_observed_equivalence_pending"
    },
    "flutter": {
      "status": "suspended_reference_only",
      "routePolicy": "Mapear o mesmo ID para rota nativa futura; preservar contrato."
    }
  }
}
```

## 12. Recursos e bibliotecas

### 12.01 Imagens e ícones

#### asset.brand_symbol

<!-- record: /resources/assets/asset.brand_symbol -->
```json
{
  "id": "asset.brand_symbol",
  "mediaType": "image/svg+xml",
  "sha256": "dbf6bf2201dda9b0bc71203cc98459dbe64f9355a48ffeb2fc96a0f2d32d826e",
  "dataUri": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUiPg0KICA8dGl0bGUgaWQ9InRpdGxlIj5Tw61tYm9sbyBBZHZvZ2Fkb0rDoTwvdGl0bGU+DQogIDxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSIyLjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+DQogICAgPHBhdGggZD0iTTUwIDdDMzQuOCA3IDIzIDE4LjcgMjMgMzQuMmMwIDE3IDI3IDQ2LjggMjcgNDYuOHMyNy0yOS44IDI3LTQ2LjhDNzcgMTguNyA2NS4yIDcgNTAgN1oiLz4NCiAgICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjM0IiByPSI5LjMiLz4NCiAgICA8cGF0aCBkPSJNMjggNjAuNUMxNS4xIDY0LjEgOCA3MC4yIDggNzcuMiA4IDg4LjYgMjYuOCA5NyA1MCA5N3M0Mi04LjQgNDItMTkuOGMwLTctNy4xLTEzLjEtMjAtMTYuNyIvPg0KICAgIDxwYXRoIGQ9Ik0zNS41IDY4LjJDMjcgNzAuNCAyMiA3NCAyMiA3OGMwIDYgMTIuNSAxMC41IDI4IDEwLjVTNzggODQgNzggNzhjMC00LTUtNy42LTEzLjUtOS44Ii8+DQogIDwvZz4NCjwvc3ZnPg0K",
  "role": "interface_asset"
}
```

#### asset.notifications

<!-- record: /resources/assets/asset.notifications -->
```json
{
  "id": "asset.notifications",
  "mediaType": "image/svg+xml",
  "sha256": "9705536ae92b10d5693931b84b5f84a6d8d3a37625e92f1b07b8b958c7bf4102",
  "dataUri": "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgY29sb3I9InJnYigyNTUsIDI1NSwgMjU1KSIgc3Ryb2tlPSJyZ2IoMjU1LCAyNTUsIDI1NSkiIGZpbGw9Im5vbmUiPjxwYXRoIGQ9Ik0xOCA4YTYgNiAwIDAgMC0xMiAwYzAgNy0zIDctMyA5aDE4YzAtMi0zLTItMy05TTEwIDIxaDQiLz48L3N2Zz4=",
  "role": "interface_asset"
}
```

#### asset.map_backdrop

<!-- record: /resources/assets/asset.map_backdrop -->
```json
{
  "id": "asset.map_backdrop",
  "mediaType": "image/png",
  "sha256": "a627694a9685111a2eaaa770f533d8a6893d0b011b77c6dbb60678ef99eb5b37",
  "dataUri": "data:image/png;base64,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",
  "role": "illustrative_map_background"
}
```

### 12.02 Fontes

<!-- record: /resources/fonts -->
```json
{
  "status": "not_provided"
}
```

### 12.03 Recursos especializados

<!-- record: /resources/specialized -->
```json
{
  "resource.map.location": {
    "id": "resource.map.location",
    "componentRef": "cmp.map.location",
    "inputs": [
      "items",
      "radiusKm",
      "selectedId"
    ],
    "events": [
      "select"
    ],
    "requirements": [
      "Usar o mesmo conjunto de resultados que os cartões da Home",
      "Preservar a seleção entre mapa e lista",
      "Distinguir os pontos simulados"
    ],
    "fallbackAssetRef": "asset.map_backdrop",
    "coordinates": "illustrative_only",
    "geographicCoordinatesStatus": "not_provided",
    "contractStatus": "partial",
    "offlineComposition": {
      "id": "node.resource.map.location.canvas",
      "primitiveRef": "prim.container",
      "children": [
        {
          "id": "node.resource.map.location.background",
          "primitiveRef": "prim.image",
          "props": {
            "assetRef": "asset.map_backdrop",
            "alt": "Mapa ilustrativo"
          },
          "styleRef": "style.map.background"
        },
        {
          "id": "node.resource.map.location.points",
          "primitiveRef": "prim.repeat",
          "props": {
            "items": {
              "ref": "props.items"
            },
            "keyField": "id"
          },
          "children": [
            {
              "id": "node.resource.map.location.point",
              "primitiveRef": "prim.button",
              "props": {
                "label": {
                  "ref": "item.title"
                },
                "positionPercent": {
                  "ref": "item.point"
                },
                "selected": {
                  "op": "eq",
                  "args": [
                    {
                      "ref": "item.id"
                    },
                    {
                      "ref": "props.selectedId"
                    }
                  ]
                }
              },
              "styleRef": "style.map.point",
              "on": {
                "activate": {
                  "emit": "select",
                  "payload": {
                    "ref": "item"
                  }
                }
              }
            }
          ]
        }
      ],
      "styleRef": "style.map.canvas"
    }
  }
}
```

### 12.04 Adaptadores e dependências externas

<!-- record: /resources/adapters -->
```json
{
  "map": {
    "resourceRef": "resource.map.location",
    "preview": "Pontos ilustrativos da fixture. Não converter em latitude ou longitude.",
    "integration": "Consumir mapPoint e distância da mesma resposta autorizada. Reutilizar a instância visível e manter alternativa em lista.",
    "failure": "Preservar resultados válidos com aviso de desatualização."
  },
  "location": {
    "gps": "Opcional e acionado segundo DEC-BUS-005",
    "address": "ViaCEP para apoio ao endereço e Geoapify para geocodificação conforme DEC-LOC-002. Validar provedor e cotas antes de usar."
  },
  "externalChannels": "Abrir somente canal liberado por ambas as partes. O retorno preserva o estado.",
  "credentials": "Integrações privadas ficam no servidor. Não incluir segredos nas fixtures."
}
```

### 12.05 Catálogo de bibliotecas

<!-- record: /technologies/libraryCatalog -->
```json
{
  "lib.leaflet": {
    "id": "lib.leaflet",
    "name": "Leaflet",
    "version": "1.9.4",
    "status": "reported_in_pilot",
    "repositoryEvidence": {
      "version": "1.9.4",
      "delivery": "CDN pelo LocationMap.tsx; não listado como pacote npm do frontend no snapshot",
      "status": "observed_source"
    }
  },
  "lib.radix_dialog": {
    "id": "lib.radix_dialog",
    "package": "@radix-ui/react-dialog",
    "status": "candidate",
    "version": null
  },
  "lib.flutter_map": {
    "id": "lib.flutter_map",
    "package": "flutter_map",
    "status": "candidate",
    "version": null
  },
  "lib.react_hook_form": {
    "id": "lib.react_hook_form",
    "package": "react-hook-form",
    "status": "candidate",
    "version": null
  },
  "lib.riverpod": {
    "id": "lib.riverpod",
    "package": "flutter_riverpod",
    "status": "candidate",
    "version": null
  }
}
```

## 13. Tecnologias e estruturas de repositórios

### 13.01 HTML / CSS / JavaScript

#### id

<!-- record: /technologies/tech.html_css_js/id -->
```json
"tech.html_css_js"
```

#### status

<!-- record: /technologies/tech.html_css_js/status -->
```json
"architecture_mapping_not_implementation"
```

#### primitiveMappings

<!-- record: /technologies/tech.html_css_js/primitiveMappings -->
```json
{
  "prim.container": {
    "adapter": "div/section + CSS",
    "status": "candidate_equivalence"
  },
  "prim.text": {
    "adapter": "span/p",
    "status": "candidate_equivalence"
  },
  "prim.heading": {
    "adapter": "h1-h6",
    "status": "candidate_equivalence"
  },
  "prim.image": {
    "adapter": "img",
    "status": "candidate_equivalence"
  },
  "prim.icon": {
    "adapter": "inline SVG",
    "status": "candidate_equivalence"
  },
  "prim.button": {
    "adapter": "button",
    "status": "candidate_equivalence"
  },
  "prim.input": {
    "adapter": "input/select/textarea + fieldset",
    "status": "candidate_equivalence"
  },
  "prim.slot": {
    "adapter": "DOM insertion",
    "status": "candidate_equivalence"
  },
  "prim.repeat": {
    "adapter": "keyed DOM update",
    "status": "candidate_equivalence"
  },
  "prim.conditional": {
    "adapter": "mount/unmount",
    "status": "candidate_equivalence"
  },
  "prim.overlay": {
    "adapter": "dialog or accessible custom layer",
    "status": "candidate_equivalence"
  },
  "prim.map_surface": {
    "adapter": "illustrativeMap / Leaflet",
    "status": "candidate_equivalence"
  }
}
```

#### libraries

<!-- record: /technologies/tech.html_css_js/libraries -->
```json
{
  "libraryRefs": [
    "lib.leaflet"
  ]
}
```

#### componentMappings

<!-- record: /technologies/tech.html_css_js/componentMappings -->
```json
{
  "cmp.map.location": {
    "componentRef": "cmp.map.location",
    "resourceRef": "resource.map.location",
    "adapter": "illustrativeMap",
    "libraryRef": "lib.leaflet",
    "status": "offline_adapter_reported_leaflet_alternative",
    "offlineFallbackRef": "resource.map.location"
  },
  "cmp.modal.base": {
    "componentRef": "cmp.modal.base",
    "strategy": "compose_overlay",
    "adapter": "dialog",
    "status": "candidate",
    "requirements": [
      "focus_or_accessibility_equivalent",
      "dismissible",
      "slots",
      "open_state",
      "dismiss_event"
    ]
  }
}
```

#### html

<!-- record: /technologies/tech.html_css_js/html -->
```json
{
  "structure": "DOM, named regions and slots"
}
```

#### css

<!-- record: /technologies/tech.html_css_js/css -->
```json
{
  "tokens": "custom properties",
  "rules": "CSS cascade",
  "responsive": "media/container queries"
}
```

#### javascript

<!-- record: /technologies/tech.html_css_js/javascript -->
```json
{
  "state": "observable store",
  "events": "declarative dispatch",
  "navigation": "screen registry",
  "dataProvider": "fixture or API adapter"
}
```

#### defaultComponentStrategy

<!-- record: /technologies/tech.html_css_js/defaultComponentStrategy -->
```json
"compose_primitives_from_universal_tree"
```

### 13.02 Next.js / Node.js / MongoDB

#### id

<!-- record: /technologies/tech.nextjs_node_mongodb/id -->
```json
"tech.nextjs_node_mongodb"
```

#### status

<!-- record: /technologies/tech.nextjs_node_mongodb/status -->
```json
"architecture_mapping_not_implementation"
```

#### primitiveMappings

<!-- record: /technologies/tech.nextjs_node_mongodb/primitiveMappings -->
```json
{
  "prim.container": {
    "adapter": "React DOM + CSS",
    "status": "candidate_equivalence"
  },
  "prim.text": {
    "adapter": "React text",
    "status": "candidate_equivalence"
  },
  "prim.heading": {
    "adapter": "React heading",
    "status": "candidate_equivalence"
  },
  "prim.image": {
    "adapter": "img / next/image when applicable",
    "status": "candidate_equivalence"
  },
  "prim.icon": {
    "adapter": "SVG component",
    "status": "candidate_equivalence"
  },
  "prim.button": {
    "adapter": "button / React handler",
    "status": "candidate_equivalence"
  },
  "prim.input": {
    "adapter": "controlled React input / fieldset",
    "status": "candidate_equivalence"
  },
  "prim.slot": {
    "adapter": "children / named props",
    "status": "candidate_equivalence"
  },
  "prim.repeat": {
    "adapter": "keyed list",
    "status": "candidate_equivalence"
  },
  "prim.conditional": {
    "adapter": "conditional JSX",
    "status": "candidate_equivalence"
  },
  "prim.overlay": {
    "adapter": "native dialog or Radix Dialog candidate",
    "status": "candidate_equivalence"
  },
  "prim.map_surface": {
    "adapter": "LocationMap / Leaflet",
    "status": "candidate_equivalence"
  }
}
```

#### libraries

<!-- record: /technologies/tech.nextjs_node_mongodb/libraries -->
```json
{
  "libraryRefs": [
    "lib.leaflet",
    "lib.radix_dialog",
    "lib.react_hook_form"
  ]
}
```

#### componentMappings

<!-- record: /technologies/tech.nextjs_node_mongodb/componentMappings -->
```json
{
  "cmp.map.location": {
    "componentRef": "cmp.map.location",
    "resourceRef": "resource.map.location",
    "adapter": "LocationMap",
    "libraryRef": "lib.leaflet",
    "status": "reported_in_source_not_verified",
    "offlineFallbackRef": "resource.map.location"
  },
  "cmp.modal.base": {
    "componentRef": "cmp.modal.base",
    "strategy": "compose_overlay",
    "adapter": "Radix Dialog or dialog",
    "status": "candidate",
    "requirements": [
      "focus_or_accessibility_equivalent",
      "dismissible",
      "slots",
      "open_state",
      "dismiss_event"
    ],
    "libraryRef": "lib.radix_dialog"
  }
}
```

#### nextjs

<!-- record: /technologies/tech.nextjs_node_mongodb/nextjs -->
```json
{
  "frontend": "App Router + React",
  "state": "React Context API",
  "clientBoundary": "interactive components",
  "data": "authorized server/client adapter",
  "styling": "Styled Components",
  "transport": "Axios"
}
```

#### nodejs

<!-- record: /technologies/tech.nextjs_node_mongodb/nodejs -->
```json
{
  "responsibility": "validation, authorization, domain operations",
  "operations": {
    "catalog": "/data/operations"
  },
  "status": "logical_contract_only"
}
```

#### mongodb

<!-- record: /technologies/tech.nextjs_node_mongodb/mongodb -->
```json
{
  "entityRefs": [
    "entity.account",
    "entity.professional",
    "entity.request",
    "entity.menu_item"
  ],
  "collections": {},
  "status": "not_provided"
}
```

#### defaultComponentStrategy

<!-- record: /technologies/tech.nextjs_node_mongodb/defaultComponentStrategy -->
```json
"compose_primitives_from_universal_tree"
```

### 13.03 Flutter / Firebase

#### id

<!-- record: /technologies/tech.flutter_firebase/id -->
```json
"tech.flutter_firebase"
```

#### status

<!-- record: /technologies/tech.flutter_firebase/status -->
```json
"suspended_reference_only"
```

#### primitiveMappings

<!-- record: /technologies/tech.flutter_firebase/primitiveMappings -->
```json
{
  "prim.container": {
    "adapter": "Container/Row/Column/Stack",
    "status": "candidate_equivalence"
  },
  "prim.text": {
    "adapter": "Text",
    "status": "candidate_equivalence"
  },
  "prim.heading": {
    "adapter": "Text + Semantics(header)",
    "status": "candidate_equivalence"
  },
  "prim.image": {
    "adapter": "Image / SVG adapter",
    "status": "candidate_equivalence"
  },
  "prim.icon": {
    "adapter": "Icon / SVG adapter",
    "status": "candidate_equivalence"
  },
  "prim.button": {
    "adapter": "TextButton / IconButton",
    "status": "candidate_equivalence"
  },
  "prim.input": {
    "adapter": "TextField / DropdownButton / Checkbox / Slider / Radio",
    "status": "candidate_equivalence"
  },
  "prim.slot": {
    "adapter": "Widget / WidgetBuilder",
    "status": "candidate_equivalence"
  },
  "prim.repeat": {
    "adapter": "ListView.builder / keyed widgets",
    "status": "candidate_equivalence"
  },
  "prim.conditional": {
    "adapter": "conditional widget",
    "status": "candidate_equivalence"
  },
  "prim.overlay": {
    "adapter": "DialogRoute / Drawer with modal barrier",
    "status": "candidate_equivalence"
  },
  "prim.map_surface": {
    "adapter": "flutter_map candidate",
    "status": "candidate_equivalence"
  }
}
```

#### libraries

<!-- record: /technologies/tech.flutter_firebase/libraries -->
```json
{
  "libraryRefs": [
    "lib.flutter_map",
    "lib.riverpod"
  ]
}
```

#### componentMappings

<!-- record: /technologies/tech.flutter_firebase/componentMappings -->
```json
{
  "cmp.map.location": {
    "componentRef": "cmp.map.location",
    "resourceRef": "resource.map.location",
    "adapter": "Flutter map adapter",
    "libraryRef": "lib.flutter_map",
    "status": "candidate",
    "offlineFallbackRef": "resource.map.location"
  },
  "cmp.modal.base": {
    "componentRef": "cmp.modal.base",
    "strategy": "compose_overlay",
    "adapter": "DialogRoute/showDialog",
    "status": "candidate",
    "requirements": [
      "focus_or_accessibility_equivalent",
      "dismissible",
      "slots",
      "open_state",
      "dismiss_event"
    ]
  }
}
```

#### flutter

<!-- record: /technologies/tech.flutter_firebase/flutter -->
```json
{
  "structure": "widgets and layout constraints",
  "state": "ChangeNotifier/ValueNotifier or Riverpod candidate"
}
```

#### dart

<!-- record: /technologies/tech.flutter_firebase/dart -->
```json
{
  "responsibility": "state, action dispatch and adapters"
}
```

#### firebaseAuth

<!-- record: /technologies/tech.flutter_firebase/firebaseAuth -->
```json
{
  "status": "not_provided"
}
```

#### cloudFirestore

<!-- record: /technologies/tech.flutter_firebase/cloudFirestore -->
```json
{
  "status": "not_provided",
  "collections": {}
}
```

#### storage

<!-- record: /technologies/tech.flutter_firebase/storage -->
```json
{
  "status": "not_provided"
}
```

#### defaultComponentStrategy

<!-- record: /technologies/tech.flutter_firebase/defaultComponentStrategy -->
```json
"compose_primitives_from_universal_tree"
```

### 13.04 Equivalência de capacidades

| Capacidade | HTML/CSS/JS | Next.js/React | Flutter | Contrato comum |
|---|---|---|---|---|
| Modal | `dialog` / camada acessível | Radix Dialog (candidato) | `DialogRoute` / `showDialog` | `cmp.modal.base`: open, dismissible, slot, dismiss |
| Menu lateral | CSS + overlay acessível | componente React + overlay | Drawer / rota modal | `cmp.drawer.base` e `cmp.menu.navigation` |
| Mapa | Leaflet 1.9.4 / ilustrativo | LocationMap + Leaflet (informado na fonte) | `flutter_map` (candidato) | `cmp.map.location`: resultados, raio, seleção, evento |
| Formulário | input, select, validação nativa | controles React; React Hook Form (candidato) | Form / TextFormField | valor, alteração, validação e estado |
| Estado | store observável JS | Context/useReducer | ChangeNotifier / Riverpod (candidato) | escopos, ações, derivação |
| Persistência | API ou Mock | Node.js + MongoDB | Firebase Auth / Firestore / Storage | entidades e operações autorizadas |

A equivalência é semântica, não garantia de aparência idêntica. A abertura/fechamento do drawer utiliza a mesma fonte de estado; a animação e métricas finais permanecem pendentes.

### 13.05 Padrões por tecnologia

<!-- record: /technologies/standards -->
```json
{
  "html": "Visualização declarativa e simulação local, sem escrita operacional.",
  "web": "Next.js App Router, TypeScript, React Context, Styled Components e Axios.",
  "backend": "Node.js, Express, JavaScript CommonJS, Mongoose e MongoDB. Autoridade sobre identidade, permissões e transições.",
  "flutter": "Referência futura, suspensa. Nenhuma implementação presumida.",
  "dependencies": "Aplicar COMP-001 e COMP-002. Documentar compatibilidade, versão, licença, lockfile, testes e justificativa antes de promover candidatas.",
  "quality": "Verificar tipos, build, SSR, hidratação, rotas protegidas, estados de erro e paridade de comportamento."
}
```

### 13.06 Estrutura dos repositórios

As raízes lógicas seguem o projeto do ZIP. As árvores abaixo detalham as aplicações web e API conforme AJ-ARQ-001 e o padrão v1.1. A escolha entre um monorepositório e repositórios Git separados continua em aberto.

<!-- record: /technologies/repositories -->
```json
{
  "topology": "logical_roots_git_split_pending",
  "frontend": {
    "root": "aplicacoes/nextjs/frontend/",
    "paths": [
      "public/",
      "public/favicon.ico",
      "public/[recursos da identidade da aplicação]",
      "src/",
      "src/app/",
      "src/app/@types/",
      "src/app/@types/index.d.ts",
      "src/app/@types/styled.d.ts",
      "src/app/@types/[tipos por domínio].d.ts",
      "src/app/auth/",
      "src/app/auth/[domínio]/index.ts",
      "src/app/components/",
      "src/app/components/Headers/",
      "src/app/components/modais/",
      "src/app/components/[componentes reutilizáveis]/",
      "src/app/hooks/",
      "src/app/hooks/useDocumentLoaded.ts",
      "src/app/hooks/useStorage.ts",
      "src/app/hooks/useModal.ts",
      "src/app/hooks/usePasswordVisibility.tsx",
      "src/app/lib/",
      "src/app/lib/[utilidades internas, sem segredos no cliente]",
      "src/app/services/",
      "src/app/services/api.tsx",
      "src/app/store/",
      "src/app/store/Context.ts",
      "src/app/store/Provider.tsx",
      "src/app/styles/",
      "src/app/styles/theme.ts",
      "src/app/styles/global.ts",
      "src/app/styles/headers.ts",
      "src/app/styles/[estilos por tela ou domínio].ts",
      "src/app/utils/",
      "src/app/utils/AlertService.tsx",
      "src/app/utils/storage.ts",
      "src/app/utils/[funções compartilhadas].ts",
      "src/app/withAuth/",
      "src/app/withAuth/index.tsx",
      "src/app/[rota da aplicação]/",
      "src/app/[rota da aplicação]/page.tsx",
      "src/app/[rota da aplicação]/main.tsx",
      "src/app/components/ErrorFallback.tsx",
      "src/app/layout.tsx",
      "src/app/Loading.tsx",
      "src/app/error.tsx",
      "src/app/page.tsx",
      "src/app/main.tsx",
      ".env.example",
      ".env.local",
      ".gitignore",
      ".nvmrc",
      "next.config.mjs",
      "tsconfig.json",
      "prettier.config.mjs",
      "package.json",
      "package-lock.json",
      "README.md"
    ],
    "page": "page.tsx servidor renderiza Main. main.tsx obrigatório em toda página, inclusive raiz. use client somente na fronteira interativa."
  },
  "backend": {
    "root": "aplicacoes/nextjs/backend/",
    "paths": [
      "src/",
      "src/config/",
      "src/config/database.js",
      "src/controller/",
      "src/controller/[domínio]/index.js",
      "src/model/",
      "src/model/[domínio]/index.js",
      "src/routes/",
      "src/routes/[domínio]/index.js",
      "src/middlewares/",
      "src/middlewares/authenticate.js",
      "src/middlewares/authorize.js",
      "src/middlewares/errorHandler.js",
      "src/utils/",
      "src/utils/[funções compartilhadas].js",
      "src/index.js",
      ".env",
      ".env.example",
      ".gitignore",
      ".nvmrc",
      "package.json",
      "package-lock.json",
      "Procfile",
      "README.md"
    ],
    "middleware": "Extensão proposta, sem duplicar validações."
  },
  "mock": {
    "root": "aplicacoes/mock/",
    "purpose": "Assistência, integrações simuladas e painel segregado."
  },
  "prototype": {
    "root": "prototipo/",
    "purpose": "Referência visual e renderização declarativa."
  },
  "flutter": {
    "root": "aplicacoes/flutter/",
    "status": "suspended"
  },
  "environment": "Versionar apenas exemplos sem valores sensíveis. Excluir .env e .env.local.",
  "workflow": [
    "page.tsx",
    "main.tsx",
    "auth/[domínio]/index.ts",
    "services/api.tsx",
    "routes",
    "middlewares",
    "controller",
    "model",
    "MongoDB"
  ]
}
```

#### 13.06.1 Front-end web · FE-01

```text
frontend/
├── public/
│   ├── favicon.ico
│   └── [recursos da identidade da aplicação]
├── src/
│   └── app/
│       ├── @types/
│       │   ├── index.d.ts
│       │   ├── styled.d.ts
│       │   └── [tipos por domínio].d.ts
│       ├── auth/
│       │   └── [domínio]/index.ts
│       ├── components/
│       │   ├── Headers/
│       │   ├── modais/
│       │   └── [componentes reutilizáveis]/
│       ├── hooks/
│       │   ├── useDocumentLoaded.ts
│       │   ├── useStorage.ts
│       │   ├── useModal.ts
│       │   └── usePasswordVisibility.tsx
│       ├── lib/
│       │   └── [utilidades internas, sem segredos no cliente]
│       ├── services/
│       │   └── api.tsx
│       ├── store/
│       │   ├── Context.ts
│       │   └── Provider.tsx
│       ├── styles/
│       │   ├── theme.ts
│       │   ├── global.ts
│       │   ├── headers.ts
│       │   └── [estilos por tela ou domínio].ts
│       ├── utils/
│       │   ├── AlertService.tsx
│       │   ├── storage.ts
│       │   └── [funções compartilhadas].ts
│       ├── withAuth/
│       │   └── index.tsx
│       ├── [rota da aplicação]/
│       │   ├── page.tsx
│       │   └── main.tsx
│       ├── components/ErrorFallback.tsx (correção proposta)
│       ├── layout.tsx
│       ├── Loading.tsx
│       ├── error.tsx
│       ├── page.tsx
│       └── main.tsx
├── .env.example
├── .env.local (não versionado)
├── .gitignore
├── .nvmrc                        # Node.js aprovado na matriz
├── next.config.mjs
├── tsconfig.json
├── prettier.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

| Pasta | Responsabilidade | Restrição |
|---|---|---|
| `@types` | Contratos, interfaces, tipos e extensão do tema | Não desativar tipos de bibliotecas |
| `auth` | Funções de comunicação por domínio, inclusive operações que não são login | Não confundir com autorização real |
| `components` | Header, menu, modal, campos e componentes reutilizáveis | Não duplicar componente compartilhado |
| `hooks` | Lógica React reutilizável | Não usar hooks fora de componentes/hooks |
| `lib` | Infraestrutura interna, quando necessária | Não reproduzir controllers e models privados no navegador |
| `services` | Configuração do transporte HTTP | Não espalhar instâncias Axios |
| `store` | Contrato e implementação do contexto | Não guardar segredos ou todo o banco |
| `styles` | Tema, estilos globais e específicos | Não duplicar tokens visuais |
| `utils` | Funções auxiliares e adaptadores | Não concentrar regras de negócio da API |
| `withAuth` | HOCs de proteção de interface | Não substituir segurança no servidor |

**Rotas e conteúdo.** A regra FE-PAGE-001 do padrão técnico v1.1 do ZIP prevalece sobre a opção de página simples do anexo. Toda página, inclusive a raiz, possui `page.tsx` servidor e `main.tsx`. O primeiro entrega Main. O segundo organiza o conteúdo e recebe `use client` apenas quando necessário. O layout mantém o cabeçalho, o menu e os provedores compartilhados.

**Cuidados de implementação.** Verificar a pasta `@types` no build antes de decidir por `_types`. Manter um único Loading global. Se a raiz exigir `loading.tsx`, mover o componente para `components/Loading.tsx` e reutilizá-lo para evitar colisão de nomes.

#### 13.06.2 API · BE-01

```text
backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controller/
│   │   └── [domínio]/index.js
│   ├── model/
│   │   └── [domínio]/index.js
│   ├── routes/
│   │   └── [domínio]/index.js
│   ├── middlewares/
│   │   ├── authenticate.js
│   │   ├── authorize.js
│   │   └── errorHandler.js
│   ├── utils/
│   │   └── [funções compartilhadas].js
│   └── index.js
├── .env (não versionado)
├── .env.example
├── .gitignore
├── .nvmrc                        # Node.js aprovado na matriz
├── package.json
├── package-lock.json
├── Procfile (somente se o deploy exigir)
└── README.md
```

| Camada | Responsabilidade |
|---|---|
| index.js | Inicializar ambiente, Express, middlewares, rotas e conexão |
| config | Configuração de infraestrutura e banco |
| routes | Declarar método, caminho, middlewares e controller |
| controller | Validar entrada, coordenar regras do domínio, responder HTTP |
| model | Schemas, relacionamentos e persistência |
| middlewares | Autenticação, autorização, validações transversais e erros |
| utils | Funções reutilizáveis sem estado de requisição global |

Os módulos por domínio acompanham os contratos de 15.01. Autenticação, autorização e tratamento de falhas ficam em pontos compartilhados. Os três arquivos de middleware são uma proposta de organização. O Procfile depende do ambiente de publicação.

#### 13.06.3 Exemplo de distribuição de responsabilidades

| Alteração da Home | Onde tratar |
|---|---|
| Entrada da rota e conteúdo | `src/app/cliente/page.tsx` e `src/app/cliente/main.tsx` |
| Cartões e mapa reutilizáveis | `src/app/components/` e estilos compartilhados |
| Busca de profissionais | `src/app/auth/comercial/index.ts` usa `src/app/services/api.tsx` |
| Autorização e consulta | API em `src/routes/`, `src/middlewares/`, `src/controller/comercial/index.js` e `src/model/comercial/index.js` |
| Simulação assistida | `aplicacoes/mock/` chama a API normal com o participante autorizado |

As árvores representam a estrutura de destino. Itens entre colchetes são parâmetros. Criar apenas pastas que tenham responsabilidade concreta. O Markdown continua fora do código das telas e a matriz em 09.04 orienta a revisão dos consumidores.

### 13.07 Inventário técnico do snapshot

Os arquivos abaixo existem no ZIP enviado. Esta evidência demonstra correspondência estrutural, não homologação visual ou funcional.

<!-- record: /technologies/repositoryEvidence -->
```json
{
  "snapshot": "acompanhamento_advogadoJa_plus-main (13).zip",
  "frontendDependencies": {
    "axios": "1.x",
    "next": "16.x",
    "react": "19.x",
    "react-dom": "19.x",
    "react-error-boundary": "6.x",
    "react-phone-number-input": "^3.4.18",
    "styled-components": "6.x"
  },
  "notes": "Especificações de versão do manifesto, não versão resolvida do lockfile. Alternativas do catálogo são candidatas; não instalar automaticamente.",
  "sharedLoading": {
    "paths": [
      "aplicacoes/nextjs/frontend/src/app/Loading.tsx",
      "aplicacoes/nextjs/frontend/src/app/components/Loading.tsx",
      "aplicacoes/nextjs/frontend/src/app/components/RemoteStatus.tsx",
      "aplicacoes/nextjs/frontend/src/app/hooks/useRemoteData.ts",
      "aplicacoes/nextjs/frontend/src/app/components/ErrorFallback.tsx"
    ],
    "policy": "Identificar qual exportação é reutilizada pela rota; Loading para carregamento, RemoteStatus para erro e opção de tentar novamente. Evitar dois indicadores para a mesma operação."
  },
  "styleSources": [
    "aplicacoes/nextjs/frontend/src/app/styles/theme.ts",
    "aplicacoes/nextjs/frontend/src/app/styles/global.ts",
    "aplicacoes/nextjs/frontend/src/app/styles/forms.ts"
  ],
  "htmlEngines": [
    "prototipo/motores/apresentacao.js",
    "prototipo/motores/motor_visualizador.js"
  ],
  "status": "observed_inventory_not_runtime_verified"
}
```

## 14. Rotas e navegação

### 14.01 Configuração de navegação por área

<!-- record: /data/navigation -->
```json
{
  "data.navigation.client": {
    "id": "data.navigation.client",
    "area": "Cliente",
    "items": {
      "ref": "data.menuItems"
    },
    "settings": {
      "ref": "data.menuSettings"
    },
    "footer": {
      "ref": "data.menuFooter"
    }
  }
}
```

### 14.02 Permissões

<!-- record: /data/permissions -->
```json
{
  "status": "client_policy_specified_adapter_pending",
  "previewScope": "module.client",
  "production": "deny_without_authorization",
  "previewAreas": [
    "Cliente"
  ],
  "implementationChecks": [
    "sessão válida",
    "área autorizada",
    "permissão para a operação",
    "titularidade ou vínculo válido com o registro",
    "revalidar no servidor inclusive em acesso direto"
  ],
  "denied": "Bloquear operação e não expor dados privados.",
  "decisionRefs": [
    "DEC-SEG-001",
    "DEC-0001",
    "DEC-EDU-006"
  ]
}
```

### 14.03 Matriz de rotas por tela

O ID da tela é independente do caminho de URL. O protótipo resolve o ID internamente. O Next utiliza a rota nativa observada. Parâmetros e regras de autorização exigem verificação no código e no runtime.

<!-- record: /data/routeMapping -->
```json
{
  "screen.client_home": {
    "nextRoute": "/cliente",
    "htmlScreen": "screen.client_home",
    "status": "route_observed"
  },
  "screen.professional_profile": {
    "nextRoute": "/cliente/profissional",
    "htmlScreen": "screen.professional_profile",
    "status": "route_observed"
  },
  "screen.client_requests": {
    "nextRoute": "/cliente/solicitacoes",
    "htmlScreen": "screen.client_requests",
    "status": "route_observed"
  },
  "screen.client_request_detail": {
    "nextRoute": "/cliente/solicitacoes/detalhe",
    "htmlScreen": "screen.client_request_detail",
    "status": "route_observed"
  },
  "screen.client_contacts": {
    "nextRoute": "/cliente/contatos",
    "htmlScreen": "screen.client_contacts",
    "status": "route_observed"
  },
  "screen.client_profile": {
    "nextRoute": "/conta/perfil",
    "htmlScreen": "screen.client_profile",
    "status": "route_observed"
  },
  "screen.plans": {
    "nextRoute": "/planos",
    "htmlScreen": "screen.plans",
    "status": "route_observed"
  },
  "screen.client_settings": {
    "nextRoute": "/conta/configuracoes",
    "htmlScreen": "screen.client_settings",
    "status": "route_observed"
  },
  "screen.client_location": {
    "nextRoute": "/cliente/localizacao",
    "htmlScreen": "screen.client_location",
    "status": "route_observed"
  }
}
```

## 15. Serviços e integrações

### 15.01 Operações e contratos de serviços

Contratos lógicos propostos para o adaptador. O caminho da busca é documentado no README do Backend. Caminho nulo indica que o vínculo técnico precisa de verificação. Para todas as operações, validar sessão e escopo, distinguir carregamento, sucesso, ausência de resultados, falha, acesso negado e conflito. Não confirmar uma escrita até o retorno da autoridade responsável.

<!-- record: /data/operations -->
```json
{
  "operation.search": {
    "id": "operation.search",
    "kind": "consulta",
    "input": "filtros, referência confirmada",
    "result": "profissionais elegíveis, distância e ponto público",
    "endpointCandidate": "/v1/professionals"
  },
  "operation.submit": {
    "id": "operation.submit",
    "kind": "escrita",
    "input": "profissional, tipo, área, canais, descrição opcional e chave de idempotência",
    "result": "solicitação pendente ou existente",
    "endpointCandidate": null
  },
  "operation.listRequests": {
    "id": "operation.listRequests",
    "kind": "consulta",
    "input": "filtro de estado",
    "result": "solicitações do titular",
    "endpointCandidate": null
  },
  "operation.readRequest": {
    "id": "operation.readRequest",
    "kind": "consulta",
    "input": "ID da solicitação",
    "result": "estado vigente e ações permitidas",
    "endpointCandidate": null
  },
  "operation.cancel": {
    "id": "operation.cancel",
    "kind": "escrita",
    "input": "ID e versão pendente",
    "result": "Cancelada",
    "endpointCandidate": null
  },
  "operation.close": {
    "id": "operation.close",
    "kind": "escrita",
    "input": "ID e versão aceita, motivo privado opcional",
    "result": "Encerrada",
    "endpointCandidate": null
  },
  "operation.review": {
    "id": "operation.review",
    "kind": "escrita",
    "input": "ID encerrado, nota geral de 1 a 5 e dados opcionais",
    "result": "avaliação do titular",
    "endpointCandidate": null
  },
  "operation.listContacts": {
    "id": "operation.listContacts",
    "kind": "consulta",
    "input": "sessão e filtro de atendimento",
    "result": "canais permitidos",
    "endpointCandidate": null
  },
  "operation.openChannel": {
    "id": "operation.openChannel",
    "kind": "local",
    "input": "ID e canal autorizado",
    "result": "abertura externa sem mudança de estado",
    "endpointCandidate": null
  },
  "operation.saveProfile": {
    "id": "operation.saveProfile",
    "kind": "escrita",
    "input": "diferenças e reautenticação quando exigida",
    "result": "perfil confirmado ou alteração pendente",
    "endpointCandidate": null
  },
  "operation.listPlans": {
    "id": "operation.listPlans",
    "kind": "consulta",
    "input": "contexto da conta",
    "result": "ofertas e direitos efetivos separados",
    "endpointCandidate": null
  },
  "operation.savePreferences": {
    "id": "operation.savePreferences",
    "kind": "escrita",
    "input": "campos modificados",
    "result": "preferências confirmadas",
    "endpointCandidate": null
  },
  "operation.saveLocation": {
    "id": "operation.saveLocation",
    "kind": "escrita",
    "input": "origem e referência escolhida",
    "result": "localização confirmada",
    "endpointCandidate": null
  }
}
```

### 15.02 Eventos e transições compartilhadas

<!-- record: /data/transitions -->
```json
{
  "request": [
    {
      "origin": "Pendente",
      "event": "aceitar",
      "actor": "Advogado",
      "target": "Aceita"
    },
    {
      "origin": "Pendente",
      "event": "recusar",
      "actor": "Advogado",
      "target": "Recusada"
    },
    {
      "origin": "Pendente",
      "event": "cancelar",
      "actor": "Cliente",
      "target": "Cancelada"
    },
    {
      "origin": "Pendente",
      "event": "expirar",
      "actor": "Servidor",
      "target": "Expirada"
    },
    {
      "origin": "Aceita",
      "event": "encerrar",
      "actor": "Cliente ou Advogado",
      "target": "Encerrada"
    }
  ],
  "terminal": [
    "Recusada",
    "Cancelada",
    "Encerrada",
    "Expirada"
  ],
  "onConflict": "Reconsultar o mesmo ID, preservar o resultado confirmado e avisar o usuário.",
  "events": {
    "area.expand": "Somente expansão local.",
    "area.enter": "Verificar autorização antes de trocar o contexto.",
    "request.updated": "Invalidar lista, detalhe e contatos vinculados ao ID.",
    "session.end": "Descartar seleções privadas e filtros da sessão."
  },
  "decisionRefs": [
    "DEC-SOL-003",
    "DEC-SOL-004",
    "DEC-SOL-011",
    "DEC-AUTH-007"
  ]
}
```

## 16. App Mock

### 16.01 Arquitetura

<!-- record: /appMock/architecture -->
```json
{
  "id": "app.mock",
  "role": "preview_fixtures_and_assisted_testing",
  "productionWrites": false,
  "status": "specified_not_implemented_here",
  "separation": "Prévia local isolada. Homologação integrada com API e dados separados de produção."
}
```

### 16.02 Painel administrativo

<!-- record: /appMock/admin -->
```json
{
  "status": "contract_only_external_panel",
  "screenRefs": [],
  "features": [
    "Consultar população fictícia e selecionar participante autorizado",
    "Auxiliar testes pela API comum",
    "Simular integrações e registrar intervenções administrativas",
    "Restaurar individualmente usuários iniciais elegíveis"
  ],
  "excluded": [
    "acesso direto ao MongoDB",
    "reset geral",
    "rotas administrativas no frontend comercial"
  ]
}
```

### 16.03 Perfis fictícios

<!-- record: /appMock/profiles -->
```json
{
  "mock.profile.client": {
    "id": "mock.profile.client",
    "fixtureRef": "fixture.account",
    "initialScreenRef": "screen.client_home"
  }
}
```

### 16.04 Fixtures

<!-- record: /appMock/fixtures -->
```json
{
  "fixture.menuItems": {
    "id": "fixture.menuItems",
    "value": [
      {
        "label": "Início",
        "screenRef": "screen.client_home",
        "id": "fixture.menuItems.01"
      },
      {
        "label": "Localização",
        "screenRef": "screen.client_location",
        "id": "fixture.menuItems.02"
      },
      {
        "label": "Minhas solicitações",
        "screenRef": "screen.client_requests",
        "id": "fixture.menuItems.03"
      },
      {
        "label": "Contatos liberados",
        "screenRef": "screen.client_contacts",
        "id": "fixture.menuItems.04"
      },
      {
        "label": "Meu perfil",
        "screenRef": "screen.client_profile",
        "id": "fixture.menuItems.05"
      },
      {
        "label": "Planos",
        "screenRef": "screen.plans",
        "id": "fixture.menuItems.06"
      }
    ],
    "scope": "simulation"
  },
  "fixture.professionals": {
    "id": "fixture.professionals",
    "value": [
      {
        "initials": "RC",
        "title": "Dr. Rafael Costa",
        "detail": "OAB/SP 445566 · Criminal · Trabalhista · 0,6 km",
        "areas": [
          "Criminal",
          "Trabalhista"
        ],
        "types": [
          "Consultoria",
          "Contato prioritário"
        ],
        "status": "Online",
        "distanceKm": 0.6,
        "point": [
          43,
          36
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.01"
      },
      {
        "initials": "RS",
        "title": "Ravi Simulação",
        "detail": "OAB/SE HOM00006 · Cível · Trabalhista · 1,0 km",
        "areas": [
          "Cível",
          "Trabalhista"
        ],
        "types": [
          "Consultoria",
          "Contato prioritário"
        ],
        "status": "Online",
        "distanceKm": 1,
        "point": [
          49,
          61
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.02"
      },
      {
        "initials": "TS",
        "title": "Téo Simulação",
        "detail": "OAB/SE HOM00009 · Cível · 1,3 km",
        "areas": [
          "Cível"
        ],
        "types": [
          "Consultoria",
          "Contato prioritário"
        ],
        "status": "Online",
        "distanceKm": 1.3,
        "point": [
          36,
          49
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.03"
      },
      {
        "initials": "AS",
        "title": "Dra. Ana Souza",
        "detail": "OAB/SP 123456 · Criminal · Cível · 1,6 km",
        "areas": [
          "Criminal",
          "Cível"
        ],
        "types": [
          "Consultoria",
          "Contato prioritário"
        ],
        "status": "Online",
        "distanceKm": 1.6,
        "point": [
          59,
          42
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.04"
      },
      {
        "initials": "SC",
        "title": "Sara Cenário",
        "detail": "OAB/SE HOM00008 · Cível · 1,9 km",
        "areas": [
          "Cível"
        ],
        "types": [
          "Consultoria",
          "Contato prioritário"
        ],
        "status": "Online",
        "distanceKm": 1.9,
        "point": [
          55,
          70
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.05"
      },
      {
        "initials": "BL",
        "title": "Dra. Beatriz Lima",
        "detail": "OAB/SP 778899 · Família · Cível · 2,5 km",
        "areas": [
          "Família",
          "Cível"
        ],
        "types": [
          "Consultoria"
        ],
        "status": "Offline",
        "distanceKm": 2.5,
        "point": [
          31,
          60
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.06"
      },
      {
        "initials": "BE",
        "title": "Breno Exemplo",
        "detail": "OAB/SE HOM00007 · Família · 3,6 km",
        "areas": [
          "Família"
        ],
        "types": [
          "Consultoria"
        ],
        "status": "Offline",
        "distanceKm": 3.6,
        "point": [
          66,
          55
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.07"
      },
      {
        "initials": "TF",
        "title": "Dra. Tainá Freitas",
        "detail": "OAB/SP 334455 · Criminal · Consumidor · 4,4 km",
        "areas": [
          "Criminal",
          "Consumidor"
        ],
        "types": [
          "Consultoria"
        ],
        "status": "Offline",
        "distanceKm": 4.4,
        "point": [
          72,
          36
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.08"
      },
      {
        "initials": "MV",
        "title": "Dr. Marcos Vieira",
        "detail": "OAB/SP 223344 · Trabalhista · Empresarial · 4,8 km",
        "areas": [
          "Trabalhista",
          "Empresarial"
        ],
        "types": [
          "Consultoria",
          "Contato prioritário"
        ],
        "status": "Online",
        "distanceKm": 4.8,
        "point": [
          21,
          43
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.09"
      },
      {
        "initials": "PA",
        "title": "Dra. Paula Almeida",
        "detail": "OAB/SP 554433 · Direito Intelectual · Empresarial · 6,7 km",
        "areas": [
          "Direito Intelectual",
          "Empresarial"
        ],
        "types": [
          "Consultoria",
          "Contato prioritário"
        ],
        "status": "Online",
        "distanceKm": 6.7,
        "point": [
          26,
          77
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.10"
      },
      {
        "initials": "BN",
        "title": "Dr. Bruno Nunes",
        "detail": "OAB/SP 118822 · Bancário · Tributário · 6,9 km",
        "areas": [
          "Bancário",
          "Tributário"
        ],
        "types": [
          "Consultoria",
          "Contato prioritário"
        ],
        "status": "Online",
        "distanceKm": 6.9,
        "point": [
          76,
          68
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.11"
      },
      {
        "initials": "DG",
        "title": "Dr. Diego Gomes",
        "detail": "OAB/SP 762211 · Trânsito · Cível · 7,5 km",
        "areas": [
          "Trânsito",
          "Cível"
        ],
        "types": [
          "Consultoria"
        ],
        "status": "Offline",
        "distanceKm": 7.5,
        "point": [
          82,
          48
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.12"
      },
      {
        "initials": "CS",
        "title": "Dr. Caio Santos",
        "detail": "OAB/SE 667788 · Trabalhista · Previdenciário · 12,5 km",
        "areas": [
          "Trabalhista",
          "Previdenciário"
        ],
        "types": [
          "Consultoria",
          "Contato prioritário"
        ],
        "status": "Online",
        "distanceKm": 12.5,
        "point": [
          15,
          28
        ],
        "screenRef": "screen.professional_profile",
        "id": "fixture.professionals.13"
      }
    ],
    "scope": "simulation"
  },
  "fixture.requests": {
    "id": "fixture.requests",
    "value": [
      {
        "title": "Cível",
        "detail": "Consultoria · Ravi Simulação",
        "status": "Expirada",
        "screenRef": "screen.client_request_detail",
        "id": "fixture.requests.01"
      },
      {
        "title": "Cível",
        "detail": "Atendimento fictício de homologação",
        "status": "Encerrada",
        "screenRef": "screen.client_request_detail",
        "id": "fixture.requests.02"
      }
    ],
    "scope": "simulation"
  },
  "fixture.account": {
    "id": "fixture.account",
    "value": {
      "name": "Mara Cenário",
      "initials": "MC",
      "area": "Cliente"
    },
    "scope": "simulation"
  },
  "fixture.menuSettings": {
    "id": "fixture.menuSettings",
    "value": [
      {
        "label": "Configurações",
        "screenRef": "screen.client_settings",
        "id": "fixture.menuSettings.01"
      },
      {
        "label": "Suporte",
        "previewOnly": true,
        "id": "fixture.menuSettings.02"
      }
    ],
    "scope": "simulation"
  },
  "fixture.menuFooter": {
    "id": "fixture.menuFooter",
    "value": [
      {
        "label": "Sair",
        "previewOnly": true,
        "id": "fixture.menuFooter.01"
      },
      {
        "label": "Sair de todos os dispositivos",
        "previewOnly": true,
        "id": "fixture.menuFooter.02"
      }
    ],
    "scope": "simulation"
  }
}
```

### 16.05 Cenários

<!-- record: /appMock/scenarios -->
```json
{
  "mock.scenario.client_home.initial": {
    "id": "mock.scenario.client_home.initial",
    "screenRef": "screen.client_home",
    "stateRef": "state.client_home.initial"
  },
  "mock.scenario.client_home.expanded_radius": {
    "id": "mock.scenario.client_home.expanded_radius",
    "screenRef": "screen.client_home",
    "stateRef": "state.client_home.expanded_radius"
  },
  "mock.scenario.client_home.online_only": {
    "id": "mock.scenario.client_home.online_only",
    "screenRef": "screen.client_home",
    "stateRef": "state.client_home.online_only"
  },
  "mock.scenario.client_home.no_results": {
    "id": "mock.scenario.client_home.no_results",
    "screenRef": "screen.client_home",
    "stateRef": "state.client_home.no_results"
  },
  "mock.scenario.client_requests.history": {
    "id": "mock.scenario.client_requests.history",
    "screenRef": "screen.client_requests",
    "stateRef": "state.client_requests.history"
  },
  "mock.scenario.client_requests.empty": {
    "id": "mock.scenario.client_requests.empty",
    "screenRef": "screen.client_requests",
    "stateRef": "state.client_requests.empty"
  },
  "mock.scenario.client_home.combined": {
    "id": "mock.scenario.client_home.combined",
    "screenRef": "screen.client_home",
    "stateRef": "state.client_home.combined"
  },
  "mock.scenario.client_requests.lifecycle": {
    "id": "mock.scenario.client_requests.lifecycle",
    "screenRef": "screen.client_requests",
    "stateRef": "state.client_requests.lifecycle"
  }
}
```

### 16.06 APIs simuladas

<!-- record: /appMock/apis -->
```json
{
  "status": "logical_mapping_only",
  "operationRefs": [
    "operation.search",
    "operation.submit",
    "operation.listRequests",
    "operation.readRequest",
    "operation.cancel",
    "operation.close",
    "operation.review",
    "operation.listContacts",
    "operation.openChannel",
    "operation.saveProfile",
    "operation.listPlans",
    "operation.savePreferences",
    "operation.saveLocation"
  ],
  "simulation": "Na prévia, consultas usam fixtures. Operações de escrita ficam desativadas. No teste integrado o Mock usa as operações normais do Backend."
}
```

### 16.07 Integração com backend

<!-- record: /appMock/backendIntegration -->
```json
{
  "status": "specified_unverified",
  "mode": "backend",
  "legacy": "Modo direto mock somente por seleção explícita e isolada. Sem fallback automático.",
  "authority": "Backend e MongoDB de homologação",
  "identity": "Respeitar escopo do participante e registrar a intervenção. Sem credenciais no documento."
}
```

### 16.08 População inicial e restauração

Os dados de 16.04 servem à prévia. A população de homologação exige referência inicial própria. Os cenários de 16.05 aplicam alterações temporárias na sessão de teste.

<!-- record: /appMock/restore -->
```json
{
  "decisionRefs": [
    "DEC-V9-03",
    "DEC-V9-04",
    "DEC-V9-05",
    "DEC-V9-06",
    "DEC-V9-08"
  ],
  "eligible": "Somente membro identificado da população inicial fictícia de homologação.",
  "steps": [
    "Identificar registro, estado original, histórico e vínculos.",
    "Verificar quais alterações as APIs comuns permitem desfazer.",
    "Interromper e relatar impedimentos antes de qualquer restauração parcial.",
    "Com autorização, restaurar apenas os registros elegíveis e verificar vínculos e IDs."
  ],
  "never": [
    "alterar terceiros indiscriminadamente",
    "restaurar novos cadastros",
    "criar endpoint especial de reset",
    "atingir produção"
  ]
}
```

## 17. Jornadas e estados

J04 orienta a navegação autenticada; J03 descreve a entrada e H01 é homologação transversal. Não interpretar casos independentes como uma sequência única.

### 17.01 Jornadas de navegação

<!-- record: /journeys/journey.client_pilot -->
```json
{
  "id": "journey.client_pilot",
  "label": "Home Cliente e telas relacionadas",
  "initialScreenRef": "screen.client_home",
  "screenRefs": [
    "screen.client_home",
    "screen.professional_profile",
    "screen.client_requests",
    "screen.client_request_detail",
    "screen.client_contacts",
    "screen.client_profile",
    "screen.plans",
    "screen.client_settings",
    "screen.client_location"
  ],
  "knownTransitions": [
    {
      "fromScreenRef": "screen.client_home",
      "actionRef": "act.client_home.openProfessional",
      "screenRef": "screen.professional_profile"
    },
    {
      "fromScreenRef": "screen.client_requests",
      "actionRef": "act.client_requests.openRequest",
      "screenRef": "screen.client_request_detail"
    },
    {
      "fromScreenRef": "screen.client_request_detail",
      "actionRef": "act.client_request_detail.navigate_action_2",
      "screenRef": "screen.client_requests"
    }
  ],
  "orderedSteps": [],
  "status": "partial_j04_independent_paths",
  "decisionRefs": [
    "DEC-JOR-003"
  ],
  "sourceJourney": "J04",
  "entryContext": "J03",
  "orderedStepsPolicy": "Sem encadeamento global. Executar apenas transições com ação e destino resolvidos. Os passos externos servem à rastreabilidade."
}
```

### 17.02 Cenários alternativos

O recorte de J03 cobre entrada automática, manual, permissão negada e correção. Em J04, use C04 para busca, C05 para lista e detalhe, C06 para contatos, C07 e C08 para transições, C09 para perfil, C10 para planos e C12 para configurações.

`sourceState` é o índice na origem. `externalScreen` marca uma dependência fora do piloto. Uma correspondência de ID não garante equivalência de estado. Minha localização é uma tela própria do V2 e não foi fundida com o onboarding.

<!-- record: /journeys/sourcePaths -->
```json
{
  "J03": [
    {
      "sourcePath": "principal-onb",
      "title": "Cadastro + localização automática",
      "steps": [
        {
          "sourceStep": "principal-09",
          "sourceState": 0,
          "externalScreen": "login"
        },
        {
          "sourceStep": "principal-10",
          "sourceState": 0,
          "externalScreen": "client_onboarding_location"
        },
        {
          "sourceStep": "principal-11",
          "sourceState": 0,
          "externalScreen": "client_location_confirm"
        },
        {
          "sourceStep": "principal-12",
          "sourceState": 0,
          "externalScreen": "client_contact_preferences"
        },
        {
          "sourceStep": "principal-onb-aceites",
          "sourceState": 0,
          "externalScreen": "consents"
        },
        {
          "sourceStep": "principal-13",
          "sourceState": 0,
          "externalScreen": "client_onboarding_complete"
        },
        {
          "sourceStep": "principal-14",
          "sourceState": 0,
          "screenRef": "screen.client_home"
        }
      ]
    },
    {
      "sourcePath": "manual-onb",
      "title": "Localização manual",
      "steps": [
        {
          "sourceStep": "manual-09",
          "sourceState": 0,
          "externalScreen": "login"
        },
        {
          "sourceStep": "manual-10",
          "sourceState": 0,
          "externalScreen": "client_onboarding_location"
        },
        {
          "sourceStep": "manual-11",
          "sourceState": 0,
          "externalScreen": "client_location_manual"
        },
        {
          "sourceStep": "manual-12",
          "sourceState": 0,
          "externalScreen": "client_location_confirm"
        },
        {
          "sourceStep": "manual-13",
          "sourceState": 0,
          "externalScreen": "client_contact_preferences"
        },
        {
          "sourceStep": "manual-onb-aceites",
          "sourceState": 0,
          "externalScreen": "consents"
        },
        {
          "sourceStep": "manual-14",
          "sourceState": 0,
          "externalScreen": "client_onboarding_complete"
        },
        {
          "sourceStep": "manual-15",
          "sourceState": 0,
          "screenRef": "screen.client_home"
        }
      ]
    },
    {
      "sourcePath": "negada-onb",
      "title": "Permissão negada / caminho manual",
      "steps": [
        {
          "sourceStep": "negada-09",
          "sourceState": 0,
          "externalScreen": "login"
        },
        {
          "sourceStep": "negada-10",
          "sourceState": 0,
          "externalScreen": "client_onboarding_location"
        },
        {
          "sourceStep": "negada-11",
          "sourceState": 0,
          "externalScreen": "client_location_unavailable"
        },
        {
          "sourceStep": "negada-12",
          "sourceState": 0,
          "externalScreen": "client_location_manual"
        },
        {
          "sourceStep": "negada-13",
          "sourceState": 0,
          "externalScreen": "client_location_confirm"
        },
        {
          "sourceStep": "negada-14",
          "sourceState": 0,
          "externalScreen": "client_contact_preferences"
        },
        {
          "sourceStep": "negada-onb-aceites",
          "sourceState": 0,
          "externalScreen": "consents"
        },
        {
          "sourceStep": "negada-15",
          "sourceState": 0,
          "externalScreen": "client_onboarding_complete"
        },
        {
          "sourceStep": "negada-16",
          "sourceState": 0,
          "screenRef": "screen.client_home"
        }
      ]
    },
    {
      "sourcePath": "alterar-onb",
      "title": "Alterar cidade detectada",
      "steps": [
        {
          "sourceStep": "alterar-09",
          "sourceState": 0,
          "externalScreen": "login"
        },
        {
          "sourceStep": "alterar-10",
          "sourceState": 0,
          "externalScreen": "client_onboarding_location"
        },
        {
          "sourceStep": "alterar-11",
          "sourceState": 0,
          "externalScreen": "client_location_confirm"
        },
        {
          "sourceStep": "alterar-12",
          "sourceState": 0,
          "externalScreen": "client_location_manual"
        },
        {
          "sourceStep": "alterar-13",
          "sourceState": 0,
          "externalScreen": "client_location_confirm"
        },
        {
          "sourceStep": "alterar-14",
          "sourceState": 0,
          "externalScreen": "client_contact_preferences"
        },
        {
          "sourceStep": "alterar-onb-aceites",
          "sourceState": 0,
          "externalScreen": "consents"
        },
        {
          "sourceStep": "alterar-15",
          "sourceState": 0,
          "externalScreen": "client_onboarding_complete"
        },
        {
          "sourceStep": "alterar-16",
          "sourceState": 0,
          "screenRef": "screen.client_home"
        }
      ]
    }
  ],
  "J04": [
    {
      "sourcePath": "C02.01",
      "title": "Login com conta existente → Home",
      "steps": [
        {
          "sourceStep": "C02.01.01",
          "sourceState": 0,
          "externalScreen": "splash"
        },
        {
          "sourceStep": "C02.01.02",
          "sourceState": 0,
          "externalScreen": "welcome"
        },
        {
          "sourceStep": "C02.01.03",
          "sourceState": 0,
          "externalScreen": "login"
        },
        {
          "sourceStep": "C02.01.04",
          "sourceState": 0,
          "screenRef": "screen.client_home"
        }
      ]
    },
    {
      "sourcePath": "C04.01",
      "title": "Buscar profissional",
      "steps": [
        {
          "sourceStep": "C04.01.01",
          "sourceState": 0,
          "screenRef": "screen.client_home"
        },
        {
          "sourceStep": "C04.01.02",
          "sourceState": 0,
          "screenRef": "screen.professional_profile"
        },
        {
          "sourceStep": "C04.01.03",
          "sourceState": 0,
          "externalScreen": "contact_confirm"
        },
        {
          "sourceStep": "C04.01.04",
          "sourceState": 0,
          "screenRef": "screen.client_request_detail"
        }
      ]
    },
    {
      "sourcePath": "C04.02",
      "title": "Nenhum resultado",
      "steps": [
        {
          "sourceStep": "C04.02.01",
          "sourceState": 0,
          "externalScreen": "map_empty"
        }
      ]
    },
    {
      "sourcePath": "C05.01",
      "title": "Lista e detalhe",
      "steps": [
        {
          "sourceStep": "C05.01.01",
          "sourceState": 0,
          "screenRef": "screen.client_requests"
        },
        {
          "sourceStep": "C05.01.02",
          "sourceState": 0,
          "screenRef": "screen.client_request_detail"
        }
      ]
    },
    {
      "sourcePath": "C05.02",
      "title": "Lista vazia",
      "steps": [
        {
          "sourceStep": "C05.02.01",
          "sourceState": 2,
          "screenRef": "screen.client_requests"
        }
      ]
    },
    {
      "sourcePath": "C06.01",
      "title": "Contato já aceito",
      "steps": [
        {
          "sourceStep": "C06.01.01",
          "sourceState": 0,
          "screenRef": "screen.client_home"
        },
        {
          "sourceStep": "C06.01.02",
          "sourceState": 2,
          "screenRef": "screen.professional_profile"
        },
        {
          "sourceStep": "C06.01.03",
          "sourceState": 0,
          "externalScreen": "external_contact_notice"
        }
      ]
    },
    {
      "sourcePath": "C06.02",
      "title": "WhatsApp",
      "steps": [
        {
          "sourceStep": "C06.02.01",
          "sourceState": 0,
          "screenRef": "screen.client_contacts"
        },
        {
          "sourceStep": "C06.02.02",
          "sourceState": 1,
          "screenRef": "screen.client_request_detail"
        },
        {
          "sourceStep": "C06.02.03",
          "sourceState": 0,
          "externalScreen": "external_contact_notice"
        }
      ]
    },
    {
      "sourcePath": "C06.03",
      "title": "Ligação",
      "steps": [
        {
          "sourceStep": "C06.03.01",
          "sourceState": 0,
          "screenRef": "screen.client_contacts"
        },
        {
          "sourceStep": "C06.03.02",
          "sourceState": 1,
          "screenRef": "screen.client_request_detail"
        },
        {
          "sourceStep": "C06.03.03",
          "sourceState": 0,
          "externalScreen": "call_confirm"
        },
        {
          "sourceStep": "C06.03.04",
          "sourceState": 0,
          "externalScreen": "external_return"
        }
      ]
    },
    {
      "sourcePath": "C06.04",
      "title": "Sem contatos",
      "steps": [
        {
          "sourceStep": "C06.04.01",
          "sourceState": 2,
          "screenRef": "screen.client_contacts"
        }
      ]
    },
    {
      "sourcePath": "C07.01",
      "title": "Cancelar solicitação",
      "steps": [
        {
          "sourceStep": "C07.01.01",
          "sourceState": 0,
          "screenRef": "screen.client_requests"
        },
        {
          "sourceStep": "C07.01.02",
          "sourceState": 0,
          "screenRef": "screen.client_request_detail"
        },
        {
          "sourceStep": "C07.01.03",
          "sourceState": 0,
          "externalScreen": "cancel_confirm"
        },
        {
          "sourceStep": "C07.01.04",
          "sourceState": 3,
          "screenRef": "screen.client_request_detail"
        }
      ]
    },
    {
      "sourcePath": "C07.02",
      "title": "Recusada",
      "steps": [
        {
          "sourceStep": "C07.02.01",
          "sourceState": 2,
          "screenRef": "screen.client_request_detail"
        }
      ]
    },
    {
      "sourcePath": "C08.01",
      "title": "Encerrar e avaliar",
      "steps": [
        {
          "sourceStep": "C08.01.01",
          "sourceState": 0,
          "screenRef": "screen.client_requests"
        },
        {
          "sourceStep": "C08.01.02",
          "sourceState": 1,
          "screenRef": "screen.client_request_detail"
        },
        {
          "sourceStep": "C08.01.03",
          "sourceState": 0,
          "externalScreen": "request_close"
        },
        {
          "sourceStep": "C08.01.04",
          "sourceState": 4,
          "screenRef": "screen.client_request_detail"
        },
        {
          "sourceStep": "C08.01.05",
          "sourceState": 0,
          "externalScreen": "experience_review"
        },
        {
          "sourceStep": "C08.01.06",
          "sourceState": 5,
          "screenRef": "screen.client_request_detail"
        }
      ]
    },
    {
      "sourcePath": "C09.01",
      "title": "Editar perfil",
      "steps": [
        {
          "sourceStep": "C09.01.01",
          "sourceState": 0,
          "screenRef": "screen.client_profile"
        },
        {
          "sourceStep": "C09.01.02",
          "sourceState": 0,
          "externalScreen": "profile_edit"
        },
        {
          "sourceStep": "C09.01.03",
          "sourceState": 0,
          "externalScreen": "profile_saved"
        }
      ]
    },
    {
      "sourcePath": "C10.01",
      "title": "Ofertas e assinaturas",
      "steps": [
        {
          "sourceStep": "C10.01.01",
          "sourceState": 0,
          "screenRef": "screen.plans"
        }
      ]
    },
    {
      "sourcePath": "C10.02",
      "title": "Contratar plano",
      "steps": [
        {
          "sourceStep": "C10.02.01",
          "sourceState": 0,
          "screenRef": "screen.plans"
        },
        {
          "sourceStep": "C10.02.02",
          "sourceState": 0,
          "screenRef": "screen.plans"
        },
        {
          "sourceStep": "C10.02.03",
          "sourceState": 0,
          "screenRef": "screen.plans"
        }
      ]
    },
    {
      "sourcePath": "C10.03",
      "title": "Assinatura ativa e cancelamento",
      "steps": [
        {
          "sourceStep": "C10.03.01",
          "sourceState": 0,
          "screenRef": "screen.plans"
        },
        {
          "sourceStep": "C10.03.02",
          "sourceState": 0,
          "screenRef": "screen.plans"
        }
      ]
    },
    {
      "sourcePath": "C10.04",
      "title": "Plano Estudante",
      "steps": [
        {
          "sourceStep": "C10.04.01",
          "sourceState": 0,
          "screenRef": "screen.plans"
        },
        {
          "sourceStep": "C10.04.02",
          "sourceState": 0,
          "externalScreen": "student_checkout"
        },
        {
          "sourceStep": "C10.04.03",
          "sourceState": 0,
          "screenRef": "screen.plans"
        },
        {
          "sourceStep": "C10.04.04",
          "sourceState": 0,
          "externalScreen": "student_subscription"
        },
        {
          "sourceStep": "C10.04.05",
          "sourceState": 0,
          "externalScreen": "student_academic"
        }
      ]
    },
    {
      "sourcePath": "C10.05",
      "title": "Contratação concluída",
      "steps": [
        {
          "sourceStep": "C10.05.01",
          "sourceState": 0,
          "externalScreen": "student_complete"
        }
      ]
    },
    {
      "sourcePath": "C12.01",
      "title": "Preferências",
      "steps": [
        {
          "sourceStep": "C12.01.01",
          "sourceState": 0,
          "screenRef": "screen.client_settings"
        }
      ]
    },
    {
      "sourcePath": "C12.02",
      "title": "Termos de uso",
      "steps": [
        {
          "sourceStep": "C12.02.01",
          "sourceState": 0,
          "screenRef": "screen.client_settings"
        },
        {
          "sourceStep": "C12.02.02",
          "sourceState": 0,
          "externalScreen": "legal_document"
        }
      ]
    },
    {
      "sourcePath": "C12.03",
      "title": "Política de privacidade",
      "steps": [
        {
          "sourceStep": "C12.03.01",
          "sourceState": 0,
          "screenRef": "screen.client_settings"
        },
        {
          "sourceStep": "C12.03.02",
          "sourceState": 1,
          "externalScreen": "legal_document"
        }
      ]
    },
    {
      "sourcePath": "C12.04",
      "title": "Suporte por e-mail — abertura e confirmação",
      "steps": [
        {
          "sourceStep": "C12.04.01",
          "sourceState": 0,
          "screenRef": "screen.client_settings"
        },
        {
          "sourceStep": "C12.04.02",
          "sourceState": 0,
          "externalScreen": "client_support"
        },
        {
          "sourceStep": "C12.04.03",
          "sourceState": 0,
          "externalScreen": "support_contact"
        },
        {
          "sourceStep": "C12.04.04",
          "sourceState": 0,
          "externalScreen": "ticket_sent"
        }
      ]
    },
    {
      "sourcePath": "C12.06",
      "title": "Central de ajuda",
      "steps": [
        {
          "sourceStep": "C12.06.01",
          "sourceState": 0,
          "externalScreen": "client_support"
        },
        {
          "sourceStep": "C12.06.02",
          "sourceState": 0,
          "externalScreen": "support_help"
        }
      ]
    },
    {
      "sourcePath": "C12.07",
      "title": "Notificações recebidas",
      "steps": [
        {
          "sourceStep": "C12.07.01",
          "sourceState": 0,
          "externalScreen": "notifications"
        }
      ]
    },
    {
      "sourcePath": "C12.08",
      "title": "Sem notificações",
      "steps": [
        {
          "sourceStep": "C12.08.01",
          "sourceState": 1,
          "externalScreen": "notifications"
        }
      ]
    },
    {
      "sourcePath": "C12.09",
      "title": "Preferências salvas",
      "steps": [
        {
          "sourceStep": "C12.09.01",
          "sourceState": 0,
          "externalScreen": "settings_saved"
        }
      ]
    },
    {
      "sourcePath": "C12.11",
      "title": "Confirmação de envio ao suporte",
      "steps": [
        {
          "sourceStep": "C12.11.01",
          "sourceState": 0,
          "externalScreen": "ticket_sent"
        }
      ]
    },
    {
      "sourcePath": "C13.01",
      "title": "Encerrar sessão",
      "steps": [
        {
          "sourceStep": "C13.01.01",
          "sourceState": 0,
          "externalScreen": "exit_confirm"
        }
      ]
    },
    {
      "sourcePath": "C13.02",
      "title": "Excluir conta",
      "steps": [
        {
          "sourceStep": "C13.02.01",
          "sourceState": 0,
          "screenRef": "screen.client_profile"
        },
        {
          "sourceStep": "C13.02.02",
          "sourceState": 0,
          "externalScreen": "delete_confirm"
        },
        {
          "sourceStep": "C13.02.03",
          "sourceState": 0,
          "externalScreen": "delete_done"
        }
      ]
    }
  ]
}
```

<!-- END_DECLARATIVE_CORE -->

---

**PARTE III — CONTROLE E EVOLUÇÃO**

## 18. Homologação

### 18.01 Homologação cruzada

Usar sessões independentes ou assistência autorizada pelo Mock. Testar também tentativa duplicada, acesso por terceiro e expiração. H01 é um roteiro transversal de testes.

<!-- record: /journeys/crossChecks -->
```json
{
  "H01": [
    {
      "sourcePath": "H01.01",
      "title": "Solicitação → aceite → liberação de contato",
      "steps": [
        {
          "sourceStep": "H01.01.01",
          "sourceState": 0,
          "screenRef": "screen.client_home"
        },
        {
          "sourceStep": "H01.01.02",
          "sourceState": 0,
          "screenRef": "screen.professional_profile"
        },
        {
          "sourceStep": "H01.01.03",
          "sourceState": 0,
          "externalScreen": "contact_confirm"
        },
        {
          "sourceStep": "H01.01.04",
          "sourceState": 0,
          "screenRef": "screen.client_request_detail"
        },
        {
          "sourceStep": "H01.01.05",
          "sourceState": 0,
          "externalScreen": "lawyer_atendimentos"
        },
        {
          "sourceStep": "H01.01.06",
          "sourceState": 0,
          "externalScreen": "lawyer_solicitacoes_recebidas"
        },
        {
          "sourceStep": "H01.01.07",
          "sourceState": 0,
          "externalScreen": "lawyer_analise_da_solicitacao"
        },
        {
          "sourceStep": "H01.01.08",
          "sourceState": 0,
          "externalScreen": "lawyer_aceitar_contato"
        },
        {
          "sourceStep": "H01.01.09",
          "sourceState": 0,
          "externalScreen": "accepted"
        },
        {
          "sourceStep": "H01.01.10",
          "sourceState": 0,
          "externalScreen": "lawyer_contato_liberado"
        },
        {
          "sourceStep": "H01.01.11",
          "sourceState": 0,
          "externalScreen": "contact_external"
        },
        {
          "sourceStep": "H01.01.12",
          "sourceState": 0,
          "screenRef": "screen.client_contacts"
        },
        {
          "sourceStep": "H01.01.13",
          "sourceState": 1,
          "screenRef": "screen.client_request_detail"
        },
        {
          "sourceStep": "H01.01.14",
          "sourceState": 0,
          "externalScreen": "external_contact_notice"
        }
      ]
    },
    {
      "sourcePath": "H01.02",
      "title": "Encerramento e avaliação — verificar consistência entre contas",
      "steps": [
        {
          "sourceStep": "H01.02.01",
          "sourceState": 0,
          "externalScreen": "requests_accepted"
        },
        {
          "sourceStep": "H01.02.02",
          "sourceState": 0,
          "externalScreen": "lawyer_analise_da_solicitacao"
        },
        {
          "sourceStep": "H01.02.03",
          "sourceState": 0,
          "externalScreen": "close_lawyer"
        },
        {
          "sourceStep": "H01.02.04",
          "sourceState": 0,
          "externalScreen": "closed_lawyer"
        },
        {
          "sourceStep": "H01.02.05",
          "sourceState": 0,
          "screenRef": "screen.client_requests"
        },
        {
          "sourceStep": "H01.02.06",
          "sourceState": 1,
          "screenRef": "screen.client_request_detail"
        },
        {
          "sourceStep": "H01.02.07",
          "sourceState": 0,
          "externalScreen": "request_close"
        },
        {
          "sourceStep": "H01.02.08",
          "sourceState": 4,
          "screenRef": "screen.client_request_detail"
        },
        {
          "sourceStep": "H01.02.09",
          "sourceState": 0,
          "externalScreen": "experience_review"
        },
        {
          "sourceStep": "H01.02.10",
          "sourceState": 5,
          "screenRef": "screen.client_request_detail"
        }
      ]
    },
    {
      "sourcePath": "H01.03",
      "title": "Pagamento, concessão e revogação de benefícios",
      "steps": [
        {
          "sourceStep": "H01.03.01",
          "sourceState": 48,
          "screenRef": "screen.plans"
        },
        {
          "sourceStep": "H01.03.02",
          "sourceState": 0,
          "externalScreen": "lawyer_pagamento"
        },
        {
          "sourceStep": "H01.03.03",
          "sourceState": 0,
          "externalScreen": "lawyer_pagamento"
        },
        {
          "sourceStep": "H01.03.04",
          "sourceState": 0,
          "externalScreen": "lawyer_assinatura"
        },
        {
          "sourceStep": "H01.03.05",
          "sourceState": 0,
          "externalScreen": "lawyer_assinatura"
        }
      ]
    }
  ],
  "status": "test_plan_unexecuted",
  "checks": {
    "H01.01": "Solicitar com conta Cliente, aceitar com conta Advogado e confirmar o mesmo ID e apenas os canais comuns.",
    "H01.02": "Encerrar, atualizar ambas as contas, avaliar uma vez e verificar a privacidade.",
    "H01.03": "Verificar concessão e revogação de benefício com integração simulada. Partes externas ao piloto."
  }
}
```

### 18.02 Evidências e auditoria

<!-- record: /governance/evidence -->
```json
{
  "source": "Piloto_Jornada_Cliente.json",
  "sha256": "1b65f5a6c18f852f76958f9ec7128eceb798acfaa3c22e3c05c65e270c0fc90d",
  "reference": "Capturas de homologação do frontend em celular e computador",
  "validation": "static_only",
  "baseFile": "AdvogadoJa_Projeto_Universal_Piloto_Cliente_V2.md",
  "baseSha256": "93d90488b8bb12e1ef65e5e432a2258bdea04d9a287cf0561d62e906f1093ddc",
  "sourceNote": "O hash de Piloto_Jornada_Cliente.json é herdado do V2. As capturas são referência de comparação futura.",
  "documents": [
    "Atual__AdvogadoJa_Projeto_Universal.md",
    "00_Roteamento_Projeto.md",
    "Contrato_Universal_V6.md",
    "DEFINICOES_V9_APROVADAS.md",
    "04_Macro_Layout_e_Componentes.md",
    "09_Responsividade.md",
    "API_DUPLA.md",
    "aplicacoes__nextjs__backend__README.md",
    "aplicacoes__nextjs__frontend__README.md",
    "AJ-ARQ-001.md",
    "aplicacoes__docs__Padrao_Generico_NextJS_Node_MongoDB_v1.1.md",
    "HOMOLOGACAO_OPERACIONAL.md",
    "CONTRATO_DE_SINCRONIZACAO.md"
  ],
  "repositorySnapshot": {
    "file": "acompanhamento_advogadoJa_plus-main (13).zip",
    "sha256": "0f5a90ad43f8a4e5978b76946f3c792977687254e5ab63fe07d88b5d9038b958",
    "decisionCatalogPath": "data/controle/03_Central_de_Decisoes/data.json",
    "verified": "Inventário de arquivos, manifesto de dependências, trechos de implementação e catálogo de decisões. Nenhum build ou homologação visual."
  }
}
```

### 18.03 Critérios de homologação

A validação estática confirma apenas a estrutura declarada. Para homologar, registrar a execução dos testes aplicáveis e justificar cada item fora do escopo.

<!-- record: /governance/acceptance -->
```json
{
  "status": "pending",
  "required": [
    "Validar registros, IDs, referências e extensões do consumidor.",
    "Verificar individualmente os critérios das nove telas em 11.",
    "Comparar mapa e lista em 0, 5, 10, 20 e 4178 km e em valor intermediário.",
    "Validar foco, rolagem e ausência de cortes nas larguras de 07.04.",
    "Conferir H3, áreas autorizadas e bloqueio de acesso direto.",
    "Executar testes de integração e H01 com evidências separadas.",
    "Conferir FE-PAGE-001, build, tipagem e dependências."
  ],
  "evidence": [
    "versão",
    "ambiente",
    "ator",
    "estado inicial",
    "ação",
    "resultado esperado",
    "resultado observado",
    "captura ou log sem dados privados",
    "pendências"
  ]
}
```

### 18.04 Validação estática

- **379 registros JSON** válidos, 106 no núcleo, sem colisões de caminhos.
- **508 IDs únicos**, 501 referências de catálogo explícitas verificadas no núcleo, incluindo referências documentais de decisões.
- Nove telas, 26 componentes reutilizáveis, três assets preservados, oito cenários de prévia e 129 decisões individualizadas.
- Correspondências de arquivos Next verificadas no ZIP; nenhuma biblioteca instalada e nenhum teste de execução, build ou equivalência visual realizado.

## 19. Pendências

### 19.01 Pendências

<!-- record: /governance/pending -->
```json
{
  "visual": "Posicionamento, tamanhos, cores e animações não fornecidos foram propostos somente quando necessários à composição; sem homologação.",
  "filters": "Validar a curva da barra, sugestões fora dos pontos documentados, retenção em sessão e equivalência entre adaptadores.",
  "access": "Implementar verificação de área e propriedade no servidor. Testar áreas colapsáveis, troca de contexto, notificações, suporte e saída.",
  "map": "Somente pontos ilustrativos, sem coordenadas geográficas ou tiles comprovados.",
  "icons": "Menu não tem asset original; adaptador pode usar ícone genérico identificado, sem alegar fidelidade.",
  "libraries": "Alternativas não instaladas nem validadas; Flutter e backend sem implementação fornecida.",
  "forms": "Edição local de prévia, sem operações reais.",
  "runtime": "Não há motor implementado neste MD; operações, slots, eventos e reatividade precisam de conformidade do consumidor.",
  "integration": "Conferir os endpoints, formatos, erros e controles de concorrência no código vigente antes de habilitar gravações.",
  "location": "client_location não tem registro homônimo entre as 130 telas do mestre. Validar a rota de área interna e sua relação com J03.",
  "repositories": "Confirmar topologia Git, versões, dependências condicionais, caminhos físicos e middleware.",
  "source": "Conferir alterações posteriores ao snapshot, a implementação em execução e as capturas antes de homologar."
}
```

## 20. Histórico de alterações

### 20.01 Histórico

<!-- record: /governance/history -->
```json
{
  "revision": 4,
  "date": "2026-12-26",
  "previous": {
    "revision": 3,
    "date": "2026-12-26",
    "previous": {
      "revision": 2,
      "status": "proposed_normalization"
    },
    "status": "proposed_not_homologated",
    "changes": [
      "Contratos do Cliente e critérios por tela",
      "Filtro de raio imediato, entrada exata, áreas e tipo",
      "Seis estados de solicitação e dois cenários adicionais",
      "Estrutura de repositórios, jornadas, rastreabilidade e impacto"
    ]
  },
  "status": "proposed_not_homologated",
  "changes": [
    "Reorganização em três partes e 20 seções",
    "Núcleo JSON delimitado com contratos de exportação",
    "Correspondência tecnológica por componente e tela",
    "Decisões individualizadas e confrontadas com snapshot da Central",
    "Rotas e dependências observadas no repositório"
  ]
}
```
