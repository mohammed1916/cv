import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import presets from '../../config/examples/local--362.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count every hit strictly after (timestamp - window) and not after timestamp.
function oracle({ hits, timestamp, windowSize }) {
  return hits.filter(t => t > timestamp - windowSize && t <= timestamp).length
}

const text = value => JSON.stringify(value)

test('presets match the window oracle, and the final frame equals the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const parsed = parseInput(text(preset))
    const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
    assert.equal(run.result, oracle(parsed), preset.label)
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('exact expiry boundary: a hit exactly windowSize old is excluded', () => {
  const parsed = parseInput(text({ hits: [0, 100, 300], timestamp: 300, windowSize: 300 }))
  assert.equal(buildTrace(parsed).result, 2)
})

test('many hits sharing one timestamp are all counted or all expired together', () => {
  const parsed = parseInput(text({ hits: [5, 5, 5], timestamp: 10, windowSize: 300 }))
  assert.equal(buildTrace(parsed).result, 3)
  const late = parseInput(text({ hits: [5, 5, 5], timestamp: 305, windowSize: 300 }))
  assert.equal(buildTrace(late).result, 0)
})

test('frame snapshots are independent: earlier frames never show later evictions', () => {
  const run = buildTrace(parseInput(text({ hits: [1, 2, 3], timestamp: 302, windowSize: 300 })))
  const first = run.frames[0]
  assert.ok(first.items.every(item => item.status === 'pending'))
  const counts = run.frames.map(frame => frame.queue.length)
  assert.deepEqual(counts, [0, 1, 2, 3, 3, 2, 1, 1])
})

test('rejects malformed or out-of-order input', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput(text({ hits: [5, 3], timestamp: 9, windowSize: 300 })), /non-decreasing/)
  assert.throws(() => parseInput(text({ hits: [5], timestamp: 4, windowSize: 300 })), /earlier than the last hit/)
  assert.throws(() => parseInput(text({ hits: [], timestamp: 4, windowSize: 0 })), /positive/)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(text(presets[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python HitCounter agrees with the oracle on the presets', () => {
  const cases = presets.map(({ hits, timestamp, windowSize }) => ({ hits, timestamp, windowSize }))
  const script = `${python}
import json, sys
out = []
for case in json.loads(sys.argv[1]):
    counter = HitCounter(case['windowSize'])
    for t in case['hits']:
        counter.hit(t)
    out.append(counter.getHits(case['timestamp']))
print(json.dumps(out))`
  let output
  try {
    output = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(output), cases.map(oracle))
})
