// Dungeon game: work backwards from the exit. dp[r][c] is the least health needed on entering
// cell (r, c) so that the knight stays alive from there on. Sentinels outside the grid make the
// exit cell require at least 1 health.

export const phases = [
  { id: 'init', label: 'Start', description: 'Build a table with one extra row and column. Set the exit sentinels to 1.' },
  { id: 'need', label: 'Health needed', description: 'Take the smaller requirement of the cell below and the cell to the right, then subtract this room.' },
  { id: 'clamp', label: 'Clamp to 1', description: 'Health never drops below 1, so the requirement is at least 1.' },
  { id: 'done', label: 'Answer', description: 'dp[0][0] is the least starting health that reaches the exit alive.' },
]

// Official bounds (verified against the local statement archive): 1 <= m, n <= 200 and
// -1000 <= dungeon[i][j] <= 1000. Only the rectangular integer grid is checked here.
export function parseInput(text) {
  let grid
  try {
    grid = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of rows, for example [[0]].')
  }
  if (!Array.isArray(grid) || grid.length === 0 || !grid.every(Array.isArray)) {
    throw new Error('The dungeon must be a non-empty array of rows.')
  }
  const width = grid[0].length
  if (width === 0 || grid.some(row => row.length !== width)) throw new Error('Every row must have the same nonzero length.')
  if (grid.length > 200 || width > 200) throw new Error('The official dungeon is at most 200 by 200.')
  for (const row of grid) {
    for (const value of row) {
      if (!Number.isInteger(value) || value < -1000 || value > 1000) throw new Error('Each room value must be an integer from -1000 to 1000.')
    }
  }
  return grid
}

// Solver with no visual limit, used for checks and for any trace size.
export function minimumHealth(dungeon) {
  const R = dungeon.length
  const C = dungeon[0].length
  const dp = Array.from({ length: R + 1 }, () => Array(C + 1).fill(Infinity))
  dp[R][C - 1] = 1
  dp[R - 1][C] = 1
  for (let r = R - 1; r >= 0; r--) {
    for (let c = C - 1; c >= 0; c--) {
      const need = Math.min(dp[r + 1][c], dp[r][c + 1]) - dungeon[r][c]
      dp[r][c] = Math.max(need, 1)
    }
  }
  return dp[0][0]
}

// Teaching trace limit (visual only): the frame stores a full table copy, so the walkthrough is
// limited to 400 rooms. minimumHealth itself has no such limit.
export const VISUAL_ROOM_LIMIT = 400

export function buildTrace(dungeon) {
  const R = dungeon.length
  const C = dungeon[0].length
  if (R * C > VISUAL_ROOM_LIMIT) {
    throw new Error(`Visual trace limit: step-through supports up to ${VISUAL_ROOM_LIMIT} rooms (this grid has ${R * C}).`)
  }
  const frames = []
  const dp = Array.from({ length: R + 1 }, () => Array(C + 1).fill(Infinity))
  dp[R][C - 1] = 1
  dp[R - 1][C] = 1
  const table = () => dp.map(row => [...row])
  frames.push({ phase: 'init', activeLine: 4, why: 'We do this step and repeat it until every room has its requirement, working back from the exit to the top-left. The sentinels say the exit itself needs at least 1 health.', cell: null, below: null, right: null, need: null,
    dp: table(), message: `Table ${R} by ${C}. Sentinels: the exit needs 1 from its right and below neighbours.` })

  for (let r = R - 1; r >= 0; r--) {
    for (let c = C - 1; c >= 0; c--) {
      const below = dp[r + 1][c]
      const right = dp[r][c + 1]
      const need = Math.min(below, right) - dungeon[r][c]
      frames.push({ phase: 'need', activeLine: 7, why: `Room (${r},${c}) holds ${dungeon[r][c]}. The knight can leave it down or right, so the cheaper onward need, ${show(Math.min(below, right))}, decides how much health this room needs.`, compare: { left: { label: 'Below need', value: below }, right: { label: 'Right need', value: right }, op: below <= right ? '<=' : '>', verdict: below <= right ? 'Moving down needs less health.' : 'Moving right needs less health.' }, cell: [r, c], below, right, need, value: dungeon[r][c],
        dp: table(), message: `Room (${r},${c}) = ${dungeon[r][c]}. min(${show(below)}, ${show(right)}) - ${dungeon[r][c]} = ${need}.` })
      dp[r][c] = Math.max(need, 1)
      frames.push({ phase: 'clamp', activeLine: 8, why: `Entering with ${need} health is ${need < 1 ? 'not allowed, because the knight must always have at least 1 health. The need is raised to 1.' : 'allowed, since it is already at least 1, so the need stays as it is.'}`, compare: { left: { label: 'Requirement', value: need }, right: { label: 'Minimum health', value: 1 }, op: need < 1 ? '<' : '>=', verdict: need < 1 ? 'The requirement is raised to 1.' : 'The requirement already holds.' }, cell: [r, c], below, right, need, value: dungeon[r][c],
        dp: table(), message: `dp[${r}][${c}] = max(${need}, 1) = ${dp[r][c]}.` })
    }
  }
  const answer = dp[0][0]
  frames.push({ phase: 'done', activeLine: 9, why: `Every room now has its requirement. dp[0][0] = ${answer} is the least health the knight needs at the start.`, cell: [0, 0], below: null, right: null, need: null, value: null,
    dp: table(), message: `Least starting health = dp[0][0] = ${answer}.` })
  return { input: dungeon, result: answer, frames }
}

function show(value) {
  return Number.isFinite(value) ? String(value) : '∞'
}

export const code = [
  'FUNCTION calculateMinimumHP(dungeon)',
  '  R, C ← number of rows and columns of dungeon',
  '  dp ← (R+1) by (C+1) table filled with infinity',
  '  dp[R][C-1] ← 1 and dp[R-1][C] ← 1 (exit sentinels)',
  '  FOR r FROM R-1 DOWN TO 0',
  '    FOR c FROM C-1 DOWN TO 0',
  '      need ← min(dp[r+1][c], dp[r][c+1]) - dungeon[r][c]',
  '      dp[r][c] ← max(need, 1)',
  '  RETURN dp[0][0]',
]

export const python = `def calculate_minimum_hp(dungeon):
    m, n = len(dungeon), len(dungeon[0])
    dp = [[float('inf')] * (n + 1) for _ in range(m + 1)]
    dp[m][n - 1] = dp[m - 1][n] = 1
    for r in range(m - 1, -1, -1):
        for c in range(n - 1, -1, -1):
            need = min(dp[r + 1][c], dp[r][c + 1]) - dungeon[r][c]
            dp[r][c] = max(need, 1)
    return dp[0][0]`

// Pseudocode line -> Python line. Python line numbers match the pseudocode one-for-one.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
