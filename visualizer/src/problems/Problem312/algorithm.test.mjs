import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/burst-balloons.js'

// Independent oracle: recursion over the balloons still in the row. Bursting balloon i now earns
// its current neighbours' values, so the answer is the best choice of the first balloon to burst.
function oracle(nums) {
  const memo = new Map()
  const best = list => {
    if (list.length === 0) return 0
    const key = list.join(',')
    if (memo.has(key)) return memo.get(key)
    let top = 0
    for (let i = 0; i < list.length; i++) {
      const left = i > 0 ? list[i - 1] : 1
      const right = i < list.length - 1 ? list[i + 1] : 1
      const gain = left * list[i] * right + best(list.filter((_, j) => j !== i))
      if (gain > top) top = gain
    }
    memo.set(key, top)
    return top
  }
  return best(nums)
}

function seeded(seed) {
  let state = seed
  return () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
}

test('presets and random short arrays match the recursive oracle', () => {
  for (const example of authoredExamples) {
    const run = buildTrace(parseInput(JSON.stringify(example.nums)))
    assert.equal(run.result, oracle(example.nums), example.label)
  }
  const rand = seeded(5)
  for (let t = 0; t < 80; t++) {
    const length = 1 + Math.floor(rand() * 6)
    const nums = Array.from({ length }, () => Math.floor(rand() * 11))
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), `nums=${nums}`)
  }
})

test('solver handles an empty row, but official input needs at least one balloon', () => {
  assert.equal(buildTrace([]).result, 0)
  assert.throws(() => parseInput('[]'), /between 1 and 300/)
  assert.throws(() => parseInput('{"a":1}'), /must be an array/)
  assert.throws(() => parseInput('[101]'), /from 0 to 100/)
  assert.throws(() => parseInput('[1.5]'), /from 0 to 100/)
  assert.throws(() => parseInput(JSON.stringify(Array(13).fill(1))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(example.nums))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).dp[0][example.nums.length + 1], run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[3,1,5,8]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random arrays', () => {
  const rand = seeded(9)
  const cases = [...authoredExamples.map(e => e.nums), ...[0, 1, 2, 3, 4].map(() => Array.from({ length: 1 + Math.floor(rand() * 6) }, () => Math.floor(rand() * 11)))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([max_coins(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, i) => assert.equal(results[i], oracle(nums), `nums=${nums}`))
})
