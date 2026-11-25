import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: every encoding of t under the grammar (letters, concatenation, k[encoding]),
// enumerated exhaustively. Only usable for short strings.
function allEncodings(t, cache = new Map()) {
  if (cache.has(t)) return cache.get(t)
  const out = new Set([t])
  for (let k = 1; k < t.length; k++) {
    for (const a of allEncodings(t.slice(0, k), cache)) {
      for (const b of allEncodings(t.slice(k), cache)) out.add(a + b)
    }
  }
  for (let p = 1; p < t.length; p++) {
    if (t.length % p === 0 && t.slice(0, p).repeat(t.length / p) === t) {
      for (const e of allEncodings(t.slice(0, p), cache)) out.add(`${t.length / p}[${e}]`)
    }
  }
  cache.set(t, out)
  return out
}

// Independent decoder: expands k[block] back into letters.
function decode(text) {
  let pos = 0
  function sequence() {
    let out = ''
    while (pos < text.length && text[pos] !== ']') {
      if (/[0-9]/.test(text[pos])) {
        let digits = ''
        while (/[0-9]/.test(text[pos])) digits += text[pos++]
        pos++ // [
        const inner = sequence()
        pos++ // ]
        out += inner.repeat(Number(digits))
      } else {
        out += text[pos++]
      }
    }
    return out
  }
  return sequence()
}

function strings(alphabet, maxLength) {
  const list = ['']
  let frontier = ['']
  for (let length = 1; length <= maxLength; length++) {
    frontier = frontier.flatMap(prefix => [...alphabet].map(letter => prefix + letter))
    list.push(...frontier)
  }
  return list.filter(Boolean)
}

test('encodings decode back to the input and reach the exhaustive minimum length', () => {
  const inputs = [...strings('ab', 6), ...strings('abc', 5)]
  for (const s of inputs) {
    const run = buildTrace(s)
    assert.equal(decode(run.result), s, `decode s=${s}`)
    const best = Math.min(...[...allEncodings(s)].map(text => text.length))
    assert.equal(run.result.length, best, `minimum length s=${s}`)
  }
})

test('presets decode back to the input and never grow', () => {
  for (const s of ['ababcababcababc', 'abcd', 'qqqqqqqqqqqq', 'lantern']) {
    const run = buildTrace(s)
    assert.equal(decode(run.result), s)
    assert.ok(run.result.length <= s.length)
  }
})

test('rejects invalid input and the visual limit', () => {
  assert.throws(() => parseInput('abc'), /JSON string/)
  assert.throws(() => parseInput('""'), /non-empty/)
  assert.throws(() => parseInput('"ABC"'), /lowercase/)
  assert.throws(() => parseInput(`"${'a'.repeat(17)}"`), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['a', 'aaaa', 'aabcb', 'ababcababcababc']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(s))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('ababcababcababc').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution produces the same encoding as the trace', () => {
  const inputs = ['abcd', 'aaaa', 'aabaab', 'qqqqqqqqqqqq', 'lantern', 'ababcababcababc', 'abcabcabcabc']
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: encode(s) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const s of inputs) assert.equal(results[s], buildTrace(s).result, `s=${s}`)
})
