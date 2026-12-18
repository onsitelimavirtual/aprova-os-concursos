# NAVI — prontidão e homologação da autenticação Google

## Implementação
- Cliente Supabase JS v2 carregado por CDN.
- Configuração pública separada em `assets/navi-auth-config.js`.
- OAuth provider Google, recuperação/persistência de sessão, identificação do usuário e logout implementados na branch.
- Callback esperado do Supabase:
  `https://xacuawtdrdqjoyxmkykg.supabase.co/auth/v1/callback`
- Redirect URL do GitHub Pages:
  `https://onsitelimavirtual.github.io/navi-educacional/**`

## Resultado de homologação informado pelo usuário — 18/12/2026

O usuário confirmou como **OK**:
1. Configuração Google OAuth e URLs de redirecionamento no Supabase/Google.
2. Teste real com duas contas, incluindo Apps, Studio e Cyber em dispositivos diferentes.
3. Testes de concorrência e recuperação de dados.

Esses itens estão registrados como homologação manual confirmada pelo usuário. Não foram anexados nesta atualização logs de autenticação, capturas dos consoles ou relatórios brutos dos dispositivos; portanto, não se deve descrevê-los como reprodução independente do assistente.

## Segurança e operação
- A autorização dos dados depende de RLS e políticas por proprietário; a inspeção SQL anterior confirmou RLS e políticas vinculadas a `auth.uid() = user_id` nas tabelas NAVI verificadas.
- O Supabase é compartilhado com outros produtos Lima Virtual. Alterações globais em Auth devem ser coordenadas e avaliadas quanto ao impacto.
- O Client Secret deve permanecer somente nos painéis oficiais Google/Supabase. Nunca inserir em HTML, JavaScript, Git ou chat.
- Modelo multi-organização/tenant, memberships e papéis organizacionais não fazem parte desta entrega.

## Recomendações de hardening ainda abertas
- Revisar privilégios concedidos ao papel `anon` nas tabelas NAVI e aplicar privilégio mínimo, após avaliar compatibilidade.
- Avaliar habilitação de proteção contra senhas comprometidas e opções adicionais de MFA no projeto compartilhado.
- Guardar evidências primárias da homologação (logs sanitizados, capturas e identificação de ambiente), sem tokens ou segredos.

**Status:** OAuth e testes funcionais reportados como OK pelo usuário. Homologação funcional registrada. Publicação em produção e hardening adicional permanecem etapas separadas.
