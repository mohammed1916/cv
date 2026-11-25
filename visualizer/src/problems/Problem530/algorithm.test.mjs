import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the values of a BST sorted ascending; the answer is the smallest gap between neighbours.
function oracle(levels) {
  const values = levels.filter(v => v !== null).sort((a, b) => a - b)
  let best = Infinity
  for (let i = 1; i < values.length; i++) best = Math.min(best, values[i] - values[i - 1])
  return best
}

// Valid trees (BST in level order). Each has at least two nodes.
const CASES = [
  '[4,2,6,1,3]',
  '[1,0,48,null,null,12,49]',
  '[7,2]',
  '[18,7,29,3,12,24,35,null,5,10,15,21,null,32,41]',
  '[3,null,8,null,15,null,24]',
  '[10,5,15,null,null,12,20]',
  '[0,0,100000]',
]

test('representative BSTs give the sorted-neighbour oracle answer', () => {
  for (const text of CASES) {
    const parsed = parseInput(text)
    const run = buildTrace(parsed)
    assert.equal(run.result, oracle(parsed.levels), text)
  }
})

test('frames name known phases and existing pseudocode lines; the last frame is done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, run.result)
  }
})

test('snapshots are independent: the sequence never shrinks and best never increases', () => {
  const run = buildTrace(parseInput('[18,7,29,3,12,24,35,null,5,10,15,21,null,32,41]'))
  for (let i = 1; i < run.frames.length; i++) {
    const before = run.frames[i - 1]
    const now = run.frames[i]
    assert.ok(now.sequence.length >= before.sequence.length)
    assert.deepEqual(now.sequence.slice(0, before.sequence.length), before.sequence)
    if (before.best !== null && now.best !== null) assert.ok(now.best <= before.best)
  }
})

test('every pseudocode line used by a frame maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('[4,2,6,1,3]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects malformed trees and values outside the official range', () => {
  assert.throws(() => parseInput('[5]'), /at least two nodes/)
  assert.throws(() => parseInput('[null,1]'), /root node cannot be null/)
  assert.throws(() => parseInput('[-1,2]'), /0 to 100000/)
  assert.throws(() => parseInput('[1,3,2]'), /binary search tree/)
  assert.throws(() => parseInput('nope'), /level-order JSON/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}
import json, sys
from collections import deque
class Node:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
def build(levels):
    make = lambda v: None if v is None else Node(v)
    root = make(levels[0])
    queue = deque([root])
    i = 1
    while queue and i < len(levels):
        node = queue.popleft()
        node.left = make(levels[i]); i += 1
        if node.left: queue.append(node.left)
        if i < len(levels):
            node.right = make(levels[i]); i += 1
            if node.right: queue.append(node.right)
    return root
for levels in json.loads(sys.argv[1]):
    print(get_minimum_difference(build(levels)))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES.map(c => JSON.parse(c)))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable here
    throw error
  }
  const answers = out.trim().split('\n').map(Number)
  CASES.forEach((text, index) => assert.equal(answers[index], oracle(JSON.parse(text)), text))
})
