import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, drawsForCells, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/random-flip-matrix.js'

function seededDraws(count, m, n, seed) {
  let s = seed
  const next = () => {
    s = (s * 1103515245 + 12345) % 2147483648
    return s / 2147483648
  }
  const draws = []
  let remaining = m * n
  for (let k = 0; k < count; k++) {
    if (remaining === 0 || next() < 0.1) {
      draws.push('reset')
      remaining = m * n
    } else {
      draws.push(Math.floor(next() * remaining))
      remaining -= 1
    }
  }
  return draws
}

// Independent oracle: track the available cells as a set and remove each returned cell by value.
test('every returned cell is unflipped at its turn, and reset restores the full grid (membership oracle)', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const m = 1 + (seed % 4)
    const n = 1 + ((seed * 3) % 5)
    const draws = seededDraws(30, m, n, seed)
    const run = buildTrace(parseInput(JSON.stringify({ m, n, draws })))
    let available = new Set(Array.from({ length: m * n }, (_, cell) => cell))
    let k = 0
    for (const draw of draws) {
      if (draw === 'reset') {
        available = new Set(Array.from({ length: m * n }, (_, cell) => cell))
        continue
      }
      const [row, col] = run.result[k++]
      const cell = row * n + col
      assert.ok(available.has(cell), `seed ${seed}: cell ${cell} was not available`)
      available.delete(cell)
    }
    assert.equal(k, run.result.length)
  }
})

test('from every state, the draws 0..remaining-1 return each unflipped cell exactly once', () => {
  for (const [m, n] of [[2, 2], [3, 2], [2, 4]]) {
    const prefixes = [[], [0], [1, 0], [0, 0]]
    for (const prefix of prefixes) {
      const base = buildTrace({ m, n, draws: prefix }).result
      const flipped = new Set(base.map(([row, col]) => row * n + col))
      const remaining = m * n - prefix.length
      const outcomes = new Set()
      for (let r = 0; r < remaining; r++) {
        const run = buildTrace({ m, n, draws: [...prefix, r] })
        const [row, col] = run.result.at(-1)
        outcomes.add(row * n + col)
      }
      const expected = new Set(Array.from({ length: m * n }, (_, cell) => cell).filter(cell => !flipped.has(cell)))
      assert.deepEqual([...outcomes].sort((a, b) => a - b), [...expected].sort((a, b) => a - b), `m=${m} n=${n} prefix=${prefix}`)
    }
  }
})

test('authored presets replay their listed cells', () => {
  for (const preset of presets) {
    const draws = drawsForCells(preset.m, preset.n, preset.flips)
    const run = buildTrace({ m: preset.m, n: preset.n, draws })
    assert.deepEqual(run.result, preset.flips, preset.label)
  }
})

test('parser checks shapes, draw ranges, exhaustion and the visual limits', () => {
  assert.throws(() => parseInput('[1,2]'), /m must be/)
  assert.throws(() => parseInput('{"m":0,"n":2,"draws":[]}'), /m must be/)
  assert.throws(() => parseInput('{"m":2,"n":2,"draws":[4]}'), /must be in \[0, 4\)/)
  assert.throws(() => parseInput('{"m":1,"n":2,"draws":[0,0,0]}'), /no unflipped cell left/)
  assert.throws(() => parseInput('{"m":1,"n":2,"draws":[0,"flip"]}'), /integer or "reset"/)
  assert.throws(() => parseInput('{"m":21,"n":20,"draws":[]}'), /Visual limit/)
  assert.throws(() => parseInput(JSON.stringify({ m: 1, n: 1, draws: new Array(61).fill('reset') })), /Visual limit/)
  // Reset makes the same draws valid again.
  assert.doesNotThrow(() => parseInput('{"m":1,"n":2,"draws":[0,"reset",1]}'))
})

test('frames name known phases and pseudocode lines; the final frame is done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"m":2,"n":3,"draws":[4,0,"reset",5]}')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.result.length, 3)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"m":2,"n":2,"draws":[0,1,"reset",3]}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution replays the same draws as the trace', () => {
  const cases = [
    { m: 2, n: 3, draws: [4, 0, 'reset', 5, 2] },
    { m: 1, n: 7, draws: [0, 0, 0, 0, 0, 0, 0] },
    { m: 6, n: 1, draws: [0, 0, 0, 0, 0, 0] },
    { m: 4, n: 5, draws: seededDraws(20, 4, 5, 99) },
  ]
  const script = `${python}\nimport json,sys\ncases = json.loads(sys.argv[1])
out = []
for case in cases:
    sol = Solution(case["m"], case["n"])
    got = []
    for d in case["draws"]:
        if d == "reset":
            sol.reset()
        else:
            got.append(sol.flip(d))
    out.append(got)
print(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((input, index) => {
    assert.deepEqual(results[index], buildTrace(parseInput(JSON.stringify(input))).result, JSON.stringify(input))
  })
})
