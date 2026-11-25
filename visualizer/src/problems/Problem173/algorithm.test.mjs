import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: an in-order walk over the array indices (2i+1 left, 2i+2 right), not the stack.
function oracle(levels) {
  const out = []
  const walk = index => {
    if (index >= levels.length || levels[index] == null) return
    walk(2 * index + 1)
    out.push(levels[index])
    walk(2 * index + 2)
  }
  walk(0)
  return out
}

const cases = [
  [17],
  [2, 1, 3],
  [5, 3, 8, null, 4, 7, 9],
  [3, 2, null, 1],
  [1, null, 2, null, null, null, 3],
  [0, null, 4],
  [18, 7, 29, 3, 12, 24, 35, null, 5, 10, 15, 21, null, 32, 41],
]

test('the in-order sequence from the iterator matches the index-based oracle', () => {
  for (const levels of cases) {
    const run = buildTrace(parseInput(JSON.stringify(levels)))
    assert.deepEqual(run.result, oracle(levels), JSON.stringify(levels))
    assert.deepEqual(run.result, [...run.result].sort((a, b) => a - b))
  }
})

test('the stack never holds more than the tree height and every frame is a complete snapshot', () => {
  const run = buildTrace(parseInput(JSON.stringify(cases[6])))
  let previousVisited = 0
  for (const frame of run.frames) {
    assert.ok(frame.stack.length <= 4, 'stack height bounded by tree height')
    assert.ok(frame.visited.length >= previousVisited, 'visited only grows')
    previousVisited = frame.visited.length
  }
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).visited, run.result)
})

test('a complete run returns each value once and the final stack is empty', () => {
  const run = buildTrace(parseInput('[18,7,29,3,12,24,35,null,5,10,15,21,null,32,41]'))
  assert.equal(new Set(run.result).size, run.result.length)
  assert.equal(run.frames.at(-1).stack.length, 0)
})

test('rejects malformed input, invalid BST order and values outside the official range', () => {
  assert.throws(() => parseInput('{"a":1}'), /level-order array/)
  assert.throws(() => parseInput('[]'), /root value/)
  assert.throws(() => parseInput('[null, 3]'), /root value/)
  assert.throws(() => parseInput('[1,2]'), /binary search tree/)
  assert.throws(() => parseInput('[1,null,2,3]'), /parent is missing/)
  assert.throws(() => parseInput('[-1]'), /0 to 1000000/)
  assert.throws(() => parseInput('[1000001]'), /0 to 1000000/)
  assert.throws(() => parseInput('[2.5]'), /integer/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const levels of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(levels))
    assert.ok(run.frames.length > 0)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(cases[2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python iterator agrees with the oracle (skipped when python3 is unavailable)', () => {
  const script = `${python}
import json, sys
out = []
for levels in json.loads(sys.argv[1]):
    it = BSTIterator(build_tree(levels))
    seq = []
    while it.hasNext():
        seq.append(it.next())
    out.append(seq)
print(json.dumps(out))`
  let output
  try {
    output = execFileSync('python3', ['-I', '-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(output)
  cases.forEach((levels, index) => assert.deepEqual(results[index], oracle(levels), JSON.stringify(levels)))
})
