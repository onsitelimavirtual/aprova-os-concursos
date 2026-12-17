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
