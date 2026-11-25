import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a JavaScript Set. Insert and delete booleans must match set semantics,
// getRandom must return a member of the set, and the final array must hold exactly the set's members.
function validateAgainstSet(operations, run) {
  const members = new Set()
  let resultIndex = 0
  operations.forEach((op, index) => {
    const out = run.result[index]
    if (op.type === 'insert') {
      assert.equal(out, !members.has(op.val), `op ${index}`)
      members.add(op.val)
    } else if (op.type === 'delete') {
      assert.equal(out, members.has(op.val), `op ${index}`)
      members.delete(op.val)
    } else {
      assert.ok(members.has(out), `getRandom op ${index} returned ${out}`)
    }
    resultIndex++
  })
  assert.equal(resultIndex, operations.length)
  const lastArray = run.frames.at(-1).array
  assert.deepEqual([...lastArray].sort((a, b) => a - b), [...members].sort((a, b) => a - b))
}

const PRESETS = [
  { operations: [{ type: 'insert', val: 7 }, { type: 'insert', val: 12 }, { type: 'insert', val: 7 }, { type: 'insert', val: 19 }, { type: 'delete', val: 12 }, { type: 'delete', val: 99 }, { type: 'getRandom' }] },
  { operations: [{ type: 'insert', val: 8 }, { type: 'delete', val: 8 }, { type: 'insert', val: 17 }, { type: 'getRandom' }] },
  { operations: [{ type: 'insert', val: 23 }, { type: 'getRandom' }] },
]

test('presets agree with set semantics and the final array holds the set members', () => {
  for (const preset of PRESETS) {
    validateAgainstSet(preset.operations, buildTrace(parseInput(JSON.stringify(preset))))
  }
})

test('exact boolean results on the first preset', () => {
  const run = buildTrace(parseInput(JSON.stringify(PRESETS[0])))
  assert.deepEqual(run.result.slice(0, 6), [true, true, false, true, true, false])
  assert.ok([7, 19].includes(run.result[6]))
})

test('generated sequences keep set semantics across many seeds', () => {
  let state = 2024
  const random = n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % n }
  for (let round = 0; round < 150; round++) {
    const operations = []
    const members = new Set()
    for (let step = 0; step < 15; step++) {
      const kind = random(3)
      if (kind === 0 || (members.size === 0 && kind === 2)) {
        const val = random(6) - 2
        operations.push({ type: 'insert', val })
        members.add(val)
      } else if (kind === 1) {
        const val = random(6) - 2
        operations.push({ type: 'delete', val })
        members.delete(val)
      } else {
        operations.push({ type: 'getRandom' })
      }
    }
    validateAgainstSet(operations, buildTrace(parseInput(JSON.stringify({ operations }))))
  }
})

test('getRandom is uniform over the array across seeds', () => {
  const operations = [{ type: 'insert', val: 1 }, { type: 'insert', val: 2 }, { type: 'insert', val: 3 }, { type: 'getRandom' }]
  const counts = { 1: 0, 2: 0, 3: 0 }
  for (let seed = 1; seed <= 3000; seed++) {
    counts[buildTrace({ operations }, seed).result[3]]++
  }
  for (const value of [1, 2, 3]) assert.ok(counts[value] > 800 && counts[value] < 1200, `value ${value}: ${counts[value]}`)
})

test('rejects bad types, empty getRandom and visual-limit overruns', () => {
  assert.throws(() => parseInput('{"operations":[{"type":"getRandom"}]}'), /at least one element/)
  assert.throws(() => parseInput('{"operations":[{"type":"insert","val":1},{"type":"delete","val":1},{"type":"getRandom"}]}'), /at least one element/)
  assert.throws(() => parseInput('{"operations":[{"type":"push","val":1}]}'), /insert, delete or getRandom/)
  assert.throws(() => parseInput('{"operations":[{"type":"insert","val":2147483648}]}'), /32-bit/)
  assert.throws(() => parseInput(JSON.stringify({ operations: Array.from({ length: 201 }, () => ({ type: 'insert', val: 1 })) })), /Visual limit/)
})

test('frames use known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset))))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('Python class agrees on insert, delete and membership of getRandom', () => {
  const cases = PRESETS.map(p => p.operations)
  const script = `${python}
import json, sys
out = []
for ops in json.loads(sys.argv[1]):
    s = RandomizedSet()
    row = []
    for op in ops:
        if op['type'] == 'insert': row.append(s.insert(op['val']))
        elif op['type'] == 'delete': row.append(s.delete(op['val']))
        else: row.append(s.getRandom())
    out.append(row)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  assert.deepEqual(results[0].slice(0, 6), [true, true, false, true, true, false])
  assert.ok([7, 19].includes(results[0][6]))
  assert.equal(results[1][3], 17)
  assert.equal(results[2][1], 23)
})
