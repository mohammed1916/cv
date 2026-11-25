import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each distinct email, count occurrences with a filter; keep counts above one.
function oracle(rows) {
  const distinct = [...new Set(rows.map(row => row.email))]
  return distinct
    .filter(email => rows.filter(row => row.email === email).length > 1)
    .sort()
}

function lcg(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

const samples = [
  [],
  [{ id: 1, email: 'a@example.org' }],
  [
    { id: 11, email: 'mira@example.org' },
    { id: 12, email: 'oren@example.org' },
    { id: 13, email: 'mira@example.org' },
    { id: 14, email: 'tara@example.org' },
    { id: 15, email: 'oren@example.org' },
    { id: 16, email: 'mira@example.org' },
  ],
  [{ id: 1, email: 'x@example.org' }, { id: 2, email: 'X@example.org' }, { id: 3, email: 'x@example.org' }],
]

test('matches the filter-count oracle on samples and seeded random tables', () => {
  for (const rows of samples) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, oracle(rows), JSON.stringify(rows))
  }
  const random = lcg(182)
  const pool = ['a@x.io', 'b@x.io', 'c@x.io', 'd@x.io', 'e@x.io']
  for (let round = 0; round < 200; round++) {
    const size = Math.floor(random() * 12)
    const rows = Array.from({ length: size }, (_, index) => ({
      id: index + 1,
      email: pool[Math.floor(random() * pool.length)],
    }))
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, oracle(rows), `round ${round}`)
  }
})

test('an email seen three times is reported once, and case is compared exactly', () => {
  assert.deepEqual(buildTrace(samples[2]).result, ['mira@example.org', 'oren@example.org'].sort())
  assert.deepEqual(buildTrace(samples[3]).result, ['x@example.org'])
})

test('rejects malformed rows and duplicate primary keys', () => {
  assert.throws(() => parseInput('{}'), /JSON array/)
  assert.throws(() => parseInput('[{"id":1,"email":7}]'), /text email/)
  assert.throws(() => parseInput('[{"id":1,"email":"a"},{"id":1,"email":"b"}]'), /primary key/)
})

test('frames use known phases, existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rows of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(rows))
    assert.deepEqual(run.frames.at(-1).output, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([duplicate_emails(r) for r in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  samples.forEach((rows, index) => assert.deepEqual(results[index], oracle(rows), `sample ${index}`))
})
