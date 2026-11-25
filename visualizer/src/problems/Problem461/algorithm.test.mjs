import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: compare the two numbers bit by bit, without XOR.
function oracle(x, y) {
  let differences = 0
  for (let bit = 0; bit < 31; bit++) {
    if (Math.floor(x / 2 ** bit) % 2 !== Math.floor(y / 2 ** bit) % 2) differences++
  }
  return differences
}

const MAX = 2 ** 31 - 1
const pairs = [[5, 12], [7, 2], [0, 0], [0, MAX], [MAX, MAX], [341, 682], [173, 173], [0, 255], [64, 65], [1, 2 ** 30]]
let seed = 461
const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed }
for (let i = 0; i < 300; i++) pairs.push([next() % (MAX + 1), next() % (MAX + 1)])

test('trace result matches the bit-by-bit oracle for boundary and sampled pairs', () => {
  for (const [x, y] of pairs) {
    const run = buildTrace(parseInput(`${x}, ${y}`))
    assert.equal(run.result, oracle(x, y), `x=${x} y=${y}`)
  }
})

test('rejects input outside the official range or without two integers', () => {
  assert.throws(() => parseInput('5'), /two integers/)
  assert.throws(() => parseInput('-1, 2'), /between 0 and 2\^31/)
  assert.throws(() => parseInput(`${MAX + 1}, 2`), /between 0 and 2\^31/)
})

test('frames name known phases and existing pseudocode lines, and end on the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [x, y] of [[0, 0], [5, 12], [MAX, 0]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ x, y }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.count, run.result)
    // Each frame is its own snapshot: the count never decreases along the trace.
    run.frames.forEach((frame, index) => {
      if (index > 0) assert.ok(frame.count >= run.frames[index - 1].count, `frame ${index}`)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ x: 1, y: 4 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const sample = pairs.slice(0, 40)
  const script = `${python}\nimport json,sys\nprint(json.dumps([hamming_distance(x, y) for x, y in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(sample)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  sample.forEach(([x, y], index) => assert.equal(results[index], oracle(x, y), `x=${x} y=${y}`))
})
