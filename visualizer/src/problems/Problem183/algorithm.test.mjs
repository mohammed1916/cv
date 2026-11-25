import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authored from '../../config/examples/customers-never-order.js'

// Independent oracle: a set difference over customer ids (the solver walks rows one by one).
function oracle({ customers, orders }) {
  const ordered = new Set(orders.map(o => o.customerId))
  return customers.filter(c => !ordered.has(c.id)).map(c => c.name)
}

// Deterministic pseudo-random tables so the check is repeatable.
function tables(seed, count) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648
  const out = []
  for (let t = 0; t < count; t++) {
    const customerCount = Math.floor(next() * 6)
    const customers = Array.from({ length: customerCount }, (_, i) => ({ id: 100 + i, name: `C${i}` }))
    const orders = []
    const orderCount = Math.floor(next() * 8)
    for (let k = 0; k < orderCount; k++) {
      orders.push({ id: 500 + k, customerId: 100 + Math.floor(next() * (customerCount + 1)) })
    }
    out.push({ customers, orders })
  }
  return out
}

const ALL_INPUTS = [
  ...authored.map(ex => ({ customers: ex.customers, orders: ex.orders })),
  ...tables(7, 60),
]

test('solver result matches the set-difference oracle on presets and generated tables', () => {
  for (const input of ALL_INPUTS) {
    const parsed = parseInput(JSON.stringify(input))
    assert.deepEqual(buildTrace(parsed).result, oracle(input), JSON.stringify(input))
  }
})

test('rejects malformed JSON, missing arrays and duplicate ids', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('{"customers":[]}'), /orders/)
  assert.throws(() => parseInput('{"customers":[{"id":1,"name":"a"},{"id":1,"name":"b"}],"orders":[]}'), /more than once/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of ALL_INPUTS.slice(0, 12)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).kept, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(ALL_INPUTS[0]))).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', (t) => {
  const script = `${python}\nimport json,sys\nd=json.loads(sys.argv[1])\nprint(json.dumps(customers_who_never_order(d['customers'], d['orders'])))`
  for (const input of ALL_INPUTS.slice(0, 25)) {
    let out
    try {
      out = execFileSync('python3', ['-c', script, JSON.stringify(input)], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') { t.skip('python3 not installed'); return }
      throw error
    }
    assert.deepEqual(JSON.parse(out), oracle(input), JSON.stringify(input))
  }
})

test('the SQL in the code panel returns the same names as the oracle when run by sqlite3', (t) => {
  // sqlite3 is a standard Python module; this checks the SQL text, not just the trace.
  const sqlScript = `import sqlite3,json,sys
d=json.loads(sys.argv[1])
con=sqlite3.connect(':memory:')
con.execute('CREATE TABLE Customers (id INTEGER, name TEXT)')
con.execute('CREATE TABLE Orders (id INTEGER, customerId INTEGER)')
con.executemany('INSERT INTO Customers VALUES (?,?)',[(c['id'],c['name']) for c in d['customers']])
con.executemany('INSERT INTO Orders VALUES (?,?)',[(o['id'],o['customerId']) for o in d['orders']])
print(json.dumps([r[0] for r in con.execute(sys.argv[2]).fetchall()]))`
  for (const input of ALL_INPUTS.slice(0, 25)) {
    let out
    try {
      out = execFileSync('python3', ['-c', sqlScript, JSON.stringify(input), code.join('\n')], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') { t.skip('python3 not installed'); return }
      throw error
    }
    assert.deepEqual([...JSON.parse(out)].sort(), [...oracle(input)].sort(), JSON.stringify(input))
  }
})
