// Bottom-up dynamic programming over a triangle, using one 1D array that is
// overwritten row by row: dp[j] holds the cheapest path sum from the current row's cell j down to the base.

export const phases = [
  { id: 'init', label: 'Base row', description: 'Copy the bottom row into dp: a bottom cell\'s cheapest sum is its own value.' },
  { id: 'compare', label: 'Compare children', description: 'For cell (i, j), compare the two adjacent children in row i+1, dp[j] and dp[j+1].' },
  { id: 'update', label: 'Relax cell', description: 'Store triangle[i][j] plus the smaller child into dp[j].' },
  { id: 'done', label: 'Answer', description: 'dp[0] is the minimum path sum from the top to the bottom.' },
]

// Official constraints: 1 <= rows <= 200, row r has r+1 integers, each in [-10^4, 10^4].
const MAX_ROWS = 200
const MAX_ABS = 10000

export function parseInput(input) {
  let rows = input
  if (typeof input === 'string') {
    const trimmed = input.trim()
    if (!trimmed) throw new Error('Enter the triangle as a JSON array of rows.')
    try {
      rows = JSON.parse(trimmed)
    } catch {
      throw new Error('The triangle must be valid JSON, for example [[2],[3,4]].')
    }
  }
  if (!Array.isArray(rows)) throw new Error('The triangle must be an array of rows.')
  if (rows.length < 1) throw new Error('The triangle needs at least one row.')
  if (rows.length > MAX_ROWS) throw new Error(`The triangle has at most ${MAX_ROWS} rows.`)
  rows.forEach((row, r) => {
    if (!Array.isArray(row)) throw new Error(`Row ${r} must be an array.`)
    if (row.length !== r + 1) throw new Error(`Row ${r} must contain exactly ${r + 1} values.`)
    row.forEach((value, c) => {
      if (!Number.isInteger(value)) throw new Error(`Value at row ${r}, column ${c} must be an integer.`)
      if (Math.abs(value) > MAX_ABS) throw new Error(`Value at row ${r}, column ${c} must be between -10000 and 10000.`)
    })
  })
  return rows.map(row => [...row])
}

export function buildTrace(triangle) {
  const n = triangle.length
  const frames = []

  // Choice table for reconstructing one optimal route after the DP finishes.
  const best = triangle.map(row => [...row])
  const nextCol = triangle.map((row, r) => new Array(row.length).fill(0))
  for (let r = n - 2; r >= 0; r--) {
    for (let c = 0; c <= r; c++) {
      const left = best[r + 1][c]
      const right = best[r + 1][c + 1]
      nextCol[r][c] = left <= right ? c : c + 1
      best[r][c] = triangle[r][c] + Math.min(left, right)
    }
  }
  const route = [{ row: 0, col: 0 }]
  for (let r = 0, c = 0; r < n - 1; r++) {
    c = nextCol[r][c]
    route.push({ row: r + 1, col: c })
  }
  const minTotal = best[0][0]

  const dp = [...triangle[n - 1]]
  frames.push({
    phase: 'init', activeLine: 3, currentRow: n - 1, currentCol: -1, dp: [...dp], comparing: null, highlightRoute: [],
    message: `Copy the bottom row into dp: [${dp.join(', ')}].`,
    explanation: `At the bottom row (row ${n - 1}) each cell's cheapest path is just its own value.`,
    why: `We do this step and repeat it until the top cell holds the answer. The bottom row has no children below it, so each cell starts with its own value: dp = [${dp.join(', ')}].`,
    compare: null,
  })

  for (let i = n - 2; i >= 0; i--) {
    for (let j = 0; j <= i; j++) {
      const left = dp[j]
      const right = dp[j + 1]
      const chosen = left <= right ? 0 : 1
      const comparing = {
        row: i, col: j,
        left: { row: i + 1, col: j, val: left },
        right: { row: i + 1, col: j + 1, val: right },
        chosen,
      }
      frames.push({
        phase: 'compare', activeLine: 6, currentRow: i, currentCol: j, dp: [...dp], comparing, highlightRoute: [],
        message: `Cell (${i}, ${j}) compares dp[${j}] = ${left} with dp[${j + 1}] = ${right}.`,
        explanation: `The two children of (${i}, ${j}) are (${i + 1}, ${j}) and (${i + 1}, ${j + 1}). The smaller one is ${Math.min(left, right)}.`,
        why: `Cell (${i}, ${j}) can only continue to child (${i + 1}, ${j}) with ${left} or child (${i + 1}, ${j + 1}) with ${right}, so the smaller of ${left} and ${right} is the one to keep.`,
        compare: { left: { label: `dp[${j}]`, value: left }, right: { label: `dp[${j + 1}]`, value: right }, op: '<=', verdict: left <= right ? 'Left child is cheaper.' : 'Right child is cheaper.' },
      })
      dp[j] = triangle[i][j] + Math.min(left, right)
      frames.push({
        phase: 'update', activeLine: 6, currentRow: i, currentCol: j, dp: [...dp], comparing, highlightRoute: [],
        message: `dp[${j}] = ${triangle[i][j]} + min(${left}, ${right}) = ${dp[j]}.`,
        explanation: `The cheapest path from (${i}, ${j}) to the bottom costs ${dp[j]}.`,
        why: `Add the cell value ${triangle[i][j]} to the kept child ${Math.min(left, right)}, giving ${dp[j]}. dp[${j}] now holds the cheapest sum from (${i}, ${j}) to the bottom.`,
        compare: null,
      })
    }
  }

  frames.push({
    phase: 'done', activeLine: 7, currentRow: 0, currentCol: 0, dp: [...dp], comparing: null, highlightRoute: route,
    message: `Minimum path sum is ${dp[0]}.`,
    explanation: `The highlighted route is one path that achieves this minimum.`,
    why: `The loops stop here because row 0 has been reached. The top cell holds ${dp[0]}, the smallest total over all top-to-bottom paths, so dp[0] is returned.`,
    compare: null,
  })

  return { input: triangle, result: dp[0], frames, bestPath: route, minTotal }
}

// Compatibility wrapper used by the narrative tests.
export function buildTriangleStory(input) {
  const run = buildTrace(parseInput(input))
  return { triangle: run.input, minTotal: run.result, bestPath: run.bestPath, frames: run.frames }
}

export const code = [
  'FUNCTION minimumTotal(triangle)',
  '  IF triangle is empty THEN RETURN 0',
  '  dp ← copy of the bottom row',
  '  FOR row FROM the second-last row UP TO the top',
  '    FOR each column j of row',
  '      dp[j] ← triangle[row][j] + min(dp[j], dp[j+1])',
  '  RETURN dp[0]',
]

export const python = `def minimum_total(triangle):
    if not triangle:
        return 0
    dp = triangle[-1][:]
    for i in range(len(triangle) - 2, -1, -1):
        for j in range(len(triangle[i])):
            dp[j] = triangle[i][j] + min(dp[j], dp[j + 1])
    return dp[0]`

export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8 }
