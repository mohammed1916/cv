import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a numeric sort of a copy of the values (stable, so equal values keep their order).
const oracle = values => [...values].sort((a, b) => a - b)

test('sample lists sort correctly, including empty and single-node lists', () => {
  assert.deepEqual(buildTrace([]).result, [])
  assert.deepEqual(buildTrace([17]).result, [17])
  assert.deepEqual(buildTrace([7, 13]).result, [7, 13])
  assert.deepEqual(buildTrace([4, 2, 1, 3]).result, [1, 2, 3, 4])
  assert.deepEqual(buildTrace([6, 6, 6, 6]).result, [6, 6, 6, 6])
})

test('random lists match the sort oracle', () => {
  let seed = 23
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 300; t++) {
    const length = rnd(12)
    const values = Array.from({ length }, () => rnd(21) - 10)
    assert.deepEqual(buildTrace(values).result, oracle(values), JSON.stringify(values))
  }
})

test('every frame list is a permutation of the input, with a valid sorted prefix', () => {
  const values = [5, 1, 4, 1, 9, -2]
  const run = buildTrace(values)
  for (const frame of run.frames) {
    assert.deepEqual([...frame.list.map(n => n.value)].sort((a, b) => a - b), [...values].sort((a, b) => a - b))
    const prefix = frame.list.slice(0, frame.sortedCount).map(n => n.value)
    assert.deepEqual(prefix, [...prefix].sort((a, b) => a - b), `prefix at ${frame.phase}`)
  }
  assert.equal(run.frames.at(-1).phase, 'done')
})

test('parseInput validates integer range and the visual node limit', () => {
  assert.deepEqual(parseInput('[]'), [])
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[5001]'), /-5000 to 5000/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 31 }, (_, k) => k))), /Visual limit/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('frames name known phases, real pseudocode lines and mapped Python lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace([12, 5, 19, 5, 3]))
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [[], [7, 13], [4, 2, 1, 3], [17, 12, 7, 2, -3], [6, 6, 6, 6], [99, -99, 0, 99, -99]]
  const script = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
${python}
import json,sys
def to_list(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out
def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head
print(json.dumps([to_list(insertion_sort_list(build(c))) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(oracle))
})
