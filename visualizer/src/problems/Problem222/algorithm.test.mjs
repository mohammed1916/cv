import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: walk the heap-ordered tree of n nodes and count the positions that exist.
function oracle(n) {
  let count = 0
  const stack = n >= 1 ? [1] : []
  while (stack.length) {
    const id = stack.pop()
    if (id > n) continue
    count += 1
    stack.push(2 * id, 2 * id + 1)
  }
  return count
}

const SIZES = [0, 1, 2, 3, 4, 6, 7, 8, 15, 16, 26, 31, 32, 33, 100, 1000, 4095, 4096, 5000]

test('solver trace result equals the node count for many sizes', () => {
  for (const n of SIZES) {
    assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('exhaustive sizes 0..200 match the oracle', () => {
  for (let n = 0; n <= 200; n++) assert.equal(buildTrace(n).result, n, `n=${n}`)
})

test('rejects malformed input and values above the bound', () => {
  assert.throws(() => parseInput('-1'), /non-negative/)
  assert.throws(() => parseInput('2.5'), /non-negative/)
  assert.throws(() => parseInput('50001'), /at most 50000/)
  assert.equal(parseInput(' 26 '), 26)
})

test('frames name known phases and existing pseudocode lines, with complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 1, 26, 31, 100]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, n)
    // Visited positions only grow and never reference later state.
    let last = 0
    for (const frame of run.frames) {
      assert.ok(frame.visited.length >= last)
      last = frame.visited.length
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(26).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on heap-shaped trees', () => {
  const script = `${python}
import json,sys
def build(n):
    nodes = [None] + [TreeNode() for _ in range(n)]
    for i in range(1, n + 1):
        if 2 * i <= n: nodes[i].left = nodes[2 * i]
        if 2 * i + 1 <= n: nodes[i].right = nodes[2 * i + 1]
    return nodes[1] if n >= 1 else None
sizes = json.loads(sys.argv[1])
print(json.dumps([count_nodes(build(n)) for n in sizes]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(SIZES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  SIZES.forEach((n, index) => assert.equal(results[index], oracle(n), `n=${n}`))
})
