import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { parseInput, buildTrace, robTree, code, python, pythonLineMap, phases, VISUAL_ENTRIES } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const HAS_PYTHON = spawnSync('python3', ['--version']).status === 0

// Independent generator and oracle: build a random tree as nested objects, serialise it in LeetCode
// level order, and brute-force every subset of nodes that never takes a parent together with a child.
function randomTree(seed, nodeCount) {
  let s = seed
  const rand = m => { s = (s * 1103515245 + 12345) % 2147483648; return (s >>> 16) % m }
  const make = () => ({ val: rand(20), children: [] })
  const nodes = [make()]
  while (nodes.length < nodeCount) {
    const parent = nodes[rand(nodes.length)]
    if (parent.children.length < 2) {
      const child = make()
      parent.children.push(child)
      nodes.push(child)
    }
  }
  return nodes[0]
}

function serialise(root) {
  const out = []
  const queue = [root]
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    if (node === null) { out.push(null); continue }
    out.push(node.val)
    for (let c = 0; c < 2; c++) queue.push(node.children[c] ?? null)
  }
  while (out.at(-1) === null) out.pop()
  return out
}

function oracle(root) {
  const flat = []
  const walk = (node, parent) => {
    const id = flat.length
    flat.push({ val: node.val, parent })
    node.children.forEach(child => walk(child, id))
  }
  walk(root, -1)
  let best = 0
  for (let mask = 0; mask < 1 << flat.length; mask++) {
    let ok = true
    let sum = 0
    for (let i = 0; i < flat.length && ok; i++) {
      if (!(mask & (1 << i))) continue
      sum += flat[i].val
      if (flat[i].parent >= 0 && mask & (1 << flat[i].parent)) ok = false
    }
    if (ok) best = Math.max(best, sum)
  }
  return best
}

const cases = Array.from({ length: 300 }, (_, k) => {
  const root = randomTree(k + 1, 1 + ((k + 1) % 12))
  return { root, values: serialise(root) }
})

test('solver matches the subset oracle on random trees', () => {
  for (const { root, values } of cases) assert.equal(robTree(values), oracle(root), JSON.stringify(values))
})

test('worked preset shapes give the expected answer', () => {
  assert.equal(robTree([3, 2, 3, null, 3, null, 1]), 7)
  assert.equal(robTree([3, 4, 5, 1, 3, null, 1]), 9)
  assert.equal(robTree([0, 0, 0, 0, 0]), 0)
  assert.equal(robTree([17]), 17)
})

test('queue-based construction keeps a child that follows a null in the queue', () => {
  // [1,null,2,3]: root 1 has only a right child 2, and 2 has a left child 3. Best is 1 + 3 = 4.
  assert.equal(robTree([1, null, 2, 3]), 4)
  assert.equal(buildTrace([1, null, 2, 3]).result, 4)
})

test('trace answer matches the oracle and the robbed nodes sum to it', () => {
  for (const { root, values } of cases.slice(0, 80)) {
    const run = buildTrace(values)
    assert.equal(run.result, oracle(root), JSON.stringify(values))
    const robbedSum = run.frames.at(-1).robbed.reduce((total, id) => total + values[id], 0)
    assert.equal(robbedSum, run.result, `robbed sum ${JSON.stringify(values)}`)
  }
})

test('parseInput rejects malformed, negative and oversized input', () => {
  assert.throws(() => parseInput('[1,'), /JSON/)
  assert.throws(() => parseInput('{}'), /JSON array/)
  assert.throws(() => parseInput('[]'), /first entry/)
  assert.throws(() => parseInput('[null,1]'), /first entry/)
  assert.throws(() => parseInput('[1,-2]'), /non-negative/)
  assert.throws(() => parseInput(JSON.stringify(Array(VISUAL_ENTRIES + 1).fill(1))), /Visual limit/)
})

test('frames name known phases and existing lines, and the last frame has the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const values of [[3, 2, 3, null, 3, null, 1], [17], [1, null, 2, 3]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(values))
    assert.equal(run.frames.at(-1).answer, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle', { skip: !HAS_PYTHON }, () => {
  const sample = cases.slice(0, 60)
  const script = `${python}
import json,sys
class N:
    def __init__(self, v):
        self.val = v; self.left = None; self.right = None
def build(arr):
    if not arr or arr[0] is None: return None
    root = N(arr[0]); queue = [root]; i = 1; h = 0
    while h < len(queue) and i < len(arr):
        node = queue[h]; h += 1
        if i < len(arr) and arr[i] is not None:
            node.left = N(arr[i]); queue.append(node.left)
        i += 1
        if i < len(arr) and arr[i] is not None:
            node.right = N(arr[i]); queue.append(node.right)
        i += 1
    return root
print(json.dumps([rob(build(a)) for a in json.loads(sys.argv[1])]))`
  const results = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(sample.map(c => c.values))], { encoding: 'utf8' }))
  sample.forEach(({ root, values }, index) => assert.equal(results[index], oracle(root), JSON.stringify(values)))
})
