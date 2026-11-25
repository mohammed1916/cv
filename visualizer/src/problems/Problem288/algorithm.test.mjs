import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each query, look for another dictionary word with the same abbreviation.
// No index is built; the abbreviation is recomputed for every pair.
function oracle(dictionary, queries) {
  const abbr = word => (word.length > 2 ? word[0] + (word.length - 2) + word.at(-1) : word)
  return queries.map(query => {
    const clash = dictionary.some(word => word !== query && abbr(word) === abbr(query))
    return !clash
  })
}

const solve = (dictionary, queries) => buildTrace(parseInput(JSON.stringify([dictionary, queries]))).result

test('sample inputs match the oracle', () => {
  const cases = [
    [['stone', 'stove', 'river', 'rider', 'oak'], ['stone', 'style', 'river', 'oak', 'pine']],
    [['moss', 'moss'], ['moss', 'mess']],
    [['a', 'an', 'at'], ['a', 'as', 'at']],
  ]
  for (const [dictionary, queries] of cases) assert.deepEqual(solve(dictionary, queries), oracle(dictionary, queries))
})

test('the same word in the dictionary does not clash with itself', () => {
  assert.deepEqual(solve(['moss', 'moss'], ['moss']), [true])
  assert.deepEqual(solve(['moss', 'mess'], ['moss']), [false])
})

test('random dictionaries and queries match the oracle', () => {
  let state = 5
  const rnd = n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return (state >> 16) % n }
  const word = () => Array.from({ length: 1 + rnd(6) }, () => 'abc'[rnd(3)]).join('')
  for (let t = 0; t < 300; t++) {
    const dictionary = Array.from({ length: rnd(7) }, word)
    const queries = Array.from({ length: 1 + rnd(6) }, word)
    assert.deepEqual(solve(dictionary, queries), oracle(dictionary, queries), JSON.stringify([dictionary, queries]))
  }
})

test('rejects malformed input', () => {
  assert.throws(() => parseInput('nope'), /JSON/)
  assert.throws(() => parseInput('["a"]'), /two arrays/)
  assert.throws(() => parseInput('[["Ab"],["a"]]'), /lowercase/)
})

test('frames name known phases and existing pseudocode lines, and finish with every answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('[["stone","stove","river"],["stone","style"]]')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).answers, run.result)
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  // Earlier frames keep their own index snapshots.
  assert.ok(run.frames[1].buckets.length <= run.frames.at(-1).buckets.length)
})

test('Python solution agrees with the oracle', t => {
  try {
    execFileSync('python3', ['--version'], { stdio: 'ignore' })
  } catch {
    t.skip('python3 is not installed')
    return
  }
  const cases = [
    [['stone', 'stove', 'river', 'rider', 'oak'], ['stone', 'style', 'river', 'oak', 'pine']],
    [['moss', 'moss'], ['moss', 'mess']],
    [['a', 'an', 'at'], ['a', 'as', 'at']],
    [[], ['abc']],
  ]
  const script = `${python}\nimport json, sys\nd, q = json.loads(sys.argv[1])\nprint(json.dumps(unique_abbreviations(d, q)))`
  cases.forEach(([dictionary, queries]) => {
    const out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify([dictionary, queries])], { encoding: 'utf8' }))
    assert.deepEqual(out, oracle(dictionary, queries))
  })
})
