import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a word is concatenated when a listed word (not itself) is a prefix and the
// rest splits into listed words, found by plain recursion without a table.
function oracle(words) {
  return words.filter(word => {
    const pieces = words.filter(other => other !== word)
    const canSplit = rest => rest === '' || pieces.some(piece => rest.startsWith(piece) && canSplit(rest.slice(piece.length)))
    return pieces.some(piece => word.startsWith(piece) && canSplit(word.slice(piece.length)))
  })
}

// Deterministic pseudo-random word lists over a tiny alphabet, so composite words appear often.
function lists(count) {
  let seed = 7
  const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648 }
  const out = []
  for (let c = 0; c < count; c++) {
    const basis = Array.from({ length: 2 + Math.floor(next() * 3) }, () => 'ab'.repeat(1 + Math.floor(next() * 2)).slice(0, 1 + Math.floor(next() * 3)))
    const pool = new Set(basis)
    for (const a of basis) for (const b of basis) if (pool.size < 9) pool.add(a + b)
    out.push([...pool])
  }
  return out
}

test('trace result matches the recursive oracle on generated lists', () => {
  let composites = 0
  for (const words of lists(60)) {
    assert.deepEqual(buildTrace(words).result, oracle(words), JSON.stringify(words))
    composites += oracle(words).length
  }
  assert.ok(composites > 0, 'generated lists should contain concatenated words')
})

test('representative inputs match the oracle', () => {
  const cases = [
    ['rain', 'bow', 'cloud', 'rainbow', 'raincloud', 'bowrain', 'rainbowcloud', 'stone'],
    ['oak', 'pine', 'birch'],
    ['moss', 'mossmoss', 'mossmossmoss'],
    ['river'],
  ]
  for (const words of cases) assert.deepEqual(buildTrace(words).result, oracle(words))
})

test('rejects invalid input and visual limits', () => {
  assert.throws(() => parseInput('cat'), /JSON array/)
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('["Cat"]'), /lowercase/)
  assert.throws(() => parseInput('["cat","cat"]'), /unique/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 11 }, (_, i) => `w${'a'.repeat(i)}`))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('["cat","cats","catsdog","dog"]')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).found, run.result)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(['rain', 'bow', 'rainbow']).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...lists(12), ['river'], ['moss', 'mossmoss', 'mossmossmoss']]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_all_concatenated_words(w) for w in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((words, index) => assert.deepEqual(results[index], oracle(words), JSON.stringify(words)))
})
