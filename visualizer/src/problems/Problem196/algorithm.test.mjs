import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: group by email with a Map and keep the minimum id of each group.
function oracle(rows) {
  const minByEmail = new Map()
  for (const { id, email } of rows) {
    if (!minByEmail.has(email) || id < minByEmail.get(email)) minByEmail.set(email, id)
  }
  return [...minByEmail.values()].sort((a, b) => a - b)
}

const samples = [
  [{ id: 11, email: 'mira@example.org' }, { id: 12, email: 'oren@example.org' }, { id: 13, email: 'mira@example.org' },
    { id: 14, email: 'tara@example.org' }, { id: 15, email: 'oren@example.org' }, { id: 16, email: 'mira@example.org' }],
  [{ id: 11, email: 'mira@example.org' }, { id: 12, email: 'oren@example.org' }],
  [{ id: 11, email: 'mira@example.org' }],
  [],
  [{ id: 5, email: 'x@y.z' }, { id: 2, email: 'x@y.z' }, { id: 9, email: 'x@y.z' }, { id: 1, email: 'q@y.z' }],
]

test('kept ids match the group-minimum oracle', () => {
  for (const rows of samples) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, oracle(rows), JSON.stringify(rows))
  }
})

test('frames pass the workspace contract and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rows of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(rows))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual([...last.kept].sort((a, b) => a - b), run.result)
  }
})

test('parseInput rejects malformed rows', () => {
  assert.throws(() => parseInput('{"id":1}'), /JSON array/)
  assert.throws(() => parseInput('[{"id":"1","email":"a"}]'), /integer "id"/)
  assert.throws(() => parseInput('[{"id":1,"email":"a"},{"id":1,"email":"b"}]'), /Duplicate id/)
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(samples[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution and an equivalent sqlite SELECT agree with the oracle (skipped without python3)', () => {
  // The MySQL-style DELETE is not run; sqlite cannot run DELETE ... JOIN, so the check uses the equivalent SELECT.
  const script = `${python}
import json, sqlite3, sys
cases = json.loads(sys.argv[1])
out = []
for rows in cases:
    db = sqlite3.connect(':memory:')
    db.execute('CREATE TABLE Person (id INTEGER PRIMARY KEY, email TEXT)')
    db.executemany('INSERT INTO Person VALUES (?, ?)', [(r['id'], r['email']) for r in rows])
    kept = [r[0] for r in db.execute('SELECT p1.id FROM Person p1 WHERE NOT EXISTS (SELECT 1 FROM Person p2 WHERE p2.email = p1.email AND p2.id < p1.id) ORDER BY p1.id')]
    out.append({'python': delete_duplicates(rows), 'sql': kept})
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  JSON.parse(out).forEach((entry, index) => {
    assert.deepEqual(entry.python, oracle(samples[index]), `python ${index}`)
    assert.deepEqual(entry.sql, oracle(samples[index]), `sql ${index}`)
  })
})
