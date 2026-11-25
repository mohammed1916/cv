import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort each company by (salary, id) and read the median positions directly
// (0-based): one middle row for an odd count, the two middle rows for an even count.
function oracle(rows) {
  const byCompany = new Map()
  for (const row of rows) byCompany.set(row.company, [...(byCompany.get(row.company) ?? []), row])
  const out = []
  for (const [company, members] of byCompany) {
    const sorted = [...members].sort((a, b) => a.salary - b.salary || a.id - b.id)
    const n = sorted.length
    const picks = n % 2 === 1 ? [(n - 1) / 2] : [n / 2 - 1, n / 2]
    for (const p of picks) out.push({ id: sorted[p].id, company, salary: sorted[p].salary })
  }
  return canonical(out)
}

function canonical(rows) {
  return [...rows].sort((a, b) => (a.company < b.company ? -1 : a.company > b.company ? 1 : 0) || a.salary - b.salary || a.id - b.id)
}

function seededRows(count, maxRows) {
  let seed = 569
  const next = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
  const cases = []
  for (let t = 0; t < count; t++) {
    const n = 1 + Math.floor(next() * maxRows)
    const rows = Array.from({ length: n }, (_, i) => ({
      id: i + 1,
      company: ['A', 'B', 'C'][Math.floor(next() * 3)],
      salary: Math.floor(next() * 6) * 100,
    }))
    cases.push(rows)
  }
  return cases
}

function toText(rows) {
  return rows.map(row => `${row.id},${row.company},${row.salary}`).join('\n')
}

test('hand-checked example: one company with an odd count keeps the middle row', () => {
  const rows = parseInput('1,X,100\n2,X,300\n3,X,200')
  assert.deepEqual(canonical(buildTrace(rows).result), [{ id: 3, company: 'X', salary: 200 }])
})

test('even count keeps the two middle rows, ties ordered by id', () => {
  const rows = parseInput('1,X,100\n2,X,200\n3,X,200\n4,X,300')
  assert.deepEqual(canonical(buildTrace(rows).result), [{ id: 2, company: 'X', salary: 200 }, { id: 3, company: 'X', salary: 200 }])
})

test('seeded random tables match the independent oracle', () => {
  for (const rows of seededRows(300, 12)) {
    const run = buildTrace(rows)
    assert.deepEqual(canonical(run.result), oracle(rows), toText(rows))
  }
})

test('frames name known phases and existing SQL lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('1,A,4000\n2,A,3000\n3,B,5000')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).kept, run.result)
})

test('every SQL line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('1,A,4000\n2,A,3000')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput rejects malformed rows and the visual row limit', () => {
  assert.throws(() => parseInput(''), /at least one row/)
  assert.throws(() => parseInput('1,A'), /three comma-separated/)
  assert.throws(() => parseInput('x,A,1'), /non-negative integer/)
  assert.throws(() => parseInput('1,A,1\n1,B,2'), /repeated/)
  assert.throws(() => parseInput('1,A,1.5'), /integer/)
  assert.throws(() => parseInput(Array.from({ length: 31 }, (_, i) => `${i + 1},A,${i}`).join('\n')), /Visual limit/)
})

test('Python emulation agrees with the oracle (skipped when python3 is missing)', () => {
  const tables = seededRows(80, 12)
  const harness = `${python}
import json, sys
tables = json.loads(sys.argv[1])
out = [[list(r) for r in median_employee_salary([tuple(x) for x in t])] for t in tables]
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', harness, JSON.stringify(tables.map(rows => rows.map(r => [r.id, r.company, r.salary])))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  tables.forEach((rows, index) => {
    const pyRows = canonical(results[index].map(([id, company, salary]) => ({ id, company, salary })))
    assert.deepEqual(pyRows, oracle(rows), toText(rows))
  })
})
