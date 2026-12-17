# NAVI — estratégia Supabase gratuita primeiro

**Objetivo:** preservar isolamento multiempresa, segurança, rastreabilidade e qualidade sem criar custos recorrentes desnecessários.

## Decisão de arquitetura e custo

- Não criar projeto Supabase pago nem branch de desenvolvimento cobrada por hora nesta fase.
- Não executar migrations no projeto compartilhado Lima Redator durante a preparação.
- Desenvolver e validar migrations primeiro em ambiente local com Supabase CLI e Docker.
- Usar GitHub Actions para executar verificações automatizadas no repositório, observando as cotas gratuitas da conta.
- Considerar projeto Supabase Free separado apenas se houver vaga disponível dentro do limite da organização e se a necessidade de homologação remota justificar. Confirmar limites e comportamento antes de criar.
- O projeto gratuito pode pausar após período de baixa atividade; não tratá-lo como garantia de disponibilidade de produção.

## Fluxo gratuito de homologação

1. Versionar migrations SQL e configuração no repositório.
2. Iniciar stack local com `supabase start`.
3. Aplicar migrations localmente com `supabase db reset` (somente no ambiente local descartável).
4. Executar testes de banco e RLS com `supabase test db` e pgTAP.
5. Executar `supabase db lint` e verificações estáticas.
6. Testar papéis anon/authenticated e múltiplas organizações, incluindo leituras e escritas negativas.
7. Repetir os testes após qualquer ajuste de políticas, grants, funções ou chaves estrangeiras.
8. Revisar migration, privilégios, schema exposto, Storage e plano de rollback antes de solicitar qualquer implantação remota.
9. Só aplicar ao Lima Redator após aprovação específica, janela de mudança e backup/estratégia de reversão compatível com os recursos disponíveis.

## Critérios mínimos de aceite

- Schema NAVI próprio e separado dos schemas de outros produtos.
- Funções internas em schema não exposto, com privilégios mínimos.
- RLS em todas as tabelas expostas e políticas explícitas por operação e papel.
- Testes de isolamento entre organizações: nenhum usuário de uma organização lê ou altera dados de outra.
- Testes para anon, authenticated, owner, admin, analyst, contributor e viewer, conforme matriz de permissões.
- Integridade referencial e imutabilidade dos campos de propriedade/tenant.
- Storage privado e regras por organização antes de armazenar evidências reais.
- Auditoria de ações relevantes e exportação de evidências.
- Nenhuma chave secreta no frontend ou no repositório.
- Resultado de testes anexado ao Pull Request.

## Limites do plano gratuito Supabase

Conforme a documentação oficial consultada em 17/12/2026, o plano Free lista dois projetos ativos por organização, 500 MB de banco por projeto, 5 GB de egress, 5 GB de cached egress, 1 GB de armazenamento de arquivos e 50.000 usuários ativos mensais. Projetos com baixa atividade por uma semana podem ser pausados. O plano Free não inclui branching, backups automáticos nem recuperação point-in-time.

Esses limites são suficientes para desenvolvimento, protótipo e homologação controlada, mas não devem ser apresentados como equivalentes a garantias operacionais de produção. O projeto NAVI não deve depender de um banco Free pausável para um serviço comercial com disponibilidade contratada.

## Gatilhos para reavaliar gasto

Reavaliar plano pago somente quando houver necessidade comprovada de disponibilidade contínua, backups gerenciados, recuperação point-in-time, volume além das cotas, suporte ou requisitos contratuais. Antes disso, otimizar consultas, payloads, índices e armazenamento, medir uso e manter exportação/backup compatível com o plano vigente.

## Referências oficiais

- https://supabase.com/pricing
- https://supabase.com/docs/guides/platform/billing-on-supabase
- https://supabase.com/docs/guides/platform/free-project-pausing
- https://supabase.com/docs/guides/local-development/testing/overview
- https://supabase.com/docs/guides/local-development/cli/testing-and-linting

**Status:** política de engenharia proposta para homologação gratuita. Não cria projetos, branches, migrações ou alterações no banco remoto.
