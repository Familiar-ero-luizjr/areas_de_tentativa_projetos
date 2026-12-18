# Next.js — instruções locais

Leia [../../AGENTS.md](../../AGENTS.md) e README.md local. A V1 aprovada usa Frontend → Backend → MongoDB; o Mock simula integrações externas. Modo Mock direto é explícito e restrito a desenvolvimento/homologação. Google e Apple usam fluxos simulados autorizados.

B00-R: um único layout por área compõe guarda, gate de onboarding e CommercialShell. Cada main.tsx permanece Server Component que renderiza Main; o Main usa MainContainer com variante explícita. Header, menu, largura, estado de sessão e aceite legal têm responsabilidades separadas. Preserve rotas e contratos existentes. Não executar testes, builds, servidores ou homologação nesta etapa.
