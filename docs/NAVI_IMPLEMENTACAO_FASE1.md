# NAVI — implantação e estado da versão independente

**Produto:** NAVI — Núcleo de Aprendizagem Virtual Inteligente  
**Repositório:** `onsitelimavirtual/navi-educacional`  
**URL pública pretendida:** https://onsitelimavirtual.github.io/navi-educacional/  
**Branch de publicação:** `oportunidades`  
**Contato:** onsite.limavirtual@gmail.com  
**Atualização deste documento:** 17/12/2026

## 1. Escopo e posicionamento

O NAVI é um produto educacional independente da Lima Virtual Tecnologia. Ele não é uma área interna do portal Lima Virtual Cursos. A versão atual reúne três laboratórios acessíveis pela página principal:

- **NAVI Web:** coleta requisitos e gera briefing técnico detalhado para orientar a construção de sites e soluções web.
- **NAVI Apps:** organiza problema, público, plataforma, entidades, regras de negócio, jornada, mapa de telas, critérios de aceite e especificação de aplicativo.
- **NAVI Cyber:** simula cenários defensivos e didáticos com dados sintéticos, evidências e decisões de resposta.

## 2. Autonomia do processo de construção

O NAVI gera briefings e especificações para uso em qualquer editor ou ambiente de IA escolhido pelo usuário. A ferramenta não depende do Write and Back nem de fornecedor específico.

O NAVI não executa o código final, não chama diretamente modelos de IA, não publica projetos e não faz integração automática com ambientes externos. O usuário copia ou exporta o material gerado e conduz a construção e validação no ambiente de sua escolha.

## 3. Arquitetura e persistência

- Aplicação estática baseada em HTML, CSS e JavaScript.
- Hospedagem pretendida no GitHub Pages, servindo a branch `oportunidades`.
- Rascunhos e projetos são armazenados no navegador por meio de `localStorage`.
- Não há backend próprio, cadastro/login central, banco de dados remoto ou sincronização entre dispositivos.
- Não inserir senhas, tokens, chaves de API, dados pessoais sensíveis ou informações confidenciais nos laboratórios.

## 4. Escopo de segurança do NAVI Cyber

O laboratório Cyber é exclusivamente educacional, defensivo e sintético. Não realiza varredura de redes, exploração de vulnerabilidades, execução de malware, coleta de credenciais, contenção real ou interação com sistemas de terceiros. Os exercícios não substituem treinamento operacional autorizado nem avaliação profissional de segurança.

## 5. Arquivos principais da versão

- `index.html`: página principal e laboratório NAVI Web.
- `apps/index.html`: laboratório NAVI Apps.
- `cyber/index.html`: simulador didático NAVI Cyber.
- `assets/NAVI-logo.svg`: identidade visual vetorial.
- `termos.html`: Termos de Uso.
- `privacidade.html`: Política de Privacidade.

## 6. Documentação e transparência

Os Termos de Uso e a Política de Privacidade apresentam o escopo e as limitações da versão estática, o armazenamento local, o contato de suporte e os limites de uso. Esses documentos não constituem certificação jurídica ou certificação de conformidade LGPD. Devem ser revistos sempre que forem adicionados backend, contas, telemetria, pagamentos, analytics, integrações ou tratamento remoto de dados.

## 7. QA já realizado no repositório

Na consolidação da versão independente foram conferidos os arquivos principais diretamente na branch `oportunidades`, a presença dos três laboratórios e dos documentos legais, os caminhos relativos principais e a remoção da dependência exclusiva do Write and Back na experiência do gerador.

A existência do commit na branch confirma a integração do código ao repositório. Ela não comprova, por si só, publicação pelo GitHub Pages nem homologação em navegadores e dispositivos reais.

## 8. Checklist de homologação comercial — ainda necessário

- [ ] Confirmar em Settings > Pages que a origem de publicação é a branch `oportunidades` e a pasta raiz.
- [ ] Confirmar que a URL pública responde por HTTPS com os arquivos desta versão.
- [ ] Testar em desktop e Android os menus, âncoras, botões, formulários, cópia e exportação.
- [ ] Testar salvamento, reabertura e exclusão de rascunhos no navegador.
- [ ] Testar cenários de campos vazios, limites de caracteres, entradas inválidas e armazenamento local indisponível.
- [ ] Validar visualmente layout responsivo, acessibilidade básica, contraste e foco por teclado.
- [ ] Confirmar que o NAVI Cyber permanece limitado a cenários sintéticos e não executa ações em sistemas reais.
- [ ] Revisar juridicamente os Termos e a Política antes de comercialização ampla.
- [ ] Definir oferta comercial, escopo da licença, preço, suporte, política de atualização e canal de atendimento antes de cobrar pelo acesso.

## 9. Critério de declaração de versão comercial

A versão pode ser apresentada como release de software estático com três laboratórios e documentação pública depois de confirmada a publicação e concluída a homologação acima. Não anunciar backend, IA integrada, sincronização, execução automática, certificação profissional ou garantia de resultados, pois esses recursos não fazem parte da arquitetura atual.

**Estado registrado neste documento:** código consolidado na branch `oportunidades`; publicação pública e testes reais de ponta a ponta ainda não foram comprovados nesta verificação.

## 10. NAVI Studio 2.0 — incremento funcional em homologação

Foi criada a página independente `studio/index.html`, integrada à página principal por navegação e card próprio. O módulo reúne:

- **Projeto e requisitos:** cadastro de problema, público, resultado esperado, funcionalidades, restrições e critérios de aceite.
- **Quality Engine:** pontuação heurística transparente de 0 a 100, com pesos publicados na lógica do navegador e recomendações para lacunas. Mede completude estrutural dos campos; não é avaliação semântica por IA nem certificação.
- **Prompt Optimizer:** monta instruções portáveis para ambiente neutro, assistente conversacional, IDE/agente ou equipe de desenvolvimento. Não realiza chamadas a modelos externos.
- **QA Lab:** gera matriz inicial de testes funcionais, navegação, responsividade, validação, acessibilidade e requisitos informados. O executor registra Pendente, Aprovado, Reprovado ou Bloqueado; o NAVI não executa os testes no software avaliado.
- **Template Hub:** modelos iniciais para portal institucional, sistema administrativo, plataforma educacional e loja demonstrativa.
- **Documentation Studio:** gera documento Markdown de escopo e checklist de homologação.
- **Meus projetos:** armazenamento local, importação e exportação JSON e exportação CSV da matriz QA.

### Persistência e limites

O Studio usa `localStorage` no navegador/dispositivo atual. Não possui backend, autenticação, sincronização, colaboração multiusuário, execução de código, integração com IA externa, testes automatizados do produto avaliado ou certificação de conformidade. A importação/exportação permite transferência manual dos dados, sem sincronização automática. Não armazenar segredos, credenciais ou dados sensíveis.

### Critérios de validação específicos

- [ ] Validar pontuação com campos vazios, parciais e completos e conferir soma dos pesos.
- [ ] Confirmar que requisitos são convertidos em casos de teste.
- [ ] Alterar estados de QA e verificar contagens.
- [ ] Exportar e reimportar portfólio JSON em outro navegador.
- [ ] Exportar CSV e Markdown e conferir codificação/conteúdo.
- [ ] Testar falhas de armazenamento local, entradas longas e caracteres especiais.
- [ ] Testar todos os módulos em Android e desktop, teclado e leitor de tela.
- [ ] Confirmar que nenhuma interface afirma ter executado testes, IA ou auditoria não realizados.

**Estado deste incremento:** código adicionado na branch `feature/navi-2.0-value-platform`; ainda depende de revisão de código, testes reais, aprovação e integração na branch de publicação antes de ser considerado release público.
