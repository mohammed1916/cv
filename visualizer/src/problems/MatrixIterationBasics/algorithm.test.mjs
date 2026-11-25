import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: each pattern is written as explicit row slices, not as a per-cell test.
function oracle(pattern, matrix) {
  const rows = matrix.length
  const out = []
  for (let i = 0; i < rows; i++) {
    const row = matrix[i]
    if (pattern === 'full') out.push(...row)
    else if (pattern === 'upper') out.push(...row.slice(i))
    else if (pattern === 'lower') out.push(...row.slice(0, i + 1))
    else if (pattern === 'diag') { if (i < row.length) out.push(row[i]) }
    else if (pattern === 'anti') { const j = rows - 1 - i; if (j >= 0 && j < row.length) out.push(row[j]) }
  }
  return out
}

// Independent oracle for the custom condition, using a direct double loop over the formula.
function customOracle(matrix, { a, b, op, c }) {
  const holds = { '==': x => x === c, '>=': x => x >= c, '<=': x => x <= c, '>': x => x > c, '<': x => x < c }[op]
  const out = []
  matrix.forEach((row, i) => row.forEach((value, j) => { if (holds(a * i + b * j)) out.push(value) }))
  return out
}

const grid = (rows, cols) => Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => i * cols + j + 1))

test('every pattern matches the row-slice oracle on rectangular and square grids', () => {
  for (const [rows, cols] of [[1, 1], [1, 5], [4, 1], [2, 3], [4, 5], [5, 5], [3, 6]]) {
    const matrix = grid(rows, cols)
    for (const pattern of ['full', 'upper', 'lower', 'diag', 'anti']) {
      const run = buildTrace(parseInput(JSON.stringify({ pattern, matrix })))
      assert.deepEqual(run.result, oracle(pattern, matrix), `${pattern} ${rows}x${cols}`)
    }
  }
})

test('custom condition matches the direct double-loop oracle', () => {
  const matrix = grid(4, 5)
  for (const when of [{ a: 1, b: 1, op: '==', c: 3 }, { a: 0, b: 1, op: '>=', c: 2 }, { a: 2, b: 0, op: '<', c: 4 }, { a: 1, b: 2, op: '>', c: 5 }]) {
    const run = buildTrace(parseInput(JSON.stringify({ pattern: 'full', matrix, when })))
    assert.deepEqual(run.result, customOracle(matrix, when), JSON.stringify(when))
  }
})

test('frames use known phases and existing pseudocode lines, and pass the shared checks', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ pattern: 'upper', matrix: grid(3, 3) }))))
  assert.equal(run.frames.at(-1).phase, 'done')
  // Snapshots are independent: no frame shows a later visit.
  run.frames.forEach(frame => assert.ok(frame.visited.length <= run.result.length))
})

test('every pseudocode line a frame can highlight has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify({ pattern: 'anti', matrix: grid(2, 2) }))).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('invalid input is rejected with a readable message', () => {
  assert.throws(() => parseInput('not json'), /JSON object/)
  assert.throws(() => parseInput('{"pattern":"zigzag","matrix":[[1]]}'), /Pattern must be/)
  assert.throws(() => parseInput('{"pattern":"upper","matrix":[[1,2],[3]]}'), /rectangular/)
  assert.throws(() => parseInput('{"pattern":"upper","matrix":[]}'), /rectangular/)
  assert.throws(() => parseInput(JSON.stringify({ matrix: grid(9, 2) })), /Visual limit/)
  assert.throws(() => parseInput(JSON.stringify({ matrix: [[1]], when: { a: 1, b: 1, op: '!=', c: 0 } })), /operator/)
})

test('Python solution agrees with the oracle', () => {
  const cases = [['upper', grid(4, 5)], ['lower', grid(2, 3)], ['diag', grid(1, 5)], ['anti', grid(4, 1)], ['full', grid(3, 3)]]
  const script = `${python}\nimport json,sys\nprint(json.dumps(traverse(json.loads(sys.argv[1]), sys.argv[2])))`
  for (const [pattern, matrix] of cases) {
    let out
    try {
      out = execFileSync('python3', ['-c', script, JSON.stringify(matrix), pattern], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') return // python3 is unavailable on this machine
      throw error
    }
    assert.deepEqual(JSON.parse(out), oracle(pattern, matrix), `${pattern}`)
  }
})
