import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build the reversed copy with the built-in reverse on a copy.
function oracle(chars) {
  return [...chars].reverse()
}

const CASES = [
  ['h', 'e', 'l', 'l', 'o'],
  ['H', 'a', 'n', 'n', 'a', 'h'],
  ['Q'],
  ['r', 'o', 't', 'a', 't', 'o', 'r'],
  ['l', 'a', 'n', 't', 'e', 'r', 'n', ' ', 'r', 'i', 'v', 'e', 'r'],
  ['a', 'b'],
  ['!', '~', ' ', 'Z'],
]

test('solver trace result matches the reversed-copy oracle on sample and generated arrays', () => {
  for (const chars of CASES) {
    assert.deepEqual(buildTrace(chars).result, oracle(chars), JSON.stringify(chars))
  }
  let seed = 11
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed }
  for (let trial = 0; trial < 200; trial++) {
    const length = 1 + (next() % 30)
    const chars = Array.from({ length }, () => String.fromCharCode(32 + (next() % 95)))
    assert.deepEqual(buildTrace(chars).result, oracle(chars), JSON.stringify(chars))
  }
})

test('rejects malformed input, non-character elements, and inputs above the visual limit', () => {
  assert.throws(() => parseInput('"abc"'), /JSON array/)
  assert.throws(() => parseInput('[]'), /between 1 and 100000/)
  assert.throws(() => parseInput('["ab"]'), /single printable ASCII/)
  assert.throws(() => parseInput('[1]'), /single printable ASCII/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 61 }, () => 'a'))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the reversed array', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const chars of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(chars))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.arr, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(['a', 'b', 'c', 'd']).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on every case', () => {
  const script = `${python}\nimport json,sys\nout=[]\nfor case in json.loads(sys.argv[1]):\n    reverse_string(case)\n    out.append(case)\nprint(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((chars, index) => assert.deepEqual(results[index], oracle(chars), JSON.stringify(chars)))
})
