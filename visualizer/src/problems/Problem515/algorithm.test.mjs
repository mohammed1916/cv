import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: depth-first walk that records the maximum at each depth.
function oracle(arr) {
  const best = []
  const walk = (index, depth) => {
    if (index >= arr.length || arr[index] === null) return
    best[depth] = best[depth] === undefined ? arr[index] : Math.max(best[depth], arr[index])
    walk(2 * index + 1, depth + 1)
    walk(2 * index + 2, depth + 1)
  }
  if (arr.length > 0) walk(0, 0)
  return best
}

// Deterministic pseudo-random heap arrays (fixed seed, so failures are reproducible).
function seededArrays(count, maxLength) {
  let seed = 515
  const next = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed / 2147483648
  }
  const arrays = []
  for (let c = 0; c < count; c++) {
    const length = 1 + Math.floor(next() * maxLength)
    const arr = []
    for (let i = 0; i < length; i++) {
      arr.push(i === 0 || next() > 0.3 ? Math.floor(next() * 200) - 100 : null)
    }
    arrays.push(arr)
  }
  return arrays
}

test('hand-checked small trees match the oracle', () => {
  const cases = [
    ['[]', []],
    ['[23]', [23]],
    ['[1,3,2,5,3,null,9]', [1, 3, 9]],
    ['[18,7,29,3,12,24,35,null,5,10,15,21,null,32,41]', [18, 29, 35, 41]],
    // The 4 sits under a null parent (index 2), so it is unreachable and not counted.
    ['[19,14,null,9,null,4]', [19, 14, 9]],
  ]
  for (const [text, expected] of cases) {
    const run = buildTrace(parseInput(text))
    assert.deepEqual(run.result, expected, text)
    assert.deepEqual(run.result, oracle(JSON.parse(text)), text)
  }
})

test('generated heap arrays match the depth-first oracle', () => {
  for (const arr of seededArrays(200, 31)) {
    const run = buildTrace(parseInput(JSON.stringify(arr)))
    assert.deepEqual(run.result, oracle(arr), JSON.stringify(arr))
  }
})

test('parser rejects malformed input, a null root and entries beyond the visual limit', () => {
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[null,1]'), /root/)
  assert.throws(() => parseInput('[1.5]'), /32-bit/)
  assert.throws(() => parseInput(JSON.stringify(new Array(32).fill(1))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and snapshots stay independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[]', '[23]', '[1,3,2,5,3,null,9]', '[18,7,29,null,12,24,null,10,null,null,26]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.maxValues, run.result)
    run.frames.forEach((frame, index) => {
      assert.ok(frame.maxValues.length <= run.result.length, `frame ${index} of ${text}`)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[1,3,2,5,3,null,9]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and generated trees', () => {
  const inputs = [[], [23], [1, 3, 2, 5, 3, null, 9], ...seededArrays(40, 31)]
  // Build the tree from the heap array in the same way the trace does.
  const harness = `
import json, sys
def build(arr):
    nodes = [None if v is None else TreeNode(v) for v in arr]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        if 2 * i + 1 < len(nodes):
            node.left = nodes[2 * i + 1]
        if 2 * i + 2 < len(nodes):
            node.right = nodes[2 * i + 2]
    return nodes[0] if nodes else None
cases = json.loads(sys.argv[1])
print(json.dumps([largest_values(build(arr)) for arr in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', `${python}\n${harness}`, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((arr, index) => {
    assert.deepEqual(results[index], oracle(arr), JSON.stringify(arr))
  })
})
