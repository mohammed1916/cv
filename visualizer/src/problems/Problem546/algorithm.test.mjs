import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solveRemoveBoxes, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: search over removal orders. State = the remaining boxes; any contiguous
// run of equal colours may be removed for length^2 points. No interval DP is used here.
function oracle(boxes) {
  const memo = new Map()
  const best = arr => {
    if (arr.length === 0) return 0
    const key = arr.join(',')
    if (memo.has(key)) return memo.get(key)
    let result = 0
    for (let a = 0; a < arr.length; a++) {
      for (let b = a; b < arr.length && arr[b] === arr[a]; b++) {
        const len = b - a + 1
        const rest = [...arr.slice(0, a), ...arr.slice(b + 1)]
        result = Math.max(result, len * len + best(rest))
      }
    }
    memo.set(key, result)
    return result
  }
  return best(boxes)
}

const SAMPLES = [
  [1], [7, 7], [1, 2], [2, 2, 2], [1, 1, 1], [1, 2, 1], [2, 1, 2, 1],
  [2, 2, 5, 3, 3, 3, 5, 2, 2], [1, 3, 2, 2, 2, 3, 4, 3, 1], [1, 2, 3, 1, 2, 3, 1],
  [5, 4, 5, 4, 5, 4], [3, 3, 1, 3, 3, 1, 3], [1, 1, 2, 2, 1, 1, 2, 2],
]

test('solver and trace match the removal-order oracle on representative rows', () => {
  for (const boxes of SAMPLES) {
    assert.equal(solveRemoveBoxes(boxes), oracle(boxes), `boxes=${boxes}`)
    assert.equal(buildTrace(boxes).result, oracle(boxes), `trace boxes=${boxes}`)
  }
})

test('exhaustive small rows over two colours match the oracle', () => {
  for (let length = 1; length <= 7; length++) {
    for (let mask = 0; mask < 1 << length; mask++) {
      const boxes = Array.from({ length }, (_, bit) => ((mask >> bit) & 1) + 1)
      assert.equal(solveRemoveBoxes(boxes), oracle(boxes), `boxes=${boxes}`)
    }
  }
})

test('parser accepts the official value range and rejects bad input', () => {
  assert.deepEqual(parseInput('[1,3,2]'), [1, 3, 2])
  assert.throws(() => parseInput(''), /Enter box colours/)
  assert.throws(() => parseInput('0,1'), /between 1 and 100/)
  assert.throws(() => parseInput('1,101'), /between 1 and 100/)
  assert.throws(() => parseInput('1,x'), /whole numbers/)
})

test('the trace is bounded by the labelled visual limit', () => {
  assert.throws(() => buildTrace(Array(VISUAL_LIMIT + 1).fill(1)), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const boxes of SAMPLES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(boxes))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 2, 5, 3, 3, 3, 5, 2, 2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = SAMPLES
  const script = `${python}\nimport json,sys\nprint(json.dumps([remove_boxes(b) for b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((boxes, index) => assert.equal(results[index], oracle(boxes), `boxes=${boxes}`))
})
