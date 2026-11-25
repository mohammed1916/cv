import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort distinct values by (-frequency, value) and take k.
function oracle(nums, k) {
  const freq = new Map()
  for (const v of nums) freq.set(v, (freq.get(v) ?? 0) + 1)
  return [...freq].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, k).map(([v]) => v).sort((a, b) => a - b)
}

// The problem guarantees a unique answer; skip generated cases where a frequency tie crosses the k boundary.
function hasUniqueAnswer(nums, k) {
  const freq = new Map()
  for (const v of nums) freq.set(v, (freq.get(v) ?? 0) + 1)
  const sorted = [...freq.values()].sort((a, b) => b - a)
  return k === sorted.length || sorted[k - 1] > sorted[k]
}

test('presets match the frequency-sort oracle', () => {
  const cases = [
    { nums: [8, 3, 8, 5, 3, 8, 9, 5, 8, 3, 5, 3, 3], k: 2 },
    { nums: [7, 7, 7], k: 1 },
    { nums: [2, 2, 2, 4, 4, 9], k: 3 },
    { nums: [-3, -3, -3, 0, 0, 6], k: 2 },
  ]
  for (const c of cases) {
    const run = buildTrace(parseInput(JSON.stringify(c)))
    assert.deepEqual([...run.result].sort((a, b) => a - b), oracle(c.nums, c.k), JSON.stringify(c))
  }
})

test('generated arrays with a unique answer match the oracle', () => {
  let checked = 0
  for (let a = -1; a <= 2; a++) for (let b = -1; b <= 2; b++) for (let c = -1; c <= 2; c++) {
    for (let d = -1; d <= 2; d++) for (let e = -1; e <= 2; e++) {
      const nums = [a, b, c, d, e, a, a]
      const distinct = new Set(nums).size
      for (let k = 1; k <= distinct; k++) {
        if (!hasUniqueAnswer(nums, k)) continue
        checked++
        const run = buildTrace(parseInput(JSON.stringify({ nums, k })))
        assert.deepEqual([...run.result].sort((x, y) => x - y), oracle(nums, k), `nums=${nums} k=${k}`)
      }
    }
  }
  assert.ok(checked > 100, `checked ${checked} cases`)
})

test('rejects bad JSON, empty arrays, out-of-range k and over-visual-limit input', () => {
  assert.throws(() => parseInput('[1,2]'), /non-empty array|"nums"/)
  assert.throws(() => parseInput('{"nums":[],"k":1}'), /non-empty/)
  assert.throws(() => parseInput('{"nums":[1,2],"k":3}'), /from 1 to/)
  assert.throws(() => parseInput('{"nums":[1,2],"k":0}'), /from 1 to/)
  assert.throws(() => parseInput(JSON.stringify({ nums: new Array(21).fill(1), k: 1 })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"nums":[8,3,8,5,3,8,9,5,8,3,5,3,3],"k":2}')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).result, run.result)
  assert.ok(run.frames.some(frame => frame.phase === 'found'))
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"nums":[1,1,2,3,3,3],"k":2}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [
    { nums: [8, 3, 8, 5, 3, 8, 9, 5, 8, 3, 5, 3, 3], k: 2 },
    { nums: [7, 7, 7], k: 1 },
    { nums: [2, 2, 2, 4, 4, 9], k: 3 },
    { nums: [-3, -3, -3, 0, 0, 6], k: 2 },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([sorted(top_k_frequent(c['nums'], c['k'])) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.deepEqual(results[i], oracle(c.nums, c.k), `python case ${i}`))
})
