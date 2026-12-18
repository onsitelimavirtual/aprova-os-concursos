# NAVI — Relatório consolidado de auditoria e fechamento técnico

**Branch:** `feature/navi-intelligence-v4`  
**PR:** [#11 — NAVI v4.0](https://github.com/onsitelimavirtual/navi-educacional/pull/11)  
**Commit da rodada de integração:** `4162e9e397190b3fb23de385cd9632726b6cf082`  
**Produção:** https://onsitelimavirtual.github.io/navi-educacional/

## 1. Parecer executivo

A auditoria encontrou uma diferença de maturidade entre módulos. A fundação de identidade, RLS e Intelligence Engine estava mais avançada do que os módulos Apps, Studio e Cyber. O fluxo Web também criava projetos remotos, mas não atualizava o registro aberto: salvar novamente criava uma nova linha.

A rodada de correção uniformizou a persistência dos quatro laboratórios na tabela `public.navi_projects`, com operações por usuário autenticado e RLS. Foram adicionadas rotinas de migração dos rascunhos locais legados de Apps e Studio, preservando os dados existentes no navegador e sem apagar o armazenamento antigo.

**Situação atual:** implementação integrada na branch de desenvolvimento; aprovação estática de sintaxe JavaScript verificada nesta sessão; GitHub Actions — execução #144 — concluído com sucesso no commit indicado. Ainda não declarar homologação final nem produção liberada antes de configuração OAuth real e testes E2E autenticados.

## 2. Correções implementadas nesta rodada

### 2.1 NAVI Web
- Abertura de projeto preserva o ID remoto.
- Salvar projeto aberto usa UPDATE no mesmo registro.
- Projeto novo continua usando INSERT.
- Exclusão remota permanece disponível.
- Migração dos rascunhos legados continua antes da listagem.

### 2.2 NAVI Apps
- Rascunhos passaram de armazenamento apenas local para persistência em `navi_projects`, com `lab='apps'`.
- Criar, carregar, editar, atualizar e excluir rascunhos remotos.
- Abertura de rascunho carrega os campos para edição.
- Migração do rascunho local anterior por usuário, sem removê-lo do navegador.
- A lista é recarregável e vinculada à sessão autenticada.

### 2.3 NAVI Studio
- Portfólio passou a carregar projetos de `navi_projects`, com `lab='studio'`.
- Criar, abrir, atualizar e excluir projetos remotamente.
- Exportação passa a usar os registros sincronizados.
- Importação grava projetos na conta autenticada.
- Migração dos projetos locais legados por usuário, mantendo a origem local.

### 2.4 NAVI Cyber
- Incluídos controles de autenticação NAVI.
- Relatórios de exercícios defensivos simulados podem ser gravados em `navi_projects`, com `lab='cyber'`.
- Histórico remoto limitado à conta autenticada.
- O laboratório continua exclusivamente sintético: nenhuma varredura, contenção ou ação em sistemas reais.

### 2.5 Banco de dados — compatibilidade entre laboratórios
- A auditoria identificou que a constraint de `navi_projects.lab` permitia apenas `web`, `apps` e `cyber`. Isso bloquearia silenciosamente a persistência do NAVI Studio.
- A constraint foi ampliada de forma não destrutiva para aceitar também `studio`. A definição foi confirmada por consulta SQL após a migration.
- A migration correspondente foi versionada em `supabase/migrations/202612180002_navi_projects_allow_studio.sql`.

### 2.6 Inteligência NAVI e avaliações
- Não foram alterados os critérios, fórmulas ou dados existentes das avaliações do Intelligence Engine nesta rodada.
- O estado do Intelligence continua persistido em `navi_intelligence_state`.
- Indicadores e histórico continuam em `navi_indicators` e `navi_indicator_runs`.
- Os testes anteriores de pontuação por evidências permanecem no conjunto de regressão.

## 3. Preservação das avaliações e QA anterior

Os seis casos do QA Lab — carregamento inicial, navegação principal, responsividade, campos obrigatórios, estados de erro/vazio e acessibilidade básica — permanecem registrados como **aprovados na homologação manual reportada pelo usuário e mostrada nas evidências visuais da conversa**.

Esses resultados não foram zerados, reabertos nem reclassificados como falhas. A nova bateria técnica é complementar e possui IDs próprios. Testes de persistência, autenticação, RLS e sincronização não substituem nem invalidam os seis casos anteriores.

Também permanece registrado o teste manual reportado pelo usuário de sincronização entre dois dispositivos e isolamento entre contas no fluxo de projetos Web. A rodada atual amplia esse fluxo para Apps, Studio e Cyber; esses módulos ainda precisam de confirmação funcional em navegador real.

## 4. Banco e segurança

A consulta SQL às políticas RLS confirmou:
- `navi_projects`: SELECT, INSERT, UPDATE e DELETE restritos a `auth.uid() = user_id`.
- `navi_intelligence_state`: política de gerenciamento vinculada ao usuário autenticado.
- `navi_indicators` e `navi_indicator_runs`: políticas vinculadas ao usuário autenticado.
- As quatro tabelas consultadas estão com RLS habilitada.

A constraint `navi_projects_lab_check` foi atualizada e verificada por SQL para permitir `web`, `apps`, `cyber` e `studio`. A estrutura foi consultada no projeto Supabase compartilhado `xacuawtdrdqjoyxmkykg`. Nenhuma configuração global de autenticação foi alterada nesta rodada. O projeto compartilhado exige cautela porque atende outros produtos Lima Virtual.

## 5. Verificações executadas nesta rodada

- Leitura e revisão dos fluxos de persistência dos quatro módulos.
- Verificação estática de sintaxe dos scripts inline em Web, Apps, Studio, Cyber e Intelligence: **sem erros de sintaxe detectados**.
- Expansão do teste automatizado para cobrir operações remotas de Web, Apps, Studio e Cyber, migração legada e escopo por conta.
- Execução do GitHub Actions #144: **sucesso** no commit `4162e9e397190b3fb23de385cd9632726b6cf082`; as três etapas do Quality Gate foram aprovadas.

A validação estática não equivale a E2E em navegador. Não foram simulados nesta rodada login OAuth real, concorrência entre dispositivos nos novos módulos, backup/restauração ou navegação física em Android.

## 6. Pendências externas e critérios objetivos de encerramento

| ID | Pendência | Responsabilidade / evidência |
|---|---|---|
| EXT-01 | Habilitar Google Provider e Client ID/Secret no painel Supabase/Google | Administrador; confirmar sem expor segredo |
| EXT-02 | Autorizar Redirect URLs do NAVI no Supabase | Administrador; validar callback e retorno |
| E2E-01 | Login, logout, sessão renovada e rotas autenticadas | Teste real com conta de homologação |
| E2E-02 | CRUD remoto em Web, Apps, Studio e Cyber em dois dispositivos | Criar, abrir, editar e excluir com a mesma conta |
| SEC-01 | Tentativa cruzada com duas contas distintas | Comprovar leitura/escrita negadas entre contas |
| OPS-01 | Concorrência, backup e restauração | Executar em ambiente de teste e registrar evidências |
| REL-01 | Merge e publicação | Somente após CI verde, OAuth e E2E aprovados; smoke test pós-publicação |

**Dependência externa importante:** o segredo OAuth não deve ser enviado pelo chat nem gravado no repositório. A configuração é feita diretamente no painel administrativo.

## 7. Estado de publicação

- Branch de desenvolvimento: `feature/navi-intelligence-v4`.
- PR #11: aberto; não mesclado.
- Produção: preservada, sem publicação desta rodada.
- O merge não deve ocorrer enquanto as pendências externas e os testes de segurança/E2E permanecerem sem evidência.

## 8. Conclusão

O impedimento estrutural identificado — persistência desigual entre os módulos e ausência de UPDATE no fluxo Web — foi tratado no código da branch. As avaliações anteriores foram preservadas. O restante do fechamento está claramente separado entre verificação automatizada, homologação funcional e configuração externa de OAuth.

Não há justificativa para reabrir os seis casos já aprovados por causa destas integrações novas. O encerramento depende agora de um conjunto finito e explícito de evidências, não de expansão indefinida do escopo.
