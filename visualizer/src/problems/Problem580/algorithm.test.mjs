import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/count-students.js'

// Independent oracle: for each distinct department (sorted), count the rows that name it with a filter.
function oracle(rows) {
  const departments = [...new Set(rows.map(row => row.department_id))].sort((a, b) => a - b)
  return departments.map(department_id => ({
    department_id,
    student_number: rows.filter(row => row.department_id === department_id).length,
  }))
}

function sampleRows() {
  let seed = 4242
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const rows = []
  for (let k = 0; k < 60; k++) {
    const length = Math.floor(next() * 12)
    rows.push(Array.from({ length }, (_, i) => ({
      student_id: i + 1,
      student_name: `S${k}_${i}`,
      department_id: 1 + Math.floor(next() * 5),
    })))
  }
  return rows
}

test('matches the filter oracle on deterministic random tables', () => {
  for (const rows of sampleRows()) {
    const run = buildTrace(parseInput(JSON.stringify(rows)))
    assert.deepEqual(run.result, oracle(rows), JSON.stringify(rows))
  }
})

test('authored presets agree with the oracle', () => {
  for (const preset of presets) {
    const run = buildTrace(parseInput(JSON.stringify(preset.students)))
    assert.deepEqual(run.result, oracle(preset.students), preset.label)
  }
})

test('rejects malformed input', () => {
  assert.throws(() => parseInput('{"a":1}'), /must be an array/)
  assert.throws(() => parseInput('[1]'), /must be an object/)
  assert.throws(() => parseInput('[{"student_name":"A","department_id":"x"}]'), /numeric department_id/)
  assert.throws(() => parseInput('[{"department_id":1}]'), /student_name string/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('the visual row limit is labelled as a visual limit', () => {
  const rows = Array.from({ length: 201 }, (_, i) => ({ student_name: `S${i}`, department_id: 1 }))
  assert.throws(() => buildTrace(rows), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.students))))
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0].students))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative tables', () => {
  const tables = [presets[0].students, presets[1].students, presets[2].students, sampleRows()[3]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([[[d, c] for d, c in count_students(t)] for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(tables)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), tables.map(rows => oracle(rows).map(row => [row.department_id, row.student_number])))
})
