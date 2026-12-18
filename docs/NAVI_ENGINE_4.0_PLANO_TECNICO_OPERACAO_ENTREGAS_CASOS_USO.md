# NAVI Engine 4.0 — Plano Técnico de Operação, Entregas e Casos de Uso

**Status do documento:** baseline de homologação técnica  
**Produto:** NAVI — Núcleo de Aprendizagem Virtual Inteligente  
**Versão-alvo:** 4.0  
**Ambiente:** GitHub Pages + frontend estático; Supabase compartilhado Lima Virtual ainda não homologado para persistência NAVI.  
**Regra de leitura:** “disponível” descreve funcionalidade presente no código; não significa que houve homologação ponta a ponta, garantia de segurança operacional ou certificação.

---

## 1. Objetivo operacional

O NAVI Engine organiza o trabalho do usuário desde a definição de uma ideia até a produção de especificações, protótipos, testes, evidências e relatórios. O produto deve operar como um conjunto de laboratórios práticos, com tutoriais curtos e resultados verificáveis.

Princípios:
1. **Prática primeiro:** cada laboratório conduz a uma entrega pequena e verificável.
2. **Transparência:** distinguir automação determinística, sugestão heurística, execução humana e integração externa.
3. **Segurança por padrão:** dados fictícios nos laboratórios; nenhum segredo no frontend; nenhuma ação em sistemas reais sem autorização, escopo e controles próprios.
4. **Rastreabilidade:** registrar fonte, autor, data, versão, decisão, evidência e resultado de teste.
5. **Não superestimar:** o NAVI não declara que executou código, IA externa, auditoria, pentest ou teste de navegador quando isso não aconteceu.
6. **Evolução reversível:** migrations versionadas, backups, gates de CI e rollback.

## 2. Arquitetura e componentes

| Componente | Responsabilidade | Mecanismo atual |
|---|---|---|
| NAVI Web | Estruturar briefings de sites | Gerador local de briefing e requisitos |
| NAVI Apps | Mapear aplicativos, telas, regras e fluxos | Especificação e exportação de dados |
| NAVI Cyber | Treinar triagem e resposta a incidentes | Cenários sintéticos e avaliação didática |
| NAVI Studio 2.0 | Requisitos, Quality Engine, Prompt Optimizer, QA Lab, templates e documentação | Regras heurísticas e geração local de artefatos |
| NAVI Intelligence Engine | Critérios, evidências, avaliações, KPIs, ações e relatórios | Motor determinístico local com revisão humana |
| Tutoriais práticos | Guiar o usuário em tarefas curtas | Página estática com passos, desafios e links |
| Autenticação | Identificar usuário | Frontend Supabase OAuth; provider Google e redirect dependem de configuração externa |
| Persistência | Guardar projetos e evidências entre sessões/dispositivos | Parcialmente localStorage; não há sincronização remota homologada |

### Limites técnicos atuais

- O Quality Engine calcula completude por regras e extensão de campos; não é IA semântica nem verificação de software.
- O Prompt Optimizer prepara instruções; não executa o prompt nem chama automaticamente um modelo externo.
- O QA Lab gera casos de teste; a execução e o status são responsabilidade do testador.
- NAVI Cyber é simulação defensiva; não realiza varredura, exploração ou contenção em ativos reais.
- Intelligence Engine é autoavaliação orientativa; evidências precisam de revisão humana. Não é auditoria independente nem certificação.
- O isolamento de dados no localStorage por identificador de usuário reduz mistura acidental no mesmo navegador, mas não é uma fronteira de segurança.
- Não há, neste estágio, persistência remota NAVI com RLS, storage privado e isolamento multi-organização homologados.

## 3. Entregas disponíveis no pacote de homologação

| Entrega | Entrada | Saída | Estado |
|---|---|---|---|
| Briefing NAVI Web | Ideia, público, páginas e recursos | Briefing estruturado para ferramenta de desenvolvimento | Disponível no frontend |
| Especificação NAVI Apps | Problema, público, telas e regras | Mapa/descrição de telas, fluxos e especificação exportável | Disponível no frontend |
| Simulação NAVI Cyber | Cenário fictício e decisões do participante | Feedback e relatório de aprendizagem | Disponível; simulação |
| Projeto NAVI Studio | Problema, usuários, resultado, requisitos, restrições e aceite | Projeto salvo localmente, análise de completude, prompt e documentação | Disponível; heurístico/local |
| Matriz QA | Requisitos e critérios | Casos iniciais com estados para execução humana e exportação | Disponível; não executa o produto |
| Intelligence Engine | Domínio, critérios, evidências, KPIs e ações | Indicadores, cobertura, lacunas, ações e relatório JSON/TXT | Disponível; dados locais |
| Tutoriais rápidos | Seleção de laboratório | Passos objetivos, desafio e resultado esperado | Disponível na branch de homologação |
| Autenticação Google | Conta Google e configuração Supabase | Sessão de usuário | Frontend implementado; provider e callback externos pendentes |
| Persistência multiusuário | Identidade, organização e políticas | Dados remotos isolados por organização e usuário | Não disponível/homologada |

## 4. Plano técnico de operação

### 4.1 Fluxo operacional do usuário

1. Acessar NAVI por HTTPS.
2. Ler os limites e escolher um laboratório.
3. Autenticar-se antes de salvar projetos.
4. Criar um projeto com objetivo, público, requisitos, restrições e critérios de aceite.
5. Executar a análise do Studio e tratar as lacunas.
6. Gerar briefing, especificação ou plano de testes.
7. Executar os testes no ambiente real, fora do NAVI, e registrar resultados verificáveis.
8. Para o Intelligence Engine, selecionar referencial/área, avaliar critérios e vincular evidências revisadas.
9. Gerar documentação e exportar os artefatos.
10. Revisar dados sensíveis antes de compartilhar; guardar exportação em local corporativo protegido.

### 4.2 Operação e responsabilidades

| Papel | Responsabilidades mínimas |
|---|---|
| Proprietário do produto | Aprovar escopo, releases, critérios de aceite e comunicação comercial |
| Administrador técnico | Revisar configurações, acessos, backups, migrations, CI e incidentes |
| Instrutor | Orientar exercícios, revisar entregas e dar feedback pedagógico |
| Analista | Preencher critérios, registrar fontes e revisar evidências |
| Testador | Executar casos no sistema real e registrar resultado, ambiente e prova |
| Usuário/aluno | Usar dados fictícios, seguir tutoriais e exportar seus resultados |

Não habilitar perfis administrativos no frontend sem autorização server-side. A futura matriz RBAC deve ser aplicada no banco e nas APIs, não apenas ocultando botões.

### 4.3 Ambientes e release

- **Desenvolvimento:** branch de trabalho; dados sintéticos; nenhuma credencial real commitada.
- **Homologação:** branch `feature/navi-intelligence-v4`; testes de CI, revisão funcional Android/desktop e aceite do responsável.
- **Produção:** branch/fonte configurada no GitHub Pages; somente após merge aprovado, checklist verde e plano de rollback.

Checklist mínimo de release:
- CI verde para o commit exato que será publicado.
- Teste de rotas e navegação em Android e desktop.
- Teste de login/logout, sessão expirada e mudança de conta.
- Teste de salvar, reabrir, exportar e importar dados.
- Testes de autorização e isolamento entre duas contas e duas organizações.
- Verificação de links, downloads, acessibilidade básica e responsividade.
- Revisão de conteúdo, termos, privacidade e versão no rodapé.
- Backup/exportação e rollback ensaiado.
- Aprovação explícita do responsável pelo produto.

### 4.4 Segurança e privacidade

**Controles obrigatórios antes de produção multiusuário:**
1. Separar dados NAVI em schema dedicado `navi`; funções auxiliares privilegiadas em schema privado não exposto.
2. Definir organizações, memberships e papéis: owner, admin, analyst, contributor e viewer.
3. Ativar RLS em toda tabela exposta. Política deve validar membership e papel para cada operação.
4. Usar chaves estrangeiras compostas ou validações equivalentes para impedir referências cruzadas entre organizações.
5. Criar bucket privado para anexos, com políticas de leitura/escrita por organização e usuário; URLs assinadas de curta duração.
6. Validar tamanho, MIME, extensão e conteúdo dos arquivos; limitar upload e registrar hash SHA-256.
7. Manter segredos apenas no servidor/gerenciador de segredos; nunca usar service_role ou Client Secret no frontend.
8. Minimizar dados pessoais, definir retenção e exclusão, registrar consentimento quando aplicável e revisar LGPD.
9. Auditoria append-only para eventos relevantes: autenticação, acesso, exportação, alterações de critérios, avaliações, evidências e permissões.
10. Testar XSS, CSRF conforme arquitetura, abuso de upload, exposição por URL, enumeração de IDs e vazamento entre tenants.

**Atenção à infraestrutura existente:** o Supabase `xacuawtdrdqjoyxmkykg` é compartilhado com outros produtos Lima Virtual. Não aplicar alterações globais nem migrations NAVI sem revisão, backup, plano de reversão e testes em ambiente isolado.

### 4.5 Persistência, backup e continuidade

- Curto prazo: exportação JSON/Markdown/CSV local e orientação para cópia protegida.
- Próxima etapa: persistência remota transacional com RLS e migração idempotente.
- Anexos: bucket privado, hash, metadados, retenção e restauração testada.
- Definir RPO/RTO com o responsável antes de assumir SLA. Não anunciar SLA enquanto não houver monitoramento, backup e teste de restauração.
- Monitorar erros de frontend, falhas de autenticação, operações recusadas, limites de armazenamento e status de deploy sem registrar conteúdo sensível.

## 5. Modelo de dados proposto para o NAVI Engine

Entidades lógicas (nomes ilustrativos; ainda não aplicadas ao Supabase):

- `organizations`: organização/tenant.
- `memberships`: usuário, organização, papel e status.
- `projects`: nome, laboratório, objetivo, estado, proprietário e organização.
- `project_revisions`: versão imutável de requisitos e briefing.
- `requirements`: requisito, prioridade, origem e critério de aceite.
- `test_plans` / `test_cases` / `test_runs`: casos, ambiente, executor, resultado e evidência.
- `assessments`: domínio, referencial, versão metodológica, avaliador e data.
- `assessment_criteria`: critério, status, justificativa e referência à evidência.
- `evidence`: metadados, fonte, hash, classificação, revisão e caminho privado.
- `kpis`: fórmula, fonte, período, meta, valor e responsável.
- `improvement_actions`: lacuna, ação, responsável, prazo, estado e fechamento.
- `audit_events`: evento append-only, ator, tenant, objeto e timestamp.

Todas as entidades de negócio devem carregar `organization_id` e ter integridade referencial que impeça cruzamento de tenant. Dados de auditoria não devem ser editáveis pelo usuário comum.

## 6. Casos de uso

### UC-01 — Criar briefing de site
**Ator:** aluno, empreendedor ou analista.  
**Pré-condição:** acesso ao NAVI Web.  
**Fluxo:** informar ideia → público → páginas → recursos → gerar → revisar → copiar/exportar.  
**Resultado:** briefing estruturado.  
**Aceite:** objetivo, público, páginas, funcionalidades e limites aparecem no artefato.  
**Limite:** o NAVI não publica o site automaticamente.

### UC-02 — Especificar aplicativo
**Ator:** analista de produto ou aluno.  
**Fluxo:** descrever problema → definir usuários → mapear telas → regras → jornada → critérios → exportar.  
**Resultado:** especificação inicial e mapa de fluxo.  
**Aceite:** telas e fluxos têm propósito, entradas, saídas e estados.  
**Limite:** não cria backend seguro nem integra pagamentos por si só.

### UC-03 — Treinar resposta a incidente
**Ator:** aluno ou equipe de segurança.  
**Fluxo:** abrir cenário fictício → classificar → validar → preservar → conter em simulação → comunicar → avaliar.  
**Resultado:** feedback e relatório do exercício.  
**Aceite:** decisões justificadas e separação entre fato, hipótese e desconhecido.  
**Limite:** nenhuma ação em rede ou ativo real.

### UC-04 — Avaliar qualidade de requisitos
**Ator:** gerente de projeto ou analista.  
**Fluxo:** preencher campos → executar análise heurística → revisar lacunas → complementar requisitos.  
**Resultado:** índice de completude e recomendações.  
**Aceite:** lacunas identificadas e tratadas; pontuação não é confundida com qualidade semântica.

### UC-05 — Preparar e executar QA
**Ator:** testador.  
**Fluxo:** gerar casos → exportar → executar no produto → registrar status e evidência → consolidar relatório.  
**Resultado:** matriz de QA rastreável.  
**Aceite:** cada status aprovado/reprovado tem executor, ambiente, data e evidência.  
**Limite:** o NAVI não executa automaticamente o software sob teste.

### UC-06 — Realizar avaliação com evidências
**Ator:** analista de governança/qualidade.  
**Fluxo:** selecionar domínio → avaliar critério → cadastrar fonte → revisar evidência → vincular ao critério → gerar relatório.  
**Resultado:** avaliação orientativa com cobertura e lacunas.  
**Aceite:** somente evidência revisada e vinculada ao critério conta como cobertura validada.  
**Limite:** não é auditoria independente, parecer legal ou certificação.

### UC-07 — Gerir portfólio de projetos
**Ator:** usuário autenticado.  
**Fluxo:** criar → salvar → reabrir → editar → exportar/importar → excluir.  
**Resultado:** portfólio local do usuário.  
**Aceite:** dados não aparecem ao trocar de conta no mesmo navegador.  
**Limite atual:** armazenamento local; não sincroniza entre dispositivos e não oferece isolamento de segurança server-side.

### UC-08 — Administrar organização (futuro)
**Ator:** owner/admin.  
**Fluxo:** criar organização → convidar membro → atribuir papel → revogar acesso → auditar.  
**Resultado:** workspace multiusuário isolado.  
**Aceite:** usuário de uma organização não consegue ler, alterar, excluir ou exportar dados de outra, inclusive por chamadas diretas.  
**Estado:** não implementado/homologado.

### UC-09 — Restaurar projeto (futuro)
**Ator:** owner/admin ou usuário autorizado.  
**Fluxo:** selecionar backup → validar integridade → restaurar em staging → reconciliar → aprovar → promover.  
**Resultado:** dados restaurados com relatório.  
**Aceite:** contagens, hashes e relacionamentos conferidos.  
**Estado:** requer persistência remota e política de backup.

## 7. Matriz de testes e aceite

| ID | Teste | Resultado esperado |
|---|---|---|
| T-01 | Navegar por todos os laboratórios em Android e desktop | Sem links quebrados, cortes ou scroll horizontal |
| T-02 | Login, logout, sessão expirada e troca de usuário | Estado correto e dados locais separados |
| T-03 | Salvar, abrir, editar, excluir e exportar projeto | Operações consistentes e mensagens claras |
| T-04 | Importar JSON inválido ou com campos inesperados | Rejeitar sem quebrar a aplicação |
| T-05 | QA: marcar status sem execução/evidência | Interface alerta que status é declaração do executor |
| T-06 | Intelligence: critério sem evidência revisada | Não contar como cobertura validada |
| T-07 | Evidência de outro domínio/critério | Não validar vínculo incorreto |
| T-08 | Upload com extensão/MIME/tamanho inválido | Rejeitar com mensagem segura |
| T-09 | Conta A tenta ler objeto da conta B | Acesso negado server-side |
| T-10 | Organização A tenta consultar organização B | RLS nega leitura, alteração e exportação |
| T-11 | Usuário viewer tenta alterar dados | Negado conforme RBAC |
| T-12 | Restaurar backup | Integridade e contagens conferidas |
| T-13 | Exportação e relatório | Dados consistentes, sem segredos e com limites declarados |
| T-14 | Regressão após release | Rotas, funções existentes e links continuam funcionando |

Os testes T-09 a T-12 dependem da camada remota ainda não implantada e são bloqueadores de liberação multiusuário.

## 8. Roadmap de implementação

### Fase 0 — Baseline de homologação
- Tutoriais práticos integrados aos laboratórios.
- Identificação v4.0 no rodapé da branch de homologação.
- Isolamento local do portfólio principal e Studio por usuário autenticado.
- CI estático e testes unitários/regressão.
**Gate:** CI verde no commit candidato e validação manual dos fluxos.

### Fase 1 — Endurecimento frontend
- Validar e sanitizar importações JSON.
- Aplicar limites de tamanho e validação de arquivo.
- Melhorar mensagens de erro, estados vazios e acessibilidade.
- Evitar armazenar anexos grandes em localStorage.
- Testes funcionais automatizados com Playwright ou ferramenta equivalente.
**Gate:** testes E2E Android/desktop e regressão aprovados.

### Fase 2 — Fundação de dados e identidade
- Definir schema dedicado e migrations versionadas.
- Configurar Auth/Google sem afetar outros produtos compartilhados.
- Implementar organizações, memberships e RBAC.
- RLS em todas as tabelas e testes negativos de tenant.
**Gate:** usuários e organizações distintos não acessam dados uns dos outros.

### Fase 3 — Evidências e persistência
- Storage privado e upload controlado.
- Hash, metadados, classificação, revisão e retenção.
- Auditoria append-only.
- Migração segura de dados locais por exportação/importação explícita.
**Gate:** acesso, exportação, exclusão e restauração testados.

### Fase 4 — Operação e inteligência
- Versionamento de referenciais e critérios.
- Histórico de avaliações e revisão por pares.
- KPI com fonte, fórmula, período e trilha de cálculo.
- Planos de ação com responsável, prazo, evidência de fechamento.
- Relatórios consistentes e filtros.
**Gate:** reconciliação independente dos cálculos e relatórios.

### Fase 5 — Produção
- Observabilidade, alertas, backup e recuperação.
- Revisão de segurança e privacidade.
- Testes de carga proporcionais ao uso esperado.
- Termos, privacidade, suporte e política de retenção.
- Aprovação formal e rollback ensaiado.
**Gate:** zero defeitos críticos/altos conhecidos sem mitigação aprovada.

## 9. Rotina operacional

**Diariamente (em uso ativo):** verificar disponibilidade, erros de autenticação e falhas de exportação; tratar incidentes reportados.  
**A cada release:** revisar PR, executar CI, validar em staging, registrar versão e manter rollback.  
**Mensalmente:** revisar acessos, dependências, políticas, retenção, backups e falhas recorrentes.  
**Trimestralmente:** testar restauração, rever ameaças, revisar papéis e atualizar tutoriais/referenciais.

## 10. Indicadores operacionais

- Disponibilidade da página e taxa de erro por rota.
- Taxa de sucesso de login/logout.
- Projetos salvos/exportados com sucesso.
- Falhas de importação e exportação.
- Testes executados com evidência anexada.
- Avaliações com evidência revisada por critério.
- Ações de melhoria vencidas e concluídas.
- Incidentes de acesso indevido (meta: zero).
- Tempo de recuperação e sucesso de restauração.

Metas quantitativas e SLA só devem ser fixados após observar volume, infraestrutura e capacidade de suporte.

## 11. Entregáveis técnicos desta etapa

1. Este plano de operação e arquitetura.
2. Inventário de funcionalidades disponíveis e limites atuais.
3. Casos de uso UC-01 a UC-09.
4. Matriz de testes T-01 a T-14.
5. Roadmap por fases com gates de aceite.
6. Correção de escopo local do portfólio do NAVI Studio por usuário autenticado, com bloqueio de gravação/exportação sem sessão.

## 12. Parecer de prontidão

**Prontidão atual:** homologação funcional incremental / uso experimental supervisionado.  
**Não classificar como:** plataforma multi-tenant segura, sistema de auditoria certificadora, serviço com SLA, armazenamento corporativo remoto ou ambiente de produção comercial integral.

A liberação plena exige concluir as fases 1 a 5, especialmente RLS, RBAC, storage privado, E2E, restauração e testes de isolamento. A autenticação visual ou a separação de chaves no navegador, isoladamente, não comprovam segurança.

**Critério final de aceite:** cada funcionalidade anunciada deve ter caso de uso, critério verificável, teste executado, evidência registrada, responsável e limite conhecido.
