import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/three-sum.js'

// Independent oracle: test every index triple, then keep the distinct sorted value triples.
function oracle(nums) {
  const seen = new Set()
  for (let a = 0; a < nums.length; a++) {
    for (let b = a + 1; b < nums.length; b++) {
      for (let c = b + 1; c < nums.length; c++) {
        if (nums[a] + nums[b] + nums[c] === 0) seen.add([nums[a], nums[b], nums[c]].sort((x, y) => x - y).join(','))
      }
    }
  }
  return [...seen].map(key => key.split(',').map(Number)).sort(compareTriples)
}

function compareTriples(x, y) {
  for (let k = 0; k < 3; k++) if (x[k] !== y[k]) return x[k] - y[k]
  return 0
}

function normalise(triples) {
  return triples.map(triple => [...triple].sort((x, y) => x - y)).sort(compareTriples)
}

function randomNums(seed, length) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) % 2147483648; return state / 2147483648 }
  return Array.from({ length }, () => Math.floor(next() * 9) - 4)
}

test('random small arrays agree with the brute-force oracle and have no duplicate triples', () => {
  for (let seed = 1; seed <= 400; seed++) {
    const nums = randomNums(seed, 3 + (seed % 8))
    const run = buildTrace(nums)
    assert.deepEqual(normalise(run.result), oracle(nums), JSON.stringify(nums))
    const keys = run.result.map(triple => triple.join(','))
    assert.equal(new Set(keys).size, keys.length, `duplicates for ${JSON.stringify(nums)}`)
  }
})

test('the authored presets agree with the oracle', () => {
  for (const preset of presets) {
    const parsed = parseInput(JSON.stringify(preset.nums))
    assert.deepEqual(normalise(buildTrace(parsed).result), oracle(preset.nums), preset.label)
  }
})

test('frames name known phases and pseudocode lines, and the final frame carries the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.nums))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.result, run.result)
  }
})

test('every pseudocode line used in a frame maps to a Python line', () => {
  const used = new Set(buildTrace([-1, 0, 1, 2, -1, -4]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput enforces the official limits and labels the visual limit', () => {
  assert.throws(() => parseInput('[1,2]'), /3 to 3000/)
  assert.throws(() => parseInput('[1,2,100001]'), /-100000 to 100000/)
  assert.throws(() => parseInput('[1,2,1.5]'), /integer/)
  assert.throws(() => parseInput('{"nums":[1,2,3]}'), /array/)
  assert.throws(() => parseInput(JSON.stringify(Array(13).fill(0))), /Visual limit/)
})

test('Python solution agrees with the oracle on presets and random arrays', (t) => {
  const cases = [...presets.map(p => p.nums), ...Array.from({ length: 150 }, (_, k) => randomNums(k + 1, 3 + (k % 9)))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([three_sum(list(c)) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
  } catch (error) {
    if (error.code === 'ENOENT') { t.skip('python3 is unavailable'); return }
    throw error
  }
  const answers = JSON.parse(out)
  cases.forEach((nums, index) => assert.deepEqual(normalise(answers[index]), oracle(nums), JSON.stringify(nums)))
})
