import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, python, code } from './algorithm.js'
import { semiPalindromeTutorial } from './tutorial.js'

const PYTHON = process.env.PYTHON || 'python3'

// Independent oracle: a substring is a semi-palindrome when some proper divisor d of its length makes every
// residue class a palindrome. The cost is the fewest changes over all such d.
function semiCost(text) {
  const len = text.length
  let best = Infinity
  for (let d = 1; d < len; d++) {
    if (len % d) continue
    let changes = 0
    for (let offset = 0; offset < d; offset++) {
      for (let i = offset, j = len - d + offset; i < j; i += d, j -= d) {
        if (text[i] !== text[j]) changes++
      }
    }
    best = Math.min(best, changes)
  }
  return best
}

function oracle(s, k) {
  const n = s.length
  const memo = new Map()
  const solve = (start, pieces) => {
    if (pieces === 1) return n - start >= 2 ? semiCost(s.slice(start)) : Infinity
    const key = `${start},${pieces}`
    if (memo.has(key)) return memo.get(key)
    let best = Infinity
    for (let end = start + 2; end <= n - 2 * (pieces - 1); end++) {
      best = Math.min(best, semiCost(s.slice(start, end)) + solve(end, pieces - 1))
    }
    memo.set(key, best)
    return best
  }
  return solve(0, k)
}

test('2911 sample walkthroughs', () => {
  assert.equal(buildTrace({ s: 'abcac', k: 2 }).result, 1)
  assert.equal(buildTrace({ s: 'abcc', k: 1 }).result, 2)
  assert.equal(buildTrace({ s: 'aaaa', k: 2 }).result, 0)
  assert.equal(buildTrace({ s: 'ab', k: 1 }).result, 1)
  assert.equal(buildTrace({ s: 'bacb', k: 1 }).result, 1)
})

test('2911 exhaustive short strings match the oracle', () => {
  for (let len = 2; len <= 7; len++) {
    const alphabet = 'abc'
    const total = alphabet.length ** len
    for (let code = 0; code < total; code++) {
      let s = ''
      let rest = code
      for (let i = 0; i < len; i++) { s += alphabet[rest % 3]; rest = Math.floor(rest / 3) }
      for (let k = 1; k <= Math.floor(len / 2); k++) {
        assert.equal(buildTrace({ s, k }).result, oracle(s, k), `${s} k=${k}`)
      }
    }
  }
})

let seed = 2911
const rand = n => { seed = (seed * 1664525 + 1013904223) % 4294967296; return Math.floor(seed / 65536) % n }

test('2911 random longer strings match the oracle', () => {
  for (let trial = 0; trial < 40; trial++) {
    const len = 8 + rand(5)
    let s = ''
    for (let i = 0; i < len; i++) s += 'abcd'[rand(4)]
    const k = 1 + rand(Math.floor(len / 2))
    assert.equal(buildTrace({ s, k }).result, oracle(s, k), `${s} k=${k}`)
  }
})

test('2911 displayed Python gives the trace result', () => {
  const cases = [
    { s: 'bacb', k: 1 }, { s: 'abcac', k: 2 }, { s: 'jiakmfcojvpf', k: 4 }, { s: 'abcabcabcabc', k: 4 },
    { s: 'rrrr', k: 1 }, { s: 'ab', k: 1 }, { s: 'aaaa', k: 2 },
  ]
  for (let trial = 0; trial < 25; trial++) {
    const len = 2 + rand(11)
    let s = ''
    for (let i = 0; i < len; i++) s += 'abc'[rand(3)]
    cases.push({ s, k: 1 + rand(Math.floor(len / 2)) })
  }
  for (const { s, k } of cases) {
    const script = `${python}\nprint(minimumChanges(${JSON.stringify(s)}, ${k}))`
    const out = execFileSync(PYTHON, ['-I', '-c', script], { encoding: 'utf8' }).trim()
    assert.equal(Number(out), buildTrace({ s, k }).result, `${s} k=${k}`)
  }
})

test('2911 frames carry kinds, valid Python lines and tutorial fields', () => {
  const kinds = new Set()
  for (const { s, k } of [{ s: 'abcac', k: 2 }, { s: 'abcabc', k: 2 }, { s: 'ab', k: 1 }]) {
    const run = buildTrace({ s, k })
    const sequence = run.frames.map((step, index) => {
      kinds.add(step.kind)
      assert.ok(step.pythonLine >= 1 && step.pythonLine <= code.length, `line for ${step.kind}`)
      const tut = semiPalindromeTutorial({ run, step, previousStep: run.frames[index - 1] })
      assert.ok(tut.title && tut.reason && tut.action, `tutorial fields for ${step.kind}`)
      assert.ok(tut.focus && tut.focus.kind === step.kind)
      return step.kind
    })
    assert.equal(sequence.length, run.frames.length)
  }
  for (const kind of ['setup', 'divisor', 'blocks', 'recurrence', 'offset-start', 'pair', 'offset-end', 'store', 'rotate', 'dpSetup', 'dpPieces', 'dpEnd', 'dpCandidate', 'dpStore', 'result']) {
    assert.ok(kinds.has(kind), `missing frame kind ${kind}`)
  }
})

test('2911 input validation', () => {
  assert.deepEqual(parseInput('{"s":"abcac","k":2}'), { s: 'abcac', k: 2 })
  assert.throws(() => parseInput('{"s":"a","k":1}'))
  assert.throws(() => parseInput('{"s":"abcd","k":3}'))
  assert.throws(() => parseInput('{"s":"AB","k":1}'))
})
