import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const CASES = [
  [],
  [{ player_id: 5, device_id: 9, event_date: '2025-01-03', games_played: 1 }],
  [
    { player_id: 11, device_id: 21, event_date: '2025-03-12', games_played: 4 },
    { player_id: 12, device_id: 22, event_date: '2025-03-11', games_played: 0 },
    { player_id: 11, device_id: 23, event_date: '2025-03-13', games_played: 7 },
    { player_id: 13, device_id: 24, event_date: '2025-03-10', games_played: 3 },
    { player_id: 12, device_id: 22, event_date: '2025-03-15', games_played: 6 },
    { player_id: 13, device_id: 25, event_date: '2025-03-11', games_played: 8 },
  ],
  [
    { player_id: 2, device_id: 1, event_date: '2024-12-31', games_played: 0 },
    { player_id: 1, device_id: 4, event_date: '2025-01-01', games_played: 2 },
    { player_id: 2, device_id: 3, event_date: '2025-01-02', games_played: 5 },
  ],
]

// Independent oracle: the row with the smallest date per player, found by a single reduce.
function oracle(rows) {
  const best = new Map()
  for (const row of rows) {
    const current = best.get(row.player_id)
    if (!current || row.event_date < current.event_date) best.set(row.player_id, row)
  }
  return [...best.values()]
    .map(row => ({ player_id: row.player_id, first_login: row.event_date }))
    .sort((a, b) => a.player_id - b.player_id)
}

test('parsed rows give the same first login per player as the oracle', () => {
  for (const rows of CASES) {
    const run = buildTrace(parseInput(JSON.stringify(rows)))
    assert.deepEqual(run.result, oracle(rows))
  }
})

test('rejects malformed rows and duplicate player-date pairs', () => {
  assert.throws(() => parseInput('{}'), /array of rows/)
  assert.throws(() => parseInput('[{"player_id":"x","event_date":"2025-01-01"}]'), /integer player_id/)
  assert.throws(() => parseInput('[{"player_id":1,"event_date":"Jan 1"}]'), /event_date/)
  const dup = '[{"player_id":1,"device_id":1,"event_date":"2025-01-01"},{"player_id":1,"device_id":2,"event_date":"2025-01-01"}]'
  assert.throws(() => parseInput(dup), /unique/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rows of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(rows))
    assert.deepEqual(run.frames.at(-1).result, oracle(rows))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(CASES[2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python procedural emulation and SQLite window-function SQL agree with the oracle', () => {
  const sqlScript = `
import json, sqlite3, sys
rows = json.loads(sys.argv[1])
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE activity (player_id INT, device_id INT, event_date TEXT, games_played INT)')
con.executemany('INSERT INTO activity VALUES (?,?,?,?)', [(r['player_id'], r['device_id'], r['event_date'], r['games_played']) for r in rows])
out = con.execute("SELECT player_id, event_date FROM (SELECT player_id, event_date, ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY event_date) AS rn FROM activity) WHERE rn = 1 ORDER BY player_id").fetchall()
print(json.dumps([{'player_id': p, 'first_login': d} for p, d in out]))
`
  const pyScript = `${python}\nimport json, sys\nprint(json.dumps(game_play_analysis_i(json.loads(sys.argv[1]))))`
  for (const rows of CASES) {
    const arg = JSON.stringify(rows)
    let sqlOut
    let pyOut
    try {
      sqlOut = execFileSync('python3', ['-c', sqlScript, arg], { encoding: 'utf8' })
      pyOut = execFileSync('python3', ['-c', pyScript, arg], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') return // python3 is unavailable on this machine
      throw error
    }
    assert.deepEqual(JSON.parse(sqlOut), oracle(rows), 'SQLite window function')
    assert.deepEqual(JSON.parse(pyOut), oracle(rows), 'Python emulation')
  }
})
