import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a join of matching pairs, plus one null row for each person with no matching
// pair. Built from a set of matched ids rather than the per-person loop used by the solver.
function oracle({ person, address }) {
  const rows = []
  for (const p of person) {
    for (const a of address) {
      if (a.personId === p.personId) rows.push([p.firstName, p.lastName, a.city, a.state])
    }
  }
  const matched = new Set(address.map(a => a.personId))
  for (const p of person) {
    if (!matched.has(p.personId)) rows.push([p.firstName, p.lastName, null, null])
  }
  return rows
}

const sortRows = rows => [...rows].sort((x, y) => JSON.stringify(x).localeCompare(JSON.stringify(y)))

const presets = [
  {
    person: [
      { personId: 11, firstName: 'Mira', lastName: 'Vale' },
      { personId: 12, firstName: 'Oren', lastName: 'Pine' },
      { personId: 13, firstName: 'Tara', lastName: 'Reed' },
      { personId: 14, firstName: 'Ivo', lastName: 'Lake' },
    ],
    address: [
      { addressId: 21, personId: 11, city: 'York', state: 'North' },
      { addressId: 22, personId: 11, city: 'Bath', state: 'West' },
      { addressId: 23, personId: 13, city: 'Leeds', state: 'North' },
    ],
  },
  { person: [{ personId: 31, firstName: 'Nila', lastName: 'Stone' }], address: [] },
  { person: [], address: [] },
  { person: [{ personId: 1, firstName: 'A', lastName: 'B' }], address: [{ addressId: 9, personId: 2, city: 'X', state: 'Y' }] },
]

test('the solver output equals the oracle as a multiset of rows, on presets and an address-only orphan case', () => {
  for (const tables of presets) {
    const run = buildTrace(parseInput(JSON.stringify(tables)))
    assert.deepEqual(sortRows(run.result), sortRows(oracle(tables)), JSON.stringify(tables))
  }
})

test('every person appears at least once and the null row is used only without an address', () => {
  const run = buildTrace(parseInput(JSON.stringify(presets[0])))
  const names = run.result.map(row => row[0])
  for (const p of presets[0].person) assert.ok(names.includes(p.firstName), p.firstName)
  const nullRows = run.result.filter(row => row[2] === null)
  assert.deepEqual(nullRows, [['Oren', 'Pine', null, null], ['Ivo', 'Lake', null, null]])
})

test('frames are complete snapshots: emitted rows only grow and the last frame equals the result', () => {
  const run = buildTrace(parseInput(JSON.stringify(presets[0])))
  let previous = 0
  for (const frame of run.frames) {
    assert.ok(frame.emitted.length >= previous)
    previous = frame.emitted.length
  }
  assert.deepEqual(run.frames.at(-1).emitted, run.result)
})

test('input validation rejects duplicate keys, missing tables and wrong types', () => {
  assert.throws(() => parseInput('[]'), /person and address arrays/)
  assert.throws(() => parseInput('{"person":[]}'), /person and address arrays/)
  assert.throws(() => parseInput('{"person":[{"personId":1,"firstName":"a","lastName":"b"},{"personId":1,"firstName":"c","lastName":"d"}],"address":[]}'), /appears twice/)
  assert.throws(() => parseInput('{"person":[{"personId":"1","firstName":"a","lastName":"b"}],"address":[]}'), /integer personId/)
  assert.throws(() => parseInput('{"person":[],"address":[{"addressId":1,"personId":1,"city":3,"state":"x"}]}'), /city and state/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const tables of presets) assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(tables))))
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle and with sqlite3 running the same LEFT JOIN (skipped without python3)', () => {
  const script = `${python}
import json, sqlite3, sys
out = []
for tables in json.loads(sys.argv[1]):
    person, address = tables['person'], tables['address']
    rows = combine_two_tables(person, address)
    con = sqlite3.connect(':memory:')
    con.execute('CREATE TABLE Person (personId INT, firstName TEXT, lastName TEXT)')
    con.execute('CREATE TABLE Address (addressId INT, personId INT, city TEXT, state TEXT)')
    con.executemany('INSERT INTO Person VALUES (?,?,?)', [(p['personId'], p['firstName'], p['lastName']) for p in person])
    con.executemany('INSERT INTO Address VALUES (?,?,?,?)', [(a['addressId'], a['personId'], a['city'], a['state']) for a in address])
    sql = con.execute('SELECT p.firstName, p.lastName, a.city, a.state FROM Person AS p LEFT JOIN Address AS a ON p.personId = a.personId').fetchall()
    out.append({'python': [list(r) for r in rows], 'sql': [list(r) for r in sql]})
print(json.dumps(out))`
  let output
  try {
    output = execFileSync('python3', ['-I', '-c', script, JSON.stringify(presets)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(output)
  presets.forEach((tables, index) => {
    const expected = sortRows(oracle(tables))
    assert.deepEqual(sortRows(results[index].python), expected, `python ${JSON.stringify(tables)}`)
    assert.deepEqual(sortRows(results[index].sql), expected, `sqlite ${JSON.stringify(tables)}`)
  })
})
