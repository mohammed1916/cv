import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for every id, look up the next two ids directly and compare their nums.
function oracle(rows) {
  const byId = new Map(rows.map(row => [row.id, row.num]))
  const found = new Set()
  for (const row of rows) {
    const next = byId.get(row.id + 1)
    const after = byId.get(row.id + 2)
    if (next === row.num && after === row.num) found.add(row.num)
  }
  return [...found].sort((a, b) => a - b)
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
  [{ id: 1, num: 1 }],
  [{ id: 1, num: 1 }, { id: 2, num: 1 }, { id: 3, num: 1 }],
  [{ id: 1, num: 1 }, { id: 2, num: 1 }, { id: 3, num: 1 }, { id: 4, num: 2 }, { id: 5, num: 1 }],
  [{ id: 1, num: 1 }, { id: 2, num: 1 }, { id: 3, num: 1 }, { id: 4, num: 1 }, { id: 5, num: 1 }],
  [{ id: 1, num: 4 }, { id: 2, num: 8 }, { id: 3, num: 4 }, { id: 4, num: 8 }, { id: 5, num: 4 }, { id: 6, num: 8 }],
  [{ id: 1, num: 1 }, { id: 2, num: 1 }, { id: 4, num: 1 }, { id: 5, num: 1 }],
  [{ id: 3, num: 7 }, { id: 1, num: 7 }, { id: 2, num: 7 }, { id: 5, num: 9 }, { id: 4, num: 9 }],
]

test('matches the adjacent-lookup oracle on samples and seeded random logs', () => {
  for (const rows of samples) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, oracle(rows), JSON.stringify(rows))
  }
  const random = lcg(180)
  for (let round = 0; round < 200; round++) {
    const size = Math.floor(random() * 10)
    const rows = Array.from({ length: size }, (_, index) => ({ id: index + 1, num: Math.floor(random() * 3) }))
    if (random() < 0.3 && rows.length > 2) rows.splice(1, 1) // introduce an id gap
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, oracle(rows), `round ${round}`)
  }
})

test('rejects malformed rows and duplicate primary keys', () => {
  assert.throws(() => parseInput('{"id":1}'), /JSON array/)
  assert.throws(() => parseInput('[{"id":1,"num":"7"}]'), /integer num/)
  assert.throws(() => parseInput('[{"id":1,"num":7},{"id":1,"num":8}]'), /primary key/)
})

test('a gap in ids breaks a run, and frames use known phases and mapped lines', () => {
  assert.deepEqual(buildTrace(parseInput(JSON.stringify(samples[6]))).result, [])
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rows of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(rows))
    assert.deepEqual(run.frames.at(-1).answers, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([consecutive_numbers(r) for r in json.loads(sys.argv[1])]))`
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
