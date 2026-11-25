import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/three-sum-closest.js'

// Independent oracle: every index triple's sum, then the sum with the smallest distance.
// Ties may be broken either way, so the test checks the distance and that the sum is achievable.
function oracle(nums, target) {
  const sums = new Set()
  for (let a = 0; a < nums.length; a++) {
    for (let b = a + 1; b < nums.length; b++) {
      for (let c = b + 1; c < nums.length; c++) sums.add(nums[a] + nums[b] + nums[c])
    }
  }
  const best = Math.min(...[...sums].map(sum => Math.abs(sum - target)))
  return { best, sums }
}

function assertClosest(nums, target, answer, label) {
  const { best, sums } = oracle(nums, target)
  assert.ok(sums.has(answer), `${label}: ${answer} is not a triple sum`)
  assert.equal(Math.abs(answer - target), best, label)
}

function randomNums(seed, length) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) % 2147483648; return state / 2147483648 }
  return Array.from({ length }, () => Math.floor(next() * 41) - 20)
}

test('random small arrays give a triple sum at the minimum distance from the target', () => {
  for (let seed = 1; seed <= 400; seed++) {
    const nums = randomNums(seed, 3 + (seed % 8))
    const target = Math.floor(seed % 61) - 30
    assertClosest(nums, target, buildTrace({ nums, target }).result, JSON.stringify({ nums, target }))
  }
})

test('the authored presets give the optimal distance', () => {
  for (const preset of presets) {
    const parsed = parseInput(JSON.stringify({ nums: preset.nums, target: preset.target }))
    assertClosest(preset.nums, preset.target, buildTrace(parsed).result, preset.label)
  }
})

test('frames name known phases and pseudocode lines, and the final frame carries the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ nums: preset.nums, target: preset.target }))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.closest, run.result)
  }
})

test('every pseudocode line used in a frame maps to a Python line', () => {
  const used = new Set(buildTrace({ nums: [-1, 2, 1, -4], target: 1 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput enforces the official limits and labels the visual limit', () => {
  assert.throws(() => parseInput('{"nums":[1,2],"target":0}'), /3 to 500/)
  assert.throws(() => parseInput('{"nums":[1,2,1001],"target":0}'), /-1000 to 1000/)
  assert.throws(() => parseInput('{"nums":[1,2,3],"target":10001}'), /-10000 to 10000/)
  assert.throws(() => parseInput('{"nums":[1,2,3],"target":"4"}'), /target/)
  assert.throws(() => parseInput(JSON.stringify({ nums: Array(31).fill(0), target: 0 })), /Visual limit/)
})

test('Python solution gives the optimal distance on presets and random arrays', (t) => {
  const cases = [...presets.map(p => ({ nums: p.nums, target: p.target })), ...Array.from({ length: 120 }, (_, k) => ({ nums: randomNums(k + 1, 3 + (k % 8)), target: (k % 61) - 30 }))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([three_sum_closest(c['nums'], c['target']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
  } catch (error) {
    if (error.code === 'ENOENT') { t.skip('python3 is unavailable'); return }
    throw error
  }
  const answers = JSON.parse(out)
  cases.forEach((c, index) => assertClosest(c.nums, c.target, answers[index], JSON.stringify(c)))
})
