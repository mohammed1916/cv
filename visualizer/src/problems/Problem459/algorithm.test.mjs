import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: s is a repeated pattern exactly when s occurs strictly inside s+s
// (the rotation argument), with the first and last characters removed.
function oracle(s) {
  if (s.length === 0) return false
  return (s + s).slice(1, -1).includes(s)
}

// Every string over {a, b} up to length 12, plus lowercase samples and the authored presets.
function sampleStrings() {
  const out = []
  for (let length = 1; length <= 12; length++) {
    for (let bits = 0; bits < 2 ** length; bits++) {
      let text = ''
      for (let i = 0; i < length; i++) text += (bits >> i) & 1 ? 'a' : 'b'
      out.push(text)
    }
  }
  out.push('mossrivermossrivermossriver', 'pinepinepinx', 'qqqqqq', 'z', 'lantern', 'abcabcabcabc', 'xyzxyzxyzxyzxyz')
  return out
}

test('solver matches the rotation oracle on every short binary string and the presets', () => {
  for (const s of sampleStrings()) {
    if (s.length > 40) continue
    assert.equal(buildTrace(s).result, oracle(s), `s=${s}`)
  }
})

test('representative cases from the examples', () => {
  assert.equal(buildTrace('abab').result, true)
  assert.equal(buildTrace('aba').result, false)
  assert.equal(buildTrace('abcabcabcabc').result, true)
})

test('parseInput rejects empty, non-lowercase and over-limit strings', () => {
  assert.equal(parseInput('"abab"'), 'abab')
  assert.throws(() => parseInput(''), /at least one/)
  assert.throws(() => parseInput('Abab'), /lowercase/)
  assert.throws(() => parseInput('ab ab'), /lowercase/)
  assert.throws(() => parseInput('a'.repeat(41)), /Visual limit/)
})

test('frames use known phases, existing pseudocode lines, and record the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['abcabcabcabc', 'lantern', 'z']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(s))
    assert.equal(run.frames.at(-1).result, oracle(s))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('pinepinepinx').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('every mapped Python line points at a non-empty Python statement', () => {
  const lines = python.split('\n')
  for (const [pseudo, pythonLine] of Object.entries(pythonLineMap)) {
    assert.ok(lines[pythonLine - 1]?.trim(), `pseudocode ${pseudo} maps to empty Python line ${pythonLine}`)
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...sampleStrings().filter(s => s.length <= 12), 'mossrivermossrivermossriver', 'pinepinepinx', 'qqqqqq']
  const script = `${python}\nimport json,sys\nprint(json.dumps([repeated_substring_pattern(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((s, index) => assert.equal(results[index], oracle(s), `s=${s}`))
})
