import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the answer is any permutation of the input that alternates
// <= and >= starting with <=. The oracle checks that property directly.
function isWiggleOf(result, input) {
  if (result.length !== input.length) return false
  const sameValues = [...result].sort((a, b) => a - b).join(',') === [...input].sort((a, b) => a - b).join(',')
  if (!sameValues) return false
  for (let i = 1; i < result.length; i++) {
    const ok = i % 2 === 1 ? result[i - 1] <= result[i] : result[i - 1] >= result[i]
    if (!ok) return false
  }
  return true
}

test('the trace result is a wiggle permutation for presets and random arrays', () => {
  const presets = [[9, 2, 7, 4, 11, 3, 8, 5, 12], [2, 8, 3, 9, 4, 10], [6, 6, 6, 6], [17]]
  for (const input of presets) assert.ok(isWiggleOf(buildTrace(input).result, input), JSON.stringify(input))
  let seed = 280
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648
  for (let trial = 0; trial < 300; trial++) {
    const length = 1 + Math.floor(next() * 12)
    const input = Array.from({ length }, () => Math.floor(next() * 10))
    assert.ok(isWiggleOf(buildTrace(input).result, input), JSON.stringify(input))
  }
})

test('parseInput rejects non-arrays, non-integers and arrays past the visual limit', () => {
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput('[1, 2.5]'), /integer/)
  assert.throws(() => parseInput('[]'), /at least one/)
  assert.throws(() => parseInput(JSON.stringify(Array(201).fill(1))), /draws up to 200/)
})

test('frames name known phases and existing pseudocode lines, and snapshots are independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [[1], [2, 1], [9, 2, 7, 4, 11, 3, 8, 5, 12]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).nums, run.result)
    assert.deepEqual(run.frames[0].nums, input)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([3, 1, 2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution produces wiggle permutations for presets and random arrays', () => {
  const inputs = [[9, 2, 7, 4, 11, 3, 8, 5, 12], [2, 8, 3, 9, 4, 10], [6, 6, 6, 6], [17], [1, 2]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([wiggle_sort(list(x)) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((input, index) => assert.ok(isWiggleOf(results[index], input), JSON.stringify(input)))
})
