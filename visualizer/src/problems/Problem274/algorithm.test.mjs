import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/274.js'

// Independent oracle: the largest h such that at least h papers have at least h citations.
function oracle(citations) {
  let best = 0
  for (let h = 0; h <= citations.length; h++) {
    if (citations.filter(count => count >= h).length >= h) best = h
  }
  return best
}

function random(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

test('authored presets match the oracle', () => {
  for (const example of authoredExamples) {
    assert.equal(buildTrace(parseInput(JSON.stringify(example.input))).result, oracle(example.input), example.label)
  }
})

test('random citation lists match the oracle', () => {
  const next = random(274)
  for (let trial = 0; trial < 500; trial++) {
    const size = 1 + Math.floor(next() * 14)
    const citations = Array.from({ length: size }, () => Math.floor(next() * 12))
    assert.equal(buildTrace(parseInput(JSON.stringify(citations))).result, oracle(citations), `citations=${JSON.stringify(citations)}`)
  }
})

test('boundary citation lists match the oracle', () => {
  const cases = [[0], [1], [1000], [0, 0, 0], Array(5000).fill(1000), Array(5000).fill(0)]
  for (const citations of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify(citations))).result, oracle(citations), `n=${citations.length}`)
  }
})

test('rejects out-of-range input and non-array input', () => {
  assert.throws(() => parseInput('[]'), /between 1 and 5000/)
  assert.throws(() => parseInput('[1001]'), /from 0 to 1000/)
  assert.throws(() => parseInput('[-1]'), /from 0 to 1000/)
  assert.throws(() => parseInput('[1.5]'), /whole number/)
  assert.throws(() => parseInput('{"a": 1}'), /JSON array/)
  assert.throws(() => parseInput('[3,'), /JSON array of citation counts/)
})

test('the input array is not modified and frames name known phases', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const citations = [4, 0, 2, 9, 1]
  const run = assertWorkspaceRun(algorithm, buildTrace(citations))
  assert.deepEqual(citations, [4, 0, 2, 9, 1])
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).h, run.result)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 2, 5]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const next = random(275)
  const cases = [[0, 0, 0, 0], [7, 8, 9, 10], [12], [2, 2, 5], [4, 0, 2, 9, 1]]
  for (let trial = 0; trial < 80; trial++) {
    cases.push(Array.from({ length: 1 + Math.floor(next() * 12) }, () => Math.floor(next() * 15)))
  }
  const script = `${python}\nimport json, sys\nprint(json.dumps([h_index(list(c)) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((citations, index) => assert.equal(results[index], oracle(citations), `case ${index}`))
})
