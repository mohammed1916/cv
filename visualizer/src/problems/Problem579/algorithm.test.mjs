import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/cumulative-salary.js'

// Independent oracle: for each row (not the employee's latest month), add up every row of the same employee
// whose month lies in the three calendar months ending at this row. Output: id ascending, month descending.
function oracle(rows) {
  const out = []
  for (const row of rows) {
    const latest = Math.max(...rows.filter(other => other.id === row.id).map(other => other.month))
    if (row.month === latest) continue
    const salary = rows
      .filter(other => other.id === row.id && other.month <= row.month && other.month >= row.month - 2)
      .reduce((total, other) => total + other.salary, 0)
    out.push({ id: row.id, month: row.month, salary })
  }
  return out.sort((a, b) => a.id - b.id || b.month - a.month)
}

function sampleTables() {
  let seed = 2024
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const tables = []
  for (let k = 0; k < 120; k++) {
    const rows = []
    for (let id = 1; id <= 4; id++) {
      for (let month = 1; month <= 12; month++) {
        if (next() < 0.5) rows.push({ id, month, salary: 1000 + Math.floor(next() * 5000) })
      }
    }
    tables.push(rows)
  }
  return tables
}

test('matches the row-window oracle on deterministic random tables', () => {
  for (const rows of sampleTables()) {
    const run = buildTrace(parseInput(JSON.stringify(rows)))
    assert.deepEqual(run.result, oracle(rows), JSON.stringify(rows))
  }
})

test('the "missing month" preset matches a hand-computed table', () => {
  const preset = presets.find(example => example.label === 'Several months and a missing month')
  const run = buildTrace(parseInput(JSON.stringify(preset.employees)))
  assert.deepEqual(run.result, [
    { id: 11, month: 4, salary: 9000 },
    { id: 11, month: 2, salary: 8400 },
    { id: 11, month: 1, salary: 4100 },
    { id: 12, month: 2, salary: 8000 },
    { id: 12, month: 1, salary: 3800 },
  ])
})

test('authored presets agree with the oracle, including the empty table', () => {
  for (const preset of presets) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(preset.employees))).result, oracle(preset.employees), preset.label)
  }
})

test('rejects malformed input and assumed-rule violations', () => {
  assert.throws(() => parseInput('{"a":1}'), /must be an array/)
  assert.throws(() => parseInput('[{"id":1,"month":13,"salary":5}]'), /month from 1 to 12/)
  assert.throws(() => parseInput('[{"id":1,"month":1,"salary":"x"}]'), /numeric salary/)
  assert.throws(() => parseInput('[{"id":1,"month":1,"salary":5},{"id":1,"month":1,"salary":6}]'), /assumes \(id, month\) is unique/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('the visual row limit is labelled as a visual limit', () => {
  const rows = Array.from({ length: 121 }, (_, i) => ({ id: i + 1, month: 1, salary: 1 }))
  assert.throws(() => buildTrace(rows), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.employees))))
    assert.deepEqual(run.frames.at(-1).result, run.result)
    assert.equal(run.frames.filter(frame => frame.result !== null).length, 1)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0].employees))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative tables', () => {
  const tables = [presets[0].employees, presets[1].employees, presets[2].employees, ...sampleTables().slice(0, 30)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([[list(r) for r in cumulative_salary([[x['id'], x['month'], x['salary']] for x in t])] for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(tables)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), tables.map(rows => oracle(rows).map(row => [row.id, row.month, row.salary])))
})
