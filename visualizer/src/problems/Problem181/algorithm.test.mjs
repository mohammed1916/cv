import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a nested-loop join over every pair of rows, keeping pairs where the first is the second's report.
function oracle(rows) {
  const ordered = [...rows].sort((a, b) => a.id - b.id)
  const names = []
  for (const employee of ordered) {
    for (const manager of rows) {
      if (employee.managerId !== null && employee.managerId === manager.id && employee.salary > manager.salary) {
        names.push(employee.name)
      }
    }
  }
  return names
}

function lcg(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

const samples = [
  [],
  [{ id: 1, name: 'Mira', salary: 7200, managerId: null }],
  [
    { id: 11, name: 'Mira', salary: 7200, managerId: null },
    { id: 12, name: 'Oren', salary: 8600, managerId: 11 },
    { id: 13, name: 'Tara', salary: 7200, managerId: 11 },
    { id: 14, name: 'Ivo', salary: 6400, managerId: 11 },
    { id: 15, name: 'Sol', salary: 9100, managerId: 99 },
  ],
  [
    { id: 1, name: 'A', salary: 100, managerId: 2 },
    { id: 2, name: 'B', salary: 90, managerId: 3 },
    { id: 3, name: 'C', salary: 95, managerId: null },
  ],
]

test('matches the nested-loop oracle on samples and seeded random tables', () => {
  for (const rows of samples) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, oracle(rows), JSON.stringify(rows))
  }
  const random = lcg(181)
  for (let round = 0; round < 200; round++) {
    const size = Math.floor(random() * 8)
    const rows = Array.from({ length: size }, (_, index) => ({
      id: index + 1,
      name: `E${index + 1}`,
      salary: Math.floor(random() * 5) * 1000,
      managerId: random() < 0.25 ? null : 1 + Math.floor(random() * (size + 1)),
    }))
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, oracle(rows), `round ${round}`)
  }
})

test('equal salaries do not qualify, and rows without a manager are skipped', () => {
  const rows = [
    { id: 1, name: 'Boss', salary: 500, managerId: null },
    { id: 2, name: 'Peer', salary: 500, managerId: 1 },
  ]
  assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, [])
})

test('rejects malformed rows and duplicate primary keys', () => {
  assert.throws(() => parseInput('{}'), /JSON array/)
  assert.throws(() => parseInput('[{"id":1,"name":"A","salary":"5","managerId":null}]'), /numeric salary/)
  assert.throws(() => parseInput('[{"id":1,"name":"A","salary":5,"managerId":1.5}]'), /managerId/)
  assert.throws(() => parseInput('[{"id":1,"name":"A","salary":5,"managerId":null},{"id":1,"name":"B","salary":6,"managerId":null}]'), /primary key/)
})

test('frames use known phases, existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rows of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(rows))
    assert.deepEqual(run.frames.at(-1).output, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([employees_earning_more(r) for r in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  samples.forEach((rows, index) => assert.deepEqual(results[index], oracle(rows), `sample ${index}`))
})
