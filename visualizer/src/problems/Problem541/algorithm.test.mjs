import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: cut the string into 2k chunks, reverse the head of each chunk as a string.
function oracle(s, k) {
  let out = ''
  for (let i = 0; i < s.length; i += 2 * k) {
    const chunk = s.slice(i, i + 2 * k)
    out += chunk.slice(0, k).split('').reverse().join('') + chunk.slice(k)
  }
  return out
}

const LETTERS = 'abcdefghijkl'

test('every prefix of the alphabet for each k matches the chunk oracle', () => {
  for (let length = 1; length <= LETTERS.length; length++) {
    for (let k = 1; k <= 13; k++) {
      const s = LETTERS.slice(0, length)
      const run = buildTrace(parseInput(JSON.stringify({ s, k })))
      assert.equal(run.result, oracle(s, k), `s=${s} k=${k}`)
    }
  }
})

test('the official examples in the presets agree with the oracle', () => {
  const cases = [
    { s: 'abcdefghijklmnopq', k: 3 },
    { s: 'cedar', k: 8 },
    { s: 'lantern', k: 5 },
    { s: 'meadow', k: 1 },
  ]
  for (const input of cases) {
    const run = buildTrace(parseInput(JSON.stringify(input)))
    assert.equal(run.result, oracle(input.s, input.k))
  }
})

test('rejects malformed input, official range violations and the visual limit', () => {
  assert.throws(() => parseInput('abc'), /JSON/)
  assert.throws(() => parseInput('{"s":"abc","k":1.5}'), /integer/)
  assert.throws(() => parseInput('{"s":"","k":2}'), /1 to 10\^4/)
  assert.throws(() => parseInput('{"s":"abc","k":0}'), /1 to 10\^4/)
  assert.throws(() => parseInput(JSON.stringify({ s: 'a'.repeat(61), k: 2 })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ s: 'a', k: 1 }, { s: 'cedar', k: 8 }, { s: 'abcdefghijklmnopq', k: 3 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.finishedUpTo, input.s.length)
    assert.equal(run.result, oracle(input.s, input.k))
    for (const frame of run.frames) assert.equal(frame.arr.length, input.s.length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"s":"abcdefg","k":2}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const cases = [
    { s: 'abcdefg', k: 2 }, { s: 'cedar', k: 8 }, { s: 'meadow', k: 1 }, { s: 'a', k: 1 }, { s: 'lantern', k: 5 },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([reverse_str(c['s'], c['k']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.s, c.k), `s=${c.s} k=${c.k}`))
})
