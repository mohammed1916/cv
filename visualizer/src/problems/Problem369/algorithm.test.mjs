import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: read the digits as a BigInt, add one, and write the digits back.
function oracle(digits) {
  return (BigInt(digits.join('')) + 1n).toString().split('').map(Number)
}

function sampleDigitLists() {
  let seed = 2024
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const lists = [[0], [9], [9, 9], [1, 9, 9], [1, 0, 9], [9, 0, 9]]
  for (let k = 0; k < 300; k++) {
    const length = 1 + Math.floor(next() * 12)
    const digits = Array.from({ length }, () => (next() < 0.4 ? 9 : Math.floor(next() * 10)))
    if (digits.length > 1 && digits[0] === 0) digits[0] = 1
    lists.push(digits)
  }
  return lists
}

test('every sampled digit list matches the BigInt oracle', () => {
  for (const digits of sampleDigitLists()) {
    const run = buildTrace(parseInput(JSON.stringify(digits)))
    assert.deepEqual(run.result, oracle(digits), `digits=${JSON.stringify(digits)}`)
  }
})

test('authored presets match the oracle, including the all-nines and zero cases', () => {
  const presets = [[4, 8, 2, 9, 9, 9, 9], [9, 9, 9, 9, 9], [3, 0, 5, 7, 2], [0], [9, 9, 4, 2]]
  for (const digits of presets) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(digits))).result, oracle(digits))
  }
})

test('rejects non-digit values, empty lists and malformed text', () => {
  assert.throws(() => parseInput('[10]'), /0 to 9/)
  assert.throws(() => parseInput('[-1]'), /0 to 9/)
  assert.throws(() => parseInput('[1.5]'), /0 to 9/)
  assert.throws(() => parseInput('[]'), /at least one digit/)
  assert.throws(() => parseInput('[0,1]'), /Leading zeros/)
  assert.throws(() => parseInput('{"a":1}'), /must be an array/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and the last frame has the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const digits of [[0], [9, 9], [1, 9, 9], [4, 8, 2, 9, 9, 9, 9]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(digits))
    assert.deepEqual(run.frames.at(-1).result, oracle(digits))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([9, 2, 9]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [[0], [9], [9, 9], [1, 9, 9], [4, 8, 2, 9, 9, 9, 9], [3, 0, 5, 7, 2], [9, 9, 4, 2]]
  const script = `${python}
import json,sys
def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out
def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head
print(json.dumps([to_list(plusOne(build(x))) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((digits, index) => assert.deepEqual(results[index], oracle(digits), `digits=${JSON.stringify(digits)}`))
})
