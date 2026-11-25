import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a plain array used as a queue (push at the back, shift from the front).
function oracle(ops) {
  const queue = []
  return ops.map(([name, value]) => {
    if (name === 'push') { queue.push(value); return null }
    if (name === 'pop') return queue.shift()
    if (name === 'peek') return queue[0]
    return queue.length === 0
  })
}

// Deterministic generator so failures reproduce.
function generator(seed) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

// Random valid operation sequences: pop and peek only run when the queue is non-empty.
function randomOps(random, length) {
  const ops = []
  let size = 0
  for (let i = 0; i < length; i++) {
    const roll = random()
    if (size === 0 || roll < 0.4) {
      ops.push(['push', 1 + Math.floor(random() * 9)])
      size += 1
    } else if (roll < 0.6) {
      ops.push(['pop']); size -= 1
    } else if (roll < 0.8) {
      ops.push(['peek'])
    } else {
      ops.push(['empty'])
    }
  }
  return ops
}

test('solver agrees with an array-backed queue oracle on random valid sequences', () => {
  const random = generator(232)
  for (let trial = 0; trial < 200; trial++) {
    const ops = randomOps(random, 1 + Math.floor(random() * 30))
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(ops))).result, oracle(ops), JSON.stringify(ops))
  }
})

test('rejects malformed operations and pop or peek on an empty queue', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('[["pop"]]'), /non-empty queue/)
  assert.throws(() => parseInput('[["push", 4], ["pop"], ["peek"]]'), /non-empty queue/)
  assert.throws(() => parseInput('[["push", 1.5]]'), /32-bit integer/)
  assert.throws(() => parseInput('[["size"]]'), /unknown operation/)
  assert.throws(() => parseInput('[["push", 4, 5]]'), /exactly one integer/)
})

test('frames name known phases and existing pseudocode lines; transfers only when the outbox is empty', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const cases = [
    [['push', 4], ['push', 8], ['peek'], ['pop'], ['push', 12], ['push', 16], ['pop'], ['peek'], ['empty']],
    [['push', 7], ['pop'], ['empty'], ['push', 19], ['peek']],
    [['empty']],
  ]
  for (const ops of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(ops))))
    assert.deepEqual(run.result, oracle(ops))
    // A move frame only appears while the outbox is empty; the moved item is on the outbox top.
    run.frames.forEach((frame, index) => {
      if (frame.phase === 'transfer' && frame.activeLine === 7) {
        assert.equal(frame.outbox.at(-1), frame.moved, `frame ${index} shows the moved item on top`)
      }
    })
  }
  // Two pops in a row only transfer once: the second pop reuses the outbox.
  const twice = buildTrace(parseInput('[["push",1],["push",2],["pop"],["pop"]]'))
  const movesPerOp = twice.frames.filter(frame => frame.activeLine === 7).length
  assert.equal(movesPerOp, 2, 'each element moves from inbox to outbox at most once')
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[["push",4],["peek"],["pop"],["empty"]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on random sequences', () => {
  const random = generator(55)
  const cases = Array.from({ length: 60 }, () => randomOps(random, 1 + Math.floor(random() * 25)))
  const driver = `
import json, sys
def run(ops):
    queue = MyQueue()
    out = []
    for op in ops:
        name = op[0]
        if name == "push":
            queue.push(op[1]); out.append(None)
        elif name == "pop":
            out.append(queue.pop())
        elif name == "peek":
            out.append(queue.peek())
        else:
            out.append(queue.empty())
    return out
print(json.dumps([run(ops) for ops in json.loads(sys.argv[1])]))
`
  let out
  try {
    out = execFileSync('python3', ['-c', `${python}\n${driver}`, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((ops, index) => assert.deepEqual(results[index], oracle(ops), JSON.stringify(ops)))
})
