import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count, for every subsequence, how many entries contain it.
// A subsequence contained in exactly one entry is uncommon; the answer is the longest such length.
function containsSubsequence(text) {
  const set = new Set([''])
  for (const ch of text) for (const existing of [...set]) set.add(existing + ch)
  return set
}

function oracle(strs) {
  const counts = new Map()
  for (const word of strs) {
    for (const sub of containsSubsequence(word)) counts.set(sub, (counts.get(sub) ?? 0) + 1)
  }
  let best = -1
  for (const [sub, count] of counts) {
    if (sub !== '' && count === 1) best = Math.max(best, sub.length)
  }
  return best
}

// Deterministic pseudo-random generator so failures are reproducible.
function generator(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('random small inputs match the count-based subsequence oracle', () => {
  const random = generator(522)
  for (let trial = 0; trial < 300; trial++) {
    const size = 2 + Math.floor(random() * 4)
    const strs = Array.from({ length: size }, () => {
      const length = 1 + Math.floor(random() * 4)
      return Array.from({ length }, () => (random() < 0.5 ? 'a' : 'b')).join('')
    })
    assert.equal(buildTrace(parseInput(JSON.stringify(strs))).result, oracle(strs), `strs=${JSON.stringify(strs)}`)
  }
})

test('fixed cases: duplicates, containment and a unique longest entry', () => {
  assert.equal(oracle(['aaa', 'aaa', 'aa']), -1)
  assert.equal(oracle(['ab', 'cd', 'ef']), 2)
  assert.equal(oracle(['aaa', 'aaa']), -1)
  assert.equal(oracle(['aaa', 'aa']), 3)
  assert.equal(buildTrace(parseInput('["red","rod","blue"]')).result, 4)
})

test('frames name known phases and pseudocode lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const strs of [['aaa', 'aaa'], ['ab', 'ba', 'bb'], ['cat', 'dog', 'cow', 'cow']]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(strs))
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('input validation enforces the official ranges', () => {
  assert.throws(() => parseInput('["a"]'), /between 2 and 50/)
  assert.throws(() => parseInput('["abcdefghijk","a"]'), /between 1 and 10/)
  assert.throws(() => parseInput('["Ab","c"]'), /lowercase/)
  assert.throws(() => parseInput('[1,"a"]'), /array of strings/)
})

test('Python solution agrees with the oracle', () => {
  const random = generator(7)
  const cases = []
  for (let trial = 0; trial < 120; trial++) {
    const size = 2 + Math.floor(random() * 4)
    cases.push(Array.from({ length: size }, () => {
      const length = 1 + Math.floor(random() * 4)
      return Array.from({ length }, () => (random() < 0.5 ? 'a' : 'b')).join('')
    }))
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_lus_length(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((strs, index) => assert.equal(results[index], oracle(strs), `strs=${JSON.stringify(strs)}`))
})
