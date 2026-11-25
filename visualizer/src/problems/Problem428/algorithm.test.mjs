import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: encode with an explicit stack (not recursion) in preorder.
function oracleEncode(root) {
  if (root === null) return ''
  const tokens = []
  const stack = [root]
  while (stack.length) {
    const node = stack.pop()
    tokens.push(String(node.val), String(node.children.length))
    for (let i = node.children.length - 1; i >= 0; i--) stack.push(node.children[i])
  }
  return tokens.join(',')
}

const cases = [
  null,
  { val: 17, children: [] },
  { val: 3, children: [{ val: 5, children: [] }, { val: 7, children: [] }, { val: 9, children: [] }, { val: 11, children: [] }] },
  { val: 10, children: [
    { val: 20, children: [{ val: 50, children: [] }, { val: 60, children: [{ val: 90, children: [] }] }] },
    { val: 30, children: [] },
    { val: 40, children: [{ val: 70, children: [] }, { val: 80, children: [] }] },
  ] },
  // Repeated values and a chain of single children must still round-trip.
  { val: 1, children: [{ val: 1, children: [{ val: 1, children: [] }] }, { val: 1, children: [] }] },
  { val: 0, children: [{ val: 0, children: [] }, { val: 0, children: [{ val: 0, children: [] }] }] },
]

test('preorder encoding matches the stack oracle and the trace decodes to the same tree', () => {
  for (const tree of cases) {
    const run = buildTrace(parseInput(JSON.stringify(tree)))
    assert.equal(run.result.encoded, oracleEncode(tree), JSON.stringify(tree))
    assert.deepEqual(run.result.rebuilt, tree, JSON.stringify(tree))
  }
})

test('empty tree encodes as an empty string and rebuilds as null', () => {
  const run = buildTrace(parseInput('null'))
  assert.equal(run.result.encoded, '')
  assert.equal(run.result.rebuilt, null)
})

test('parser rejects non-integer values and oversized trees', () => {
  assert.throws(() => parseInput('{"val":"a"}'), /integer val/)
  assert.throws(() => parseInput('{"val":1,"children":{}}'), /children must be an array/)
  assert.throws(() => parseInput('[1]'), /integer val/)
  const big = { val: 0, children: Array.from({ length: 15 }, (_, i) => ({ val: i })) }
  assert.throws(() => parseInput(JSON.stringify(big)), /at most 15/)
})

test('frames use known phases and existing lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const tree of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(tree))))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(cases[3]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python codec agrees with the oracle and round-trips', () => {
  const script = `${python}
import json, sys
def build(d):
    if d is None:
        return None
    return Node(d['val'], [build(c) for c in d['children']])
def dump(n):
    if n is None:
        return None
    return {'val': n.val, 'children': [dump(c) for c in n.children]}
cases = json.loads(sys.argv[1])
out = []
for c in cases:
    codec = Codec()
    s = codec.serialize(build(c))
    out.append({'encoded': s, 'rebuilt': dump(codec.deserialize(s))})
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases.map(tree => tree === null ? null : normalize(tree)))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable here
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((tree, i) => {
    assert.equal(results[i].encoded, oracleEncode(tree))
    assert.deepEqual(results[i].rebuilt, tree === null ? null : normalize(tree))
  })
})

function normalize(node) {
  return { val: node.val, children: (node.children ?? []).map(normalize) }
}
