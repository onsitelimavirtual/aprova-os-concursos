# NAVI — prontidão de autenticação Google

## Implementado na branch de desenvolvimento

- Cliente Supabase JS v2 carregado por CDN.
- Configuração pública separada em `assets/navi-auth-config.js`.
- Botão “Entrar com Google” usando OAuth provider `google`.
- Recuperação e persistência de sessão no navegador.
- Exibição do usuário autenticado e ação de logout.
- Tratamento de erros básicos e estado de carregamento.
- Controles inseridos na página principal, Intelligence Engine e Studio.

Projeto Supabase atualmente apontado pelo cliente: `xacuawtdrdqjoyxmkykg` (Lima Redator), com chave publishable pública. A chave não concede acesso administrativo; a segurança de dados depende de RLS e políticas corretas.

## Configuração externa obrigatória — ainda pendente

A implementação do frontend não habilita sozinha o provedor Google. Um administrador precisa:

1. Criar/selecionar um projeto no Google Cloud Console e configurar a tela de consentimento OAuth.
2. Criar credenciais OAuth 2.0 do tipo Web application.
3. Em Supabase Dashboard → Authentication → Sign In / Providers → Google, habilitar Google e inserir Client ID e Client Secret.
4. Configurar o callback URI exibido pelo Supabase. Para este projeto, o padrão é:
   `https://xacuawtdrdqjoyxmkykg.supabase.co/auth/v1/callback`
5. Em Authentication → URL Configuration, adicionar a URL pública do NAVI à lista de Redirect URLs:
   `https://onsitelimavirtual.github.io/navi-educacional/**`
6. Salvar e testar login, logout, retorno OAuth, sessão expirada e navegação entre rotas.

O Client Secret deve ser inserido somente no painel do Supabase/Google conforme o fluxo oficial; nunca no GitHub, HTML, JavaScript ou chat. Não solicite nem registre o segredo no repositório.

## Limites operacionais que permanecem

- O Supabase é compartilhado com outros produtos Lima Virtual. O provedor OAuth é configuração de autenticação no nível do projeto e deve ser coordenado com os demais usos.
- O schema operacional de projetos NAVI e as tabelas do Intelligence já estão aplicados no projeto Supabase compartilhado, com RLS e políticas por usuário nas tabelas verificadas. A tabela `navi_projects` suporta os laboratórios Web, Apps, Cyber e Studio.
- A persistência remota está implementada na branch para projetos Web, Apps e Studio e para histórico de exercícios Cyber; o Intelligence Engine também sincroniza estado e indicadores.
- Isso não substitui um modelo corporativo multi-organização: organizações/tenants, memberships e papéis organizacionais ainda não foram implementados nem homologados.
- O frontend Google OAuth cria uma sessão de identidade somente quando o provider estiver habilitado e os redirects autorizados. A autorização dos dados continua dependente de RLS, e os testes E2E autenticados ainda precisam ser executados.
- O login não deve ser anunciado como autenticação operacional homologada antes do teste real com credenciais Google e URLs autorizadas.

## Testes de aceite após habilitação do provedor

- [ ] Login Google com conta de teste.
- [ ] Retorno correto ao domínio GitHub Pages.
- [ ] Sessão recuperada após recarregar página.
- [ ] Logout encerra sessão e atualiza controles.
- [ ] Erros de consentimento, callback e rede apresentados sem tela branca.
- [ ] Sessão funciona em página principal, Studio e Intelligence.
- [ ] Testes de identidade/claims e autorização multi-organização após RLS.
- [ ] Nenhum dado privado exposto por chave publishable sem política RLS.

**Status:** frontend OAuth implementado na branch; provedor Google e redirect URLs externos pendentes. Persistência remota por usuário e RLS estão implementadas nas tabelas verificadas; homologação E2E com OAuth e duas contas continua pendente. O modelo multi-organização ainda não faz parte desta entrega.
