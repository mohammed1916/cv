import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authored from '../../config/examples/department-highest-salary.js'

// Independent oracle: one pass to find each department's maximum, then keep matching rows.
function oracle({ employees, departments }) {
  const names = new Map(departments.map(d => [d.id, d.name]))
  const best = new Map()
  for (const e of employees) best.set(e.departmentId, Math.max(best.get(e.departmentId) ?? -Infinity, e.salary))
  return employees
    .filter(e => names.has(e.departmentId) && e.salary === best.get(e.departmentId))
    .map(e => ({ Department: names.get(e.departmentId), Employee: e.name, Salary: e.salary }))
}

// Deterministic pseudo-random tables, including departments with no row and employees with no department row.
function tables(seed, count) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648
  const out = []
  for (let t = 0; t < count; t++) {
    const departments = [1, 2, 3].filter(() => next() < 0.8).map(id => ({ id, name: `D${id}` }))
    const employeeCount = Math.floor(next() * 7)
    const employees = Array.from({ length: employeeCount }, (_, i) => ({
      id: 10 + i,
      name: `E${i}`,
      salary: 1000 + Math.floor(next() * 4) * 500,
      managerId: null,
      departmentId: 1 + Math.floor(next() * 4),
    }))
    out.push({ employees, departments })
  }
  return out
}

const ALL_INPUTS = [
  ...authored.map(ex => ({ employees: ex.employees, departments: ex.departments })),
  ...tables(11, 80),
]

test('solver rows match the per-department maximum oracle on presets and generated tables', () => {
  for (const input of ALL_INPUTS) {
    const parsed = parseInput(JSON.stringify(input))
    assert.deepEqual(buildTrace(parsed).result, oracle(input), JSON.stringify(input))
  }
})

test('ties at the department maximum are all returned', () => {
  const run = buildTrace(parseInput(JSON.stringify(authored[0])))
  const design = run.result.filter(row => row.Department === 'Design').map(row => row.Employee)
  assert.deepEqual(design, ['Oren'])
  const research = run.result.filter(row => row.Department === 'Research').map(row => row.Employee)
  assert.deepEqual(research, ['Soren'])
})

test('rejects malformed JSON, missing arrays and duplicate ids', () => {
  assert.throws(() => parseInput('[]'), /employees/)
  assert.throws(() => parseInput('{"employees":[],"departments":[{"id":1,"name":"a"},{"id":1,"name":"b"}]}'), /more than once/)
  assert.throws(() => parseInput('{"employees":[{"id":1,"name":"x","salary":"5","departmentId":1}],"departments":[]}'), /integer/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of ALL_INPUTS.slice(0, 12)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(authored[0]))).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', (t) => {
  const script = `${python}\nimport json,sys\nd=json.loads(sys.argv[1])\nprint(json.dumps(department_highest_salary(d['employees'], d['departments'])))`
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

test('the SQL in the code panel returns the same rows as the oracle when run by sqlite3', (t) => {
  const sqlScript = `import sqlite3,json,sys
d=json.loads(sys.argv[1])
con=sqlite3.connect(':memory:')
con.execute('CREATE TABLE Employee (id INTEGER, name TEXT, salary INTEGER, managerId INTEGER, departmentId INTEGER)')
con.execute('CREATE TABLE Department (id INTEGER, name TEXT)')
con.executemany('INSERT INTO Employee VALUES (?,?,?,?,?)',[(e['id'],e['name'],e['salary'],e['managerId'],e['departmentId']) for e in d['employees']])
con.executemany('INSERT INTO Department VALUES (?,?)',[(x['id'],x['name']) for x in d['departments']])
rows=[{'Department':r[0],'Employee':r[1],'Salary':r[2]} for r in con.execute(sys.argv[2]).fetchall()]
print(json.dumps(rows))`
  const key = row => JSON.stringify(row)
  for (const input of ALL_INPUTS.slice(0, 25)) {
    let out
    try {
      out = execFileSync('python3', ['-c', sqlScript, JSON.stringify(input), code.join('\n')], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') { t.skip('python3 not installed'); return }
      throw error
    }
    assert.deepEqual(JSON.parse(out).map(key).sort(), oracle(input).map(key).sort(), JSON.stringify(input))
  }
})
