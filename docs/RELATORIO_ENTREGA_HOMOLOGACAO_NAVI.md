# NAVI — Relatório consolidado de auditoria, QA e homologação

**Versão avaliada:** NAVI v4.0  
**Branch:** `feature/navi-intelligence-v4`  
**PR:** [#11 — NAVI v4.0](https://github.com/onsitelimavirtual/navi-educacional/pull/11)  
**Commit de referência da integração:** `5bf6cdb1a24ca474ba2b904652673a1799cebcc9`  
**Produção:** https://onsitelimavirtual.github.io/navi-educacional/

## 1. Parecer executivo

A implementação da branch consolida a persistência remota dos laboratórios Web, Apps, Studio e Cyber, com escopo por usuário autenticado e políticas RLS nas tabelas NAVI verificadas. A correção estrutural da constraint de laboratórios e a ampliação dos testes automatizados foram concluídas.

**Atualização desta rodada:** o usuário confirmou como **OK** a execução dos três grupos de homologação que estavam pendentes:
1. Google OAuth e URLs de redirecionamento no Supabase/Google.
2. Teste real com duas contas, incluindo Apps, Studio e Cyber em dispositivos diferentes.
3. Testes de concorrência e recuperação dos dados.

Esses resultados foram registrados como **homologação manual confirmada pelo usuário**. Não são apresentados como execução independente do assistente, pois não foram fornecidos logs, capturas ou relatórios brutos dos dispositivos nesta conversa.

**Parecer:** homologação funcional e operacional reportada como concluída. A aprovação do Quality Gate automatizado também está registrada. A liberação de produção ainda depende de decisão explícita de merge/publicação e do smoke test pós-publicação.

## 2. Implementações consolidadas

### 2.1 NAVI Web
- Abertura de projeto preserva o ID remoto.
- Salvar projeto aberto atualiza o mesmo registro; projeto novo usa INSERT.
- Exclusão remota disponível.

### 2.2 NAVI Apps
- Persistência remota em `public.navi_projects`, com `lab='apps'`.
- Criar, listar, abrir, editar, atualizar e excluir.
- Migração dos rascunhos locais legados por usuário, sem apagar a origem local.

### 2.3 NAVI Studio
- Portfólio remoto em `public.navi_projects`, com `lab='studio'`.
- Criar, abrir, atualizar, excluir, importar e exportar.
- Migração dos projetos locais legados, preservando a origem.

### 2.4 NAVI Cyber
- Autenticação NAVI integrada.
- Histórico remoto de exercícios defensivos simulados, com `lab='cyber'`, associado à conta autenticada.
- O laboratório permanece sintético: não executa varreduras nem ações em sistemas reais.

### 2.5 Inteligência NAVI
- Estado remoto em `navi_intelligence_state`.
- Indicadores e histórico em `navi_indicators` e `navi_indicator_runs`.
- Critérios e avaliações anteriores preservados nesta rodada.

### 2.6 Banco de dados
- RLS habilitada nas quatro tabelas NAVI verificadas.
- Políticas vinculadas a `auth.uid() = user_id`.
- `navi_projects.lab` permite `web`, `apps`, `cyber` e `studio`.
- Migration versionada em `supabase/migrations/202612180002_navi_projects_allow_studio.sql`.

## 3. QA preservado e atualizado

Os seis casos históricos do QA Lab permanecem aprovados, sem reinicialização ou reclassificação:
- SRC-01 carregamento inicial;
- SRC-02 navegação principal;
- SRC-03 responsividade;
- SRC-04 campos obrigatórios;
- SRC-05 estados de erro/vazio;
- SRC-06 acessibilidade básica.

A matriz rastreável foi atualizada para distinguir:
- testes automatizados executados pelo GitHub Actions;
- verificações técnicas de código e banco;
- testes funcionais manuais reportados pelo usuário;
- evidências ainda não anexadas ao repositório.

### 3.1 Homologação manual confirmada nesta atualização

| ID | Verificação | Resultado registrado | Natureza da evidência |
|---|---|---|---|
| H-01 | Google OAuth e Redirect URLs Supabase/Google | OK | Confirmação manual do usuário |
| H-02 | Duas contas e isolamento entre contas | OK | Confirmação manual do usuário |
| H-03 | Apps, Studio e Cyber em dispositivos diferentes | OK | Confirmação manual do usuário |
| H-04 | Concorrência e integridade dos dados | OK | Confirmação manual do usuário |
| H-05 | Recuperação dos dados | OK | Confirmação manual do usuário |

Os resultados acima encerram as pendências de homologação reportadas. Para auditoria externa ou certificação, recomenda-se anexar evidências primárias (capturas, logs, horários, navegadores/dispositivos e identificadores anonimizados das contas), sem incluir tokens ou segredos.

## 4. Verificações técnicas independentes registradas

- Consulta SQL confirmou RLS e políticas por usuário nas quatro tabelas NAVI.
- Constraint de laboratórios consultada após aplicação da migration.
- Scripts inline de Web, Apps, Studio, Cyber e Intelligence compilados sem erros sintáticos na revisão anterior.
- GitHub Actions #154: **success**, no commit `5bf6cdb1a24ca474ba2b904652673a1799cebcc9`. Etapas aprovadas: estrutura da plataforma, HTML/JavaScript inline e pontuação de avaliações baseada em evidências.

### 4.1 Observações de segurança adicionais

A consulta de privilégios SQL identificou grants para o papel `anon` nas quatro tabelas NAVI. As políticas RLS observadas são direcionadas a `authenticated` e vinculadas ao proprietário; ainda assim, recomenda-se revisar e aplicar privilégio mínimo para `anon` como hardening adicional. Essa revisão não foi aplicada nesta atualização.

O Supabase Security Advisor também apontou proteção contra senhas comprometidas desabilitada e opções MFA insuficientes. São recomendações de hardening no projeto compartilhado; qualquer alteração global deve ser avaliada quanto ao impacto nos demais produtos Lima Virtual.

## 5. Limites e escopo

- O projeto Supabase é compartilhado com outros produtos Lima Virtual; configurações globais de Auth não devem ser alteradas sem avaliação de impacto.
- Modelo multi-organização/tenant, memberships e papéis organizacionais não fazem parte desta entrega.
- Os testes manuais foram confirmados pelo usuário; não foram reproduzidos independentemente pelo assistente.
- Não há evidência de publicação nesta atualização.

## 6. Estado de entrega e publicação

- Branch de desenvolvimento: `feature/navi-intelligence-v4`.
- PR #11: aberto e em rascunho na última consulta registrada.
- Produção: não alterada por esta atualização documental.
- O relatório e a matriz QA foram atualizados; a execução do CI após esta atualização documental deve ser conferida antes de considerar a revisão documental encerrada.
- A publicação exige merge deliberado, deploy e smoke test pós-publicação.

## 7. Conclusão

Com base na implementação verificada, no Quality Gate #154 aprovado e na confirmação manual do usuário dos testes de OAuth, duas contas/dispositivos, concorrência e recuperação, o NAVI v4.0 pode ser classificado como **homologado funcionalmente na branch de desenvolvimento, conforme testes reportados**.

A conclusão não equivale a certificação independente de segurança nem comprova publicação em produção. Permanecem recomendados o hardening dos privilégios `anon`, a revisão de MFA/proteção de senhas e o registro de evidências primárias para rastreabilidade externa.
