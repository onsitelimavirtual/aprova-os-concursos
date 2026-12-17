# NAVI Intelligence Engine 4.0 — Plano de implementação e aceite

**Status:** em desenvolvimento. Este documento não representa homologação nem declaração de conformidade.

## Objetivo

Evoluir o protótipo local do Intelligence Engine para uma plataforma organizacional de avaliação, evidências, maturidade, indicadores, riscos e melhoria contínua, preservando o NAVI 3.0 e a compatibilidade dos dados existentes.

## Diagnóstico confirmado em 17/12/2026

- A interface atual é um protótipo HTML/JavaScript com persistência no navegador.
- O motor calcula resultados por regras locais e depende de entradas e revisões humanas.
- O repositório contém um blueprint SQL inicial, mas ele não foi aplicado.
- O projeto Supabase Lima Redator está ativo, porém não possui tabelas NAVI registradas nas schemas consultadas.
- O projeto Supabase é compartilhado com outros produtos. Nenhuma alteração remota será feita sem isolamento, migração revisada e testes prévios.
- O blueprint existente usa tabelas com prefixo `navi_` no schema `public`; antes de qualquer aplicação, deve ser reestruturado para um schema dedicado `navi`, com exposição explícita e RLS, mantendo funções internas no schema não exposto `private`.
- O gate atual é estático. Não equivale a testes de navegador, integração, autorização, RLS ou aceitação operacional.

## Arquitetura-alvo

1. **Frontend:** interface responsiva e acessível, com navegação por seção, formulários validados, estados de carregamento/vazio/erro, paginação e feedback de salvamento.
2. **Identidade:** Supabase Auth; organização e associação de usuários; RBAC com papéis owner, admin, analyst, contributor e viewer.
3. **Dados:** schema dedicado `navi`; isolamento multi-organização em todas as entidades; RLS em todas as tabelas expostas; índices e chaves compostas para impedir referências cruzadas entre organizações.
4. **Evidências:** bucket privado, caminhos prefixados por organização, metadados, hash SHA-256, origem, validade, revisão e trilha de alterações.
5. **Motor de avaliação:** critérios versionados, pesos, aplicabilidade, justificativa, vínculo de evidência, estado de verificação e cálculo reproduzível.
6. **Inteligência:** análise explicável e determinística na base; recursos de IA somente via serviço autenticado, com proveniência, limites, validação humana e opção de desativação.
7. **Auditoria:** eventos append-only, autoria, data, entidade, operação e correlação; sem permitir edição de trilhas pelo cliente.
8. **Relatórios:** visão executiva, matriz de conformidade por referencial/versão, maturidade, lacunas, riscos, KPIs e plano de melhoria; exportação CSV/JSON/PDF.
9. **Operação:** monitoramento de erros, logs sem dados sensíveis, cópias de segurança conforme plano, migrações versionadas e rollback documentado.

## Regras de integridade e confiança

- Autodeclaração, evidência documental, evidência revisada e validação independente são estados distintos.
- Uma pontuação não será rotulada como certificação, auditoria independente ou conformidade legal.
- Referenciais terão fonte, edição/versão, data, escopo, critérios e histórico. Conteúdo protegido por direitos autorais não será reproduzido integralmente sem licença.
- Evidências vencidas, rejeitadas ou sem vínculo não serão contadas como evidência válida.
- Critérios não aplicáveis exigem justificativa e ficam fora do denominador, com trilha.
- Alterações em critérios ou pesos não reescrevem avaliações históricas: cada avaliação fixa a versão metodológica.
- Nenhum segredo `service_role` será enviado ao navegador ou armazenado no repositório.

## Etapas e gates

### Fase A — fundação e testes automatizados
- [ ] Separar o schema `navi` do `public`.
- [ ] Revisar chaves estrangeiras, políticas RLS, papéis e permissões.
- [ ] Adicionar testes automatizados de políticas e isolamento entre duas organizações.
- [ ] Validar migração e rollback em ambiente local isolado.
- [ ] Validar HTML, links locais, IDs e sintaxe JavaScript.

**Gate:** nenhum deploy de banco se houver falha de isolamento, acesso não autorizado ou migração não reproduzível.

### Fase B — persistência e identidade
- [ ] Login, sessão, recuperação e logout.
- [ ] Criação de organização e convite/associação de membros.
- [ ] CRUD de projetos e avaliações.
- [ ] Persistência remota e tratamento de falha de rede.
- [ ] Migração controlada de dados locais, sem perda silenciosa.

**Gate:** testes Auth + RLS com usuários de organizações distintas.

### Fase C — avaliação e evidências
- [ ] Catálogo versionado de referenciais e critérios.
- [ ] Avaliação por critério, justificativa e aplicabilidade.
- [ ] Upload privado, hash, metadados e revisão de evidências.
- [ ] Cálculo ponderado reproduzível com evidências e níveis de confiança.
- [ ] Histórico e trilha de auditoria.

**Gate:** reconciliação independente dos cálculos e testes de permissão em arquivos.

### Fase D — inteligência e relatórios
- [ ] Painel executivo e séries históricas.
- [ ] Riscos, lacunas e recomendações priorizadas.
- [ ] KPIs com fonte, fórmula, período e estado de validação.
- [ ] Plano de melhoria com responsáveis, prazos e estados.
- [ ] Exportação e relatórios executivos/técnicos.

**Gate:** conferência de resultados, exportações e consistência entre painel e registros.

### Fase E — homologação e produção
- [ ] Testes automatizados de unidade, integração, RLS e regressão.
- [ ] Testes reais em Android, iOS e desktop.
- [ ] Acessibilidade, desempenho e recuperação de falhas.
- [ ] Smoke tests das rotas públicas e privadas.
- [ ] Documentação operacional, privacidade, retenção e suporte.
- [ ] Publicação controlada com plano de rollback.

**Gate:** todos os testes críticos aprovados; bloqueios documentados e sem defeitos críticos/altos abertos.

## Definição de pronto (DoD)

A versão só poderá ser chamada de operacional/homologada quando os gates aplicáveis estiverem aprovados com evidências. O sucesso de build ou de validação estática, isoladamente, não comprova operação ponta a ponta.

## Recursos e custos

Priorizar recursos gratuitos já disponíveis. Antes de ativar serviços pagos, aumentar capacidade, criar branches Supabase cobradas ou contratar APIs de IA, apresentar custo e solicitar autorização específica.
