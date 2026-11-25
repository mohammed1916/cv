import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: cut the array into blocks of k and reverse each full block.
function oracle(list, k) {
  const out = []
  for (let start = 0; start < list.length; start += k) {
    const block = list.slice(start, start + k)
    out.push(...(block.length === k ? block.reverse() : block))
  }
  return out
}

const hasPython = (() => {
  try { execFileSync('python3', ['--version'], { stdio: 'ignore' }); return true } catch { return false }
})()

test('every k for lists of one to seven distinct values matches the oracle', () => {
  for (let length = 1; length <= 7; length++) {
    const list = Array.from({ length }, (_, index) => index + 1)
    for (let k = 1; k <= length; k++) {
      assert.deepEqual(buildTrace({ list, k }).result, oracle(list, k), `length=${length} k=${k}`)
    }
  }
})

test('repeated values and a longer list match the oracle', () => {
  const list = [5, 5, 0, 1000, 5, 2, 2, 9, 7, 7, 3]
  for (const k of [2, 3, 4, 11]) assert.deepEqual(buildTrace({ list, k }).result, oracle(list, k), `k=${k}`)
})

test('rejects input outside the official ranges', () => {
  assert.throws(() => parseInput('{"list":[],"k":1}'), /between 1 and 5000/)
  assert.throws(() => parseInput('{"list":[1,2],"k":3}'), /from 1 to the list length/)
  assert.throws(() => parseInput('{"list":[1,2],"k":0}'), /from 1 to the list length/)
  assert.throws(() => parseInput('{"list":[1001],"k":1}'), /between 0 and 1000/)
  assert.throws(() => parseInput('[1,2]'), /integers|"k"/)
})

test('frames name known phases and existing lines, and every node is chained or detached', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ list: [1], k: 1 }, { list: [1, 2, 3, 4, 5], k: 2 }, { list: [1, 2, 3, 4], k: 4 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    run.frames.forEach(frame => {
      assert.equal(frame.chain.length - 1 + frame.detached.length, input.list.length)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ list: [1, 2, 3, 4], k: 2 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', { skip: !hasPython }, () => {
  const cases = [[[1], 1], [[1, 2, 3, 4, 5], 2], [[1, 2, 3, 4, 5, 6, 7], 3], [[3, 7, 11, 15, 19, 23, 27, 31, 35, 39], 3], [[4, 8], 3]]
  const script = `${python}
import json, sys
def build(vals):
    head = None
    for v in reversed(vals):
        head = ListNode(v, head)
    return head
def to_list(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out
print(json.dumps([to_list(reverse_k_group(build(l), k)) for l, k in json.loads(sys.argv[1])]))`
  const out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' }))
  cases.forEach(([list, k], index) => assert.deepEqual(out[index], oracle(list, k), `list=${list} k=${k}`))
})
