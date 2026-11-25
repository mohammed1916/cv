import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/regular-expression-matching.js'

// Independent oracle: top-down recursion over (text index, pattern index), not the bottom-up table.
function oracle(text, pattern) {
  const memo = new Map()
  const go = (i, j) => {
    const key = `${i},${j}`
    if (memo.has(key)) return memo.get(key)
    let answer
    if (j === pattern.length) {
      answer = i === text.length
    } else {
      const first = i < text.length && (pattern[j] === '.' || pattern[j] === text[i])
      if (j + 1 < pattern.length && pattern[j + 1] === '*') {
        answer = go(i, j + 2) || (first && go(i + 1, j))
      } else {
        answer = first && go(i + 1, j + 1)
      }
    }
    memo.set(key, answer)
    return answer
  }
  return go(0, 0)
}

const TEXTS = ['', 'a', 'b', 'aa', 'ab', 'ba', 'bb', 'aab', 'aba']
const TOKENS = ['a', 'a*', 'b', 'b*', '.', '.*']
const PATTERNS = [...TOKENS, ...TOKENS.flatMap(x => TOKENS.map(y => x + y)), ...TOKENS.flatMap(x => TOKENS.flatMap(y => TOKENS.map(z => x + y + z)))]

test('every short text and every pattern of up to three tokens matches the recursive oracle', () => {
  for (const text of TEXTS) {
    for (const pattern of PATTERNS) {
      const run = buildTrace(parseInput(JSON.stringify({ text, pattern })))
      assert.equal(run.result, oracle(text, pattern), `text=${text} pattern=${pattern}`)
    }
  }
})

test('the authored presets parse and agree with the oracle', () => {
  for (const preset of presets) {
    const input = JSON.stringify({ text: preset.s, pattern: preset.p })
    assert.equal(buildTrace(parseInput(input)).result, oracle(preset.s, preset.p), preset.label)
  }
})

test('frames name known phases and pseudocode lines, and the final frame is the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ text: preset.s, pattern: preset.p }))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).table[preset.s.length][preset.p.length], run.result)
  }
})

test('every pseudocode line used in a frame maps to a Python line', () => {
  const used = new Set(buildTrace({ text: 'mississippi'.slice(0, 6), pattern: 'mis*is*p*.' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('official constraints are enforced by parseInput', () => {
  assert.throws(() => parseInput('{"text":"a","pattern":"*a"}'), /star/)
  assert.throws(() => parseInput('{"text":"a","pattern":"a**"}'), /adjacent/)
  assert.throws(() => parseInput('{"text":"AB","pattern":"a"}'), /text/)
  assert.throws(() => parseInput(`{"text":"${'a'.repeat(21)}","pattern":"a"}`), /text/)
  assert.throws(() => parseInput(`{"text":"a","pattern":"${'a'.repeat(21)}"}`), /pattern/)
  assert.throws(() => parseInput('{"text":"a","pattern":""}'), /pattern/)
  assert.throws(() => parseInput('not json'), /JSON/)
})

test('Python solution agrees with the oracle on every pair used above', (t) => {
  const cases = []
  for (const text of TEXTS) for (const pattern of PATTERNS) cases.push({ text, pattern })
  for (const preset of presets) cases.push({ text: preset.s, pattern: preset.p })
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([is_match(c['text'], c['pattern']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
  } catch (error) {
    if (error.code === 'ENOENT') { t.skip('python3 is unavailable'); return }
    throw error
  }
  const answers = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(answers[index], oracle(c.text, c.pattern), `text=${c.text} pattern=${c.pattern}`))
})
