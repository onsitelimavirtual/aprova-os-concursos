(() => {
  'use strict';
  const config = window.NAVI_SUPABASE_CONFIG;
  const root = document.querySelector('[data-navi-auth]');
  if (!root) return;
  const status = root.querySelector('[data-auth-status]');
  const signIn = root.querySelector('[data-auth-google]');
  const signOut = root.querySelector('[data-auth-signout]');
  const supabaseLib = window.supabase;
  const say = (message) => { if (status) status.textContent = message; };
  if (!config || !config.url || !config.publishableKey || !supabaseLib?.createClient) {
    say('Autenticação indisponível: configuração do serviço não carregada.');
    if (signIn) signIn.disabled = true;
    return;
  }
  const client = supabaseLib.createClient(config.url, config.publishableKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  window.NAVI_AUTH = Object.freeze({ client });
  // Resolve the authenticated identity before account-scoped application data is initialized.
  window.NAVI_AUTH_READY = client.auth.getSession().then(({ data, error }) => {
    if (error) throw error;
    window.NAVI_AUTH_USER_ID = data.session?.user?.id || null;
    return data.session || null;
  });
  const render = (session) => {
    const user = session?.user;
    window.NAVI_AUTH_USER_ID = user?.id || null;
    window.dispatchEvent(new CustomEvent('navi-auth-changed', { detail: { userId: window.NAVI_AUTH_USER_ID } }));
    if (user) {
      const label = user.user_metadata?.full_name || user.user_metadata?.name || user.email || 'Conta autenticada';
      say('Conectado: ' + label);
      if (signIn) signIn.hidden = true;
      if (signOut) signOut.hidden = false;
    } else {
      say('Entre com sua conta Google para iniciar uma sessão.');
      if (signIn) signIn.hidden = false;
      if (signOut) signOut.hidden = true;
    }
  };
  signIn?.addEventListener('click', async () => {
    signIn.disabled = true;
    say('Redirecionando para autenticação Google…');
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await client.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo, queryParams: { access_type: 'offline', prompt: 'select_account' } }
    });
    if (error) {
      say('Não foi possível iniciar o Google Login: ' + error.message);
      signIn.disabled = false;
    }
  });
  signOut?.addEventListener('click', async () => {
    signOut.disabled = true;
    const { error } = await client.auth.signOut();
    if (error) say('Falha ao encerrar sessão: ' + error.message);
    else render(null);
    signOut.disabled = false;
  });
  client.auth.onAuthStateChange((_event, session) => render(session));
  client.auth.getSession().then(({ data, error }) => {
    if (error) say('Não foi possível recuperar a sessão: ' + error.message);
    else render(data.session);
  });
})();
