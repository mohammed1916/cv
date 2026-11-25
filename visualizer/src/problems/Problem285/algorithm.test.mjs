import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const solve = (tree, target) => buildTrace(parseInput(JSON.stringify([tree, target]))).result

// Independent oracle: the successor is the smallest stored key greater than the target.
function oracle(tree, target) {
  const keys = tree.filter(value => value !== null && value > target)
  return keys.length === 0 ? null : Math.min(...keys)
}

// Random BST built by inserting distinct keys, then laid out in heap order with nulls.
function randomTree(seed, size) {
  let state = seed
  const rnd = n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return (state >> 16) % n }
  const keys = new Set()
  while (keys.size < size) keys.add(rnd(60) + 1)
  const layout = []
  const insert = (index, key) => {
    while (layout.length <= index) layout.push(null)
    if (layout[index] === null) { layout[index] = key; return }
    insert(key < layout[index] ? 2 * index + 1 : 2 * index + 2, key)
  }
  for (const key of keys) insert(0, key)
  return layout
}

const SAMPLE = [18, 7, 29, 3, 12, 24, 35, null, 5, 10, 15, 21, null, 32, 41]

test('successor matches the oracle for every target on a sample tree', () => {
  for (let target = 0; target <= 42; target += 1) {
    assert.equal(solve(SAMPLE, target), oracle(SAMPLE, target), `target=${target}`)
  }
})

test('random binary search trees match the oracle', () => {
  for (let seed = 1; seed <= 150; seed += 1) {
    const tree = randomTree(seed, 1 + (seed % 12))
    const target = (seed * 7) % 62
    assert.equal(solve(tree, target), oracle(tree, target), `seed=${seed} tree=${JSON.stringify(tree)}`)
  }
})

test('rejects malformed input and trees that are not binary search trees', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('[[1,2]]'), /treeLevelOrder, target/)
  assert.throws(() => parseInput('[[null],3]'), /root/)
  assert.throws(() => parseInput('[[5,3,4],3]'), /binary search tree/)
  assert.throws(() => parseInput('[[5,null,6,1],3]'), /parent/)
  assert.throws(() => parseInput('[[5,3],"3"]'), /Target/)
})

test('frames name known phases and existing pseudocode lines, and finish with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const target of [18, 15, 41, 3]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify([SAMPLE, target]))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).successor, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle', t => {
  try {
    execFileSync('python3', ['--version'], { stdio: 'ignore' })
  } catch {
    t.skip('python3 is not installed')
    return
  }
  const cases = [[SAMPLE, 18], [SAMPLE, 15], [SAMPLE, 41], [SAMPLE, 3], [[5], 1], [[5, null, 9], 5], [randomTree(4, 9), 30]]
  const script = `${python}
import json, sys
def build(values):
    if not values or values[0] is None:
        return None
    nodes = [None if v is None else TreeNode(v) for v in values]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        left, right = 2 * i + 1, 2 * i + 2
        node.left = nodes[left] if left < len(nodes) else None
        node.right = nodes[right] if right < len(nodes) else None
    return nodes[0]
cases = json.loads(sys.argv[1])
print(json.dumps([inorder_successor(build(tree), target) for tree, target in cases]))`
  const out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' }))
  cases.forEach(([tree, target], index) => assert.equal(out[index], oracle(tree, target), `tree=${JSON.stringify(tree)} target=${target}`))
})
