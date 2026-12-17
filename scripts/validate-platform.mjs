import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = (p) => { assert.ok(existsSync(p), `Arquivo ausente: ${p}`); return readFileSync(p,'utf8'); };
const html = read('intelligence/index.html');
const schema = read('backend/database/NAVI_SCHEMA_BLUEPRINT.sql');
const studio = read('studio/index.html');
const home = read('index.html');

for (const domain of ['ASG','Software Intelligence','Business Intelligence','DevSecOps','SecOps','Qualidade e Governança']) {
  assert.ok(html.includes(domain), `Domínio ausente: ${domain}`);
}
for (const table of ['navi_organizations','navi_memberships','navi_projects','navi_frameworks','navi_criteria','navi_assessments','navi_evidence','navi_assessment_results','navi_evidence_links','navi_kpis','navi_kpi_observations','navi_improvement_actions','navi_audit_events']) {
  assert.ok(schema.includes(`create table public.${table}`), `Tabela ausente: ${table}`);
}
const rlsTables = [...schema.matchAll(/alter table public\.(navi_[a-z_]+) enable row level security;/g)].map(m=>m[1]);
assert.equal(new Set(rlsTables).size,13,'Todas as 13 tabelas precisam habilitar RLS');
assert.ok(schema.includes('auth.uid()'),'Políticas precisam usar identidade autenticada');
assert.ok(schema.includes('set search_path = \'\''),'Funções privilegiadas devem fixar search_path vazio');
assert.ok(!/service_role\s*[:=]/i.test(schema+html+studio+home),'Segredo service_role não pode estar no frontend/repositório');
assert.ok(home.includes('./intelligence/'),'Página principal precisa expor o Intelligence Engine');
assert.ok(studio.includes('../intelligence/'),'Studio precisa expor o Intelligence Engine');
assert.ok(html.includes('navi.intelligence.engine.v1'),'Persistência local versionada deve existir no protótipo');
console.log('NAVI platform static checks: PASS');
console.log(`RLS enabled tables: ${rlsTables.length}`);
console.log('Database integration is not deployed by this static test.');
