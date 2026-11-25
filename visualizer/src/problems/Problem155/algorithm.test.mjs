import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: keep a plain array and scan it for the minimum on every getMin.
function oracle(ops) {
  const values = []
  const out = []
  for (const op of ops) {
    if (op.type === 'push') values.push(op.val)
    else if (op.type === 'pop') values.pop()
    else if (op.type === 'top') out.push(values[values.length - 1])
    else out.push(Math.min(...values))
  }
  return out
}

// Seeded generator of valid operation sequences (pop, top and getMin only on a non-empty stack).
function randomOps(seed, length) {
  let s = seed
  const rnd = n => { s = (s * 1103515245 + 12345) & 0x7fffffff; return (s >> 16) % n }
  const ops = []
  let size = 0
  for (let i = 0; i < length; i++) {
    const roll = rnd(4)
    if (size === 0 || roll === 0) { ops.push({ type: 'push', val: rnd(41) - 20 }); size++ }
    else if (roll === 1) { ops.push({ type: 'pop' }); size-- }
    else if (roll === 2) ops.push({ type: 'top' })
    else ops.push({ type: 'getMin' })
  }
  return ops
}

test('the repeated-minimum example returns the expected values', () => {
  const ops = parseInput(JSON.stringify([
    { type: 'push', val: 8 }, { type: 'push', val: 3 }, { type: 'push', val: 3 }, { type: 'getMin' },
    { type: 'pop' }, { type: 'getMin' }, { type: 'push', val: -4 }, { type: 'top' }, { type: 'getMin' },
  ]))
  assert.deepEqual(buildTrace(ops).result, [3, 3, -4, -4])
})

test('seeded random valid sequences match the scanning oracle', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const ops = randomOps(seed, 30)
    assert.deepEqual(buildTrace(ops).result, oracle(ops), `seed ${seed}`)
  }
})

test('frames use known phases and mapped lines, and each frame shows the stacks at that moment', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const ops = parseInput(JSON.stringify([{ type: 'push', val: 5 }, { type: 'push', val: 2 }, { type: 'pop' }, { type: 'getMin' }]))
  const run = assertWorkspaceRun(algorithm, buildTrace(ops))
  assert.equal(run.frames.at(-1).phase, 'done')
  const afterFirstPush = run.frames.find(frame => frame.phase === 'push_done')
  assert.deepEqual(afterFirstPush.stack, [5])
  assert.deepEqual(afterFirstPush.minStack, [5])
  assert.deepEqual(run.frames.find(frame => frame.phase === 'pop').stack, [5])
})

test('rejects malformed input and official violations', () => {
  assert.throws(() => parseInput('nope'), /JSON array/)
  assert.throws(() => parseInput('[{"type":"peek"}]'), /must be push, pop, top or getMin/)
  assert.throws(() => parseInput('[{"type":"pop"}]'), /non-empty stack/)
  assert.throws(() => parseInput('[{"type":"push","val":2147483648}]'), /32 bits/)
  assert.throws(() => parseInput('[{"type":"push","val":1},{"type":"getMin"},{"type":"pop"},{"type":"top"}]'), /non-empty stack/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 61 }, () => ({ type: 'getMin' })))), /Visual limit/)
})

test('Python MinStack agrees with the oracle', () => {
  const sequences = [randomOps(7, 25), randomOps(11, 40), parseInput(JSON.stringify([{ type: 'push', val: -7 }, { type: 'getMin' }, { type: 'top' }]))]
  const script = `${python}
import json, sys
def run(ops):
    s = MinStack(); out = []
    for op in ops:
        t = op['type']
        if t == 'push': s.push(op['val'])
        elif t == 'pop': s.pop()
        elif t == 'top': out.append(s.top())
        else: out.append(s.get_min())
    return out
print(json.dumps([run(seq) for seq in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(sequences)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), sequences.map(oracle))
})
