import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a request is accepted iff every earlier accepted print of the same message
// is at least `threshold` older than it. Checked by scanning all prior accepted prints.
function oracle(requests, threshold) {
  const accepted = []
  const decisions = requests.map(({ timestamp, message }) => {
    const sameAccepted = accepted.filter(entry => entry.message === message)
    const ok = sameAccepted.every(entry => timestamp - entry.timestamp >= threshold)
    if (ok) accepted.push({ timestamp, message })
    return ok
  })
  return decisions
}

function randomCase(seed) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648
  const requests = []
  let time = 0
  const count = 1 + Math.floor(next() * 12)
  for (let i = 0; i < count; i++) {
    time += Math.floor(next() * 6)
    requests.push({ timestamp: time, message: ['a', 'b', 'c'][Math.floor(next() * 3)] })
  }
  return { requests, threshold: Math.floor(next() * 8) }
}

test('accept/reject decisions match the independent oracle on random cases', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const { requests, threshold } = randomCase(seed)
    const run = buildTrace({ requests, threshold })
    const expected = oracle(requests, threshold)
    const actual = run.frames
      .filter(frame => frame.phase === 'new_message' || frame.phase === 'cooldown_expired' || frame.phase === 'cooldown_active')
      .map(frame => frame.decision === 'accept')
    assert.deepEqual(actual, expected, `seed ${seed}`)
    assert.deepEqual(run.result, requests.filter((_, index) => expected[index]).map(r => r.message), `seed ${seed}`)
  }
})

test('the exact boundary gap is accepted and one shy of it is rejected', () => {
  const exact = buildTrace({ requests: [{ timestamp: 1, message: 'x' }, { timestamp: 11, message: 'x' }], threshold: 10 })
  assert.equal(exact.frames.at(-2).decision, 'accept')
  const shy = buildTrace({ requests: [{ timestamp: 1, message: 'x' }, { timestamp: 10, message: 'x' }], threshold: 10 })
  assert.equal(shy.frames.at(-2).decision, 'reject')
})

test('parseInput rejects malformed input and decreasing timestamps', () => {
  assert.throws(() => parseInput('nope'), /JSON/)
  assert.throws(() => parseInput('{"requests":{},"threshold":1}'), /array/)
  assert.throws(() => parseInput('{"requests":[{"timestamp":1,"message":"a"}],"threshold":-1}'), /non-negative/)
  assert.throws(() => parseInput('{"requests":[{"timestamp":5,"message":"a"},{"timestamp":2,"message":"a"}],"threshold":1}'), /non-decreasing/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const input = { requests: [{ timestamp: 2, message: 'rain' }, { timestamp: 4, message: 'rain' }, { timestamp: 12, message: 'rain' }], threshold: 10 }
  const run = assertWorkspaceRun(algorithm, buildTrace(input))
  assert.equal(run.frames.at(-1).phase, 'done')
})

test('every highlighted pseudocode line maps to a Python line', () => {
  const used = new Set(buildTrace({ requests: [{ timestamp: 1, message: 'a' }, { timestamp: 2, message: 'a' }], threshold: 5 }).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = Array.from({ length: 80 }, (_, i) => randomCase(i + 1))
  const script = `${python}\nimport json,sys\nprint(json.dumps([process_requests([(r['timestamp'], r['message']) for r in c['requests']], c['threshold']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => {
    const expected = oracle(c.requests, c.threshold)
    assert.deepEqual(results[index], c.requests.filter((_, i) => expected[i]).map(r => r.message), `case ${index + 1}`)
  })
})
