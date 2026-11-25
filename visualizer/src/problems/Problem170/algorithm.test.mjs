import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: keep every added number in a plain list and test each pair of distinct positions.
function oracleAnswers(ops) {
  const stored = []
  const answers = []
  for (const [name, value] of ops) {
    if (name === 'add') {
      stored.push(value)
      continue
    }
    let ok = false
    for (let i = 0; i < stored.length && !ok; i++) {
      for (let j = i + 1; j < stored.length && !ok; j++) {
        if (stored[i] + stored[j] === value) ok = true
      }
    }
    answers.push(ok)
  }
  return answers
}

// Small deterministic generator so random cases are reproducible.
function rng(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

test('hand-checked sequences match the oracle, including duplicates and negatives', () => {
  const cases = [
    [['add', 4], ['add', 9], ['add', 4], ['find', 8], ['add', 15], ['find', 24], ['find', 30]],
    [['add', 7], ['find', 14]],
    [['add', -4], ['add', 11], ['find', 7]],
    [['add', 3], ['add', 3], ['find', 6], ['find', 7]],
    [['find', 0], ['add', 0], ['find', 0], ['add', 0], ['find', 0]],
  ]
  for (const ops of cases) {
    assert.deepEqual(buildTrace(ops).result, oracleAnswers(ops), JSON.stringify(ops))
  }
})

test('random call sequences over a small value range match the oracle', () => {
  const next = rng(20251113)
  for (let trial = 0; trial < 300; trial++) {
    const ops = []
    const length = 1 + Math.floor(next() * 25)
    for (let k = 0; k < length; k++) {
      const name = next() < 0.5 ? 'add' : 'find'
      ops.push([name, Math.floor(next() * 11) - 5])
    }
    assert.deepEqual(buildTrace(ops).result, oracleAnswers(ops), JSON.stringify(ops))
  }
})

test('parseInput accepts the documented shape and rejects malformed calls', () => {
  assert.deepEqual(parseInput('[["add",4],["find",8]]'), [['add', 4], ['find', 8]])
  assert.throws(() => parseInput('not json'), /JSON list/)
  assert.throws(() => parseInput('[]'), /at least one call/)
  assert.throws(() => parseInput('[["remove",4]]'), /"add", number/)
  assert.throws(() => parseInput('[["add",1.5]]'), /integer/)
  assert.throws(() => parseInput('[["add",100001]]'), /integer/)
})

test('frames name known phases and pseudocode lines, and every answer is recorded in order', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const ops = [['add', 4], ['add', 9], ['find', 13], ['add', 4], ['find', 8], ['find', 1]]
  const run = assertWorkspaceRun(algorithm, buildTrace(ops))
  assert.deepEqual(run.result, oracleAnswers(ops))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).answers, run.result)
  // Earlier snapshots never contain answers recorded later.
  run.frames.forEach((frame, index) => {
    assert.ok(frame.answers.length <= run.result.length, `frame ${index}`)
  })
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([['add', 1], ['find', 2]]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the same random sequences', () => {
  const next = rng(7)
  const sequences = []
  for (let trial = 0; trial < 40; trial++) {
    const ops = []
    for (let k = 0; k < 15; k++) ops.push([next() < 0.5 ? 'add' : 'find', Math.floor(next() * 11) - 5])
    sequences.push(ops)
  }
  const script = `${python}\nimport json,sys\nout=[]\nfor ops in json.loads(sys.argv[1]):\n    obj=TwoSum()\n    res=[]\n    for name,value in ops:\n        if name=='add': obj.add(value)\n        else: res.append(obj.find(value))\n    out.append(res)\nprint(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(sequences)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  sequences.forEach((ops, index) => assert.deepEqual(results[index], oracleAnswers(ops), JSON.stringify(ops)))
})
