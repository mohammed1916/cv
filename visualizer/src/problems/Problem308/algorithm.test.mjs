import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/range-sum-query-2d-mutable.js'

// Independent oracle: keep a plain matrix and add up the rectangle cell by cell.
function oracle({ matrix, operations }) {
  const cells = matrix.map(row => [...row])
  const out = []
  for (const op of operations) {
    if (op.type === 'update') cells[op.row][op.col] = op.value
    else {
      let total = 0
      for (let r = op.row1; r <= op.row2; r++) for (let c = op.col1; c <= op.col2; c++) total += cells[r][c]
      out.push(total)
    }
  }
  return out
}

// Deterministic pseudo-random cases so failures reproduce exactly.
function seededCases(count) {
  let seed = 4242
  const next = max => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return seed % max
  }
  return Array.from({ length: count }, () => {
    const m = 1 + next(6)
    const n = 1 + next(6)
    const matrix = Array.from({ length: m }, () => Array.from({ length: n }, () => next(201) - 100))
    const operations = Array.from({ length: 1 + next(15) }, () => {
      if (next(2) === 0) return { type: 'update', row: next(m), col: next(n), value: next(201) - 100 }
      const row1 = next(m)
      const col1 = next(n)
      return { type: 'sumRegion', row1, col1, row2: row1 + next(m - row1), col2: col1 + next(n - col1) }
    })
    return { matrix, operations }
  })
}

test('every preset and seeded case matches the rectangle-sum oracle', () => {
  const cases = [...presets, ...seededCases(200)]
  for (const testCase of cases) {
    const run = buildTrace(parseInput(JSON.stringify(testCase)))
    assert.deepEqual(run.result, oracle(testCase), JSON.stringify(testCase))
  }
})

test('rejects malformed matrices, out-of-range corners and the visual limit', () => {
  assert.throws(() => parseInput('nope'), /Enter JSON/)
  assert.throws(() => parseInput('{"matrix":[[1,2],[3]],"operations":[]}'), /rectangular/)
  assert.throws(() => parseInput('{"matrix":[[1.5]],"operations":[]}'), /rectangular|integers/)
  assert.throws(() => parseInput('{"matrix":[[1]],"operations":[{"type":"update","row":1,"col":0,"value":2}]}'), /0 <= row < 1/)
  assert.throws(() => parseInput('{"matrix":[[1,2]],"operations":[{"type":"sumRegion","row1":0,"col1":1,"row2":0,"col2":0}]}'), /0 <= col1 <= col2/)
  assert.throws(() => parseInput('{"matrix":[[1]],"operations":[{"type":"avg"}]}'), /update" or "sumRegion/)
  assert.throws(() => parseInput(JSON.stringify({ matrix: Array.from({ length: 9 }, () => [1]), operations: [] })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and end with the answers', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).results, run.result)
    run.frames.forEach(frame => {
      assert.equal(frame.tree.length, preset.matrix.length + 1)
      assert.equal(frame.tree[0].length, preset.matrix[0].length + 1)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and seeded cases', () => {
  const cases = [...presets, ...seededCases(60)]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nout=[]\nfor c in cases:\n    obj=NumMatrix(c['matrix'])\n    res=[]\n    for op in c['operations']:\n        if op['type']=='update': obj.update(op['row'],op['col'],op['value'])\n        else: res.append(obj.sumRegion(op['row1'],op['col1'],op['row2'],op['col2']))\n    out.append(res)\nprint(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((testCase, index) => assert.deepEqual(results[index], oracle(testCase), JSON.stringify(testCase)))
})
