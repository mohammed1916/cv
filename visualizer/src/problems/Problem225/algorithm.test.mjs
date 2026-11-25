import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: an ordinary array used as a stack (push, pop from the end, read the end).
function oracle(ops) {
  const stack = []
  return ops.map(op => {
    switch (op[0]) {
      case 'push': stack.push(op[1]); return null
      case 'pop': return stack.pop()
      case 'top': case 'peek': return stack[stack.length - 1]
      default: return stack.length === 0
    }
  })
}

const text = ops => JSON.stringify(ops)

test('the interleaved and drained sequences match the array-stack oracle', () => {
  const sequences = [
    [['push', 1], ['push', 2], ['top'], ['pop'], ['empty']],
    [['push', 4], ['push', 8], ['top'], ['pop'], ['push', 12], ['push', 16], ['pop'], ['top'], ['empty']],
    [['empty']],
    [['push', 7], ['pop'], ['empty'], ['push', 19], ['top']],
  ]
  for (const ops of sequences) {
    const parsed = parseInput(text(ops))
    assert.deepEqual(buildTrace(parsed).result, oracle(parsed), text(ops))
  }
})

test('random valid call sequences match the oracle', () => {
  let seed = 99
  const rand = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n }
  for (let trial = 0; trial < 200; trial++) {
    const ops = []
    let size = 0
    const length = 1 + rand(40)
    for (let k = 0; k < length; k++) {
      const choice = rand(4)
      if (choice === 0 || size === 0 && choice !== 3) { ops.push(['push', 1 + rand(9)]); size++ }
      else if (choice === 1) { ops.push(['pop']); size-- }
      else if (choice === 2) ops.push(['top'])
      else ops.push(['empty'])
    }
    const parsed = parseInput(text(ops))
    assert.deepEqual(buildTrace(parsed).result, oracle(parsed), text(ops))
  }
})

test('rejects calls outside the official rules', () => {
  assert.throws(() => parseInput('[["push", 0]]'), /positive 32-bit/)
  assert.throws(() => parseInput('[["push", 2.5]]'), /positive 32-bit/)
  assert.throws(() => parseInput('[["pop"]]'), /non-empty stack/)
  assert.throws(() => parseInput('[["top"]]'), /non-empty stack/)
  assert.throws(() => parseInput('[["size"]]'), /must be push/)
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('[]'), /at least one call/)
  assert.throws(() => parseInput(text(Array.from({ length: 101 }, () => ['empty']))), /At most 100/)
})

test('after each push the front of q1 is the newest value, and frames name known phases and lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const parsed = parseInput(text([['push', 3], ['push', 5], ['push', 9], ['top'], ['pop'], ['top']]))
  const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
  const swaps = run.frames.filter(frame => frame.phase === 'swap')
  assert.deepEqual(swaps.map(frame => frame.q1[0]), [3, 5, 9])
  assert.deepEqual(run.frames.at(-1).outputs, run.result)
  assert.deepEqual(run.result, [null, null, null, 9, 9, 5])
  for (const frame of run.frames) assert.ok(frame.q2.length === 0 || frame.phase !== 'swap', 'scratch queue is empty after a swap')
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(text([['push', 1], ['push', 2], ['pop'], ['empty']]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python class agrees with the array-stack oracle', () => {
  const sequences = [
    [['push', 4], ['push', 8], ['top'], ['pop'], ['push', 12], ['push', 16], ['pop'], ['top'], ['empty']],
    [['empty'], ['push', 7], ['pop'], ['empty'], ['push', 19], ['top']],
  ]
  const script = [
    python,
    'import json, sys',
    'ops = json.loads(sys.argv[1])',
    'stack = MyStack()',
    'out = []',
    'for op in ops:',
    '    name = op[0]',
    "    if name == 'push':",
    '        stack.push(op[1]); out.append(None)',
    "    elif name == 'pop':",
    '        out.append(stack.pop())',
    "    elif name in ('top', 'peek'):",
    '        out.append(stack.top())',
    '    else:',
    '        out.append(stack.empty())',
    'print(json.dumps(out))',
  ].join('\n')
  for (const ops of sequences) {
    let out
    try {
      out = execFileSync('python3', ['-c', script, text(ops)], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') return // python3 is unavailable on this machine
      throw error
    }
    assert.deepEqual(JSON.parse(out), oracle(parseInput(text(ops))), text(ops))
  }
})
