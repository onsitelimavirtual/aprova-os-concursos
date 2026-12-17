import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('intelligence/index.html', 'utf8');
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

console.log('NAVI assessment unit tests: PASS — unassessed, review gate, domain isolation, weighted assessed denominator and verified evidence.');
