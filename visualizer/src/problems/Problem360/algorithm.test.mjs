import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: transform every value, then sort the results numerically.
function oracle({ nums, a, b, c }) {
  return nums.map(x => a * x * x + b * x + c).sort((p, q) => p - q)
}

function randomCase(seed) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648
  const size = 1 + Math.floor(next() * 8)
  const nums = Array.from({ length: size }, () => Math.floor(next() * 21) - 10).sort((p, q) => p - q)
  const pick = () => Math.floor(next() * 11) - 5
  return { nums, a: pick(), b: pick(), c: pick() }
}

test('two-pointer output matches transform-then-sort on random sorted inputs', () => {
  for (let seed = 1; seed <= 400; seed++) {
    const input = randomCase(seed)
    assert.deepEqual(buildTrace(input).result, oracle(input), `seed ${seed} ${JSON.stringify(input)}`)
  }
})

test('the four authored presets match the oracle', () => {
  const presets = [
    { nums: [-9, -6, -2, 1, 4, 8, 13], a: 2, b: -5, c: 3 },
    { nums: [-7, -3, 0, 4, 9], a: -2, b: 3, c: 5 },
    { nums: [-5, -1, 2, 6], a: 0, b: -3, c: 7 },
    { nums: [-4, 0, 5, 9], a: 0, b: 0, c: 11 },
  ]
  for (const input of presets) assert.deepEqual(buildTrace(input).result, oracle(input))
})

test('parseInput rejects unsorted nums and non-integer coefficients', () => {
  assert.throws(() => parseInput('nope'), /JSON/)
  assert.throws(() => parseInput('{"nums":[3,1],"a":1,"b":0,"c":0}'), /sorted/)
  assert.throws(() => parseInput('{"nums":[1,2],"a":1.5,"b":0,"c":0}'), /integer/)
})

test('frames name known phases and existing pseudocode lines and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const input = { nums: [-9, -6, -2, 1, 4, 8, 13], a: 2, b: -5, c: 3 }
  const run = assertWorkspaceRun(algorithm, buildTrace(input))
  assert.deepEqual(run.frames.at(-1).result, run.result)
})

test('every highlighted pseudocode line maps to a Python line', () => {
  const used = new Set(buildTrace({ nums: [-3, 1, 4], a: -1, b: 2, c: 0 }).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = Array.from({ length: 80 }, (_, i) => randomCase(i + 1))
  const script = `${python}\nimport json,sys\nprint(json.dumps([sort_transformed_array(c['nums'], c['a'], c['b'], c['c']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(oracle))
})
