import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: distinct salaries sorted high to low; the nth entry, or null when there are fewer.
function oracle(salaries, n) {
  const distinct = [...new Set(salaries)].sort((a, b) => b - a)
  return distinct.length >= n ? distinct[n - 1] : null
}

const row = (id, salary) => ({ id, salary })
const presets = [
  { employees: [row(11, 7200), row(12, 8600), row(13, 7200), row(14, 6400), row(15, 8100), row(16, 9300), row(17, 8100), row(18, 5900)], n: 3 },
  { employees: [row(11, 7200), row(12, 7200), row(13, 7200)], n: 2 },
  { employees: [row(11, 7200), row(12, 8600)], n: 5 },
  { employees: [row(11, 7200)], n: 1 },
]

test('the top-n distinct list agrees with the sorted-distinct oracle on presets', () => {
  for (const table of presets) {
    const run = buildTrace(table)
    assert.equal(run.result, oracle(table.employees.map(r => r.salary), table.n), JSON.stringify(table))
  }
})

test('a deterministic sweep over random tables and ranks agrees with the oracle', () => {
  let state = 4242
  const next = () => {
    state = (Math.imul(state, 1103515245) + 12345) >>> 0
    return state % 8
  }
  for (let trial = 0; trial < 500; trial++) {
    const size = 1 + (next() % 8)
    const employees = Array.from({ length: size }, (_, index) => row(index + 1, next()))
    const n = 1 + (next() % 5)
    const run = buildTrace({ employees, n })
    assert.equal(run.result, oracle(employees.map(r => r.salary), n), JSON.stringify({ employees, n }))
  }
})

test('frames never hold more than n+1 values, and the final list holds at most n', () => {
  const run = buildTrace(presets[0])
  for (const frame of run.frames) assert.ok(frame.top.length <= presets[0].n + 1)
  assert.ok(run.frames.at(-1).top.length <= presets[0].n)
  assert.equal(run.frames.at(-1).phase, 'done')
})

test('input validation requires employees, integer salaries and integer n of at least 1', () => {
  assert.throws(() => parseInput('[]'), /employees and n/)
  assert.throws(() => parseInput('{"employees":[]}'), /n must be an integer/)
  assert.throws(() => parseInput('{"employees":[],"n":0}'), /at least 1/)
  assert.throws(() => parseInput('{"employees":[],"n":2.5}'), /at least 1/)
  assert.throws(() => parseInput('{"employees":[{"id":1,"salary":"x"}],"n":1}'), /integer salary/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const table of presets) assertWorkspaceRun(algorithm, buildTrace(table))
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(presets[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle (skipped when python3 is unavailable)', () => {
  const script = `${python}
import json, sys
out = []
for table in json.loads(sys.argv[1]):
    out.append(nth_highest_salary(table['employees'], table['n']))
print(json.dumps(out))`
  let output
  try {
    output = execFileSync('python3', ['-I', '-c', script, JSON.stringify(presets)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(output)
  presets.forEach((table, index) => {
    assert.equal(results[index], oracle(table.employees.map(r => r.salary), table.n), JSON.stringify(table))
  })
})
