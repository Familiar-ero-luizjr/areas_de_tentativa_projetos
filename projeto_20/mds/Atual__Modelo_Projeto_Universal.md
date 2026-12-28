# Modelo de projeto universal — vazio

## Diretriz vigente — protótipo HTML e implementações nativas

O contrato universal reúne as definições comuns e as seções específicas por tecnologia, com IDs e referências preservados. O visualizador de prototipação usa exclusivamente as definições pertinentes e a implementação HTML, CSS e JavaScript, incluindo seus próprios recursos e bibliotecas. Next.js, Flutter e demais tecnologias são especificados separadamente e desenvolvidos em seus ambientes. Suas bibliotecas e códigos não são executados nem convertidos pelo visualizador HTML.

A matriz de similaridades documenta correspondências e particularidades por tecnologia. O fluxo parte de uma ideia em HTML autocontido, passa pela revisão de aparência, estados, rotas e interações, pela separação dos arquivos quando necessária e pelo registro no contrato e no JSON. A comparação das aplicações reais com o protótipo ocorre em homologação autorizada. Aprovação visual do protótipo e homologação real são situações distintas.

Não exigir tradução ou geração automática entre tecnologias. Adaptadores de integração internos às aplicações nativas continuam possíveis. Preservar decisões, IDs, histórico, seções existentes e política de fonte editável. Esta diretriz não muda automaticamente o motor, schema, autoridade documental, bibliotecas aprovadas ou fase de implementação. A situação do Flutter segue a fase documentada para cada projeto.

Contrato de representação: `Contrato_Universal_V5.md` (envelope 5.0.0). Protocolo documental: `Contrato_Universal_V6.md`. Editar por registro, não duplicar IDs. Seção vazia significa ainda não definida.

Antes de preencher: criar AGENTS.md como entrada, `roteamento/Roteamento_Projeto.md` com fontes e autoridade por assunto, rotas por IDs canônicos e gates, e índice/grafo derivados regeneráveis. Registrar cobertura, fontes, revisão/hash e estado de implementação separadamente da aprovação. Consultar apenas registros pertinentes com dependências; ampliar consulta em lacuna. O manifesto mantém contractVersion 5.0.0 até migração de schema aprovada.

## 01. Manifesto

### manifest / project

```json
{
  "kind": "manifest",
  "id": "project",
  "status": "draft",
  "source": null,
  "payload": {
    "projectId": null,
    "revision": 0,
    "contractVersion": "5.0.0",
    "nextDecision": 1,
    "status": "empty"
  }
}
```

## 02. Contexto e arquitetura

## 03. Decisões

## 04. Tokens e estilos

## 05. Layouts

## 06. Componentes

## 07. Recursos

## 08. Implementações por tecnologia

## 09. Entidades e campos

## 10. Estados e cenários

## 11. Ações e eventos

## 12. Permissões e rotas

## 13. Jornadas

## 14. Telas

## 15. Matriz de reutilização

## 16. Pendências

## 17. Importações e histórico

## 18. Fontes auxiliares e assets

