import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('intelligence/index.html', 'utf8');
const home = readFileSync('index.html', 'utf8');
const auth = readFileSync('assets/navi-auth.js', 'utf8');
const studio = readFileSync('studio/index.html', 'utf8');
const apps = readFileSync('apps/index.html', 'utf8');
const cyber = readFileSync('cyber/index.html', 'utf8');
const studioMigration = readFileSync('supabase/migrations/202612180002_navi_projects_allow_studio.sql', 'utf8');
assert.match(home, /NAVI v4\.0 · Homologação/, 'homologation footer must display NAVI v4.0');
assert.doesNotMatch(home, /NAVI v3\.0 · Integração/, 'homologation footer must not retain the v3.0 label');
assert.match(home, /class="footer-links"/, 'footer links must use responsive grouped layout');
assert.match(studioMigration, /'studio'/, 'database constraint must permit Studio lab rows');
assert.match(studio, /from\('navi_projects'\)\.select/, 'Studio must load projects remotely');
assert.match(studio, /from\('navi_projects'\)\.insert/, 'Studio must create remote projects');
assert.match(studio, /from\('navi_projects'\)\.update/, 'Studio must update existing remote projects');
assert.match(studio, /from\('navi_projects'\)\.delete\(\)/, 'Studio must delete remote projects');
assert.match(studio, /navi\.studio\.remote-migrated\.v1/, 'Studio must preserve legacy drafts during migration');
assert.match(studio, /NAVI_AUTH_USER_ID/, 'Studio operations must require an authenticated user');
assert.match(studio, /navi-auth-changed/, 'Studio portfolio must refresh after authentication changes');
assert.match(apps, /from\('navi_projects'\)\.select/, 'Apps must load drafts remotely');
assert.match(apps, /from\('navi_projects'\)\.insert/, 'Apps must create remote drafts');
assert.match(apps, /from\('navi_projects'\)\.update/, 'Apps must update existing remote drafts');
assert.match(apps, /from\('navi_projects'\)\.delete\(\)/, 'Apps must delete remote drafts');
assert.match(apps, /navi\.apps\.remote-migrated\.v1/, 'Apps must preserve legacy drafts during migration');
assert.match(apps, /await window\.NAVI_AUTH_READY/, 'Apps must wait for session resolution before loading drafts');
assert.match(apps, /data-auth-google/, 'Apps must expose the shared Google sign-in control');
assert.match(cyber, /from\('navi_projects'\)\.insert/, 'Cyber exercise reports must be persisted remotely');
assert.match(cyber, /from\('navi_projects'\)\.select/, 'Cyber must load account-scoped exercise history');
assert.match(cyber, /data-auth-google/, 'Cyber must expose the shared Google sign-in control');
assert.match(html, /navi_intelligence_state/, 'Intelligence data must synchronize to the isolated Supabase state table');
assert.match(html, /navi_indicator_runs/, 'Automatic KPI calculations must persist execution history');
assert.match(html, /async function renderKpiHistory/, 'KPI execution history must be visible in the dashboard');
assert.match(html, /function computeAuto/, 'Internal NAVI KPI formulas must be calculated automatically');
const match = html.match(/(function domainResult\(id\)\{[\s\S]*?\})\nfunction renderCriteria/);
assert.ok(match, 'domainResult must exist before renderCriteria');
const calculate = new Function('domains', 'data', 'return (' + match[1] + ')');
const domains = { asg: { criteria: ['A', 'B', 'C'] }, bi: { criteria: ['KPI'] } };

function result(assessments, evidence) {
  const domainResult = calculate(domains, { assessments, evidence });
  return domainResult('asg');
}

let r = result({}, []);
assert.equal(r.score, null, 'unassessed domain must not be reported as 0%');
assert.equal(r.assessed, 0);
assert.equal(r.covered, 0);

r = result({ asg: { 0: { status: 'evidenced', evidenceId: 'e1' } } }, [
  { id: 'e1', domain: 'asg', status: 'unverified' }
]);
assert.equal(r.score, 50, 'declared evidence without review is only partial');
assert.equal(r.covered, 0);

r = result({ asg: { 0: { status: 'evidenced', evidenceId: 'e1' } } }, [
  { id: 'e1', domain: 'bi', status: 'reviewed' }
]);
assert.equal(r.score, 50, 'evidence from another domain must not support criterion');
assert.equal(r.covered, 0);

r = result({ asg: { 0: { status: 'partial', evidenceId: 'e1' } } }, [
  { id: 'e1', domain: 'asg', status: 'reviewed' }
]);
assert.equal(r.score, 50, 'reviewed evidence does not override a partial declaration');
assert.equal(r.covered, 0, 'coverage requires both an evidenced declaration and reviewed linked evidence');

r = result({ asg: { 0: { status: 'evidenced', evidenceId: 'e1' }, 1: { status: 'partial', evidenceId: '' } } }, [
  { id: 'e1', domain: 'asg', status: 'reviewed' }
]);
assert.equal(r.score, 75, 'only assessed criteria enter maturity denominator');
assert.equal(r.assessed, 2);
assert.equal(r.covered, 1);

r = result({ asg: { 0: { status: 'evidenced', evidenceId: 'e1' } } }, [
  { id: 'e1', domain: 'asg', status: 'reviewed' }
]);
assert.equal(r.score, 100);
assert.equal(r.covered, 1);

assert.match(home, /from\('navi_projects'\)\.select/, 'portfolio must load projects from remote Supabase');
assert.match(home, /from\('navi_projects'\)\.insert/, 'new projects must be persisted remotely');
assert.match(home, /from\('navi_projects'\)\.update/, 'existing projects must be updated remotely');
assert.match(home, /activeProjectId=item\.id/, 'opening a project must preserve its remote identity for updates');
assert.match(home, /from\('navi_projects'\)\.delete\(\)/, 'project deletion must be synchronized remotely');
assert.match(home, /user_id:uid/, 'remote project writes must include authenticated owner');
assert.match(home, /await migrateLegacyDrafts\(\)/, 'legacy local drafts must migrate before remote listing');
assert.match(home, /navi-auth-changed/, 'portfolio must refresh when authentication changes');
assert.match(home, /if\(!uid\|\|!client\)/, 'remote writes must require authenticated identity and Supabase client');
assert.match(home, /Não foi possível sincronizar os projetos/, 'sync failures must be visible');
assert.match(auth, /window\.NAVI_AUTH_USER_ID = user\?\.id \|\| null/, 'auth module must publish authenticated user ID');
console.log('NAVI automated regression: PASS — assessment scoring, evidence review, remote CRUD across Web, Apps, Studio and Cyber, account scoping, migration and sync error handling.');
