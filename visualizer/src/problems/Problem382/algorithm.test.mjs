import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, sampleWithDraws, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every draw sequence exactly. Node i (1-based) needs draw 1 at step i,
// and draws of 2..step at later steps. Each index must be kept by exactly (n - 1)! sequences out of n!.
function enumerateDrawSequences(n) {
  const kept = Array(n).fill(0)
  const walk = (step, currentIndex) => {
    if (step > n) { kept[currentIndex] += 1; return }
    for (let roll = 1; roll <= step; roll++) {
      walk(step + 1, roll === 1 ? step - 1 : currentIndex)
    }
  }
  walk(1, -1)
  return kept
}

test('exact enumeration over all draw sequences keeps every node equally often', () => {
  for (let n = 1; n <= 5; n++) {
    const kept = enumerateDrawSequences(n)
    const factorial = Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a * b, 1)
    const perNode = factorial / n
    assert.deepEqual(kept, Array(n).fill(perNode), `n=${n}`)
  }
})

test('the scripted-draw trace keeps the node chosen by a known draw sequence', () => {
  // draws: step1 -> 1 (keep 0), step2 -> 2 (no), step3 -> 1 (keep index 2)
  const script = [1, 2, 1]
  const run = sampleWithDraws([10, 20, 30], count => script[count - 1])
  assert.equal(run.result, 30)
  assert.equal(run.resultIndex, 2)
  assert.equal(run.frames.at(-1).phase, 'done')
})

test('every seeded trace returns a value that exists in the list', () => {
  const values = [12, 5, 19, 5, 3, 14, 8, 21, 6]
  for (let seed = 1; seed <= 200; seed++) {
    const run = buildTrace({ values }, seed)
    assert.ok(values.includes(run.result), `seed ${seed}`)
    assert.equal(values[run.resultIndex], run.result)
  }
})

test('rejects empty lists, out-of-range values and visual-limit overruns', () => {
  assert.throws(() => parseInput('{"values":[]}'), /1 to 10000/)
  assert.throws(() => parseInput('{"values":[10001]}'), /-10000 to 10000/)
  assert.throws(() => parseInput(JSON.stringify({ values: Array.from({ length: 101 }, (_, i) => i) })), /Visual limit/)
})

test('frames use known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"values":[12,5,19,5,3,14,8,21,6]}')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).result, run.result)
})

test('Python solution agrees with the exact enumeration for every draw sequence', () => {
  // Stub the random module: randint(1, count) pops the next scripted draw.
  const n = 4
  const sequences = []
  const build = (step, acc) => {
    if (step > n) { sequences.push(acc); return }
    for (let roll = 1; roll <= step; roll++) build(step + 1, [...acc, roll])
  }
  build(1, [])
  const script = `import sys, json
class _Stub:
    def __init__(self, draws): self.draws = list(draws)
    def randint(self, low, high):
        value = self.draws.pop(0)
        assert low == 1 and 1 <= value <= high
        return value
${python}
class _Node:
    pass
import json as _json
cases = _json.loads(sys.argv[1])
values = [7, 8, 9, 10]
out = []
for draws in cases:
    random = _Stub(draws)
    head = None
    for v in reversed(values):
        node = ListNode(v)
        node.next = head
        head = node
    out.append(Solution(head).getRandom())
print(_json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(sequences)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const picks = JSON.parse(out)
  const values = [7, 8, 9, 10]
  const counts = Array(n).fill(0)
  picks.forEach(value => counts[values.indexOf(value)] += 1)
  assert.deepEqual(counts, enumerateDrawSequences(n))
})
