import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/longest-common-prefix.js'

// Independent oracle: after sorting, the common prefix of the whole list equals the common prefix
// of its first and last strings. This is a different idea from scanning columns.
function oracle(strs) {
  if (strs.length === 0) return ''
  const sorted = [...strs].sort()
  const a = sorted[0]
  const b = sorted[sorted.length - 1]
  let k = 0
  while (k < a.length && k < b.length && a[k] === b[k]) k++
  return a.slice(0, k)
}

function randomWords(seed, count) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) % 2147483648; return state / 2147483648 }
  return Array.from({ length: count }, () => {
    const length = Math.floor(next() * 5)
    return Array.from({ length }, () => 'ab'[Math.floor(next() * 2)]).join('')
  })
}

test('exhaustive short lists over a and b agree with the sorted-endpoints oracle', () => {
  const words = ['', 'a', 'b', 'aa', 'ab', 'ba', 'aab']
  for (const first of words) {
    assert.equal(buildTrace({ strs: [first] }).result, oracle([first]))
    for (const second of words) {
      assert.equal(buildTrace({ strs: [first, second] }).result, oracle([first, second]), `${first}|${second}`)
      for (const third of words) {
        const strs = [first, second, third]
        assert.equal(buildTrace({ strs }).result, oracle(strs), strs.join('|'))
      }
    }
  }
})

test('random lists agree with the oracle', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const strs = randomWords(seed, 1 + (seed % 6))
    assert.equal(buildTrace({ strs }).result, oracle(strs), JSON.stringify(strs))
  }
})

test('the authored presets agree with the oracle', () => {
  for (const preset of presets) {
    const parsed = parseInput(JSON.stringify({ strs: preset.strs }))
    assert.equal(buildTrace(parsed).result, oracle(preset.strs), preset.label)
  }
})

test('frames name known phases and pseudocode lines, and the final frame carries the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets.slice(0, 7)) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ strs: preset.strs }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.prefix, run.result)
  }
})

test('every pseudocode line used in a frame maps to a Python line', () => {
  const used = new Set(buildTrace({ strs: ['flower', 'flow', 'flight'] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput enforces the official limits', () => {
  assert.throws(() => parseInput('{"strs":[]}'), /1 to 200/)
  assert.throws(() => parseInput(`{"strs":[${Array(201).fill('"a"').join(',')}]}`), /1 to 200/)
  assert.throws(() => parseInput('{"strs":["A"]}'), /lowercase/)
  assert.throws(() => parseInput(`{"strs":["${'a'.repeat(201)}"]}`), /0 to 200/)
  assert.throws(() => parseInput('["flower"]'), /strs/)
  assert.deepEqual(parseInput('{"strs":["", "a"]}'), { strs: ['', 'a'] })
})

test('Python solution agrees with the oracle on presets and random lists', (t) => {
  const cases = [...presets.map(p => p.strs), ...Array.from({ length: 120 }, (_, k) => randomWords(k + 1, 1 + (k % 5)))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([longestCommonPrefix(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
  } catch (error) {
    if (error.code === 'ENOENT') { t.skip('python3 is unavailable'); return }
    throw error
  }
  const answers = JSON.parse(out)
  cases.forEach((strs, index) => assert.equal(answers[index], oracle(strs), JSON.stringify(strs)))
})
