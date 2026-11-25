import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each employee id, count rows whose managerId equals it by scanning the table.
// No join or grouping structure is shared with the trace.
function oracle(rows) {
  const names = []
  for (const candidate of rows) {
    const reports = rows.filter(row => row.managerId !== null && row.managerId === candidate.id).length
    if (reports >= 5) names.push(candidate.name)
  }
  return names.sort()
}

function generator(seed) {
  let state = seed
  return bound => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % bound
  }
}

function toText(rows) {
  return rows.map(row => `${row.id},${row.name},${row.managerId === null ? 'null' : row.managerId}`).join('\n')
}

test('random tables agree with the scan oracle (sorted, because SQL row order is unspecified)', () => {
  const next = generator(31)
  let nonEmpty = 0
  for (let trial = 0; trial < 300; trial++) {
    const count = 1 + next(30)
    const ids = Array.from({ length: count }, (_, i) => i + 1)
    const names = ['Ada', 'Ben', 'Cy', 'Dee']
    const rows = ids.map(id => ({
      id,
      name: names[next(names.length)],
      // Few distinct managers so that some reach five reports; some ids are unknown and some are NULL on purpose.
      managerId: next(6) === 0 ? null : 1 + next(7)
    }))
    const run = buildTrace(parseInput(toText(rows)))
    assert.deepEqual([...run.result].sort(), oracle(rows), toText(rows))
    if (run.result.length) nonEmpty++
  }
  assert.ok(nonEmpty > 10, 'the random set should include several non-empty answers')
})

test('the threshold is inclusive and unknown or NULL managers drop out', () => {
  const exactlyFive = parseInput('1,Ada,null\n2,Ben,1\n3,Cy,1\n4,Dee,1\n5,Eli,1\n6,Fay,1')
  assert.deepEqual(buildTrace(exactlyFive).result, ['Ada'])
  const fourOnly = parseInput('1,Ada,null\n2,Ben,1\n3,Cy,1\n4,Dee,1\n5,Eli,1')
  assert.deepEqual(buildTrace(fourOnly).result, [])
  const unknownIgnored = parseInput('1,Ada,null\n2,Ben,1\n3,Cy,1\n4,Dee,1\n5,Eli,1\n6,Fay,99')
  assert.deepEqual(buildTrace(unknownIgnored).result, [])
})

test('rejects malformed rows, duplicate ids, and too many rows', () => {
  assert.throws(() => parseInput(''), /at least one row/)
  assert.throws(() => parseInput('1,Ada'), /expected/)
  assert.throws(() => parseInput('x,Ada,null'), /not an integer/)
  assert.throws(() => parseInput('1,,null'), /name is empty/)
  assert.throws(() => parseInput('1,Ada,boss'), /managerId/)
  assert.throws(() => parseInput('1,Ada,null\n1,Ben,null'), /unique/)
  const tooMany = Array.from({ length: 41 }, (_, i) => `${i + 1},P${i},null`).join('\n')
  assert.throws(() => parseInput(tooMany), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('1,Ada,null\n2,Ben,1\n3,Cy,1\n4,Dee,1\n5,Eli,1\n6,Fay,1')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).output, run.result)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('1,Ada,null\n2,Ben,1')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const tables = [
    [{ id: 1, name: 'Ada', managerId: null }, { id: 2, name: 'Ben', managerId: 1 }, { id: 3, name: 'Cy', managerId: 1 },
      { id: 4, name: 'Dee', managerId: 1 }, { id: 5, name: 'Eli', managerId: 1 }, { id: 6, name: 'Fay', managerId: 1 }],
    [{ id: 1, name: 'Ada', managerId: null }, { id: 2, name: 'Ben', managerId: 9 }],
    [{ id: 1, name: 'Ada', managerId: null }],
  ]
  const script = `${python}\nimport json, sys\ntables = json.loads(sys.argv[1])\nprint(json.dumps([sorted(managers_with_five_reports(t)) for t in tables]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(tables)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  tables.forEach((table, index) => assert.deepEqual(results[index], oracle(table)))
})
