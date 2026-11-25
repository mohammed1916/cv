import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: match the bit string against whole-character patterns.
// It checks only the leading and continuation bit patterns, the same rule the problem states,
// so it accepts overlong forms such as C0 80 that a strict UTF-8 decoder would reject.
const ONE = '0[01]{7}'
const CONT = '10[01]{6}'
const PATTERN = new RegExp(`^(?:${ONE}|110[01]{5}${CONT}|1110[01]{4}${CONT}${CONT}|11110[01]{3}${CONT}${CONT}${CONT})*$`)
function oracle(data) {
  const bits = data.map(value => (value & 0xff).toString(2).padStart(8, '0')).join('')
  return PATTERN.test(bits)
}

const INTERESTING = [0x41, 0x7f, 0x80, 0xbf, 0xc0, 0xc2, 0xa2, 0xe2, 0x82, 0xac, 0xf0, 0x9f, 0x92, 0xa9, 0xf5, 0xf8, 0xff]

test('every sequence of up to three interesting bytes matches the bit-pattern oracle', () => {
  const sequences = [[]]
  for (const a of INTERESTING) {
    sequences.push([a])
    for (const b of INTERESTING) {
      sequences.push([a, b])
      for (const c of INTERESTING) sequences.push([a, b, c])
    }
  }
  for (const data of sequences) {
    assert.equal(buildTrace(data).result, oracle(data), `data=${JSON.stringify(data)}`)
  }
})

test('seeded random sequences with four-byte characters match the oracle', () => {
  let seed = 12345
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % 256 }
  for (let trial = 0; trial < 500; trial++) {
    const length = 1 + (next() % 12)
    const data = Array.from({ length }, () => next())
    assert.equal(buildTrace(data).result, oracle(data), `data=${JSON.stringify(data)}`)
  }
})

test('parseInput accepts JSON or comma text and rejects out-of-range values', () => {
  assert.deepEqual(parseInput('[197, 130, 1]'), [197, 130, 1])
  assert.deepEqual(parseInput('65, 66'), [65, 66])
  assert.throws(() => parseInput('[256]'), /0 to 255/)
  assert.throws(() => parseInput('[-1]'), /0 to 255/)
  assert.throws(() => parseInput('[]'), /between 1 and 20000/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const data of [[65], [197, 130, 1], [226, 130], [128], [240, 159, 146, 169]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(data))
    // A rejected input stops at its invalid frame; a complete run ends on done.
    assert.ok(['done', 'invalid'].includes(run.frames.at(-1).phase))
    if (run.result) assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).status, run.result ? 'valid' : 'invalid')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const lines = new Set(buildTrace([240, 159, 146, 169, 65]).frames.map(frame => frame.activeLine))
  for (const line of lines) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [[65], [197, 130, 1], [226, 130], [128], [194, 65], [240, 159, 146, 169], [255], [192, 128]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([valid_utf8(d) for d in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
