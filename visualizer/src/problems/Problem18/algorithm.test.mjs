import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/four-sum.js'

// Independent oracle: test every index quadruple, then keep the distinct sorted value quadruples.
function oracle(nums, target) {
  const seen = new Set()
  for (let a = 0; a < nums.length; a++) for (let b = a + 1; b < nums.length; b++) {
    for (let c = b + 1; c < nums.length; c++) for (let d = c + 1; d < nums.length; d++) {
      if (nums[a] + nums[b] + nums[c] + nums[d] === target) {
        seen.add([nums[a], nums[b], nums[c], nums[d]].sort((x, y) => x - y).join(','))
      }
    }
  }
  return [...seen].map(key => key.split(',').map(Number)).sort(compareQuads)
}

function compareQuads(x, y) {
  for (let k = 0; k < 4; k++) if (x[k] !== y[k]) return x[k] - y[k]
  return 0
}

function normalise(quads) {
  return quads.map(quad => [...quad].sort((x, y) => x - y)).sort(compareQuads)
}

function randomNums(seed, length) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) % 2147483648; return state / 2147483648 }
  return Array.from({ length }, () => Math.floor(next() * 7) - 3)
}

test('random small arrays agree with the brute-force oracle and contain no duplicate quadruplets', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const nums = randomNums(seed, 4 + (seed % 6))
    const target = (seed % 9) - 4
    const run = buildTrace({ nums, target })
    assert.deepEqual(normalise(run.result), oracle(nums, target), JSON.stringify({ nums, target }))
    const keys = run.result.map(quad => quad.join(','))
    assert.equal(new Set(keys).size, keys.length, `duplicates for ${JSON.stringify(nums)}`)
  }
})

test('the authored presets agree with the oracle', () => {
  for (const preset of presets) {
    const parsed = parseInput(JSON.stringify({ nums: preset.nums, target: preset.target }))
    assert.deepEqual(normalise(buildTrace(parsed).result), oracle(preset.nums, preset.target), preset.label)
  }
})

test('fewer than four values yields no quadruplets', () => {
  assert.deepEqual(buildTrace({ nums: [1, 2, 3], target: 6 }).result, [])
})

test('frames name known phases and pseudocode lines, and the final frame carries the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ nums: preset.nums, target: preset.target }))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.result, run.result)
  }
})

test('every pseudocode line used in a frame maps to a Python line', () => {
  const used = new Set(buildTrace({ nums: [1, 0, -1, 0, -2, 2], target: 0 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput enforces the official limits and labels the visual limit', () => {
  assert.throws(() => parseInput(JSON.stringify({ nums: Array(201).fill(0), target: 0 })), /1 to 200/)
  assert.throws(() => parseInput('{"nums":[1000000001],"target":0}'), /-1000000000 to 1000000000/)
  assert.throws(() => parseInput('{"nums":[1,2,3,4],"target":1000000001}'), /target/)
  assert.throws(() => parseInput('{"nums":[1,2,3,4],"target":"0"}'), /target/)
  assert.throws(() => parseInput(JSON.stringify({ nums: Array(13).fill(0), target: 0 })), /Visual limit/)
})

test('Python solution agrees with the oracle on presets and random arrays', (t) => {
  const cases = [...presets.map(p => ({ nums: p.nums, target: p.target })), ...Array.from({ length: 120 }, (_, k) => ({ nums: randomNums(k + 1, 4 + (k % 6)), target: (k % 9) - 4 }))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([four_sum(c['nums'], c['target']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
  } catch (error) {
    if (error.code === 'ENOENT') { t.skip('python3 is unavailable'); return }
    throw error
  }
  const answers = JSON.parse(out)
  cases.forEach((c, index) => assert.deepEqual(normalise(answers[index]), oracle(c.nums, c.target), JSON.stringify(c)))
})
