import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every internal vertical line x (1 .. width-1) and count the rows
// whose brick spans x. A line at the outer edge crosses every row, which is the default.
function oracle(wall) {
  const width = wall[0].reduce((a, b) => a + b, 0)
  let best = wall.length
  for (let x = 1; x < width; x++) {
    let crossed = 0
    for (const row of wall) {
      let end = 0
      let seam = false
      for (const brick of row) {
        end += brick
        if (end === x) seam = true
      }
      if (!seam) crossed++
    }
    best = Math.min(best, crossed)
  }
  return best
}

const samples = [
  [[2, 3, 1, 2], [4, 2, 2], [1, 4, 3], [2, 2, 4], [5, 1, 2]],
  [[8], [8], [8]],
  [[2, 3, 3], [2, 3, 3], [2, 3, 3]],
  [[3, 2, 4]],
]

test('the solver matches the every-line oracle on the authored presets', () => {
  for (const wall of samples) {
    assert.equal(buildTrace(parseInput(JSON.stringify(wall))).result, oracle(wall), JSON.stringify(wall))
  }
})

test('random walls with equal row widths match the oracle', () => {
  let seed = 554
  const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed }
  for (let trial = 0; trial < 80; trial++) {
    const width = 1 + (next() % 12)
    const rows = 1 + (next() % 6)
    const wall = Array.from({ length: rows }, () => {
      const row = []
      let left = width
      while (left > 0) {
        const brick = Math.min(left, 1 + (next() % left))
        row.push(brick)
        left -= brick
      }
      return row
    })
    assert.equal(buildTrace(wall).result, oracle(wall), JSON.stringify(wall))
  }
})

test('validation: official shape and the labelled visual limits', () => {
  assert.throws(() => parseInput('[]'), /at least one row/)
  assert.throws(() => parseInput('[[1,2],[4]]'), /same total width/)
  assert.throws(() => parseInput('[[0,1]]'), /positive integer widths/)
  assert.throws(() => parseInput('[[1]]\n'.repeat(13).trim()), /Visual limit|JSON/)
})

test('frames name known phases and pseudocode lines, and the last frame returns the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const wall of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(wall))
    assert.equal(run.frames.at(-1).phase, 'result')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(samples.flatMap(wall => buildTrace(wall).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the presets', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([leastBricks(w) for w in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  samples.forEach((wall, index) => assert.equal(results[index], oracle(wall), JSON.stringify(wall)))
})
