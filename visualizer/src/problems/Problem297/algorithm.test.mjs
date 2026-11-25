import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Independent oracles, written apart from the solver: a preorder string over the nested tree, and a
// level-order writer that lists the children of every existing node and trims trailing nulls.
function oracleSerialize(node) {
  const walk = current => (current === null ? ['N'] : [String(current.val), ...walk(current.left), ...walk(current.right)])
  return walk(node).join(',')
}

function oracleLevelOrder(root) {
  const out = []
  const queue = root ? [root] : []
  if (root) out.push(root.val)
  for (let index = 0; index < queue.length; index++) {
    for (const child of [queue[index].left, queue[index].right]) {
      out.push(child === null ? null : child.val)
      if (child !== null) queue.push(child)
    }
  }
  while (out.length && out[out.length - 1] === null) out.pop()
  return out
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomNested(random, depth = 0) {
  if (depth > 4 || random() < 0.3) return null
  return { val: Math.floor(random() * 41) - 20, left: randomNested(random, depth + 1), right: randomNested(random, depth + 1) }
}

const PRESETS = [
  [1, 2, 3, null, 4],
  [18, 7, 29, 3, 12, 24, 35, null, 5, 10, 15, 21, null, 32, 41],
  [18, 7, 29, null, 12, 24, null, 10, null, null, 26],
  [19, 14, null, 9, null, 4],
  [23],
  [],
]

test('random trees serialize like the oracle and rebuild to the same level-order array', () => {
  const random = seeded(297)
  for (let trial = 0; trial < 200; trial++) {
    const tree = randomNested(random)
    const input = oracleLevelOrder(tree)
    const run = buildTrace(parseInput(JSON.stringify(input)))
    assert.equal(run.result.serialized, oracleSerialize(tree), `input=${JSON.stringify(input)}`)
    assert.deepEqual(run.result.rebuilt, input, `input=${JSON.stringify(input)}`)
  }
})

test('authored presets round-trip and pass workspace validation', () => {
  for (const values of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(values))))
    assert.deepEqual(run.result.rebuilt, parseInput(JSON.stringify(values)))
  }
})

test('equal values in different shapes serialize differently because N markers keep positions', () => {
  const left = buildTrace(parseInput('[1,2,null,3]')).result.serialized
  const right = buildTrace(parseInput('[1,null,2,null,3]')).result.serialized
  assert.notEqual(left, right)
})

test('the empty tree serializes to N', () => {
  assert.equal(buildTrace(parseInput('[]')).result.serialized, 'N')
})

test('every highlighted pseudocode line has a Python mapping', () => {
  const used = new Set(buildTrace(parseInput('[1,2,3,null,4]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects invalid trees', () => {
  assert.throws(() => parseInput('[1,null,2,null,null,3]'), /cannot be attached/)
  assert.throws(() => parseInput('[null,4]'), /root is missing/)
  assert.throws(() => parseInput('[1.5]'), /integer or null/)
  assert.throws(() => parseInput('{}'), /JSON array/)
})

test('Python solution round-trips the presets and random trees, agreeing with the oracle', () => {
  const random = seeded(3)
  const inputs = [...PRESETS, ...Array.from({ length: 30 }, () => oracleLevelOrder(randomNested(random)))]
  const script = `${python}
import json, sys

def from_level_order(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue = [root]
    index = 1
    for node in queue:
        for side in ('left', 'right'):
            if index >= len(values):
                break
            slot = values[index]
            index += 1
            if slot is not None:
                child = TreeNode(slot)
                setattr(node, side, child)
                queue.append(child)
    return root

def to_level_order(root):
    if root is None:
        return []
    out = [root.val]
    queue = [root]
    for node in queue:
        for child in (node.left, node.right):
            if child is None:
                out.append(None)
            else:
                out.append(child.val)
                queue.append(child)
    while out and out[-1] is None:
        out.pop()
    return out

results = []
for values in json.loads(sys.argv[1]):
    text = serialize(from_level_order(values))
    results.append({"serialized": text, "rebuilt": to_level_order(deserialize(text))})
print(json.dumps(results))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((values, index) => {
    const tree = parseInput(JSON.stringify(values))
    assert.deepEqual(results[index].rebuilt, tree, `input=${JSON.stringify(values)}`)
    assert.equal(results[index].serialized, buildTrace(tree).result.serialized, `input=${JSON.stringify(values)}`)
  })
})
