import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: breadth-first flood fill of open cells from the same start cell.
// It does not use the robot, the backtracking, or relative coordinates.
function oracle(room) {
  const rows = room.length
  const cols = room[0].length
  let start = null
  for (let r = 0; r < rows && !start; r++) for (let c = 0; c < cols; c++) if (room[r][c] === 1) { start = [r, c]; break }
  const seen = new Set([start.join(',')])
  const queue = [start]
  while (queue.length) {
    const [r, c] = queue.shift()
    for (const [nr, nc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || room[nr][nc] !== 1) continue
      const key = `${nr},${nc}`
      if (!seen.has(key)) {
        seen.add(key)
        queue.push([nr, nc])
      }
    }
  }
  return { cleaned: [...seen].sort(), start }
}

function lcg(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state
  }
}

function randomRoom(next) {
  const rows = 1 + (next() % 6)
  const cols = 1 + (next() % 6)
  const room = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (next() % 100 < 65 ? 1 : 0)))
  if (!room.some(row => row.includes(1))) room[0][0] = 1
  return room
}

const named = [
  [[1, 1, 1, 0, 1], [1, 0, 1, 1, 1], [1, 1, 0, 1, 0], [0, 1, 1, 1, 1]],
  [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
  [[1]],
  [[1, 1, 1, 1, 1, 1]],
  [[1, 0, 1], [0, 1, 0], [1, 0, 1]],
]

test('the cleaned set equals the flood-fill component and the robot ends at its start facing up', () => {
  const next = lcg(489)
  const rooms = [...named]
  for (let trial = 0; trial < 150; trial++) rooms.push(randomRoom(next))
  for (const room of rooms) {
    const run = buildTrace(parseInput(JSON.stringify(room)))
    const expected = oracle(room)
    assert.deepEqual(run.result.cleaned, expected.cleaned, JSON.stringify(room))
    assert.equal(run.result.row, expected.start[0], 'robot row at the end')
    assert.equal(run.result.col, expected.start[1], 'robot column at the end')
    assert.equal(run.result.facing, 0, 'robot facing at the end')
  }
})

test('rejects shapes and values outside the teaching input', () => {
  assert.throws(() => parseInput('[]'), /non-empty array/)
  assert.throws(() => parseInput('[[1,1],[1]]'), /rectangular/)
  assert.throws(() => parseInput('[[1,2]]'), /only 0 \(wall\) and 1/)
  assert.throws(() => parseInput('[[0,0],[0,0]]'), /at least one open/)
  assert.throws(() => parseInput('[' + Array.from({ length: 21 }, () => '[' + Array(21).fill(1).join(',') + ']').join(',') + ']'), /VISUAL LIMIT/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and the last frame is done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const room of named) {
    const run = assertWorkspaceRun(algorithm, buildTrace(room))
    assert.equal(run.frames.at(-1).phase, 'done')
    // Robot positions in every frame are inside the room and on open cells.
    for (const frame of run.frames) {
      const { row, col } = frame.robot
      assert.equal(room[row]?.[col], 1, `robot off the open cells at frame ${frame.message}`)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(named[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution cleans the same cells against a simulated robot', () => {
  const next = lcg(4890)
  const rooms = [...named]
  for (let trial = 0; trial < 40; trial++) rooms.push(randomRoom(next))
  const harness = `${python}
import json, sys
DIRS = [(-1, 0), (0, 1), (1, 0), (0, -1)]
class Robot:
    def __init__(self, room, row, col):
        self.room, self.row, self.col, self.facing, self.cleaned = room, row, col, 0, set()
    def move(self):
        dr, dc = DIRS[self.facing]
        nr, nc = self.row + dr, self.col + dc
        if 0 <= nr < len(self.room) and 0 <= nc < len(self.room[0]) and self.room[nr][nc] == 1:
            self.row, self.col = nr, nc
            return True
        return False
    def turnRight(self):
        self.facing = (self.facing + 1) % 4
    def clean(self):
        self.cleaned.add((self.row, self.col))
out = []
for case in json.loads(sys.argv[1]):
    room = case
    start = next((r, c) for r in range(len(room)) for c in range(len(room[0])) if room[r][c] == 1)
    robot = Robot(room, start[0], start[1])
    clean_room(robot)
    out.append(sorted(f"{r},{c}" for r, c in robot.cleaned))
print(json.dumps(out))
`
  let out
  try {
    out = execFileSync('python3', ['-c', harness, JSON.stringify(rooms)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  rooms.forEach((room, index) => assert.deepEqual(results[index], oracle(room).cleaned, JSON.stringify(room)))
})
