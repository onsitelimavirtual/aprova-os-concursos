# NAVI Intelligence Engine — arquitetura e estado

## Objetivo
Evoluir o NAVI para uma plataforma de inteligência organizacional e de engenharia que apresente resultados rastreáveis em ASG, Software Intelligence, Business Intelligence, DevSecOps, SecOps e Qualidade/Governança.

## Implementação entregue nesta etapa
- Página independente em `intelligence/index.html`, ligada à página principal e ao NAVI Studio 2.0.
- Seis domínios com sete critérios transparentes cada.
- Escala por critério: não avaliado (0), parcial (0,5), evidenciado (1).
- Critério evidenciado sem evidência associada ao domínio é rebaixado a parcial no cálculo.
- Painel executivo com média dos domínios, cobertura de evidências e quantidade de registros.
- Registro de evidências com fonte, data, responsável/origem, natureza e estado de verificação.
- Catálogo manual de KPIs com fórmula, meta, período, fonte e responsável.
- Geração de ações de melhoria a partir das lacunas e acompanhamento manual do estado.
- Exportação de dossiê JSON e relatório textual.
- Persistência local por localStorage.

## Modelo de evidências
Cada registro contém título, domínio, fonte/localização, responsável/origem, data, natureza, estado de verificação e observações de escopo. O protótipo não armazena o conteúdo dos documentos nem calcula hash de integridade. Evidências revisadas continuam sendo revisão manual, não atestado independente.

## Domínios
1. ASG: materialidade, impactos ambientais e sociais, governança, metas e prestação de contas.
2. Software Intelligence: requisitos, arquitetura, dependências, observabilidade, dívida técnica e ciclo de vida.
3. Business Intelligence: catálogo de KPIs, fórmulas, linhagem, qualidade, periodicidade e uso decisório.
4. DevSecOps: revisão segura, dependências, segredos, testes, IaC, SBOM/proveniência e políticas de release.
5. SecOps: escopo autorizado, telemetria, triagem, resposta, recuperação, lições aprendidas e governança.
6. Qualidade e Governança: aceite, testes, riscos, mudanças, homologação, papéis e auditoria.

## Limitações atuais
É um protótipo frontend, local e orientado por regras. Não tem autenticação, backend, isolamento multiempresa, colaboração, sincronização, armazenamento central de evidências, trilha de auditoria imutável, hash de arquivos, ingestão automática, conectores, IA semântica, scanner, SIEM, CI/CD ou integração com provedores ASG. KPIs são cadastrados manualmente. Não certifica ASG/ESG, não atesta conformidade e não substitui auditoria independente.

## Próximas fases necessárias para referência de mercado
1. API e banco de dados com tenant isolation, RBAC/RLS, trilha de auditoria, criptografia, retenção e backup.
2. Repositório de evidências com versionamento, hash, origem, timestamps, cadeia de custódia e revisão.
3. Mapeamento versionado de referenciais e controles, com escopo e justificativa de aplicabilidade.
4. Conectores autorizados para repositórios, CI/CD, gestão de vulnerabilidades, observabilidade e fontes ASG.
5. BI com linhagem, qualidade, histórico, alertas e painéis por papel.
6. Motor de regras versionado, testes automatizados, validação externa e revisão especializada.
7. Segurança de produto: threat modeling, SAST/SCA/secrets/IaC, SBOM, assinatura e processo de resposta.

## QA
O roteiro manual está em `intelligence/QA_MANUAL.md`. A existência do arquivo e a revisão estática não significam que os testes manuais foram executados. Testes reais em desktop e Android, revisão de acessibilidade, segurança, persistência, exportações e regressão continuam pendentes.

## Estado
Implementado na branch `feature/navi-intelligence-engine-v1`, derivada da branch `feature/navi-2.0-value-platform`. Esta integração depende da aprovação e merge da etapa NAVI Studio 2.0 antes de chegar à branch de publicação `oportunidades`. Não declarar publicação pública nem prontidão comercial até concluir a homologação.
