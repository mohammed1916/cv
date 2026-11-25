import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every permutation of 1..n and test each position directly.
function oracle(n) {
  let total = 0
  const values = Array.from({ length: n }, (_, i) => i + 1)
  function permute(prefix, rest) {
    if (rest.length === 0) {
      const beautiful = prefix.every((value, index) => {
        const position = index + 1
        return value % position === 0 || position % value === 0
      })
      if (beautiful) total += 1
      return
    }
    rest.forEach((value, index) => {
      permute([...prefix, value], [...rest.slice(0, index), ...rest.slice(index + 1)])
    })
  }
  permute([], values)
  return total
}

test('every n up to 7 matches the permutation oracle', () => {
  for (let n = 1; n <= 7; n++) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('known small counts hold (1, 2, 3, 8, 10, 36, 41, 132)', () => {
  const expected = [1, 2, 3, 8, 10, 36, 41, 132]
  expected.forEach((value, index) => assert.equal(buildTrace(index + 1).result, value))
})

test('rejects non-integers, out-of-range values, and values above the visual limit', () => {
  assert.throws(() => parseInput('abc'), /single integer/)
  assert.throws(() => parseInput('0'), /between 1 and 15/)
  assert.throws(() => parseInput('16'), /between 1 and 15/)
  assert.throws(() => parseInput('9'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the total', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 3, 5, 6]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.filter(frame => frame.phase === 'found').length, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(4).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle for n = 1..8', () => {
  const inputs = [1, 2, 3, 4, 5, 6, 7, 8]
  const script = `${python}\nimport json,sys\nprint(json.dumps([count_arrangements(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
