import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, traceForTarget, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: expand the weights into one integer per unit of weight and read
// the index that owns each integer. Probabilities then follow from the counts directly.
function ownerOfEachTarget(weights) {
  const owners = []
  weights.forEach((weight, index) => {
    for (let unit = 0; unit < weight; unit++) owners.push(index)
  })
  return owners
}

const CASES = [
  [2, 7, 1, 9, 4, 6],
  [3, 3, 3, 3],
  [1, 1, 17, 1],
  [13],
  [1],
  [5, 1, 1, 1, 2],
]

test('every target in [0, total) maps to the index that owns it in the unit expansion', () => {
  for (const weights of CASES) {
    const owners = ownerOfEachTarget(weights)
    for (let target = 0; target < owners.length; target++) {
      const run = traceForTarget(weights, target)
      assert.equal(run.result, owners[target], `weights=${weights} target=${target}`)
    }
  }
})

test('each index is hit exactly w[i] times, so its probability is w[i] / total', () => {
  for (const weights of CASES) {
    const counts = new Array(weights.length).fill(0)
    const total = weights.reduce((sum, weight) => sum + weight, 0)
    for (let target = 0; target < total; target++) counts[traceForTarget(weights, target).result] += 1
    assert.deepEqual(counts, weights)
  }
})

test('rejects empty input, non-positive weights, and inputs above the visual limit', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[0,1]'), /integer from 1 to 100000/)
  assert.throws(() => parseInput('[1.5]'), /integer from 1 to 100000/)
  assert.throws(() => parseInput('[1,1,1,1,1,1,1,1,1,1,1,1,1]'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the picked index', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const weights of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(weights))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).index, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 7, 1]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle for every target', () => {
  const script = `${python}\nimport json,sys\ncases = json.loads(sys.argv[1])\nout = []\nfor weights in cases:\n    s = Solution(weights)\n    out.append([s.pick_index(t) for t in range(sum(weights))])\nprint(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), CASES.map(weights => ownerOfEachTarget(weights)))
})
