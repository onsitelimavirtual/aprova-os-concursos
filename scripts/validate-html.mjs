import { readdirSync, readFileSync, existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve, dirname, extname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const root = process.cwd();
const temp = mkdtempSync(join(tmpdir(), 'navi-html-check-'));
const errors = [];
const htmlFiles = [];

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && extname(entry.name).toLowerCase() === '.html') htmlFiles.push(full);
  }
}
function fail(message) { errors.push(message); }
function attrs(tag) {
  const out = {};
  for (const match of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
    out[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? '';
  }
  return out;
}
try {
  walk(root);
  assert.ok(htmlFiles.length > 0, 'Nenhum arquivo HTML encontrado.');
  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8');
    const rel = file.slice(root.length + 1);
    const ids = new Set();

    for (const m of html.matchAll(/\bid\s*=\s*(?:"([^"]+)"|'([^']+)')/g)) {
      const id = m[1] ?? m[2];
      if (id.includes("'+") || id.includes('${')) continue; // dynamic template-generated identifiers are checked at runtime
      if (ids.has(id)) fail(`${rel}: id duplicado "${id}"`);
      ids.add(id);
    }

    let scriptIndex = 0;
    for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
      const a = attrs(m[1]);
      if (a.src) continue;
      const type = (a.type || 'text/javascript').toLowerCase();
      if (!['text/javascript', 'application/javascript', 'module', ''].includes(type)) continue;
      const jsPath = join(temp, `inline-${htmlFiles.indexOf(file)}-${scriptIndex++}.js`);
      writeFileSync(jsPath, m[2], 'utf8');
      const check = spawnSync(process.execPath, ['--check', jsPath], { encoding: 'utf8' });
      if (check.status !== 0) fail(`${rel}: JavaScript inline inválido: ${check.stderr || check.stdout}`);
    }

    for (const m of html.matchAll(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
      const href = m[1] ?? m[2];
      if (href.includes("'+") || href.includes('${')) continue; // dynamic download URLs are not local source links
      if (!href || href.startsWith('#') || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(href)) continue;
      const clean = href.split('#')[0].split('?')[0];
      if (!clean) continue;
      const target = resolve(dirname(file), decodeURIComponent(clean));
      if (!existsSync(target) && !existsSync(join(target, 'index.html'))) {
        fail(`${rel}: link local sem destino: ${href}`);
      }
    }
  }
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`NAVI HTML QA: PASS — ${htmlFiles.length} páginas verificadas; JavaScript inline sintaticamente válido; IDs sem duplicidade; destinos locais existentes.`);
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
