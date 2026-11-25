import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort the distinct salaries high to low and take the second one, or null.
function oracle(salaries) {
  const distinct = [...new Set(salaries)].sort((a, b) => b - a)
  return distinct.length >= 2 ? distinct[1] : null
}

const salariesOf = rows => rows.map(row => row.salary)
const row = (id, salary) => ({ id, salary })

const cases = [
  [row(11, 7200), row(12, 8600), row(13, 7200), row(14, 6400), row(15, 8100), row(16, 9300), row(17, 8100), row(18, 5900)],
  [row(11, 7200), row(12, 7200), row(13, 7200)],
  [row(11, 7200), row(12, 8600)],
  [row(11, 7200)],
  [row(1, 5), row(2, 5), row(3, 4)],
  [row(1, 1), row(2, 2), row(3, 3), row(4, 3)],
  [row(1, 10), row(2, 9), row(3, 10), row(4, 8)],
  [row(1, 3), row(2, 1), row(3, 2)],
  [row(1, 0), row(2, 0)],
]

test('the one-pass answer equals the sorted-distinct oracle on presets and edge cases', () => {
  for (const rows of cases) {
    const run = buildTrace(parseInput(JSON.stringify({ employees: rows })))
    assert.equal(run.result, oracle(salariesOf(rows)), JSON.stringify(rows))
  }
})

test('a deterministic sweep over small random salary lists agrees with the oracle', () => {
  let state = 99
  const next = () => {
    state = (Math.imul(state, 1103515245) + 12345) >>> 0
    return state % 6
  }
  for (let trial = 0; trial < 500; trial++) {
    const size = 1 + (next() % 7)
    const rows = Array.from({ length: size }, (_, index) => row(index + 1, next()))
    const run = buildTrace({ employees: rows })
    assert.equal(run.result, oracle(salariesOf(rows)), JSON.stringify(rows))
  }
})

test('frames are complete snapshots and the last frame carries the answer', () => {
  const run = buildTrace({ employees: cases[0] })
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).second, run.result)
  for (const frame of run.frames) {
    assert.ok(frame.first === null || frame.second === null || frame.second < frame.first)
  }
})

test('input validation requires an employees array with integer salaries', () => {
  assert.throws(() => parseInput('[1,2]'), /employees array/)
  assert.throws(() => parseInput('{"rows":[]}'), /employees array/)
  assert.throws(() => parseInput('{"employees":[{"id":1,"salary":"7200"}]}'), /integer salary/)
  assert.throws(() => parseInput('{"employees":[{"id":1,"salary":7.5}]}'), /integer salary/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rows of cases) assertWorkspaceRun(algorithm, buildTrace({ employees: rows }))
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ employees: cases[0] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle (skipped when python3 is unavailable)', () => {
  const script = `${python}
import json, sys
print(json.dumps([second_highest_salary(rows) for rows in json.loads(sys.argv[1])]))`
  let output
  try {
    output = execFileSync('python3', ['-I', '-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(output)
  cases.forEach((rows, index) => assert.equal(results[index], oracle(salariesOf(rows)), JSON.stringify(rows)))
})
