import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, generateSteps, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a plain count map. Getter answers are checked for validity,
// because any key with the extreme count is a correct answer.
function checkAnswers(operations, results) {
  const counts = new Map()
  let getter = 0
  for (const operation of operations) {
    const [type, key] = operation
    if (type === 'inc') counts.set(key, (counts.get(key) ?? 0) + 1)
    else if (type === 'dec') {
      const next = counts.get(key) - 1
      if (next) counts.set(key, next)
      else counts.delete(key)
    } else {
      const answer = results[getter++]
      const values = [...counts.values()]
      if (values.length === 0) {
        assert.equal(answer, '', `getter ${getter - 1} on empty map`)
        continue
      }
      const extreme = type === 'getMinKey' ? Math.min(...values) : Math.max(...values)
      assert.ok(counts.has(answer), `${type} returned absent key "${answer}"`)
      assert.equal(counts.get(answer), extreme, `${type} returned a key with the wrong count`)
    }
  }
  assert.equal(getter, results.length)
}

// Seeded generator so the random cases are reproducible.
function makeRandomOperations(seed, length) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const keys = ['a', 'bb', 'cab', 'dog', 'eel', 'fig']
  const counts = new Map()
  const operations = []
  while (operations.length < length) {
    const roll = next()
    const present = [...counts.entries()].filter(([, count]) => count > 0).map(([key]) => key)
    if (roll < 0.45) {
      const key = keys[Math.floor(next() * keys.length)]
      counts.set(key, (counts.get(key) ?? 0) + 1)
      operations.push(['inc', key])
    } else if (roll < 0.75 && present.length) {
      const key = present[Math.floor(next() * present.length)]
      counts.set(key, counts.get(key) - 1)
      operations.push(['dec', key])
    } else {
      operations.push([next() < 0.5 ? 'getMinKey' : 'getMaxKey'])
    }
  }
  return operations
}

test('random operation sequences keep every extreme-key answer valid against the count-map oracle', () => {
  for (let seed = 1; seed <= 40; seed++) {
    const operations = makeRandomOperations(seed, 300)
    const run = buildTrace(operations)
    checkAnswers(operations, run.result)
  }
})

test('the trace has one start frame plus one snapshot per operation', () => {
  const operations = [['inc', 'a'], ['inc', 'b'], ['getMaxKey'], ['dec', 'a'], ['getMinKey']]
  const steps = generateSteps(operations)
  assert.equal(steps.length, operations.length + 1)
  // getMaxKey reads the first key of the count-1 bucket, which holds a then b.
  assert.equal(steps[3].result, 'a')
  assert.equal(steps.at(-1).result, 'b')
})

test('each frame is a complete snapshot that matches the state after its operation', () => {
  const operations = [['inc', 'a'], ['inc', 'a'], ['inc', 'b'], ['dec', 'a'], ['dec', 'a'], ['getMinKey']]
  const run = buildTrace(operations)
  // After the last dec of a, only b remains at count 1, and it is both min and max.
  const last = run.frames.at(-1)
  assert.deepEqual(last.counts, [{ key: 'b', count: 1 }])
  assert.deepEqual(last.buckets, [{ count: 1, keys: ['b'] }])
  // Frames are independent snapshots: an earlier frame keeps its own state.
  const steps = generateSteps(operations)
  assert.deepEqual(steps[0].counts, [])
  assert.deepEqual(steps[1].counts, [{ key: 'a', count: 1 }])
  assert.deepEqual(steps[2].counts, [{ key: 'a', count: 2 }])
  assert.notEqual(run.frames[0].counts, last.counts)
})

test('buckets stay in strictly ascending count order', () => {
  const operations = makeRandomOperations(7, 200)
  for (const frame of buildTrace(operations).frames) {
    frame.buckets.forEach((bucket, index) => {
      // Only the transitional frames after inserting a new bucket may show it empty.
      if (bucket.keys.length === 0) assert.ok([5, 10].includes(frame.activeLine), `empty bucket at line ${frame.activeLine}`)
      if (index > 0) assert.ok(frame.buckets[index - 1].count < bucket.count, 'counts not ascending')
    })
  }
})

test('parser rejects malformed input and the visual cap', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('[["inc","A"]]'), /lowercase/)
  assert.throws(() => parseInput('[["inc","abcdefghijk"]]'), /lowercase/)
  assert.throws(() => parseInput('[["dec","a"]]'), /needs the key/)
  assert.throws(() => parseInput('[["peek"]]'), /unknown operation/)
  assert.throws(() => parseInput('[["getMaxKey","x"]]'), /takes no arguments/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 201 }, () => ['getMaxKey']))), /visual limit/)
  assert.deepEqual(parseInput('[["inc","a"],["getMaxKey"]]'), [['inc', 'a'], ['getMaxKey']])
})

test('frames name known phases and existing pseudocode lines, and the workspace contract accepts them', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const operations = parseInput('[["inc","oak"],["inc","pine"],["inc","oak"],["getMaxKey"],["dec","oak"],["dec","oak"],["getMinKey"],["getMaxKey"]]')
  const run = assertWorkspaceRun(algorithm, buildTrace(operations))
  assert.equal(run.frames[0].phase, 'start')
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `no python map for line ${frame.activeLine}`)
})

test('Python AllOne agrees with the oracle on the same operation sequences', () => {
  const sequences = [
    [['inc', 'a'], ['inc', 'b'], ['getMaxKey'], ['getMinKey'], ['dec', 'a'], ['getMinKey'], ['getMaxKey']],
    [['inc', 'oak'], ['inc', 'pine'], ['inc', 'oak'], ['getMaxKey'], ['dec', 'oak'], ['dec', 'oak'], ['getMinKey'], ['getMaxKey']],
    makeRandomOperations(3, 150),
  ]
  const harness = `${python}
import json, sys
out = []
for ops in json.loads(sys.argv[1]):
    obj = AllOne()
    answers = []
    for op in ops:
        if op[0] == 'inc': obj.inc(op[1])
        elif op[0] == 'dec': obj.dec(op[1])
        elif op[0] == 'getMinKey': answers.append(obj.getMinKey())
        else: answers.append(obj.getMaxKey())
    out.append(answers)
print(json.dumps(out))`
  let output
  try {
    output = execFileSync('python3', ['-c', harness, JSON.stringify(sequences)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const answers = JSON.parse(output)
  sequences.forEach((operations, index) => checkAnswers(operations, answers[index]))
})
