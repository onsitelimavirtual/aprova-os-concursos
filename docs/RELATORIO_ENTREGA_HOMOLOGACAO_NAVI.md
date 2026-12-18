# NAVI — Relatório de entrega técnica e situação de homologação

**Data de referência:** 17/12/2026  
**Repositório:** https://github.com/onsitelimavirtual/navi-educacional  
**Branch:** `feature/navi-intelligence-v4`  
**Pull request:** [#11 — NAVI v4.0](https://github.com/onsitelimavirtual/navi-educacional/pull/11)  
**Commit auditado:** `1315542f07a410c8d176a37aaeac7f58fcc2ee25`  
**Produção:** https://onsitelimavirtual.github.io/navi-educacional/

## 1. Parecer executivo

A evolução técnica descrita neste relatório está implementada na branch de desenvolvimento e passou pelo Quality Gate automatizado do GitHub Actions, tanto no evento `push` quanto no evento `pull_request` para o commit auditado. O PR #11 permanece aberto e em rascunho; não foi incorporado à branch de produção e não há comprovação de publicação dessa revisão no endereço público.

**Situação: pronta para homologação funcional assistida; não homologada para liberação geral.** Não se declara conclusão integral enquanto os testes E2E autenticados, o isolamento real entre contas e os procedimentos de recuperação não forem executados e registrados.

## 2. Escopo técnico entregue na branch

### 2.1 Intelligence Engine e avaliação por evidências
- Associação de evidências a critérios e domínios correspondentes.
- Consideração de evidência revisada na pontuação somente quando vinculada ao critério/domínio aplicável.
- Cálculo do denominador limitado aos critérios efetivamente avaliados; resultado sem pontuação quando nenhum critério foi avaliado.
- Geração de ações de melhoria condicionada a critérios avaliados parcialmente ou sem evidência verificada.
- Indicadores derivados dos dados internos: maturidade, cobertura de evidências revisadas, critérios avaliados, evidências revisadas e ações abertas.

### 2.2 Persistência, indicadores e histórico
- Estado do Intelligence sincronizado com a tabela `public.navi_intelligence_state`, por usuário autenticado, com cache local de contingência.
- Registro de definições em `public.navi_indicators` e de execuções em `public.navi_indicator_runs`.
- Histórico recente com fórmula, fonte, período, situação e data de cálculo.
- RLS habilitada nas três tabelas NAVI citadas e políticas por `auth.uid() = user_id`, conforme a configuração registrada no trabalho.

**Limite:** os indicadores são calculados a partir dos dados internos do NAVI. Não há conectores de telemetria corporativa de terceiros nem execução agendada no servidor. O recálculo ocorre na abertura e após alterações, ou sob demanda.

### 2.3 Autenticação e áreas de aprendizagem
- Integração do fluxo de autenticação Supabase/Google nos módulos indicados pela implementação.
- Inicialização dos módulos aguardando a resolução de `NAVI_AUTH_READY`.
- Rascunhos do NAVI Apps associados a uma chave local por usuário autenticado.

**Limite importante:** a chave local por usuário não equivale a isolamento remoto de dados. O fluxo de login depende de Google OAuth habilitado e de URLs de redirecionamento autorizadas no painel Supabase/Google. A validação funcional dessas configurações e de duas contas distintas ainda precisa ser feita em ambiente real.

### 2.4 Tutoriais e navegação
- Inclusão/ajuste de tutoriais com ligações para Web, Apps, Cyber, Studio e Intelligence Engine.
- Ajustes de caminhos relativos para navegação entre módulos.

## 3. Resultado do Quality Gate automatizado

Para o commit `1315542f07a410c8d176a37aaeac7f58fcc2ee25`:

| Evento | Execução | Resultado |
|---|---:|---|
| push | 50192298443 | Sucesso |
| pull_request | 50192305879 | Sucesso |

Etapas aprovadas na execução de pull request:
1. Validate NAVI platform structure.
2. Validate HTML and inline JavaScript.
3. Test evidence-linked assessment scoring.

Isso comprova a aprovação dessas verificações automatizadas para o commit indicado. Não comprova, por si só, testes manuais de navegador, OAuth real, Android, duas contas, backup/restauração ou experiência de produção.

## 4. Tratamento dos arquivos de QA fornecidos

O documento de projeto recebido contém os campos Problema, Usuários, Resultado esperado, Restrições e Critérios de aceite como “A definir”; o próprio documento calcula índice heurístico 0/100 e lista lacunas de escopo. Portanto, ele não constitui uma especificação funcional completa.

A matriz CSV recebida contém seis casos marcados como “Aprovado”: abertura, navegação, responsividade, campos obrigatórios, estados de erro/vazio e acessibilidade básica. Entretanto, não informa versão/build, ambiente, data, executor ou evidência. Os estados são preservados como **declarados no arquivo de origem**, não como testes independentemente comprovados. A matriz complementar deve ser preenchida durante a homologação real.

## 5. Pendências obrigatórias antes da liberação

| ID | Verificação | Evidência de conclusão exigida |
|---|---|---|
| H-01 | Login Google em navegador real | gravação/registro de fluxo, usuário e retorno à aplicação |
| H-02 | Duas contas independentes | evidência de que conta A não lê nem altera dados da conta B |
| H-03 | RLS e autorização | testes autenticados de leitura/escrita por usuário e tentativa cruzada negada |
| H-04 | Sincronização concorrente | teste de edição em sessões/dispositivos distintos e comportamento de conflito documentado |
| H-05 | Backup e restauração | procedimento executado em ambiente de teste, com conferência dos dados recuperados |
| H-06 | Mobile e desktop | evidências dos fluxos críticos em Android/mobile e desktop |
| H-07 | Regressão funcional | navegação, validações, estados vazio/erro/sucesso e acessibilidade básica |
| H-08 | Configuração OAuth | provider e redirect allowlist confirmados sem expor segredos |
| H-09 | Segurança final | revisão de políticas, permissões, exposição de chaves e logs |
| H-10 | Liberação | PR revisado, merge autorizado, publicação observada e smoke test pós-publicação |

## 6. Critérios de aceite para encerramento

A homologação somente poderá receber status “Aprovada para produção” quando:
- Todos os itens H-01 a H-10 estiverem concluídos ou formalmente dispensados com justificativa.
- Evidências estiverem vinculadas ao commit e ao ambiente testado.
- Nenhuma falha crítica/alta permanecer aberta.
- O teste de isolamento entre contas for aprovado.
- Houver plano de rollback e recuperação verificado.
- O PR for revisado e incorporado, seguido de verificação da publicação real.

## 7. Estado de publicação

- PR #11: aberto, rascunho, mergeable no momento da consulta.
- Branch de trabalho: `feature/navi-intelligence-v4`.
- Commit auditado: `1315542f07a410c8d176a37aaeac7f58fcc2ee25`.
- Produção: não alterada por esta entrega.
- Não foi executado merge nem publicação nesta etapa.

## 8. Próxima ação operacional

Executar sessão de homologação acompanhada com duas contas Google de teste, navegador desktop e Android, validar políticas RLS, testar recuperação e registrar evidências na matriz complementar. Após aprovação, revisar e promover o PR #11 e executar smoke test no endereço público.

---
**Conclusão:** há entrega de código e Quality Gate automatizado aprovado no commit auditado. A homologação de produção permanece pendente dos testes reais listados. Este parecer não certifica segurança absoluta, conformidade independente nem funcionamento de integrações externas não testadas.
