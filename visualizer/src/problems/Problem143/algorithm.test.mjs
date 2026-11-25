import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: pick the outermost remaining values alternately, front first.
function oracle(values) {
  const out = []
  let lo = 0
  let hi = values.length - 1
  while (lo <= hi) {
    out.push(values[lo++])
    if (lo <= hi) out.push(values[hi--])
  }
  return out
}

function rng(seed) {
  let s = seed
  return n => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return (s >> 16) % n
  }
}

test('short lists give the expected alternating order', () => {
  assert.deepEqual(buildTrace([1, 2, 3, 4]).result, [1, 4, 2, 3])
  assert.deepEqual(buildTrace([10, 20, 30, 40, 50]).result, [10, 50, 20, 40, 30])
  assert.deepEqual(buildTrace([7]).result, [7])
  assert.deepEqual(buildTrace([8, 9]).result, [8, 9])
  assert.deepEqual(buildTrace([]).result, [])
})

test('random lists match the outside-in oracle', () => {
  const rnd = rng(9)
  for (let trial = 0; trial < 400; trial++) {
    const length = rnd(21)
    const values = Array.from({ length }, () => rnd(199) - 99)
    assert.deepEqual(buildTrace(values).result, oracle(values), JSON.stringify(values))
  }
})

test('the split point is the first-half length ceil(n / 2)', () => {
  for (let n = 1; n <= 20; n++) {
    const values = Array.from({ length: n }, (_, i) => i)
    const split = buildTrace(values).frames.find(f => f.phase === 'split')
    assert.equal(split.split, Math.ceil(n / 2), `n=${n}`)
  }
})

test('rejects malformed input and this view\'s limits', () => {
  assert.throws(() => parseInput('{"a":1}'), /JSON list/)
  assert.throws(() => parseInput('[1,"2"]'), /integer/)
  assert.throws(() => parseInput('[100]'), /-99 to 99/)
  assert.throws(() => parseInput(JSON.stringify(Array(21).fill(1))), /up to 20/)
  assert.throws(() => parseInput('[1,'), /JSON list of integers/)
})

test('frames use known phases, existing lines and end with the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of [[], [5], [1, 2], [5, 6, 7], [3, 7, 11, 15, 19, 23, 27, 31]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(values))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [[], [17], [7, 13], [12, 5, 19, 5, 3, 14, 8, 21, 6], [5, 5, 5], [-4, 0, 4], [3, 7, 11, 15, 19, 23, 27, 31]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([reorder_list(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((values, index) => assert.deepEqual(results[index], oracle(values), `case ${index}`))
})
