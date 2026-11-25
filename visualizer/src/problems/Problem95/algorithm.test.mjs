import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the Catalan recurrence gives the expected number of shapes.
function catalan(n) {
  const c = [1]
  for (let m = 1; m <= n; m++) {
    let total = 0
    for (let i = 0; i < m; i++) total += c[i] * c[m - 1 - i]
    c.push(total)
  }
  return c[n]
}

// Preorder text with '#' for empty subtrees; two trees are the same shape and values iff the text matches.
function serialise(node) {
  if (!node) return '#'
  return `${node.val},${serialise(node.left)},${serialise(node.right)}`
}

// Checks that a tree is a BST whose inorder walk is exactly the values from lo to hi.
function isValidBst(node, lo, hi) {
  if (!node) return true
  if (node.val < lo || node.val > hi) return false
  return isValidBst(node.left, lo, node.val - 1) && isValidBst(node.right, node.val + 1, hi)
}

test('Catalan counts and BST validity hold for every n from 1 to 8', () => {
  for (let n = 1; n <= 8; n++) {
    const run = buildTrace(parseInput(String(n)))
    assert.equal(run.result.length, catalan(n), `n=${n}`)
    const shapes = new Set(run.result.map(serialise))
    assert.equal(shapes.size, catalan(n), `distinct shapes for n=${n}`)
    for (const tree of run.result) assert.ok(isValidBst(tree, 1, n), `invalid BST for n=${n}`)
  }
})

test('rejects out-of-range and malformed n', () => {
  assert.throws(() => parseInput(''), /Enter n/)
  assert.throws(() => parseInput('3.5'), /whole number/)
  assert.throws(() => parseInput('0'), /1 to 8/)
  assert.throws(() => parseInput('9'), /1 to 8/)
})

test('frames name known phases and lines; the last frame holds every tree', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 3, 4]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.trees.length, run.result.length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(4).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on shape counts and shapes', () => {
  const ns = [1, 2, 3, 4, 5]
  const script = `${python}
import json,sys
def ser(node):
    if node is None:
        return "#"
    return f"{node.val},{ser(node.left)},{ser(node.right)}"
ns = json.loads(sys.argv[1])
out = {}
for n in ns:
    trees = Solution().generateTrees(n)
    out[n] = sorted(ser(t) for t in trees)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(ns)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of ns) {
    const expected = buildTrace(n).result.map(serialise).sort()
    assert.deepEqual(results[n], expected, `n=${n}`)
  }
})
