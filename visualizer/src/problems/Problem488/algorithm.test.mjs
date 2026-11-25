import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: breadth-first search over (board, hand) states, one shot per level.
// Collapsing uses a regular expression, not the solver's scan, and no memo table is shared.
function collapseByRegex(row) {
  let current = row
  while (/(.)\1{2,}/.test(current)) current = current.replace(/(.)\1{2,}/, '')
  return current
}

function oracle(board, hand) {
  if (board === '') return 0
  let frontier = [[board, hand]]
  const seen = new Set([`${board}|${hand}`])
  for (let shots = 1; frontier.length > 0; shots++) {
    const next = []
    for (const [row, balls] of frontier) {
      for (let position = 0; position <= row.length; position++) {
        for (const color of new Set(balls)) {
          const after = collapseByRegex(row.slice(0, position) + color + row.slice(position))
          if (after === '') return shots
          const rest = balls.replace(color, '')
          if (rest === '') continue
          const key = `${after}|${rest}`
          if (!seen.has(key)) {
            seen.add(key)
            next.push([after, rest])
          }
        }
      }
    }
    frontier = next
  }
  return -1
}

function lcg(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state
  }
}

// A random board with no run of three or more, built left to right.
function randomBoard(next, length) {
  const colors = 'RYBGW'
  let board = ''
  while (board.length < length) {
    const color = colors[next() % colors.length]
    if (board.endsWith(color.repeat(2))) continue
    board += color
  }
  return board
}

const named = [
  ['RRYBBYYRR', 'YBR'],
  ['RRBBYY', 'RBY'],
  ['RRBB', 'YYY'],
  ['G', 'GG'],
  ['RBY', 'R'],
  ['RRBBRR', 'B'],
  ['RBRBRB', 'RB'],
]

test('named boundary cases match the BFS oracle, including impossible ones', () => {
  for (const [board, hand] of named) {
    assert.equal(buildTrace(parseInput(JSON.stringify({ board, hand }))).result, oracle(board, hand), `${board} / ${hand}`)
  }
  assert.equal(buildTrace(parseInput('{"board":"RRBB","hand":"YYY"}')).result, -1)
  assert.equal(buildTrace(parseInput('{"board":"G","hand":"GG"}')).result, 2)
})

test('random boards and hands match the BFS oracle', () => {
  const next = lcg(488)
  for (let trial = 0; trial < 200; trial++) {
    const board = randomBoard(next, 1 + (next() % 6))
    const hand = Array.from({ length: 1 + (next() % 3) }, () => 'RYBGW'[next() % 5]).join('')
    assert.equal(buildTrace({ board, hand }).result, oracle(board, hand), `${board} / ${hand}`)
  }
})

test('rejects inputs outside the official shape, alphabet and initial-run rule', () => {
  assert.throws(() => parseInput('{"board":"","hand":"R"}'), /between 1 and 16/)
  assert.throws(() => parseInput('{"board":"RRRB","hand":"R"}'), /three or more/)
  assert.throws(() => parseInput('{"board":"RB","hand":"RRRRRR"}'), /between 1 and 5/)
  assert.throws(() => parseInput('{"board":"RX","hand":"R"}'), /R, Y, B, G or W/)
  assert.throws(() => parseInput('["RB","R"]'), /must be strings/)
  assert.throws(() => parseInput('nope'), /JSON object/)
})

test('a large input stops at the labelled visual frame budget instead of hanging', () => {
  // VISUAL LIMIT: the official maximum (16 balls, 5 in hand) is accepted by parseInput but
  // needs far more steps than a browsable trace. The solver itself is not limited.
  const parsed = parseInput('{"board":"RRBBYYGGWWRRBBYY","hand":"RBYGW"}')
  assert.throws(() => buildTrace(parsed), /VISUAL LIMIT/)
})

test('frames name known phases and existing pseudocode lines, and the last frame is the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [board, hand] of named) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ board, hand }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.value, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ board: 'RRYBBYYRR', hand: 'YBR' }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on named and random inputs', () => {
  const next = lcg(4880)
  const inputs = named.map(([board, hand]) => [board, hand])
  for (let trial = 0; trial < 60; trial++) {
    const board = randomBoard(next, 1 + (next() % 6))
    inputs.push([board, Array.from({ length: 1 + (next() % 3) }, () => 'RYBGW'[next() % 5]).join('')])
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([fewest_shots(b, h) for b, h in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach(([board, hand], index) => assert.equal(results[index], oracle(board, hand), `${board} / ${hand}`))
})
