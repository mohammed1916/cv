import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every ordered choice of n words (repetition allowed)
// and keep the ones whose row i equals column i. Returns a sorted list of keys.
function oracle(words) {
  if (words.length === 0) return []
  const n = words[0].length
  const found = []
  const choose = (rows) => {
    if (rows.length === n) {
      const square = rows.map(i => words[i])
      let ok = true
      for (let r = 0; r < n && ok; r++) {
        for (let c = 0; c < n && ok; c++) if (square[r][c] !== square[c][r]) ok = false
      }
      if (ok) found.push(square.join('|'))
      return
    }
    for (let i = 0; i < words.length; i++) choose([...rows, i])
  }
  choose([])
  return found.sort()
}

function keysOf(squares) {
  return squares.map(square => square.join('|')).sort()
}

test('solver matches the brute-force oracle on fixed and small random inputs', () => {
  const fixed = [
    ['maps', 'aret', 'peno', 'stow', 'amap'], ['q', 'r', 's'], ['pine', 'moss', 'bark'], ['ab', 'ba'],
    ['abat', 'baba', 'atan', 'tata'], ['a'], ['ab', 'cd'],
  ]
  let seed = 425
  const random = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff }
  const cases = [...fixed]
  const alphabet = 'abc'
  for (let i = 0; i < 120; i++) {
    const length = 1 + Math.floor(random() * 3)
    const possible = alphabet.length ** length
    const count = Math.min(possible, 1 + Math.floor(random() * 5))
    const set = new Set()
    while (set.size < count) {
      let word = ''
      for (let j = 0; j < length; j++) word += alphabet[Math.floor(random() * alphabet.length)]
      set.add(word)
    }
    cases.push([...set])
  }
  for (const words of cases) {
    const run = buildTrace(words)
    assert.deepEqual(keysOf(run.result), oracle(words), `words=${JSON.stringify(words)}`)
  }
})

test('parser accepts a JSON array and rejects invalid input', () => {
  assert.deepEqual(parseInput('["ab","ba"]'), ['ab', 'ba'])
  assert.throws(() => parseInput('ab'), /JSON array/)
  assert.throws(() => parseInput('["ab","abc"]'), /same length/)
  assert.throws(() => parseInput('["ab","ab"]'), /distinct/)
  assert.throws(() => parseInput('["AB","ba"]'), /lowercase/)
})

test('frames name known phases and existing lines, and the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const words of [['maps', 'aret', 'peno', 'stow', 'amap'], ['pine', 'moss', 'bark'], ['q', 'r', 's']]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(words))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.results.length, run.result.length)
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(['maps', 'aret', 'peno', 'stow', 'amap']).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [['maps', 'aret', 'peno', 'stow', 'amap'], ['q', 'r', 's'], ['pine', 'moss', 'bark'], ['ab', 'ba'], ['ab', 'cd'], []]
  const script = `${python}\nimport json,sys\nprint(json.dumps(word_squares(json.loads(sys.argv[1]))))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs[0])], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable here
    throw error
  }
  for (const words of inputs) {
    const result = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(words)], { encoding: 'utf8' }))
    assert.deepEqual(keysOf(result), oracle(words), `words=${JSON.stringify(words)}`)
  }
})
