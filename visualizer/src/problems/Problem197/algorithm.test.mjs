import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: compare every pair of rows and keep pairs exactly one day apart.
function oracle(rows) {
  const DAY = 86400000
  const out = []
  for (const a of rows) {
    for (const b of rows) {
      const gap = Date.parse(`${b.recordDate}T00:00:00Z`) - Date.parse(`${a.recordDate}T00:00:00Z`)
      if (gap === DAY && b.temperature > a.temperature) out.push(b.id)
    }
  }
  return out.sort((x, y) => x - y)
}

const samples = [
  [{ id: 11, recordDate: '2025-04-02', temperature: 14 }, { id: 12, recordDate: '2025-04-03', temperature: 19 },
    { id: 13, recordDate: '2025-04-04', temperature: 16 }, { id: 14, recordDate: '2025-04-06', temperature: 23 },
    { id: 15, recordDate: '2025-04-07', temperature: 23 }, { id: 16, recordDate: '2025-04-08', temperature: 26 }],
  [{ id: 21, recordDate: '2025-05-12', temperature: 18 }],
  [],
  [{ id: 1, recordDate: '2024-02-28', temperature: -3 }, { id: 2, recordDate: '2024-02-29', temperature: 5 },
    { id: 3, recordDate: '2024-03-01', temperature: 4 }, { id: 4, recordDate: '2024-03-02', temperature: 9 }],
]

test('result ids match the pairwise one-day oracle', () => {
  for (const rows of samples) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, oracle(rows), JSON.stringify(rows))
  }
})

test('a stored-row gap does not count as the previous day', () => {
  const run = buildTrace(parseInput(JSON.stringify(samples[0])))
  // Row 14 (2025-04-06) is warmer than row 13 (2025-04-04), but they are two days apart, so it is excluded.
  assert.ok(!run.result.includes(14))
  assert.ok(run.result.includes(16))
})

test('frames pass the workspace contract and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rows of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(rows))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('parseInput rejects malformed dates and temperatures', () => {
  assert.throws(() => parseInput('[{"id":1,"recordDate":"2025-13-01","temperature":3}]'), /YYYY-MM-DD/)
  assert.throws(() => parseInput('[{"id":1,"recordDate":"2025-01-01","temperature":"3"}]'), /integer "temperature"/)
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(samples[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution and an equivalent sqlite SELECT agree with the oracle (skipped without python3)', () => {
  // The MySQL-style answer is not run; the sqlite check uses a self-join SELECT with julianday() for "one day earlier".
  const script = `${python}
import json, sqlite3, sys
cases = json.loads(sys.argv[1])
out = []
for rows in cases:
    db = sqlite3.connect(':memory:')
    db.execute('CREATE TABLE Weather (id INTEGER PRIMARY KEY, recordDate TEXT, temperature INTEGER)')
    db.executemany('INSERT INTO Weather VALUES (?, ?, ?)', [(r['id'], r['recordDate'], r['temperature']) for r in rows])
    kept = [r[0] for r in db.execute('SELECT w.id FROM Weather w JOIN Weather y ON julianday(w.recordDate) - julianday(y.recordDate) = 1 WHERE w.temperature > y.temperature ORDER BY w.id')]
    out.append({'python': rising_temperature(rows), 'sql': kept})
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
