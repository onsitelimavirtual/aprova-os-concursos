# NAVI — fundação da plataforma corporativa v1

## Objetivo desta etapa
Preparar a evolução do NAVI Intelligence Engine de protótipo local para uma plataforma multiempresa, sem ativar infraestrutura ou custos em um projeto Supabase que não tenha sido designado para o NAVI.

## Entregas no repositório
- `backend/database/NAVI_SCHEMA_BLUEPRINT.sql`: modelo relacional de referência para organizações, membros, projetos, referenciais, critérios, avaliações, evidências, vínculos entre evidências e critérios, KPIs, observações, ações e auditoria.
- RLS habilitada nas 13 tabelas do modelo.
- Papéis de organização: owner, admin, analyst, contributor e viewer.
- Predicados de autorização baseados em `auth.uid()` e tabela de memberships, sem confiar em user_metadata.
- Funções internas em schema não exposto, com `search_path` vazio e privilégios revogados para PUBLIC.
- Chaves estrangeiras compostas para reforçar isolamento organizacional entre projetos, avaliações, resultados e evidências.
- Eventos de auditoria gerados por triggers para alterações em projetos, avaliações, evidências, KPIs e ações.
- `scripts/validate-platform.mjs` e workflow GitHub Actions `.github/workflows/navi-quality.yml` para verificação estrutural em PR/push.

## Segurança e decisões de desenho
- Nenhuma service-role key ou segredo é armazenado no repositório.
- Dados e registros são escopados por organization_id; membership e papel determinam autorização.
- Auditoria não oferece políticas de escrita direta aos clientes.
- Arquivos de evidência devem ficar em bucket privado, com caminhos prefixados por organização e políticas Storage específicas. O bucket e suas políticas ainda não foram criados.
- As funções privilegiadas são limitadas ao schema privado e usam search_path vazio. Exigem revisão e execução de advisors após aplicação no banco.
- O schema é um blueprint revisável, ainda não aplicado a um banco NAVI.

## Dependência para ativar backend real
A conta Supabase conectada apresenta atualmente os projetos Lima Redator e Painel-Lima-Virtual; nenhum foi identificado como projeto dedicado ao NAVI. Não aplicar este esquema nesses projetos sem designação explícita, para evitar misturar dados e fronteiras de segurança entre produtos.

Para habilitar backend, é necessário designar ou provisionar um projeto Supabase exclusivo para NAVI, confirmar região e política de custo, aplicar migrations em ambiente de desenvolvimento, executar consultas de verificação, revisar advisors e só então configurar a aplicação com URL e publishable key. A service-role key deve permanecer apenas em ambientes server-side, se vier a ser necessária.

## Critérios de aceite antes de produção
- Aplicar o schema em projeto de desenvolvimento dedicado.
- Testar isolamento entre duas organizações com usuários e papéis diferentes.
- Testar acesso não autorizado, alteração de organization_id, associação cruzada de evidências e escalonamento de privilégios.
- Testar trilha de auditoria e impossibilidade de alteração direta dos eventos.
- Criar bucket privado e políticas de Storage com teste negativo e positivo.
- Executar Supabase security/performance/health advisors e corrigir achados.
- Adicionar testes automatizados de autorização e regressão.
- Integrar frontend via cliente Supabase com publishable key e autenticação; sem segredo no navegador.
- Configurar backup, retenção, observabilidade, rate limits e resposta a incidentes.

## Estado
Código e modelo de dados registrados na branch `feature/navi-platform-foundation-v1`. O workflow de qualidade foi adicionado, mas precisa executar no GitHub. O backend não está provisionado, schema não foi aplicado, Storage não foi configurado e autenticação multiempresa ainda não está ativa. A publicação pública permanece bloqueada até homologação.
