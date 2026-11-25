import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a plain set of numbers in use. Checks that get returns a free number,
// returns -1 only when every number is in use, that check matches set membership, and that
// releasing a free number changes nothing.
function validateAgainstModel(maxNumbers, operations, outputs) {
  const used = new Set()
  operations.forEach((op, index) => {
    const out = outputs[index]
    if (op.type === 'get') {
      if (used.size === maxNumbers) {
        assert.equal(out, -1, `op ${index}`)
      } else {
        assert.ok(Number.isInteger(out) && out >= 0 && out < maxNumbers && !used.has(out), `op ${index} returned ${out}`)
        used.add(out)
      }
    } else if (op.type === 'check') {
      assert.equal(out, !used.has(op.number), `op ${index}`)
    } else {
      used.delete(op.number)
    }
  })
}

const PRESETS = [
  { input: { maxNumbers: 3, operations: [{ type: 'get' }, { type: 'get' }, { type: 'get' }, { type: 'get' }, { type: 'release', number: 1 }, { type: 'check', number: 1 }, { type: 'get' }, { type: 'check', number: 1 }] },
    expected: [0, 1, 2, -1, null, true, 1, false] },
  { input: { maxNumbers: 2, operations: [{ type: 'get' }, { type: 'release', number: 0 }, { type: 'release', number: 0 }, { type: 'get' }, { type: 'get' }] },
    expected: [0, null, null, 0, 1] },
  { input: { maxNumbers: 1, operations: [{ type: 'get' }, { type: 'check', number: 0 }, { type: 'get' }] },
    expected: [0, false, -1] },
]

test('presets produce the hand-checked outputs', () => {
  for (const { input, expected } of PRESETS) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(input))).result, expected)
  }
})

test('generated operation sequences keep the free-set invariants', () => {
  let state = 379
  const random = n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % n }
  for (let round = 0; round < 200; round++) {
    const maxNumbers = 1 + random(6)
    const operations = Array.from({ length: 1 + random(20) }, () => {
      const kind = random(3)
      if (kind === 0) return { type: 'get' }
      const number = random(maxNumbers)
      return kind === 1 ? { type: 'check', number } : { type: 'release', number }
    })
    const outputs = buildTrace(parseInput(JSON.stringify({ maxNumbers, operations }))).result
    validateAgainstModel(maxNumbers, operations, outputs)
  }
})

test('released numbers are reused before fresh numbers, most recent first', () => {
  const run = buildTrace({ maxNumbers: 4, operations: [{ type: 'get' }, { type: 'get' }, { type: 'get' }, { type: 'release', number: 0 }, { type: 'release', number: 2 }, { type: 'get' }, { type: 'get' }, { type: 'get' }] })
  assert.deepEqual(run.result.slice(5), [2, 0, 3])
})

test('rejects bad types, out-of-range numbers and visual-limit overruns', () => {
  assert.throws(() => parseInput('{"maxNumbers":0,"operations":[]}'), /maxNumbers/)
  assert.throws(() => parseInput('{"maxNumbers":2,"operations":[{"type":"check","number":2}]}'), /0 to 1/)
  assert.throws(() => parseInput('{"maxNumbers":2,"operations":[{"type":"push"}]}'), /get, check or release/)
  assert.throws(() => parseInput('{"maxNumbers":101,"operations":[]}'), /Visual limit/)
})

test('frames use known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { input } of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('Python class agrees with the preset outputs', () => {
  const cases = PRESETS.map(p => p.input)
  const script = `${python}
import json, sys
out = []
for case in json.loads(sys.argv[1]):
    d = PhoneDirectory(case['maxNumbers'])
    row = []
    for op in case['operations']:
        if op['type'] == 'get': row.append(d.get())
        elif op['type'] == 'check': row.append(d.check(op['number']))
        else:
            d.release(op['number'])
            row.append(None)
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
  PRESETS.forEach((p, index) => assert.deepEqual(results[index], p.expected))
})
