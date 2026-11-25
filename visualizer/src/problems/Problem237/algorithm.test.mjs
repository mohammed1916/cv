import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/delete-node-in-a-linked-list.js'

// Independent oracle: the list with the value removed. Nothing is copied or relinked here.
const oracle = (list, node) => list.filter(value => value !== node)

test('every list of 2..6 unique values with every non-tail target matches the removal oracle', () => {
  const pool = [-3, -1, 0, 2, 5, 7]
  const lists = []
  const build = prefix => {
    if (prefix.length >= 2) lists.push(prefix)
    if (prefix.length === 6) return
    for (const value of pool) if (!prefix.includes(value)) build([...prefix, value])
  }
  build([])
  let checked = 0
  for (const list of lists) {
    for (const node of list.slice(0, -1)) {
      const run = buildTrace(parseInput(JSON.stringify({ list, node })))
      assert.deepEqual(run.result, oracle(list, node), `list=${JSON.stringify(list)} node=${node}`)
      checked++
    }
  }
  assert.ok(checked > 1000, `checked ${checked} cases`)
})

test('authored presets match the oracle and pass workspace validation', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const [list, node] = example.input
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ list, node }))))
    assert.deepEqual(run.result, oracle(list, node), example.label)
  }
})

test('rejects the tail, missing values, and malformed input', () => {
  assert.throws(() => parseInput('[1]'), /list array/)
  assert.throws(() => parseInput('{"list":[1,2,3],"node":3}'), /tail/)
  assert.throws(() => parseInput('{"list":[1,2,3],"node":9}'), /not in the list/)
  assert.throws(() => parseInput('{"list":[1,1,3],"node":1}'), /unique/)
  assert.throws(() => parseInput('{"list":[1],"node":1}'), /at least two/)
  assert.throws(() => parseInput('{"list":[1,2],"node":1.5}'), /integer/)
})

test('frames show the copy before the unlink, and the last frame holds the final chain', () => {
  const run = buildTrace({ list: [4, 5, 1, 9], node: 5 })
  assert.deepEqual(run.frames.map(frame => frame.phase), ['start', 'copy', 'unlink', 'done'])
  assert.deepEqual(run.frames[1].values, [4, 1, 1, 9])
  assert.deepEqual(run.frames.at(-1).values, [4, 1, 9])
  assert.deepEqual(run.result, [4, 1, 9])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ list: [4, 5, 1, 9], node: 1 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the authored cases and a generated set', () => {
  const cases = []
  for (const example of authoredExamples) cases.push({ list: example.input[0], node: example.input[1] })
  cases.push({ list: [2, -7, 0, 11, 3], node: -7 }, { list: [9, 8], node: 9 }, { list: [1, 2, 3, 4, 5, 6], node: 4 })
  const script = `${python}
import json, sys
def build(values):
    nodes = [ListNode(v) for v in values]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
    return nodes
cases = json.loads(sys.argv[1])
out = []
for c in cases:
    nodes = build(c["list"])
    target = next(n for n in nodes if n.val == c["node"])
    delete_node(target)
    values, cur = [], nodes[0]
    while cur is not None:
        values.append(cur.val)
        cur = cur.next
    out.append(values)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.deepEqual(results[index], oracle(c.list, c.node), `case ${index}`))
})
