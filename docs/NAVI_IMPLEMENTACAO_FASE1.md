# NAVI — implantação independente, fase 1

**Repositório:** `onsitelimavirtual/navi-educacional`  
**URL pretendida:** https://onsitelimavirtual.github.io/navi-educacional/  
**Branch de trabalho:** `navi-frontend-v1`  
**Branch de destino:** `oportunidades`

## Escopo
O NAVI é publicado como produto independente. Não é incorporado ao portal Lima Virtual Tecnologia.

## Estratégia de produto\n- Fase atual concentrada no NAVI Web; Apps e Cyber ficam visíveis apenas como roadmap, sem acesso prematuro.\n- O Write and Back é o motor de construção da experiência: NAVI coleta requisitos e gera briefing técnico detalhado; o usuário copia o briefing, abre o editor, gera a solução e retorna para revisão.\n- A integração atual é por copiar/colar e abertura de página; não é integração de API.\n- O briefing do NAVI Web contempla tipo de site, público-alvo, páginas/seções, recursos, arquitetura, implementação, SEO, responsividade, acessibilidade e checklist QA.\n\n## Entregas
- `index.html`: página principal independente.
- `assets/NAVI-logo.svg`: identidade vetorial NAVI.
- NAVI Web, NAVI Apps e NAVI Cyber.
- Construtor de briefing técnico com etapas e critérios de QA.
- Salvamento, reabertura e exclusão de até 30 rascunhos no navegador local.
- Fluxo de copiar briefing e abrir a edição educacional do Write and Back, hospedada no portal Lima Virtual Cursos.

## Limites desta fase
- Não há backend, login NAVI, sincronização entre dispositivos, chamadas diretas a modelos de IA, execução isolada de código ou publicação de projetos.
- Os rascunhos permanecem no armazenamento local do navegador.
- A transferência para Write and Back é copiar/colar; não existe integração de API nesta fase.
- NAVI Cyber orienta protótipos defensivos com dados sintéticos, sem execução em sistemas reais.

## QA estático
- HTML e JavaScript inline recuperados após commit.
- Caminhos relativos para logomarca e favicon verificados.
- Link de retorno aponta ao portal Lima Virtual Tecnologia.
- Link do Write and Back aponta à edição educacional independente.
- Os três laboratórios e handlers de interface estão presentes.
- A sintaxe JavaScript inline foi verificada separadamente.

## Homologação pendente
1. Testes de navegação e interface em desktop e Android.
2. Teste real de cópia para área de transferência e abertura do Write and Back em navegadores móveis.
3. Confirmar configuração do GitHub Pages para publicar a branch `oportunidades` na raiz.
4. Após a publicação, validar URL, cache, HTTPS e navegação.
5. Backend será uma fase posterior, mediante definição de autenticação, armazenamento, permissões e integração segura com IA.
