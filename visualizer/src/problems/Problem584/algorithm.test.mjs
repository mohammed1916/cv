import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: set difference on ids. Rows referred by the target are removed;
// every other row (including NULL referees) is kept, in table order.
function oracle({ refereeId, customers }) {
  const referred = new Set(customers.filter(c => c.referee_id === refereeId).map(c => c.id))
  return customers.filter(c => !referred.has(c.id)).map(c => c.name)
}

const cases = [
  { refereeId: 7, customers: [{ id: 11, name: 'Mira', referee_id: null }, { id: 12, name: 'Oren', referee_id: 7 }, { id: 13, name: 'Tara', referee_id: 3 }, { id: 14, name: 'Ivo', referee_id: 7 }, { id: 15, name: 'Nila', referee_id: 11 }] },
  { refereeId: 7, customers: [] },
  { refereeId: 2, customers: [{ id: 1, name: 'A', referee_id: null }, { id: 2, name: 'B', referee_id: null }] },
  { refereeId: 5, customers: [{ id: 1, name: 'A', referee_id: 5 }] },
  { refereeId: 0, customers: [{ id: 9, name: 'Z', referee_id: 0 }, { id: 8, name: 'Y', referee_id: null }, { id: 7, name: 'X', referee_id: -1 }] },
]

test('matches the set-difference oracle on representative tables', () => {
  for (const c of cases) {
    const input = parseInput(JSON.stringify(c))
    assert.deepEqual(buildTrace(input).result, oracle(input), JSON.stringify(c))
  }
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const c of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(c))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(cases[0]))).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects malformed input with a clear error', () => {
  assert.throws(() => parseInput('not json'), /must be JSON/)
  assert.throws(() => parseInput('{"refereeId":"2","customers":[]}'), /refereeId must be an integer/)
  assert.throws(() => parseInput('{"refereeId":2,"customers":{}}'), /customers must be an array/)
  assert.throws(() => parseInput('{"refereeId":2,"customers":[{"id":1,"name":"A","referee_id":null},{"id":1,"name":"B","referee_id":null}]}'), /repeated/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_customers_not_referred_by(c['customers'], c['refereeId']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.deepEqual(results[i], oracle(c), JSON.stringify(c)))
})
