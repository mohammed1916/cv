import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: take the longest run of words that fits (letters plus one space between
// neighbours), then distribute the spare spaces by repeatedly giving one more space to each gap
// from the left, not by computing a quotient and remainder.
function oracle(words, maxWidth) {
  const out = []
  let index = 0
  while (index < words.length) {
    const line = [words[index]]
    let next = index + 1
    while (next < words.length) {
      const candidate = [...line, words[next]]
      const width = candidate.reduce((sum, w) => sum + w.length, 0) + candidate.length - 1
      if (width > maxWidth) break
      line.push(words[next])
      next++
    }
    index = next
    const isLast = index === words.length
    if (isLast || line.length === 1) {
      out.push(line.join(' ').padEnd(maxWidth, ' '))
      continue
    }
    const gaps = Array(line.length - 1).fill(1)
    let spare = maxWidth - line.reduce((sum, w) => sum + w.length, 0) - (line.length - 1)
    for (let g = 0; spare > 0; g = (g + 1) % gaps.length, spare--) gaps[g]++
    out.push(line.map((w, k) => (k < gaps.length ? w + ' '.repeat(gaps[k]) : w)).join(''))
  }
  return out
}

const CASES = [
  { words: ['Soft', 'lanterns', 'illuminate', 'the', 'quiet', 'path', 'beside', 'our', 'river'], maxWidth: 18 },
  { words: ['extraordinary', 'oak', 'pine'], maxWidth: 13 },
  { words: ['red', 'sun', 'sky'], maxWidth: 11 },
  { words: ['moss'], maxWidth: 8 },
  { words: ['a', 'b', 'c', 'd', 'e'], maxWidth: 1 },
  { words: ['aa', 'b', 'cc', 'd', 'ee', 'f'], maxWidth: 7 },
  { words: ['x', 'yy', 'zzz'], maxWidth: 20 },
  { words: ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'eta'], maxWidth: 12 },
]

test('the greedy justification agrees with the independent oracle on representative inputs', () => {
  for (const spec of CASES) {
    assert.deepEqual(buildTrace(spec).result, oracle(spec.words, spec.maxWidth), JSON.stringify(spec))
  }
})

test('random inputs agree with the oracle', () => {
  let seed = 7
  const random = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n }
  const alphabet = 'abcdefgh'
  for (let trial = 0; trial < 300; trial++) {
    const maxWidth = 1 + random(15)
    const words = Array.from({ length: 1 + random(10) }, () => {
      const length = 1 + random(Math.min(maxWidth, 8))
      return Array.from({ length }, () => alphabet[random(alphabet.length)]).join('')
    })
    assert.deepEqual(buildTrace({ words, maxWidth }).result, oracle(words, maxWidth), JSON.stringify({ words, maxWidth }))
  }
})

test('every produced line is exactly maxWidth characters wide', () => {
  for (const spec of CASES) {
    for (const line of buildTrace(spec).result) assert.equal(line.length, spec.maxWidth)
  }
})

test('parseInput enforces the official rules', () => {
  assert.deepEqual(parseInput('{"words":["a","b"],"maxWidth":3}'), { words: ['a', 'b'], maxWidth: 3 })
  assert.throws(() => parseInput('[]'), /"words" array/)
  assert.throws(() => parseInput('{"words":[],"maxWidth":3}'), /between 1 and 300/)
  assert.throws(() => parseInput('{"words":["a"],"maxWidth":0}'), /1 to 100/)
  assert.throws(() => parseInput('{"words":["a b"],"maxWidth":5}'), /must not contain spaces/)
  assert.throws(() => parseInput('{"words":["abcdefghijklmnopqrstu"],"maxWidth":100}'), /1 to 20/)
  assert.throws(() => parseInput('{"words":["abcd"],"maxWidth":3}'), /wider than maxWidth/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const spec of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(spec))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).lines, run.result)
    assert.equal(new Set(run.frames.map(frame => frame.lines)).size, run.frames.length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(CASES.flatMap(spec => buildTrace(spec).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([full_justify(c['words'], c['maxWidth']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((spec, index) => assert.deepEqual(results[index], oracle(spec.words, spec.maxWidth), JSON.stringify(spec)))
})
