import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: strip dashes, then chunk the reversed text into blocks of k,
// reverse each block back and reverse the block order. A different formulation from
// the solver's left-to-right prepend loop.
function oracle(s, k) {
  const cleaned = s.replace(/-/g, '').toUpperCase()
  if (cleaned === '') return ''
  const reversed = cleaned.split('').reverse().join('')
  const blocks = reversed.match(new RegExp(`.{1,${k}}`, 'g'))
  return blocks.map(block => block.split('').reverse().join('')).reverse().join('-')
}

function allStrings(alphabet, maxLength) {
  const out = ['']
  let layer = ['']
  for (let length = 1; length <= maxLength; length++) {
    layer = layer.flatMap(prefix => [...alphabet].map(ch => prefix + ch))
    out.push(...layer)
  }
  return out
}

test('every key up to length five over letters, digits and dashes matches the oracle', () => {
  const keys = allStrings('a-1B', 5)
  for (const s of keys) {
    for (let k = 1; k <= 4; k++) {
      const run = buildTrace({ s, k })
      assert.equal(run.result, oracle(s, k), `s=${s} k=${k}`)
    }
  }
})

test('parses the two-line input and rejects malformed input', () => {
  assert.deepEqual(parseInput('ab-9c\n3'), { s: 'ab-9c', k: 3 })
  assert.throws(() => parseInput('ab-9c'), /line 1 and the group size/)
  assert.throws(() => parseInput('a_b\n2'), /only letters, digits and dashes/)
  assert.throws(() => parseInput('ab\n0'), /at least 1/)
  assert.throws(() => parseInput('ab\n2\nextra'), /exactly two lines/)
})

test('frames name known phases and existing pseudocode lines, and each result is recorded', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ s: '', k: 2 }, { s: '---', k: 2 }, { s: 'q1w2e3r4', k: 3 }, { s: 'a-b-c', k: 7 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ s: 'ab-9cD--72', k: 3 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const cases = [['', 2], ['-----', 4], ['ab-9cD--72-efG-5h', 3], ['q1w2e3r4', 3], ['a-b-c', 7], ['q-9-z', 1], ['zZ9', 2]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([license_key_formatting(s, k) for s, k in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([s, k], index) => assert.equal(results[index], oracle(s, k), `s=${s} k=${k}`))
})
