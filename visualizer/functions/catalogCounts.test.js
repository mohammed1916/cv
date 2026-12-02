import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG_COUNTS, countPlanProblems, isFreeProblem, setEducationTier } from '../src/access/policy.js';
import { PROBLEM_CATALOG_HEAD } from '../src/data/problemCatalog.head.generated.js';
import { PROBLEM_CATALOG_TAIL } from '../src/data/problemCatalog.tail.generated.js';

// The pricing dialog shows CATALOG_COUNTS directly, so it must match the real catalogue exactly.
test('CATALOG_COUNTS matches the full catalogue for education accounts (4,089 visualizers, free and Pro-only split)', () => {
  setEducationTier(true);
  const rows = [...PROBLEM_CATALOG_HEAD, ...PROBLEM_CATALOG_TAIL];
  assert.deepEqual(countPlanProblems(rows), CATALOG_COUNTS);
  assert.equal(new Set(rows.map(row => row[0])).size, rows.length, 'every catalogue entry has a unique folder');
  assert.equal(rows.filter(row => isFreeProblem({ number: row[1], difficulty: row[4], tags: row[5] })).length, CATALOG_COUNTS.free);
});
