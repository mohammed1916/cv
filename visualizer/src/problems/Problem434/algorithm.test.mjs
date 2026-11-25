import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: split on single spaces and count the nonempty pieces.
const oracle = s => s.split(' ').filter(piece => piece.length > 0).length

// Seeded generator over letters, digits, symbols and spaces.
function randomString(seed, length) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const alphabet = "abcXYZ019!@#$%^&*()_+-=',.: "
  return Array.from({ length }, () => alphabet[Math.floor(next() * alphabet.length)]).join('')
}

test('random strings match the split-based oracle, including leading, trailing and repeated spaces', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const s = randomString(seed, seed % 40)
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s="${s}"`)
  }
})

test('fixed boundary cases: empty, spaces only, one word, uneven gaps and the 300-character limit', () => {
  assert.equal(buildTrace(parseInput('')).result, 0)
  assert.equal(buildTrace(parseInput('   ')).result, 0)
  assert.equal(buildTrace(parseInput('river')).result, 1)
  assert.equal(buildTrace(parseInput('  clouds  drift over  ')).result, 3)
  assert.equal(buildTrace(parseInput('a'.repeat(300))).result, 1)
  assert.throws(() => parseInput('a'.repeat(301)), /at most 300/)
})

test('parser rejects tabs and characters outside the official alphabet', () => {
  assert.throws(() => parseInput('a\tb'), /plain spaces only/)
  assert.throws(() => parseInput('café'), /plain spaces only/)
  assert.equal(parseInput("Hello, world! it's 2:30 ok"), "Hello, world! it's 2:30 ok")
})

test('frames name known phases and pseudocode lines, and the workspace contract accepts them', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['', ' a  bc ', 'cloudsdriftoverquiethills']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.count, run.result)
    // Snapshots are independent: the first frame has no marks and no starts.
    assert.deepEqual(run.frames[0].starts, [])
    assert.ok(run.frames[0].marks.every(mark => mark === null))
  }
})

test('the Python counter agrees with the oracle on the same strings', () => {
  const strings = ['', '   ', 'river', 'a  b c', ' lead', 'trail ', ...Array.from({ length: 40 }, (_, i) => randomString(i + 500, i + 1))]
  const harness = `${python}
import json, sys
print(json.dumps([count_segments(s) for s in json.loads(sys.argv[1])]))`
  let output
  try {
    output = execFileSync('python3', ['-c', harness, JSON.stringify(strings)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const answers = JSON.parse(output)
  strings.forEach((s, index) => assert.equal(answers[index], oracle(s), `s="${s}"`))
})
