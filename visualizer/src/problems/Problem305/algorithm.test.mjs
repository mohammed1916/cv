import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/number-of-islands-ii.js'

// Independent oracle: after each prefix of operations, flood-fill the land cells and count components.
function oracle({ m, n, positions }) {
  const land = new Set()
  return positions.map(([row, col]) => {
    land.add(row * n + col)
    const seen = new Set()
    let islands = 0
    for (const start of land) {
      if (seen.has(start)) continue
      islands += 1
      seen.add(start)
      const stack = [start]
      while (stack.length) {
        const id = stack.pop()
        const r = Math.floor(id / n)
        const c = id % n
        for (const [nr, nc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
          if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue
          const next = nr * n + nc
          if (land.has(next) && !seen.has(next)) {
            seen.add(next)
            stack.push(next)
          }
        }
      }
    }
    return islands
  })
}

// Deterministic pseudo-random cases so failures reproduce exactly.
function seededCases(count) {
  let seed = 20260
  const next = max => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return seed % max
  }
  return Array.from({ length: count }, () => {
    const m = 1 + next(6)
    const n = 1 + next(6)
    const positions = Array.from({ length: next(20) }, () => [next(m), next(n)])
    return { m, n, positions }
  })
}

test('every preset and seeded case matches the flood-fill oracle', () => {
  const cases = [...presets.map(({ m, n, positions }) => ({ m, n, positions })), ...seededCases(150)]
  for (const testCase of cases) {
    const run = buildTrace(parseInput(JSON.stringify(testCase)))
    assert.deepEqual(run.result, oracle(testCase), JSON.stringify(testCase))
  }
})

test('rejects malformed input, out-of-bounds positions and the visual limit', () => {
  assert.throws(() => parseInput('not json'), /Enter JSON/)
  assert.throws(() => parseInput('{"m":0,"n":2,"positions":[]}'), /positive integers/)
  assert.throws(() => parseInput('{"m":2,"n":2,"positions":[[2,0]]}'), /outside the 2 x 2 grid/)
  assert.throws(() => parseInput('{"m":2,"n":2,"positions":[[0]]}'), /pair of integers/)
  assert.throws(() => parseInput('{"m":30,"n":30,"positions":[]}'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and carry complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).answer, run.result)
    run.frames.forEach((frame, index) => {
      assert.equal(frame.parent.length, preset.m * preset.n, `frame ${index} parent size`)
      assert.ok(frame.answer.length <= run.result.length, `frame ${index} answer is not from the future`)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and seeded cases', () => {
  const cases = [...presets.map(({ m, n, positions }) => ({ m, n, positions })), ...seededCases(40)]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([numIslands2(c['m'],c['n'],c['positions']) for c in cases]))`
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
