import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: swap each complete adjacent pair in a plain array.
function oracle(values) {
  const out = [...values]
  for (let i = 0; i + 1 < out.length; i += 2) [out[i], out[i + 1]] = [out[i + 1], out[i]]
  return out
}

const hasPython = (() => {
  try { execFileSync('python3', ['--version'], { stdio: 'ignore' }); return true } catch { return false }
})()

test('every list of up to five values with two distinct values matches the oracle', () => {
  for (let length = 0; length <= 5; length++) {
    for (let mask = 0; mask < 2 ** length; mask++) {
      const values = Array.from({ length }, (_, bit) => (mask >> bit) & 1 ? 1 : 2)
      assert.deepEqual(buildTrace(values).result, oracle(values), `values=${values}`)
    }
  }
})

test('larger lists and boundary values match the oracle', () => {
  const samples = [[17], [7, 13], [0, 100, 0, 100], Array.from({ length: 100 }, (_, i) => i % 101)]
  for (const values of samples) assert.deepEqual(buildTrace(values).result, oracle(values))
})

test('rejects input outside the official shape and value range', () => {
  assert.throws(() => parseInput('[1,"a"]'), /integers/)
  assert.throws(() => parseInput('[101]'), /between 0 and 100/)
  assert.throws(() => parseInput('[-1]'), /between 0 and 100/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 101 }, () => 1))), /at most 100/)
  assert.throws(() => parseInput('{'), /JSON array/)
})

test('frames name known phases and existing lines, and every node is either chained or detached', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of [[], [1], [1, 2], [1, 2, 3, 4, 5]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(values))
    assert.equal(run.frames.at(-1).phase, 'done')
    run.frames.forEach(frame => {
      assert.equal(frame.chain.length - 1 + frame.detached.length, values.length, 'every node is reachable or held')
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 2, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', { skip: !hasPython }, () => {
  const inputs = [[], [5], [7, 13], [12, 5, 19, 5, 3], [1, 2, 3, 4, 5, 6, 7]]
  const script = `${python}
import json, sys
def build(vals):
    head = None
    for v in reversed(vals):
        head = ListNode(v, head)
    return head
def to_list(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out
print(json.dumps([to_list(swap_pairs(build(v))) for v in json.loads(sys.argv[1])]))`
  const out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' }))
  inputs.forEach((values, index) => assert.deepEqual(out[index], oracle(values), `values=${values}`))
})
