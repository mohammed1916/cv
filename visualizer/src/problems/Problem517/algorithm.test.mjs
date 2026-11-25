import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: breadth-first search over machine states. In one operation every machine
// that holds a dress may pass one dress to its left neighbour, its right neighbour, or keep it,
// and all passes happen at the same time. The answer is the fewest operations that reach the
// all-equal state, or -1 when no sequence does.
function oracle(machines) {
  const n = machines.length
  const total = machines.reduce((a, b) => a + b, 0)
  if (total % n !== 0) return -1
  const target = total / n
  const goal = machines.map(() => target).join(',')
  const start = machines.join(',')
  if (start === goal) return 0
  // A move assigns each machine -1 (pass left), 0 (pass nothing) or +1 (pass right).
  const moves = []
  const enumerate = (index, acc) => {
    if (index === n) { moves.push(acc); return }
    for (const c of [-1, 0, 1]) enumerate(index + 1, [...acc, c])
  }
  enumerate(0, [])
  const seen = new Set([start])
  let frontier = [machines]
  for (let depth = 1; frontier.length; depth++) {
    const next = []
    for (const state of frontier) {
      for (const move of moves) {
        let legal = true
        const after = [...state]
        for (let i = 0; i < n && legal; i++) {
          if (move[i] === 0) continue
          const to = i + move[i]
          if (to < 0 || to >= n || state[i] < 1) legal = false
          else { after[i] -= 1; after[to] += 1 }
        }
        if (!legal) continue
        const key = after.join(',')
        if (key === goal) return depth
        if (!seen.has(key)) { seen.add(key); next.push(after) }
      }
    }
    frontier = next
  }
  return -1
}

test('hand-checked cases match the oracle, including the impossible average', () => {
  const cases = [
    [[1, 0, 5], 3],
    [[0, 3, 0], 2],
    [[0, 2, 0], -1],
    [[5, 5, 5, 5], 0],
    [[9], 0],
  ]
  for (const [machines, expected] of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify(machines))).result, expected, JSON.stringify(machines))
    assert.equal(oracle(machines), expected, `oracle ${JSON.stringify(machines)}`)
  }
})

test('every machine array with up to four machines and small counts matches the BFS oracle', () => {
  const arrays = [[]]
  for (let length = 1; length <= 4; length++) {
    const limit = length <= 2 ? 4 : 3
    const grow = arrays.filter(a => a.length === length - 1)
    for (const prefix of grow) {
      for (let value = 0; value <= limit; value++) arrays.push([...prefix, value])
    }
  }
  for (const machines of arrays.filter(a => a.length > 0)) {
    const run = buildTrace(parseInput(JSON.stringify(machines)))
    assert.equal(run.result, oracle(machines), JSON.stringify(machines))
  }
})

test('rejects non-arrays, empty arrays, negative counts and machines beyond the visual limit', () => {
  assert.throws(() => parseInput('{"a":1}'), /non-empty array/)
  assert.throws(() => parseInput('[]'), /non-empty array/)
  assert.throws(() => parseInput('[1,-2]'), /non-negative/)
  assert.throws(() => parseInput('[1.5]'), /non-negative integers/)
  assert.throws(() => parseInput(JSON.stringify(new Array(17).fill(1))), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and each machine adds exactly one balance entry', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const machines of [[0, 6, 2, 8, 1, 7], [1, 3, 4], [9]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(machines))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    if (run.result >= 0) {
      assert.equal(last.balance.length, machines.length)
      assert.equal(last.ops, run.result)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[0,6,2,8,1,7]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [[1, 0, 5], [0, 3, 0], [0, 2, 0], [5, 5, 5, 5], [9], [1, 3, 4], [0, 6, 2, 8, 1, 7], [0, 0, 0, 16], [4, 0, 0, 0, 4, 0]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_min_operations(m) for m in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((machines, index) => {
    if (machines.length <= 4 && machines.reduce((a, b) => a + b, 0) <= 8) {
      assert.equal(results[index], oracle(machines), JSON.stringify(machines))
    } else {
      assert.equal(results[index], buildTrace(parseInput(JSON.stringify(machines))).result, JSON.stringify(machines))
    }
  })
})
