import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: recursive depth-first walk that files each value under its depth.
function oracle(tree) {
  const levels = []
  const walk = (node, depth) => {
    if (!node) return
    if (!levels[depth]) levels[depth] = []
    levels[depth].push(node.val)
    for (const child of node.children) walk(child, depth + 1)
  }
  walk(tree, 0)
  return levels
}

const encodings = [
  [],
  [17],
  [10, null, 20, 30, 40, null, 50, 60, null, 70, null, 80, 90, null, 100],
  [3, null, 5, 7, 9, 11, 13],
  [1, null, 2, 3, 4, 5, null, 6, null, 7, 8, null, 9, null, 10, null, 11, null, 12, null, 13, null, 14],
  [1, null, 2, null, 3, null, 4],
]

test('level order matches the depth-first oracle for each encoding', () => {
  for (const arr of encodings) {
    const tree = parseInput(JSON.stringify(arr))
    const run = buildTrace(tree)
    assert.deepEqual(run.result, tree === null ? [] : oracle(tree), JSON.stringify(arr))
  }
})

test('parser rejects malformed child groups', () => {
  assert.throws(() => parseInput('{}'), /JSON array/)
  assert.throws(() => parseInput('[1,2]'), /followed by null/)
  assert.throws(() => parseInput('[1,null,2,null,null,3]'), /Values remain/)
  assert.throws(() => parseInput('[1,null,"x"]'), /integer or null/)
})

test('frames use known phases and existing lines, and the last frame has the full result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const arr of encodings) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(arr))))
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(encodings[2]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}
import json, sys
def build(arr):
    if not arr:
        return None
    root = Node(arr[0])
    queue = deque([root])
    i = 2
    while queue:
        parent = queue.popleft()
        while i < len(arr) and arr[i] is not None:
            child = Node(arr[i])
            parent.children.append(child)
            queue.append(child)
            i += 1
        i += 1
    return root
cases = json.loads(sys.argv[1])
print(json.dumps([level_order(build(c)) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(encodings)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable here
    throw error
  }
  const results = JSON.parse(out)
  encodings.forEach((arr, i) => {
    const tree = parseInput(JSON.stringify(arr))
    assert.deepEqual(results[i], tree === null ? [] : oracle(tree), JSON.stringify(arr))
  })
})
