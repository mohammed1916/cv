import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a plain index into the list. peek and next read it, next advances it,
// and hasNext compares it with the length.
function oracle(values, ops) {
  let index = 0
  const out = []
  for (const op of ops) {
    if (op === 'hasNext') out.push(index < values.length)
    else if (op === 'peek') out.push(values[index])
    else {
      out.push(values[index])
      index++
    }
  }
  return out
}

// Generates a valid operation sequence (peek and next only when a value remains).
function randomCase(random, length, calls) {
  const values = Array.from({ length }, () => 1 + Math.floor(random() * 1000))
  const ops = []
  let remaining = length
  for (let call = 0; call < calls; call++) {
    const choice = random()
    if (remaining === 0 || choice < 0.2) ops.push('hasNext')
    else if (choice < 0.6) ops.push('peek')
    else {
      ops.push('next')
      remaining--
    }
  }
  return { values, ops }
}

function rng(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('traced run matches the index oracle on random valid sequences', () => {
  const random = rng(284)
  for (let trial = 0; trial < 300; trial++) {
    const length = Math.floor(random() * 12)
    const { values, ops } = randomCase(random, length, 1 + Math.floor(random() * 30))
    const run = buildTrace(parseInput(JSON.stringify([values, ops])))
    assert.deepEqual(run.result, oracle(values, ops), JSON.stringify([values, ops]))
  }
})

test('authored presets behave as the oracle says', () => {
  const cases = [
    [[3, 7, 11, 15], ['peek', 'peek', 'next', 'peek', 'next', 'hasNext', 'next', 'next', 'hasNext']],
    [[17], ['hasNext', 'peek', 'next', 'hasNext']],
    [[], ['hasNext']],
  ]
  for (const [values, ops] of cases) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify([values, ops]))).result, oracle(values, ops))
  }
  assert.deepEqual(oracle([3, 7, 11, 15], ['peek', 'peek', 'next', 'peek', 'next', 'hasNext', 'next', 'next', 'hasNext']), [3, 3, 3, 7, 7, true, 11, 15, false])
})

test('parseInput rejects invalid sequences and out-of-range values', () => {
  assert.throws(() => parseInput('[[1,2],["pop"]]'), /Unknown operation/)
  assert.throws(() => parseInput('[[1],["next","peek"]]'), /no value remains/)
  assert.throws(() => parseInput('[[0],["hasNext"]]'), /1 to 1000/)
  assert.throws(() => parseInput('[[1001],["hasNext"]]'), /1 to 1000/)
  assert.throws(() => parseInput('[[1],[]]'), /1 to 1000 calls/)
  assert.throws(() => parseInput('[1,2]'), /\[\[values\], \[operations\]\]/)
})

test('frames name known phases and pseudocode lines, and each snapshot is independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const parsed = parseInput('[[3,7,11],["peek","next","hasNext","next"]]')
  const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).output, run.result)
  // The first frame has no outputs yet, and the peek frame sees the buffer before the next call.
  assert.deepEqual(run.frames[0].output, [])
  assert.equal(run.frames[0].buffer, 3)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[[1,2],["peek","next","hasNext"]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python class agrees with the oracle', () => {
  const random = rng(7)
  const cases = Array.from({ length: 40 }, () => {
    const { values, ops } = randomCase(random, Math.floor(random() * 8), 1 + Math.floor(random() * 15))
    return [values, ops]
  })
  cases.push([[3, 7, 11, 15], ['peek', 'peek', 'next', 'peek', 'next', 'hasNext', 'next', 'next', 'hasNext']])
  const script = `${python}
import json,sys
def run(values, ops):
    it = PeekingIterator(iter(values))
    out = []
    for op in ops:
        if op == 'hasNext': out.append(it.hasNext())
        elif op == 'peek': out.append(it.peek())
        else: out.append(it.next())
    return out
print(json.dumps([run(v, o) for v, o in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([values, ops], index) => assert.deepEqual(results[index], oracle(values, ops), JSON.stringify([values, ops])))
})
