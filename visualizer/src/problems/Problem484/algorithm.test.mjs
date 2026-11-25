import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate permutations of 1..n+1 in lexicographic order and return
// the first one whose adjacent comparisons match the pattern. Brute force, so it shares
// no logic with the reversal method.
function permutationsInOrder(values) {
  if (values.length <= 1) return [values]
  const out = []
  values.forEach((value, index) => {
    const rest = values.filter((_, other) => other !== index)
    for (const tail of permutationsInOrder(rest)) out.push([value, ...tail])
  })
  return out
}

function oracle(pattern) {
  const values = Array.from({ length: pattern.length + 1 }, (_, index) => index + 1)
  for (const candidate of permutationsInOrder(values)) {
    const matches = pattern.split('').every((letter, index) =>
      letter === 'I' ? candidate[index] < candidate[index + 1] : candidate[index] > candidate[index + 1])
    if (matches) return candidate
  }
  throw new Error(`no permutation for ${pattern}`)
}

test('every I/D pattern of length one to seven matches the brute-force oracle', () => {
  for (let length = 1; length <= 7; length++) {
    for (let mask = 0; mask < 1 << length; mask++) {
      const pattern = Array.from({ length }, (_, bit) => ((mask >> bit) & 1 ? 'D' : 'I')).join('')
      const run = buildTrace(parseInput(pattern))
      assert.deepEqual(run.result, oracle(pattern), `pattern=${pattern}`)
    }
  }
})

test('rejects empty input and letters other than I and D', () => {
  assert.throws(() => parseInput(''), /Enter a pattern/)
  assert.throws(() => parseInput('IDX'), /only the letters I and D/)
  assert.throws(() => parseInput('ii'), /only the letters I and D/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const pattern of ['D', 'I', 'IDDDIIDDI', 'DDDDD']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(pattern))
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('IDDDIIDDI').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const patterns = ['D', 'I', 'DI', 'ID', 'DDI', 'IDDDIIDDI', 'DDDDD', 'IIIII', 'DIDIDI']
  const script = `${python}\nimport json,sys\nprint(json.dumps({p: find_permutation(p) for p in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(patterns)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const pattern of patterns) assert.deepEqual(results[pattern], oracle(pattern), `pattern=${pattern}`)
})
