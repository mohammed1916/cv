import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, MOD } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]]

// Oracle 1: enumerate every move sequence of each length (exact, no memo). Only for small maxMove.
function enumerate({ m, n, maxMove, startRow, startColumn }) {
  let total = 0
  for (let length = 1; length <= maxMove; length++) {
    const sequences = 4 ** length
    for (let code = 0; code < sequences; code++) {
      let r = startRow
      let c = startColumn
      let x = code
      let leftAt = -1
      for (let step = 1; step <= length; step++) {
        const [dr, dc] = DIRS[x % 4]
        x = Math.floor(x / 4)
        r += dr
        c += dc
        if (r < 0 || r >= m || c < 0 || c >= n) { leftAt = step; break }
      }
      // A sequence counts only if it leaves the grid exactly at its final move.
      if (leftAt === length) total++
    }
  }
  return total % MOD
}

// Oracle 2: forward dynamic programming over the number of inside-grid walks, counted per step.
function dynamicProgramming({ m, n, maxMove, startRow, startColumn }) {
  let ways = Array.from({ length: m }, () => Array(n).fill(0n))
  ways[startRow][startColumn] = 1n
  let exits = 0n
  for (let step = 1; step <= maxMove; step++) {
    const next = Array.from({ length: m }, () => Array(n).fill(0n))
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        const count = ways[r][c]
        if (count === 0n) continue
        for (const [dr, dc] of DIRS) {
          const nr = r + dr
          const nc = c + dc
          if (nr < 0 || nr >= m || nc < 0 || nc >= n) exits += count
          else next[nr][nc] += count
        }
      }
    }
    ways = next
  }
  return Number(exits % BigInt(MOD))
}

test('exact enumeration agrees with the trace on small grids', () => {
  for (let m = 1; m <= 3; m++) {
    for (let n = 1; n <= 3; n++) {
      for (let maxMove = 0; maxMove <= 5; maxMove++) {
        for (let startRow = 0; startRow < m; startRow++) {
          for (let startColumn = 0; startColumn < n; startColumn++) {
            const input = { m, n, maxMove, startRow, startColumn }
            const run = buildTrace(parseInput(JSON.stringify(input)))
            assert.equal(run.result, enumerate(input), JSON.stringify(input))
          }
        }
      }
    }
  }
})

test('dynamic programming oracle agrees with the trace on larger grids up to the visual limit', () => {
  for (const input of [
    { m: 4, n: 5, maxMove: 5, startRow: 1, startColumn: 2 },
    { m: 12, n: 12, maxMove: 12, startRow: 6, startColumn: 6 },
    { m: 8, n: 3, maxMove: 11, startRow: 0, startColumn: 1 },
    { m: 1, n: 1, maxMove: 12, startRow: 0, startColumn: 0 },
  ]) {
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, dynamicProgramming(input), JSON.stringify(input))
  }
})

test('the oracle result at the official maximum stays in the modulo range', () => {
  // The JS frame trace is capped by the visual limit, so official-size JS runs are not exercised here.
  // The Python test below covers the 50 x 50 case with the same modulo.
  const input = { m: 50, n: 50, maxMove: 50, startRow: 25, startColumn: 25 }
  const expected = dynamicProgramming(input)
  assert.ok(expected >= 0 && expected < MOD)
})

test('rejects invalid input and official range violations', () => {
  assert.throws(() => parseInput('[1]'), /JSON object/)
  assert.throws(() => parseInput('{"m":0,"n":1,"maxMove":0,"startRow":0,"startColumn":0}'), /between 1 and 50/)
  assert.throws(() => parseInput('{"m":2,"n":2,"maxMove":51,"startRow":0,"startColumn":0}'), /between 0 and 50/)
  assert.throws(() => parseInput('{"m":2,"n":2,"maxMove":1,"startRow":2,"startColumn":0}'), /startRow/)
  assert.throws(() => parseInput('{"m":2,"n":2,"maxMove":1,"startRow":0,"startColumn":2}'), /startColumn/)
  assert.throws(() => parseInput('{"m":2,"n":2,"maxMove":1.5,"startRow":0,"startColumn":0}'), /integer/)
  assert.throws(() => parseInput('{"m":20,"n":2,"maxMove":1,"startRow":0,"startColumn":0}'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['{"m":2,"n":2,"maxMove":2,"startRow":0,"startColumn":0}', '{"m":1,"n":1,"maxMove":0,"startRow":0,"startColumn":0}']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'result')
    assert.equal(run.frames.at(-1).value, run.result)
    // Each frame carries its own stack copy, so a frame never shows calls that were already popped.
    run.frames.forEach(frame => assert.ok(frame.stack.length <= 14))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"m":3,"n":3,"maxMove":3,"startRow":1,"startColumn":1}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [
    { m: 2, n: 2, maxMove: 2, startRow: 0, startColumn: 0 },
    { m: 4, n: 5, maxMove: 5, startRow: 1, startColumn: 2 },
    { m: 1, n: 6, maxMove: 4, startRow: 0, startColumn: 2 },
    { m: 50, n: 50, maxMove: 50, startRow: 25, startColumn: 25 },
    { m: 3, n: 4, maxMove: 0, startRow: 0, startColumn: 0 },
  ]
  const script = `${python}\nimport json, sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([find_paths(c["m"], c["n"], c["maxMove"], c["startRow"], c["startColumn"]) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((input, index) => {
    assert.equal(results[index], dynamicProgramming(input), JSON.stringify(input))
  })
})
