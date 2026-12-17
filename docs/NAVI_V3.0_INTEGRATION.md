# NAVI v3.0 — Integração e homologação

**Status:** integração em desenvolvimento. Esta branch não representa release estável nem publicação comercial homologada.

## Objetivo

Consolidar em uma linha de integração versionada os módulos do NAVI, preservando a versão publicada em `oportunidades` até a conclusão dos gates de qualidade.

## Escopo funcional da v3.0

1. **NAVI Web, Apps e Cyber:** laboratórios originais preservados como núcleo educacional.
2. **NAVI Studio 2.0:** Projeto e Requisitos, Quality Engine heurístico, Prompt Optimizer sem chamadas externas, QA Lab, Template Hub, Documentation Studio e portfólio local.
3. **NAVI Intelligence Engine:** domínios de maturidade, indicadores, evidências e ações de melhoria rastreáveis.
4. **NAVI Platform Foundation:** modelo de dados multi-organização, papéis, trilha de auditoria e políticas RLS como blueprint.
5. **NAVI Cyber Evidence:** recomendações defensivas baseadas em evidências, com limites de escopo e exportação.
6. **Painel QA:** casos, estados, evidências, progresso e gate de homologação.
7. **Documentação e governança:** arquitetura, privacidade, termos, matriz de requisitos, limitações e critérios de release.

## Estado de integração

| Componente | Origem | Estado nesta etapa |
|---|---|---|
| Studio 2.0 | PR #6 | Incluído na cadeia de dependências |
| Intelligence Engine | PR #7 | Base da Platform Foundation |
| Platform Foundation | PR #8 | Base desta branch de integração |
| Painel QA | PR #2 | PR redirecionado para esta branch; integração pendente |
| Cyber Evidence | PR #9 | PR redirecionado para esta branch; integração pendente |

Os PRs #2 e #9 permanecem em draft e não foram considerados integrados apenas por terem sido redirecionados. A integração exige resolução de conflitos, revisão de diff e execução dos testes.

## Arquitetura e limites conhecidos

- A base atual é estática e usa armazenamento local no navegador.
- O Quality Engine é heurístico e explicável; não deve ser anunciado como inteligência artificial certificadora.
- O Prompt Optimizer não chama serviços externos de IA.
- O blueprint SQL não foi aplicado ao Supabase remoto.
- Não há autenticação central, sincronização entre dispositivos ou colaboração multiusuário comprovadas nesta etapa.
- O Cyber Evidence não realiza varreduras, exploração nem correção automática.
- Nenhum estado de QA deve ser marcado como aprovado sem evidência de execução real.

## Estratégia de infraestrutura

- Priorizar execução local gratuita com Supabase CLI e Docker.
- Não criar branch/projeto Supabase pago.
- Não executar migrations no projeto compartilhado Lima Redator durante a preparação.
- Qualquer implantação remota exige revisão isolada de schema, grants, RLS, Storage, autenticação, rollback e autorização específica.

## Gates obrigatórios para release

### G1 — Integridade
- Resolver dependências e conflitos dos PRs.
- Confirmar navegação entre todos os módulos e ausência de links quebrados.
- Confirmar caminhos relativos compatíveis com GitHub Pages.

### G2 — Funcional
- Executar roteiros manuais em Android e desktop.
- Validar formulários, estados, filtros, persistência, importação/exportação JSON/CSV, clipboard e impressão/PDF.
- Verificar console do navegador e erros de carregamento.
- Testar acessibilidade básica: foco, teclado, contraste e rótulos.

### G3 — Dados e segurança
- Executar testes locais do schema e políticas RLS.
- Validar isolamento entre organizações e papéis.
- Validar trilha de auditoria, integridade referencial e permissões.
- Confirmar que nenhuma chave ou segredo foi incluído no repositório.

### G4 — Publicação
- Revisar termos e privacidade.
- Executar build/Actions e validar o artefato Pages.
- Fazer smoke test na URL pública.
- Publicar changelog e versão somente após aprovação dos gates anteriores.

## Critério de conclusão

A v3.0 só poderá ser classificada como homologada quando todos os gates aplicáveis estiverem concluídos com evidências reproduzíveis. Até lá, usar a identificação **NAVI v3.0 — integração em desenvolvimento**.
