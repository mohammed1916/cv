import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort both strings and compare.
function oracle(s, t) {
  return [...s].sort().join('') === [...t].sort().join('')
}

const pairs = [
  ['mississippi', 'imississipp'],
  ['aabbccdde', 'aabbccddd'],
  ['cedar', 'cedars'],
  ['moonlight', 'moonlight'],
  ['', ''],
  ['rat', 'car'],
  ['anagram', 'nagaram'],
  ['abcd', 'abdd'],
  ['aab', 'abb'],
]

test('result matches the sorted-string oracle', () => {
  for (const [s, t] of pairs) {
    assert.equal(buildTrace(parseInput(JSON.stringify({ s, t }))).result, oracle(s, t), `${s} / ${t}`)
  }
})

test('frames use known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [s, t] of pairs) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ s, t }))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ s: 'ab', t: 'ba' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects non-letters, uppercase letters and the visual length limit', () => {
  assert.throws(() => parseInput('{"s":"Ab","t":"ab"}'), /lowercase/)
  assert.throws(() => parseInput('{"s":"a1","t":"ab"}'), /lowercase/)
  assert.throws(() => parseInput(JSON.stringify({ s: 'a'.repeat(17), t: 'a' })), /Visual limit/)
  assert.throws(() => parseInput('["ab","ba"]'), /object/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([is_anagram(s, t) for s, t in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach(([s, t], index) => assert.equal(results[index], oracle(s, t), `${s} / ${t}`))
})
