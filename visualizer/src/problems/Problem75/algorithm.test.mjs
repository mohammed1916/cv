import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/sort-colors.js'

// Independent oracle: counting sort over the three values.
function oracle(nums) {
  const counts = [0, 0, 0]
  for (const value of nums) counts[value] += 1
  return [...Array(counts[0]).fill(0), ...Array(counts[1]).fill(1), ...Array(counts[2]).fill(2)]
}

function seededValues(seed, count) {
  let state = seed
  const out = []
  for (let i = 0; i < count; i++) {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    out.push(state % 3)
  }
  return out
}

test('every array of up to six values matches the counting-sort oracle', () => {
  const cases = [[]]
  for (let length = 1; length <= 6; length++) {
    const total = 3 ** length
    for (let code = 0; code < total; code++) {
      const values = []
      let rest = code
      for (let i = 0; i < length; i++) { values.push(rest % 3); rest = Math.floor(rest / 3) }
      cases.push(values)
    }
  }
  for (const nums of cases.filter(values => values.length > 0)) {
    assert.deepEqual(buildTrace(nums).result, oracle(nums), `nums=${nums}`)
  }
})

test('seeded longer arrays match the oracle', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const nums = seededValues(seed, 5 + (seed % 20))
    assert.deepEqual(buildTrace(nums).result, oracle(nums), `seed=${seed}`)
  }
})

test('rejects invalid values, lengths and malformed text', () => {
  assert.throws(() => parseInput('[3]'), /0, 1 or 2/)
  assert.throws(() => parseInput('[]'), /1 to 300/)
  assert.throws(() => parseInput('[1,'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(Array(25).fill(1))), /Visual limit/)
})

test('authored presets parse, trace and satisfy the frame contract', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.nums))))
    assert.deepEqual(run.result, oracle(preset.nums), preset.label)
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 0, 1, 2, 0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[2, 0, 2, 1, 0, 1], [0], [1, 1, 1], [2, 2, 1, 1, 0, 0], ...presets.map(preset => preset.nums)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([sort_colors(list(c)) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), `nums=${nums}`))
})
