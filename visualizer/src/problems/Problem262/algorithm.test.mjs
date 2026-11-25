// Trips and Users is a SQL problem. These tests check the JavaScript simulation, the Python simulation and
// an executed SQL query (via Python's sqlite3 module) against one brute-force oracle.
import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const SQL = `SELECT request_at, SUM(status != 'completed'), COUNT(*)
FROM Trips
WHERE client_id NOT IN (SELECT users_id FROM Users WHERE banned = 'Yes')
  AND driver_id NOT IN (SELECT users_id FROM Users WHERE banned = 'Yes')
GROUP BY request_at
ORDER BY request_at`

// Independent oracle: filter the rows with array methods, then rate each day with an exact half-up count.
function oracle(trips, users) {
  const banned = new Set(users.filter(user => user.banned === 'Yes').map(user => user.users_id))
  const allowed = trips.filter(trip => !banned.has(trip.client_id) && !banned.has(trip.driver_id))
  const days = [...new Set(allowed.map(trip => trip.request_at))].sort()
  return days.map(day => {
    const rows = allowed.filter(trip => trip.request_at === day)
    const cancelled = rows.filter(trip => trip.status !== 'completed').length
    return { day, rate: Math.round((cancelled * 100) / rows.length) / 100 }
  })
}

const PRESET_TRIPS = [
  [
    { id: 11, client_id: 1, driver_id: 4, status: 'completed', request_at: '2013-10-01' },
    { id: 12, client_id: 2, driver_id: 4, status: 'cancelled_by_client', request_at: '2013-10-01' },
    { id: 13, client_id: 3, driver_id: 5, status: 'cancelled_by_driver', request_at: '2013-10-02' },
    { id: 14, client_id: 1, driver_id: 5, status: 'completed', request_at: '2013-10-02' },
  ],
  [],
  [{ id: 21, client_id: 1, driver_id: 2, status: 'completed', request_at: '2013-10-03' }],
]
const PRESET_USERS = [
  [{ users_id: 1, banned: 'No' }, { users_id: 2, banned: 'Yes' }, { users_id: 3, banned: 'No' }, { users_id: 4, banned: 'No' }, { users_id: 5, banned: 'No' }],
  [{ users_id: 7, banned: 'No' }],
  [{ users_id: 1, banned: 'Yes' }, { users_id: 2, banned: 'Yes' }],
]
const STATUSES = ['completed', 'cancelled_by_driver', 'cancelled_by_client']
const PRESETS = PRESET_TRIPS.map((trips, index) => [trips, PRESET_USERS[index]])

// Deterministic random cases over a few days, with some banned users, to exercise halves and empty days.
function makeCase(seed) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state
  }
  const users = Array.from({ length: 6 }, (_, index) => ({ users_id: index + 1, banned: next() % 3 === 0 ? 'Yes' : 'No' }))
  const trips = Array.from({ length: next() % 12 }, (_, index) => ({
    id: index,
    client_id: 1 + (next() % 6),
    driver_id: 1 + (next() % 6),
    status: STATUSES[next() % 3],
    request_at: `2013-10-0${1 + (next() % 3)}`,
  }))
  return [trips, users]
}

test('presets and generated cases match the brute-force oracle', () => {
  for (const [trips, users] of PRESETS) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify([trips, users]))).result, oracle(trips, users))
  }
  for (let seed = 1; seed <= 300; seed++) {
    const [trips, users] = makeCase(seed)
    assert.deepEqual(buildTrace(parseInput(JSON.stringify([trips, users]))).result, oracle(trips, users), `seed=${seed}`)
  }
})

test('rejects malformed rows', () => {
  assert.throws(() => parseInput('[{}]'), /two-item array/)
  assert.throws(() => parseInput('[[{"client_id":1,"driver_id":2,"status":"done","request_at":"2013-10-01"}],[]]'), /unknown status/)
  assert.throws(() => parseInput('[[{"client_id":1,"driver_id":2,"status":"completed","request_at":"10/01/2013"}],[]]'), /YYYY-MM-DD/)
  assert.throws(() => parseInput('[[],[{"users_id":1,"banned":"Maybe"}]]'), /Yes or No/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const parsed of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).output, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(PRESETS.flatMap(parsed => buildTrace(parsed).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python simulation and executed SQL agree with the oracle', () => {
  const cases = [...PRESETS]
  for (let seed = 1; seed <= 150; seed++) cases.push(makeCase(seed))
  // Python simulation: rates come back as integer hundredths.
  const simScript = `${python}\nimport json,sys\nprint(json.dumps([[[d, r] for d, r in cancellation_rate(t, u)] for t, u in json.loads(sys.argv[1])]))`
  // SQL: run the query in sqlite3 and return the raw (day, cancelled, total) counts.
  const sqlScript = `import json, sqlite3, sys
out = []
for trips, users in json.loads(sys.argv[1]):
    db = sqlite3.connect(':memory:')
    db.execute('CREATE TABLE Trips (id INTEGER, client_id INTEGER, driver_id INTEGER, status TEXT, request_at TEXT)')
    db.execute('CREATE TABLE Users (users_id INTEGER, banned TEXT)')
    db.executemany('INSERT INTO Trips VALUES (?,?,?,?,?)', [(t['id'], t['client_id'], t['driver_id'], t['status'], t['request_at']) for t in trips])
    db.executemany('INSERT INTO Users VALUES (?,?)', [(u['users_id'], u['banned']) for u in users])
    out.append(db.execute(${JSON.stringify(SQL)}).fetchall())
print(json.dumps(out))`
  let simOut
  let sqlOut
  try {
    simOut = JSON.parse(execFileSync('python3', ['-c', simScript, JSON.stringify(cases)], { encoding: 'utf8' }))
    sqlOut = JSON.parse(execFileSync('python3', ['-c', sqlScript, JSON.stringify(cases)], { encoding: 'utf8' }))
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  cases.forEach(([trips, users], index) => {
    const expected = oracle(trips, users)
    assert.deepEqual(simOut[index].map(([day, hundredths]) => ({ day, rate: hundredths / 100 })), expected, `python sim seed=${index}`)
    const fromSql = sqlOut[index].map(([day, cancelled, total]) => ({ day, rate: Math.round((cancelled * 100) / total) / 100 }))
    assert.deepEqual(fromSql, expected, `sql seed=${index}`)
  })
})
