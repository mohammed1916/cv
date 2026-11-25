import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: rank = 1 + number of distinct scores strictly above the row's score.
function oracle(rows) {
  const distinct = [...new Set(rows.map(row => row.score))]
  const ranked = rows.map(row => ({
    score: row.score,
    rank: 1 + distinct.filter(value => value > row.score).length,
    id: row.id,
  }))
  ranked.sort((a, b) => (b.score - a.score) || (a.id - b.id))
  return ranked.map(({ score, rank }) => ({ score, rank }))
}

function lcg(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

function randomRows(random, size) {
  return Array.from({ length: size }, (_, index) => ({ id: index + 1, score: Math.floor(random() * 6) * 0.5 + 6 }))
}

const samples = [
  [],
  [{ id: 1, score: 7.3 }],
  [{ id: 1, score: 8 }, { id: 2, score: 8 }, { id: 3, score: 8 }],
  [{ id: 11, score: 7.5 }, { id: 12, score: 9.2 }, { id: 13, score: 7.5 }, { id: 14, score: 8.1 }, { id: 15, score: 9.2 }, { id: 16, score: 6.8 }],
]

test('matches the distinct-count oracle on samples and seeded random tables', () => {
  for (const rows of samples) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, oracle(rows))
  }
  const random = lcg(178)
  for (let round = 0; round < 200; round++) {
    const rows = randomRows(random, 1 + Math.floor(random() * 10))
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, oracle(rows), `round ${round}`)
  }
})

test('rejects malformed rows and duplicate primary keys', () => {
  assert.throws(() => parseInput('{"id":1}'), /JSON array/)
  assert.throws(() => parseInput('[{"id":1,"score":"8"}]'), /numeric score/)
  assert.throws(() => parseInput('[{"id":1,"score":8},{"id":1,"score":9}]'), /primary key/)
})

test('frames use known phases, existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rows of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(rows))
    assert.deepEqual(run.frames.at(-1).output, run.result)
    run.frames.forEach((frame, index) => {
      assert.ok(frame.output.length <= run.result.length, `frame ${index}`)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(samples[3]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([rank_scores(r) for r in json.loads(sys.argv[1])]))`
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
