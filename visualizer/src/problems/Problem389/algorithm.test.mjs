import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: compare letter multisets and report the letter whose count rose by one.
function oracle(s, t) {
  const count = text => {
    const map = new Map()
    for (const ch of text) map.set(ch, (map.get(ch) ?? 0) + 1)
    return map
  }
  const cs = count(s)
  const ct = count(t)
  for (const [letter, n] of ct) {
    if (n - (cs.get(letter) ?? 0) === 1) return letter
  }
  throw new Error('no single extra letter')
}

function seededPair(seed, length) {
  let state = seed
  const next = max => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % max }
  const alphabet = 'abcdefghijklmnopqrstuvwxyz'.slice(0, 2 + (seed % 6))
  let s = ''
  for (let i = 0; i < length; i++) s += alphabet[next(alphabet.length)]
  const chars = [...s]
  const extra = alphabet[next(alphabet.length)]
  const at = next(chars.length + 1)
  chars.splice(at, 0, extra)
  // Shuffle t so the extra character is not always at a fixed place.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = next(i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  return { s, t: chars.join('') }
}

const toText = ({ s, t }) => `${s}\n${t}`

test('official-style presets match the multiset oracle', () => {
  const pairs = [
    ['mississippi', 'imississippr', 'r'],
    ['', 'q', 'q'],
    ['moss', 'sosms', 's'],
    ['river', 'ariver', 'a'],
  ]
  for (const [s, t, expected] of pairs) {
    const run = buildTrace(parseInput(toText({ s, t })))
    assert.equal(run.result, expected, `s=${s} t=${t}`)
    assert.equal(run.result, oracle(s, t))
  }
})

test('seeded random pairs agree with the oracle', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const { s, t } = seededPair(seed, seed % 15)
    assert.equal(buildTrace(parseInput(toText({ s, t }))).result, oracle(s, t), `seed=${seed}`)
  }
})

test('rejects wrong lengths, uppercase, and a missing second line', () => {
  assert.throws(() => parseInput('abc\nabc'), /exactly one character longer/)
  assert.throws(() => parseInput('abc\nabcdd'), /exactly one character longer/)
  assert.throws(() => parseInput('Abc\nabcd'), /lowercase/)
  assert.throws(() => parseInput('abc'), /second line/)
})

test('frames name known phases, existing pseudocode lines, and keep the accumulator consistent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(toText({ s: 'moss', t: 'sosms' }))))
  const last = run.frames.at(-1)
  assert.equal(last.phase, 'complete')
  assert.equal(last.result, run.result.charCodeAt(0))
  // The running XOR equals the XOR of the codes of the letters that have an odd running count.
  for (const frame of run.frames) {
    const expected = frame.odd.reduce((acc, letter) => acc ^ letter.charCodeAt(0), 0)
    assert.equal(frame.result, expected)
  }
})

test('Python solution agrees with the oracle (skipped when python3 is absent)', () => {
  const pairs = [['mississippi', 'imississippr'], ['', 'q'], ['moss', 'sosms'], ['river', 'ariver']]
  for (let seed = 1; seed <= 30; seed++) {
    const { s, t } = seededPair(seed, seed % 12)
    pairs.push([s, t])
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_the_difference(s, t) for s, t in json.loads(sys.argv[1])]))`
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
