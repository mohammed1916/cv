import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: read the level-order list with its own cursor, give each node its child
// indices, then add sums from the deepest queue entry upward (no recursion).
function oracle(values) {
  const n = values.length
  const children = new Map([[0, []]])
  const queue = [0]
  let cursor = 1
  for (let head = 0; head < queue.length; head += 1) {
    const parent = queue[head]
    let slots = 0
    while (slots < 2 && cursor < n) {
      if (values[cursor] !== null) {
        children.get(parent).push(cursor)
        children.set(cursor, [])
        queue.push(cursor)
      }
      cursor += 1
      slots += 1
    }
  }
  const sum = new Map()
  for (let k = queue.length - 1; k >= 0; k -= 1) {
    const index = queue[k]
    sum.set(index, values[index] + children.get(index).reduce((acc, child) => acc + sum.get(child), 0))
  }
  const frequency = new Map()
  for (const value of sum.values()) frequency.set(value, (frequency.get(value) ?? 0) + 1)
  const best = Math.max(...frequency.values())
  return [...frequency].filter(([, count]) => count === best).map(([value]) => value).sort((a, b) => a - b)
}

const CASES = [
  [5, 2, -3],
  [5, 2, -5],
  [8, 3, -3, 2, 1, 4, -1],
  [4, 7, 12],
  [0, 0, 0, 0, 0],
  [-17],
  [1, null, 2],
  [1, 2, 3, null, null, 4, 5],
  [1, 2, null, 4, null, 3, null, 6, 7],
  [2, 2, 2, null, 2, null, 2, null, null, 2, 2],
  [10, -10, 10, null, null, 5, 5],
]

test('trace result matches the independent oracle on fixed and nullable trees', () => {
  for (const values of CASES) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(values))).result, oracle(values), `values=${values}`)
  }
})

test('trace result matches the oracle on random trees within the visual limit', () => {
  let seed = 23
  const next = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let round = 0; round < 200; round += 1) {
    const size = 1 + Math.floor(next() * VISUAL_LIMIT)
    const values = [Math.floor(next() * 21) - 10]
    // Build a random level-order list that never breaks the LeetCode rule: each present node reserves two slots.
    let open = 1
    while (values.length < size + Math.floor(next() * 4) && open > 0) {
      const slots = open
      open = 0
      for (let s = 0; s < slots && values.length < size + 4; s += 1) {
        if (next() < 0.7) {
          values.push(Math.floor(next() * 21) - 10)
          open += 1
        } else {
          values.push(null)
        }
      }
      if (values.length >= size) break
    }
    while (values.length > 1 && values.at(-1) === null) values.pop()
    if (values.filter(value => value !== null).length > VISUAL_LIMIT) continue
    assert.deepEqual(buildTrace(values).result, oracle(values), `values=${values}`)
  }
})

test('rejects malformed input, official violations and the visual limit', () => {
  assert.throws(() => parseInput('[]'), /root/)
  assert.throws(() => parseInput('[null,1]'), /root/)
  assert.throws(() => parseInput('[1.5]'), /integers or null/)
  assert.throws(() => parseInput('5,2'), /JSON|level-order/)
  assert.throws(() => parseInput('[100001]'), /10\^5/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: VISUAL_LIMIT + 1 }, (_, k) => k))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(values))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
    // Snapshots are independent: an earlier frame never shows a later count.
    const finalCount = run.frames.at(-1).counts.reduce((acc, entry) => acc + entry.count, 0)
    const firstCount = run.frames[0].counts.reduce((acc, entry) => acc + entry.count, 0)
    assert.equal(firstCount, 0)
    assert.ok(finalCount > 0)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 2, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const driver = `
import json, sys
from collections import deque
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
def build(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue = deque([root])
    i = 1
    while queue and i < len(values):
        node = queue.popleft()
        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i]); queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i]); queue.append(node.right)
        i += 1
    return root
cases = json.loads(sys.argv[1])
print(json.dumps([sorted(most_frequent_subtree_sum(build(v))) for v in cases]))
`
  const script = `${python}\n${driver}`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((values, index) => assert.deepEqual(results[index], oracle(values), `values=${values}`))
})
