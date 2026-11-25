import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for call i, average the slice of the stream that is still inside the window.
function oracle(size, stream) {
  return stream.map((_, i) => {
    const start = Math.max(0, i - size + 1)
    const slice = stream.slice(start, i + 1)
    return slice.reduce((a, b) => a + b, 0) / slice.length
  })
}

function assertClose(actual, expected, label) {
  assert.equal(actual.length, expected.length, `${label}: length`)
  actual.forEach((value, i) => assert.ok(Math.abs(value - expected[i]) < 1e-9, `${label}[${i}] ${value} vs ${expected[i]}`))
}

test('presets and generated streams match the window-slice oracle', () => {
  const cases = [
    { size: 4, stream: [12, 3, 18, -2, 7, 21, 5, 9, 16] },
    { size: 1, stream: [4, 9, -3, 12] },
    { size: 7, stream: [3, 8, 13] },
    { size: 3, stream: [-6, 0, 3, -9, 0, 12] },
    { size: 2, stream: [5] },
  ]
  for (const c of cases) {
    assertClose(buildTrace(parseInput(JSON.stringify(c))).result, oracle(c.size, c.stream), JSON.stringify(c))
  }
})

test('exhaustive small streams over a mixed alphabet match the oracle', () => {
  const values = [-2, 0, 1, 5]
  for (let size = 1; size <= 3; size++) {
    const streams = [[]]
    for (let len = 1; len <= 4; len++) {
      for (const prefix of streams.filter(s => s.length === len - 1)) for (const v of values) streams.push([...prefix, v])
    }
    for (const stream of streams.filter(s => s.length > 0)) {
      assertClose(buildTrace({ size, stream }).result, oracle(size, stream), `size=${size} ${stream}`)
    }
  }
})

test('rejects malformed JSON, bad size and over-visual-limit input', () => {
  assert.throws(() => parseInput('not json'), /Enter JSON/)
  assert.throws(() => parseInput('{"size":0,"stream":[1]}'), /positive integer/)
  assert.throws(() => parseInput('{"size":2,"stream":[1,"x"]}'), /finite numbers/)
  assert.throws(() => parseInput('{"size":2,"stream":[]}'), /at least one/)
  assert.throws(() => parseInput(JSON.stringify({ size: 2, stream: new Array(17).fill(1) })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds every result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"size": 3, "stream": [1, 10, 3, 5]}')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).results, run.result)
  assert.deepEqual(run.frames[0].results, [])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"size": 2, "stream": [1, 2, 3]}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [
    { size: 4, stream: [12, 3, 18, -2, 7, 21, 5, 9, 16] },
    { size: 3, stream: [1, 10, 3, 5] },
    { size: 7, stream: [3, 8, 13] },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([moving_averages(c['size'], c['stream']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assertClose(results[i], oracle(c.size, c.stream), `python case ${i}`))
})
