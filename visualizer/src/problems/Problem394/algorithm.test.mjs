import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle A: repeatedly expand the innermost groups with a regular expression.
function oracle(s) {
  let text = s
  while (/\d+\[[a-z]*\]/.test(text)) {
    text = text.replace(/(\d+)\[([a-z]*)\]/g, (_, k, body) => body.repeat(Number(k)))
  }
  return text
}

// Independent oracle B: generate an encoded string together with its plaintext, recursively.
function generate(seed, depth) {
  let state = seed
  const rand = n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % n }
  const build = d => {
    let enc = ''
    let dec = ''
    const parts = 1 + rand(3)
    for (let p = 0; p < parts; p++) {
      if (d > 0 && rand(2) === 0) {
        const count = 1 + rand(4)
        const inner = build(d - 1)
        enc += `${count}[${inner.enc}]`
        dec += inner.dec.repeat(count)
      } else {
        const letter = 'abcdefghijklmnopqrstuvwxyz'[rand(26)]
        enc += letter
        dec += letter
      }
    }
    return { enc, dec }
  }
  return build(depth)
}

test('hand-checked nested and adjacent groups match both oracles', () => {
  const cases = { '2[ab3[c]]x3[de]': 'abcccabcccxdedede', '12[q]': 'qqqqqqqqqqqq', 'river': 'river', '3[a2[b2[c]]]': 'abccbccabccbccabccbcc' }
  for (const [input, expected] of Object.entries(cases)) {
    assert.equal(buildTrace(parseInput(input)).result, expected, input)
    assert.equal(oracle(input), expected, input)
  }
})

test('seeded generated encodings decode to their generator plaintext', () => {
  for (let seed = 1; seed <= 400; seed++) {
    const { enc, dec } = generate(seed, 3)
    if (enc.length > 30) continue
    assert.equal(buildTrace(parseInput(enc)).result, dec, `enc=${enc}`)
  }
})

test('the stack oracle agrees with the regex oracle on generated inputs', () => {
  for (let seed = 500; seed <= 700; seed++) {
    const { enc } = generate(seed, 3)
    if (enc.length > 30) continue
    assert.equal(buildTrace(parseInput(enc)).result, oracle(enc), `enc=${enc}`)
  }
})

test('parseInput rejects malformed brackets and bad characters', () => {
  assert.throws(() => parseInput('[a]'), /repeat count/)
  assert.throws(() => parseInput('2[a'), /no matching/)
  assert.throws(() => parseInput('2a]'), /no matching/)
  assert.throws(() => parseInput('2[A]'), /lowercase/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of ['', 'a', '2[ab3[c]]x3[de]', '12[q]']) {
    if (input === '') continue
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(input)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).current, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const lines = new Set(buildTrace('2[ab3[c]]x3[de]').frames.map(frame => frame.activeLine))
  for (const line of lines) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = ['2[ab3[c]]x3[de]', '12[q]', 'river', '1[maple]', '3[a2[b2[c]]]']
  const script = `${python}\nimport json,sys\nprint(json.dumps([decode_string(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
