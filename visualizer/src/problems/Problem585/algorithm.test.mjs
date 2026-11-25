import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: pairwise comparison (O(n^2)), not the grouped counts the solver uses.
function oracle(rows) {
  let total = 0
  rows.forEach((row, i) => {
    const sharesTiv = rows.some((other, j) => j !== i && other.tiv_2015 === row.tiv_2015)
    const uniqueLocation = !rows.some((other, j) => j !== i && other.lat === row.lat && other.lon === row.lon)
    if (sharesTiv && uniqueLocation) total += row.tiv_2016
  })
  return total
}

const cases = [
  [{ pid: 11, tiv_2015: 120, tiv_2016: 180, lat: 1, lon: 3 }, { pid: 12, tiv_2015: 120, tiv_2016: 240, lat: 2, lon: 4 }, { pid: 13, tiv_2015: 170, tiv_2016: 260, lat: 1, lon: 3 }, { pid: 14, tiv_2015: 170, tiv_2016: 310, lat: 5, lon: 7 }, { pid: 15, tiv_2015: 220, tiv_2016: 340, lat: 8, lon: 9 }],
  [{ pid: 21, tiv_2015: 130, tiv_2016: 200, lat: 0, lon: 1 }, { pid: 22, tiv_2015: 180, tiv_2016: 300, lat: 2, lon: 3 }],
  [],
  [{ pid: 1, tiv_2015: 5, tiv_2016: 7, lat: 0, lon: 0 }, { pid: 2, tiv_2015: 5, tiv_2016: 9, lat: 0, lon: 0 }, { pid: 3, tiv_2015: 5, tiv_2016: 11, lat: 4, lon: 4 }],
  [{ pid: 4, tiv_2015: 2, tiv_2016: 1, lat: 3, lon: 3 }, { pid: 5, tiv_2015: 2, tiv_2016: 2, lat: 3, lon: 4 }, { pid: 6, tiv_2015: 2, tiv_2016: 4, lat: 3, lon: 4 }, { pid: 7, tiv_2015: 2, tiv_2016: 8, lat: 9, lon: 9 }],
]

test('matches the pairwise oracle on representative tables', () => {
  for (const rows of cases) {
    const input = parseInput(JSON.stringify(rows))
    assert.equal(buildTrace(input).result, oracle(input), JSON.stringify(rows))
  }
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rows of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(rows))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).total, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(cases[0]))).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects malformed input', () => {
  assert.throws(() => parseInput('{}'), /must be a JSON array/)
  assert.throws(() => parseInput('[{"pid":1,"tiv_2015":"x","tiv_2016":1,"lat":0,"lon":0}]'), /tiv_2015 must be a finite number/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([investments_2016(r) for r in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(oracle))
})
