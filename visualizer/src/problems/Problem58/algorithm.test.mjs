import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: trim the trailing spaces, split on spaces, take the last non-empty token.
function oracle(s) {
  return s.trim().split(' ').filter(token => token.length > 0).pop().length
}

function sampleStrings() {
  let seed = 99
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const alphabet = 'abcXYZ '
  const strings = []
  for (let k = 0; k < 400; k++) {
    const length = 1 + Math.floor(next() * 14)
    let s = ''
    for (let j = 0; j < length; j++) s += alphabet[Math.floor(next() * alphabet.length)]
    if (!/[a-zA-Z]/.test(s)) s += 'q'
    strings.push(s)
  }
  return strings
}

test('matches the trim-and-split oracle on deterministic random strings', () => {
  for (const s of sampleStrings()) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), JSON.stringify(s))
  }
})

test('authored presets agree with the oracle (spaces are significant)', () => {
  const presets = ['  lanterns glow beside the riverbank   ', 'meadow', 'walk toward a', 'pine   oak     cedar  ']
  for (const s of presets) assert.equal(buildTrace(parseInput(s)).result, oracle(s), JSON.stringify(s))
  assert.equal(buildTrace('a').result, 1)
})

test('quoted input is unwrapped, and invalid characters are rejected', () => {
  assert.equal(buildTrace(parseInput('"hello world"')).result, 5)
  assert.throws(() => parseInput('hello, world'), /letters and spaces/)
  assert.throws(() => parseInput('   '), /at least one word/)
})

test('frames name known phases and existing pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['meadow', '  pine   oak  ']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(s))
    assert.equal(run.frames.at(-1).length, run.result)
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('walk toward a').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = ['  lanterns glow beside the riverbank   ', 'meadow', 'walk toward a', 'pine   oak     cedar  ', 'a', 'a   ']
  const script = `${python}\nimport json,sys\nprint(json.dumps([length_of_last_word(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
