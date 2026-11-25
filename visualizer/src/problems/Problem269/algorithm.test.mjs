import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every ordering of the letters and check each neighbouring pair is in
// lexicographic order under it. Returns whether any valid ordering exists.
function anyValidOrder(words) {
  const letters = [...new Set(words.join(''))]
  const permute = (items) => {
    if (items.length <= 1) return [items]
    const out = []
    items.forEach((item, index) => {
      const rest = [...items.slice(0, index), ...items.slice(index + 1)]
      for (const tail of permute(rest)) out.push([item, ...tail])
    })
    return out
  }
  return permute(letters).some(order => {
    const rank = new Map(order.map((letter, index) => [letter, index]))
    const compare = (a, b) => {
      for (let i = 0; i < Math.min(a.length, b.length); i += 1) {
        if (a[i] !== b[i]) return rank.get(a[i]) - rank.get(b[i])
      }
      return a.length - b.length
    }
    return words.every((word, index) => index === 0 || compare(words[index - 1], word) <= 0)
  })
}

// The returned order must be a permutation of all letters and respect every neighbouring pair.
function isValidOrder(words, result) {
  const letters = new Set(words.join(''))
  if (result.length !== letters.size || [...result].some(letter => !letters.has(letter))) return false
  const rank = new Map([...result].map((letter, index) => [letter, index]))
  const compare = (a, b) => {
    for (let i = 0; i < Math.min(a.length, b.length); i += 1) {
      if (a[i] !== b[i]) return rank.get(a[i]) - rank.get(b[i])
    }
    return a.length - b.length
  }
  return words.every((word, index) => index === 0 || compare(words[index - 1], word) <= 0)
}

const CASES = [
  ['za', 'zb', 'ca', 'cb', 'da', 'db'],
  ['pine', 'pin'],
  ['ax', 'bx', 'ay'],
  ['cedar'],
  ['abc', 'ab'],
  ['wrt', 'wrf', 'er', 'ett', 'rftt'],
  ['z', 'x'],
  ['ab', 'ac', 'ba'],
  ['a', 'b', 'a'],
  ['abc', 'abd', 'acd', 'bcd'],
  ['ba', 'bc', 'ac', 'cab'],
]

test('the result is a valid order exactly when the brute-force oracle finds one', () => {
  for (const words of CASES) {
    const run = buildTrace(parseInput(JSON.stringify(words)))
    const exists = anyValidOrder(words)
    assert.equal(run.result !== '', exists, JSON.stringify(words))
    if (exists) assert.ok(isValidOrder(words, run.result), `order ${run.result} for ${JSON.stringify(words)}`)
  }
})

test('parseInput rejects non-array input and non-lowercase words', () => {
  assert.throws(() => parseInput('"ab"'), /JSON array/)
  assert.throws(() => parseInput('["Ab"]'), /lowercase/)
  assert.throws(() => parseInput('[""]'), /lowercase/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and finish with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const words of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(words))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(CASES[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the JavaScript trace (same adjacency order)', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([alien_order(w) for w in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((words, index) => assert.equal(results[index], buildTrace(words).result, JSON.stringify(words)))
})
