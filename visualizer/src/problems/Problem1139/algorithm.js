// Original teaching model. The sample grids are invented for this visualization.
// Run lengths are precomputed once; each top-left corner then tests square sides from largest to smallest.

export const phases = [
  { id: 'runs', label: 'Runs', description: 'Measure how far ones continue to the right and downward from every cell.' },
  { id: 'corners', label: 'Corners', description: 'Pick a top-left corner and the largest side its two runs allow.' },
  { id: 'check', label: 'Border check', description: 'Confirm the bottom and right edges of a candidate square.' },
  { id: 'done', label: 'Result', description: 'Report the area of the largest square whose border is all ones.' },
]

export const code = `function largestBorderedSquare(grid) {
  const n = grid.length
  const m = grid[0].length
  const right = Array.from({ length: n }, () => Array(m).fill(0))
  const down = Array.from({ length: n }, () => Array(m).fill(0))
  for (let i = 0; i < n; i++) {
    for (let j = m - 1; j >= 0; j--) right[i][j] = grid[i][j] ? (j + 1 < m ? right[i][j + 1] : 0) + 1 : 0
  }
  for (let i = n - 1; i >= 0; i--) {
    for (let j = 0; j < m; j++) down[i][j] = grid[i][j] ? (i + 1 < n ? down[i + 1][j] : 0) + 1 : 0
  }
  let best = 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (!grid[i][j]) continue
      const limit = Math.min(right[i][j], down[i][j])
      for (let size = limit; size > best; size--) {
        if (right[i + size - 1][j] >= size && down[i][j + size - 1] >= size) {
          best = size
          break
        }
      }
    }
  }
  return best * best
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const pyAt = key => python.split('\n').findIndex(l => l.includes(key)) + 1
const at = key => {
  const index = code.findIndex(line => line.text.includes(key))
  if (index < 0) throw new Error(`Missing code line: ${key}`)
  return index + 1
}
export const python = `def largest_bordered_square(grid):
    n, m = len(grid), len(grid[0])
    right = [[0] * (m + 1) for _ in range(n + 1)]
    down = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            if grid[i][j]:
                right[i][j] = right[i][j + 1] + 1
                down[i][j] = down[i + 1][j] + 1
    best = 0
    for i in range(n):
        for j in range(m):
            if not grid[i][j]:
                continue
            for size in range(min(right[i][j], down[i][j]), best, -1):
                if right[i + size - 1][j] >= size and down[i][j + size - 1] >= size:
                    best = size
                    break
    return best * best`

export const inputLabel = 'Grid of 0s and 1s (JSON array of rows)'
export const complexity = 'Run lengths take O(rows × columns). The corner checks take O(rows × columns × side) in the worst case.'
export const examples = [
  { label: 'Sample', input: '[[1,1,1,0,1],[1,0,1,1,1],[1,1,1,1,0],[0,1,1,1,1],[1,1,0,1,1]]' },
  { label: 'Single one', input: '[[0,0],[0,1]]' },
  { label: 'No ones', input: '[[0,0],[0,0]]' },
  { label: 'All ones 2x2', input: '[[1,1],[1,1]]' },
  { label: 'Single row', input: '[[1,0,1,1]]' },
  { label: 'Long run: 8x8 grid', input: '[[1,1,1,1,1,1,1,0],[0,1,0,1,0,1,1,1],[1,0,1,0,1,0,1,1],[1,1,1,1,0,1,0,1],[0,1,1,0,1,1,1,0],[1,1,1,1,1,1,0,1],[1,1,0,0,0,0,1,1],[0,1,1,1,0,0,0,0]]' },
]

export function parseInput(text) {
  const grid = JSON.parse(text)
  if (!Array.isArray(grid) || grid.length < 1 || grid.length > 8 || !Array.isArray(grid[0])) throw new Error('Enter a JSON array of 1 to 8 rows.')
  const width = grid[0].length
  if (width < 1 || width > 8) throw new Error('Each row needs 1 to 8 cells.')
  grid.forEach((row, i) => {
    if (!Array.isArray(row) || row.length !== width) throw new Error(`Row ${i + 1} must have ${width} cells, the same as row 1.`)
    row.forEach(cell => { if (cell !== 0 && cell !== 1) throw new Error('Cells must be 0 or 1.') })
  })
  return grid
}

export function buildTrace(grid) {
  const n = grid.length, m = grid[0].length
  const right = grid.map(row => row.map(() => 0))
  const down = grid.map(row => row.map(() => 0))
  const frames = []
  const snap = extra => ({ grid, right: right.map(row => [...row]), down: down.map(row => [...row]), corner: null, size: null, best: 0, ...extra })
  const push = (phase, key, pyKey, message, extra = {}, narr = {}) => frames.push({ phase, activeLine: at(key), pythonLine: pyAt(pyKey), message, snapshot: snap(extra), why: narr.why ?? '', compare: narr.compare ?? null })

  push('runs', 'right[i][j] = grid[i][j]', 'right[i][j] = right[i][j + 1] + 1', `The grid has ${n} rows and ${m} columns. Start with the run of ones going right, scanning each row from its last cell.`, {},
    { why: `We repeat for every row, then for every column, so each cell learns its run lengths before any square is tested. This first frame is the start of the right-run scan on a ${n} by ${m} grid.` })
  for (let i = 0; i < n; i++) {
    for (let j = m - 1; j >= 0; j--) right[i][j] = grid[i][j] ? (j + 1 < m ? right[i][j + 1] : 0) + 1 : 0
    push('runs', 'right[i][j] = grid[i][j]', 'right[i][j] = right[i][j + 1] + 1', `Row ${i} is finished. Each one adds one to the run that starts in the next cell.`, {},
      { why: `Row ${i} is done, so every cell in it now holds how many ones run to its right, up to the edge. The loop moves to row ${i + 1} next.` })
  }
  for (let i = n - 1; i >= 0; i--) {
    for (let j = 0; j < m; j++) down[i][j] = grid[i][j] ? (i + 1 < n ? down[i + 1][j] : 0) + 1 : 0
    push('runs', 'down[i][j] = grid[i][j]', 'down[i][j] = down[i + 1][j] + 1', `Row ${i}, scanned from the bottom: each one extends the column run that starts in the row below.`, {},
      { why: `Row ${i} is scanned from the bottom, so each one reads the downward run already stored in row ${i + 1}. The result is how many ones run down from this cell.` })
  }

  let best = 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (!grid[i][j]) continue
      const limit = Math.min(right[i][j], down[i][j])
      push('corners', 'const limit = Math.min', 'for j in range(m)', `Top-left corner (row ${i}, column ${j}) holds a one. Its top and left edges allow a side up to ${limit}.`, { corner: [i, j] },
        { why: `The corner at row ${i}, column ${j} holds a one, so it can start a square. Its right run and down run cap the side at ${limit}, so larger sides are impossible here.` })
      for (let size = limit; size > best; size--) {
        const bottomOk = right[i + size - 1][j] >= size
        const rightOk = down[i][j + size - 1] >= size
        push('check', 'if (right[i + size - 1][j]', 'for size in range', `Test side ${size}. The bottom edge run is ${right[i + size - 1][j]} and the right edge run is ${down[i][j + size - 1]}; each must reach ${size}.`, { corner: [i, j], size },
          { why: `We try the largest side first and shrink it. For side ${size}, the bottom edge needs ${size} ones to the right and the right edge needs ${size} ones downward.`,
            compare: { left: { label: 'Bottom edge run', value: right[i + size - 1][j] }, right: { label: 'Side needed', value: size }, op: bottomOk ? '>=' : '<', verdict: bottomOk ? (rightOk ? 'The bottom edge is long enough. The right edge is checked next and also passes.' : 'The bottom edge is long enough, but the right edge is too short.') : 'The bottom edge is too short, so this side fails.' } })
        if (bottomOk && rightOk) {
          best = size
          push('corners', 'best = size', 'best = size', `Side ${size} works, so the best square now has area ${best * best}.`, { corner: [i, j], size, best },
            { why: `Both edges reach ${size}, so the whole border is ones. The loop for this corner stops here because a larger side was already ruled out, and the best side is now ${size}.` })
          break
        }
      }
    }
  }

  const result = best * best
  push('done', 'return best * best', 'return best * best', `The largest square with an all-ones border has side ${best}, so its area is ${result}.`, { best },
    { why: `The loop stops here because every one in the grid has been tried as a top-left corner. The best side found is ${best}, so the area is ${result}.` })
  return { input: grid, result, frames }
}
