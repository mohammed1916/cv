import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count occurrences with a Map and keep values seen exactly twice, sorted.
function oracle(nums) {
  const counts = new Map()
  for (const v of nums) counts.set(v, (counts.get(v) ?? 0) + 1)
  return [...counts].filter(([, c]) => c === 2).map(([v]) => v).sort((a, b) => a - b)
}

// Deterministic generator of valid inputs: values 1..n, each used at most twice.
function validArrays(count, seed) {
  let state = seed
  const rand = m => { state = (state * 1103515245 + 12345) % 2147483648; return state % m }
  const out = []
  for (let t = 0; t < count; t++) {
    const n = 1 + rand(12)
    const pool = []
    for (let v = 1; v <= n; v++) pool.push(v, ...(rand(2) ? [v] : []))
    const take = Math.min(n, pool.length)
    const nums = []
    for (let k = 0; k < take; k++) nums.push(pool.splice(rand(pool.length), 1)[0])
    out.push(nums)
  }
  return out
}

test('trace result matches the Map-count oracle on generated valid arrays and the presets', () => {
  const presets = [[8, 3, 5, 8, 2, 6, 3, 9, 1, 5], [4, 1, 3, 2], [2, 2], [1], [4, 3, 2, 7, 8, 2, 3, 1], [1, 1, 2]]
  for (const nums of [...presets, ...validArrays(300, 7)]) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.deepEqual([...run.result].sort((a, b) => a - b), oracle(nums), JSON.stringify(nums))
  }
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('[0,1]'), /between 1 and n/)
  assert.throws(() => parseInput('[1,2,4]'), /between 1 and n/)
  assert.throws(() => parseInput('[2,2,2]'), /at most twice/)
  assert.throws(() => parseInput('not json'), /JSON/)
})

test('frames name known phases and existing lines; snapshots are independent copies', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace([4, 3, 2, 7, 8, 2, 3, 1]))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).duplicates, run.result)
  // The first frame keeps the original input; later frames do not leak into it.
  assert.deepEqual(run.frames[0].values, [4, 3, 2, 7, 8, 2, 3, 1])
  assert.notEqual(run.frames[0].values, run.frames[1].values)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([8, 3, 5, 8, 2, 6, 3, 9, 1, 5]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and generated arrays', () => {
  const inputs = [[8, 3, 5, 8, 2, 6, 3, 9, 1, 5], [4, 1, 3, 2], [2, 2], [1], [4, 3, 2, 7, 8, 2, 3, 1], ...validArrays(40, 99)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([sorted(find_duplicates(list(a))) for a in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), JSON.stringify(nums)))
})
