# Critérios de consistência

Obrigatório: igualdade do inventário de telas/estados entre o contrato vigente e as projeções do Controle; componentes e layout equivalentes; referências válidas a telas e estados; ausência de prévias órfãs; decisões aprovadas conciliadas com perguntas; artefatos gerados atualizados; alterações registradas. `validar_consistencia.py` verifica esses aspectos estruturais, os hashes de geração e arquivos rastreados.

Além do verificador: rodar os testes locais de contrato, schema, navegação, menus, notificações, seções, estados compartilhados e equivalência visual conforme impacto. Comparar nas larguras 320, 360, 390, 540, 720, 1024, 1280 e adaptável quando relevante. A renderização de cada estado nas quatro faixas do gerador não substitui a revisão de pixels em todas as resoluções. Cada ambiente tem testes próprios e aceita a mesma regra de produto. Não declarar status validado sem evidência.

Referências textuais livres, regras de negócio, acessibilidade, novos destinos e equivalência de implementações futuras não podem ser garantidos somente por hashes. Revisão explícita é obrigatória. Falhas bloqueiam conclusão; não atualizar manifesto para esconder divergência. O hook Git é opcional e não substitui testes ou revisão.
