import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: test every start index by sorting the substring's letters and the pattern's letters.
function oracle(s, p) {
  const key = text => [...text].sort().join('')
  const target = key(p)
  const starts = []
  for (let i = 0; i + p.length <= s.length; i++) {
    if (key(s.slice(i, i + p.length)) === target) starts.push(i)
  }
  return starts
}

const CASES = [
  { s: 'abacbabcaaabcbac', p: 'aabc' },
  { s: 'zzzzzz', p: 'zzz' },
  { s: 'riverbank', p: 'abc' },
  { s: 'ab', p: 'abcd' },
  { s: 'bca', p: 'abc' },
  { s: 'cbaebabacd', p: 'abc' },
  { s: 'abab', p: 'ab' },
  { s: 'a', p: 'a' },
]

function randomCases(count) {
  let seed = 3
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648)
  const letters = 'abc'
  const word = length => Array.from({ length }, () => letters[next() % letters.length]).join('')
  return Array.from({ length: count }, () => ({ s: word(1 + (next() % 14)), p: word(1 + (next() % 4)) }))
}

test('window answers match the sort-and-compare oracle on fixed and random inputs', () => {
  for (const { s, p } of [...CASES, ...randomCases(200)]) {
    const run = buildTrace(parseInput(JSON.stringify({ s, p })))
    assert.deepEqual(run.result, oracle(s, p), `s=${s} p=${p}`)
  }
})

test('rejects malformed input and violations of the official constraints', () => {
  assert.throws(() => parseInput('x'), /JSON object/)
  assert.throws(() => parseInput('{"s":"ab"}'), /"s" and "p"/)
  assert.throws(() => parseInput('{"s":"aB","p":"a"}'), /lowercase/)
  assert.throws(() => parseInput('{"s":"","p":"a"}'), /1 to 30000/)
})

test('frames name known phases and existing pseudocode lines, and end with the starts', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { s, p } of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ s, p }))))
    assert.equal(run.frames.at(-1).phase, 'complete')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(CASES[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...CASES, ...randomCases(60)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_anagrams(c['s'], c['p']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(({ s, p }, index) => assert.deepEqual(results[index], oracle(s, p), `s=${s} p=${p}`))
})
