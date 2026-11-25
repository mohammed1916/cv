import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/sparse-matrix-multiplication.js'

// Independent oracle: the plain triple loop with no zero skipping.
function oracle(a, b) {
  return a.map((row, r) => b[0].map((_, c) => row.reduce((sum, _v, k) => sum + a[r][k] * b[k][c], 0)))
}

function seeded(seed) {
  let state = seed
  return () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
}

function randomMatrix(rows, cols, rand) {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => (rand() < 0.5 ? 0 : Math.floor(rand() * 21) - 10)))
}

test('presets and random sparse matrices match the plain triple-loop oracle', () => {
  for (const example of authoredExamples) {
    const run = buildTrace(parseInput(JSON.stringify({ mat1: example.mat1, mat2: example.mat2 })))
    assert.deepEqual(run.result, oracle(example.mat1, example.mat2), example.label)
  }
  const rand = seeded(7)
  for (let t = 0; t < 60; t++) {
    const m = 1 + Math.floor(rand() * 5), k = 1 + Math.floor(rand() * 5), n = 1 + Math.floor(rand() * 5)
    const mat1 = randomMatrix(m, k, rand), mat2 = randomMatrix(k, n, rand)
    const run = buildTrace(parseInput(JSON.stringify({ mat1, mat2 })))
    assert.deepEqual(run.result, oracle(mat1, mat2), `trial ${t}`)
  }
})

test('rejects incompatible, ragged, and out-of-range input', () => {
  assert.throws(() => parseInput('{"mat1":[[1,2]],"mat2":[[1],[2],[3]]}'), /as many columns/)
  assert.throws(() => parseInput('{"mat1":[[1,2],[3]],"mat2":[[1],[2]]}'), /rectangular/)
  assert.throws(() => parseInput('{"mat1":[[1.5]],"mat2":[[2]]}'), /integers/)
  assert.throws(() => parseInput('{"mat1":[[101]],"mat2":[[1]]}'), /integers/)
  assert.throws(() => parseInput('{"mat1":[[1]],"mat2":[]}'), /rectangular|two matrices/)
  assert.throws(() => parseInput(JSON.stringify({ mat1: [Array(13).fill(1)], mat2: Array(13).fill([1]) })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the product', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ mat1: example.mat1, mat2: example.mat2 }))))
    assert.deepEqual(run.frames.at(-1).result, run.result)
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(authoredExamples[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random matrices', () => {
  const rand = seeded(11)
  const cases = [...authoredExamples.map(({ mat1, mat2 }) => ({ mat1, mat2 })), ...[1, 2, 3].map(() => {
    const m = 1 + Math.floor(rand() * 4), k = 1 + Math.floor(rand() * 4), n = 1 + Math.floor(rand() * 4)
    return { mat1: randomMatrix(m, k, rand), mat2: randomMatrix(k, n, rand) }
  })]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([multiply(c['mat1'], c['mat2']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.deepEqual(results[i], oracle(c.mat1, c.mat2), `case ${i}`))
})
