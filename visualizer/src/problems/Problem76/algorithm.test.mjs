import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/minimum-window-substring.js'

// Independent oracle: test every substring directly, keep the shortest (leftmost on ties).
function oracle(s, t) {
  if (!s || !t) return ''
  let best = null
  for (let left = 0; left < s.length; left++) {
    for (let right = left; right < s.length; right++) {
      const window = s.slice(left, right + 1)
      const covers = [...new Set(t)].every(ch => window.split(ch).length - 1 >= t.split(ch).length - 1)
      if (covers && (best === null || window.length < best.length)) best = window
    }
  }
  return best ?? ''
}

function seeded(seed, length, alphabet) {
  let state = seed
  let out = ''
  for (let i = 0; i < length; i++) {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    out += alphabet[state % alphabet.length]
  }
  return out
}

test('seeded strings match the all-substrings oracle', () => {
  for (let seed = 1; seed <= 150; seed++) {
    const s = seeded(seed, 1 + (seed % 12), 'aAbB')
    const t = seeded(seed * 7 + 3, 1 + (seed % 4), 'aAbB')
    const run = buildTrace({ s, t })
    assert.equal(run.result, oracle(s, t), `s=${s} t=${t}`)
  }
})

test('authored presets trace with the expected outcome', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ s: preset.s, t: preset.t }))))
    assert.equal(run.result, oracle(preset.s, preset.t), preset.label)
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('frames never show a result before it is found', () => {
  const run = buildTrace({ s: 'ADOBECODEBANC', t: 'ABC' })
  assert.equal(run.frames[0].best, null)
  assert.equal(run.frames.at(-1).best.value, run.result)
  run.frames.forEach((frame, index) => assert.ok(frame.formed <= frame.required, `frame ${index}`))
})

test('rejects non-letters, oversize and malformed input', () => {
  assert.throws(() => parseInput('{"s":"a1","t":"a"}'), /English letters/)
  assert.throws(() => parseInput('{"s":"a"}'), /fields s and t/)
  assert.throws(() => parseInput('nope'), /Enter JSON/)
  assert.throws(() => parseInput(JSON.stringify({ s: 'a'.repeat(41), t: 'a' })), /Visual limit/)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ s: 'ADOBECODEBANC', t: 'ABC' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [
    ['ADOBECODEBANC', 'ABC'], ['a', 'a'], ['a', 'aa'], ['ab', 'b'], ['aa', 'aa'], ['xyz', 'zyx'],
    ...presets.map(preset => [preset.s, preset.t]),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_window(s, t) for s, t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach(([s, t], index) => assert.equal(results[index], oracle(s, t), `s=${s} t=${t}`))
})
