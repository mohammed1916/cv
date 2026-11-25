import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build a regular expression that requires the letters of s in order with anything between.
function oracle(s, t) {
  // Letters are lowercase, so no regex escaping is needed.
  return new RegExp(`^.*${[...s].join('.*')}`, 's').test(t)
}

const toText = (s, t) => `${s}\n${t}`

test('presets and the empty candidate', () => {
  const pairs = [['river', 'rainyislandvalleyendroad', true], ['abc', 'acb', false], ['', 'mountain', true], ['aaa', 'abca', false], ['cedar', 'cedar', true]]
  for (const [s, t, expected] of pairs) {
    assert.equal(buildTrace(parseInput(toText(s, t))).result, expected, `s=${s} t=${t}`)
    assert.equal(oracle(s, t), expected, `oracle s=${s} t=${t}`)
  }
})

test('exhaustive short strings over a two-letter alphabet agree with the regex oracle', () => {
  const words = ['']
  for (let length = 1; length <= 4; length++) {
    for (const w of words.filter(x => x.length === length - 1)) {
      for (const ch of 'ab') words.push(w + ch)
    }
  }
  for (const s of words) {
    for (const t of words) {
      assert.equal(buildTrace(parseInput(toText(s, t))).result, oracle(s, t), `s=${s} t=${t}`)
    }
  }
})

test('rejects lengths and characters outside the official constraints', () => {
  assert.throws(() => parseInput('abc'), /second line/)
  assert.throws(() => parseInput(toText('A', 'b')), /lowercase/)
  assert.throws(() => parseInput(toText('a'.repeat(101), 'a')), /at most 100/)
  assert.throws(() => parseInput(toText('a', 'b'.repeat(10001))), /at most 10000/)
})

test('frames name known phases and pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [s, t] of [['abc', 'ahbgdc'], ['axc', 'ahbgdc'], ['', 'x'], ['a', '']]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(toText(s, t))))
    assert.equal(run.frames.at(-1).result, run.result)
    for (const frame of run.frames) assert.ok(frame.i <= s.length)
  }
})

test('Python solution agrees with the oracle (skipped when python3 is absent)', () => {
  const pairs = [['river', 'rainyislandvalleyendroad'], ['abc', 'acb'], ['', 'mountain'], ['aaa', 'abca'], ['cedar', 'cedar'], ['', ''], ['ab', 'ba'], ['ace', 'abcde']]
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_subsequence(s, t) for s, t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach(([s, t], index) => assert.equal(results[index], oracle(s, t), `pair ${index}`))
})
