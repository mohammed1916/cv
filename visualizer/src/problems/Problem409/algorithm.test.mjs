import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import authoredExamples from '../../config/examples/local--409.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every subset of positions and every ordering of its letters.
// A subset that can be ordered as a palindrome is a candidate; the longest candidate wins.
function permutations(items) {
  if (items.length <= 1) return [items]
  const out = []
  items.forEach((item, index) => {
    const rest = [...items.slice(0, index), ...items.slice(index + 1)]
    for (const tail of permutations(rest)) out.push([item, ...tail])
  })
  return out
}

function oracle(s) {
  let best = 0
  const chars = [...s]
  for (let mask = 0; mask < 1 << chars.length; mask++) {
    const picked = chars.filter((_, index) => mask & (1 << index))
    if (picked.length <= best) continue
    const palindromic = permutations(picked).some(order => {
      const text = order.join('')
      return text === [...text].reverse().join('')
    })
    if (palindromic) best = picked.length
  }
  return best
}

// The subset oracle is exponential, so the 17-letter preset uses a hand-checked value:
// m3 n3 o3 p1 q2 r2 s2 t1 gives six pairs (12) plus one centre from the odd letters.
const HAND_CHECKED_LONG = new Map([['mmmnnnooopqqrrsst', 13]])

function expectedValue(s) {
  return HAND_CHECKED_LONG.get(s) ?? oracle(s)
}

function allStrings(alphabet, maxLength) {
  const out = []
  let frontier = ['']
  for (let length = 1; length <= maxLength; length++) {
    const next = []
    for (const prefix of frontier) for (const ch of alphabet) next.push(prefix + ch)
    out.push(...next)
    frontier = next
  }
  return out
}

test('every mixed-case string up to five letters matches the subset-and-permutation oracle', () => {
  for (const s of allStrings(['a', 'A', 'b'], 5)) {
    assert.equal(buildTrace(s).result, oracle(s), `s=${s}`)
  }
})

test('authored presets match the oracle', () => {
  for (const example of authoredExamples) {
    assert.equal(buildTrace(example.s).result, expectedValue(example.s), example.label)
  }
})

test('parseInput enforces letters only and the official length limit', () => {
  assert.equal(parseInput('"abccccdd"'), 'abccccdd')
  assert.throws(() => parseInput('ab1'), /English letters/)
  assert.throws(() => parseInput('a'.repeat(2001)), /at most 2000/)
  assert.throws(() => parseInput('a'.repeat(201)), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and each count frame tallies every letter seen so far', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(example.s))
    run.frames.forEach(frame => {
      if (frame.phase !== 'count') return
      const total = frame.tally.reduce((sum, entry) => sum + entry.count, 0)
      assert.equal(total, frame.index + 1)
    })
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).length, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('mmmnnnooopqqrrsst').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and sampled strings', () => {
  const inputs = [...authoredExamples.map(example => example.s), ...allStrings(['a', 'A', 'b'], 4)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([longest_palindrome(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((s, index) => assert.equal(results[index], expectedValue(s), `s=${s}`))
})
