export function parseInput(text) {
  const g = JSON.parse(text)
  if (!Array.isArray(g) || g.length < 1 || g.length > 10 || !g.every(r => Array.isArray(r) && r.length === g[0].length && r.length >= 1 && r.length <= 10 && r.every(v => Number.isInteger(v) && v >= 0 && v <= 15))) {
    throw new Error('Enter a rectangular JSON grid of 1-10 rows and 1-10 columns with integers 0-15 (visualization cap: 10x10).')
  }
  return g
}
export function buildTrace(grid) {
  const R = grid.length, C = grid[0].length
  const frames = [{ phase: 'start', pythonLine: 2, activeLine: 2, r: -1, c: -1, count: 0, found: [], why: 'We slide a 3x3 window over every position and repeat one check: is this window a magic square? The loop stops after the last window fits. Here we only set up the grid size and a count of zero.', compare: null, message: `Grid is ${R}x${C}. Every 3x3 window with top-left (r, c) where r is at most ${R - 3} and c is at most ${C - 3} is a candidate.` }]
  let count = 0
  const found = []
  for (let r = 0; r + 2 < R; r++) for (let c = 0; c + 2 < C; c++) {
    const cells = []
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) cells.push(grid[r + i][c + j])
    const snap = (phase, line, py, message, ok, why, compare = null) => frames.push({ phase, activeLine: line, pythonLine: py, r, c, count, found: [...found], ok, cells, message, why, compare })
    snap('window', 4, 5, `Examine the window with top-left (${r}, ${c}).`, undefined, `Now the window at (${r}, ${c}) is the one under test. Its nine cells are the candidates for a magic square.`)
    const centre = grid[r + 1][c + 1]
    if (centre !== 5) {
      snap('reject', 5, 7, `Centre is ${centre}, not 5. In any 1-9 magic square the centre must be 5 (it lies on 4 lines summing to 15), so reject.`, false,
        `The centre cell of this window is ${centre}. A 1-9 magic square must have 5 in the middle, so this window is rejected without checking anything else.`,
        { left: { label: 'Centre', value: centre }, right: { label: 'Required', value: 5 }, op: '≠', verdict: 'Reject this window.' })
      continue
    }
    const sorted = [...cells].sort((a, b) => a - b)
    if (sorted.some((v, i) => v !== i + 1)) {
      snap('reject', 7, 10, `Cells sorted are [${sorted.join(', ')}], not exactly 1..9, so reject.`, false,
        `Sorting the nine cells gives [${sorted.join(', ')}]. A magic square of 1-9 must hold each digit exactly once, so any other mix is rejected.`,
        { left: { label: 'Sorted cells', value: sorted.join(' ') }, right: { label: 'Required', value: '1 2 3 4 5 6 7 8 9' }, op: '≠', verdict: 'Reject this window.' })
      continue
    }
    const rows = [0, 1, 2].map(i => cells[i * 3] + cells[i * 3 + 1] + cells[i * 3 + 2])
    const cols = [0, 1, 2].map(j => cells[j] + cells[j + 3] + cells[j + 6])
    const diags = [cells[0] + cells[4] + cells[8], cells[2] + cells[4] + cells[6]]
    const sums = [...rows, ...cols, ...diags]
    if (sums.every(x => x === 15)) {
      count++; found.push([r, c])
      snap('accept', 9, 15, `Rows ${rows}, columns ${cols}, diagonals ${diags}: all equal 15. Magic square number ${count}.`, true,
        `All eight lines add to 15, so this window is a magic square. It is counted as number ${count}.`,
        { left: { label: 'Each line sum', value: 15 }, right: { label: 'Required', value: 15 }, op: '=', verdict: 'Accept this window.' })
    } else {
      const bad = sums.find(x => x !== 15)
      snap('reject', 9, 14, `Sums rows ${rows}, columns ${cols}, diagonals ${diags} are not all 15, so reject.`, false,
        `The digits are 1-9, but one line totals ${bad} instead of 15. The line check decides the window, so it is rejected.`,
        { left: { label: 'Line sum', value: bad }, right: { label: 'Required', value: 15 }, op: '≠', verdict: 'Reject this window.' })
    }
  }
  frames.push({ phase: 'done', pythonLine: 16, activeLine: 10, r: -1, c: -1, count, found: [...found], why: 'The loops stop here because every 3x3 window has been checked. The count is the number of windows that passed every check.', compare: null, message: `Found ${count} magic square${count === 1 ? '' : 's'}.` })
  return { input: grid.map(r => [...r]), result: count, frames }
}
export const code = `function numMagicSquaresInside(grid)
  set R to the number of rows and C to the number of columns
  set count to 0
  for each top-left corner (r, c) where a 3x3 window fits
    if the centre grid[r+1][c+1] is not 5 then skip this window
    collect the 9 cells of the window and sort them
    if the sorted cells are not exactly 1 through 9 then skip this window
    compute the three row sums, three column sums and two diagonal sums
    if all eight sums equal 15 then increment count
  return count`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def num_magic_squares_inside(grid):
    R, C = len(grid), len(grid[0])
    count = 0
    for r in range(R - 2):
        for c in range(C - 2):
            if grid[r + 1][c + 1] != 5:
                continue
            cells = [grid[r + i][c + j] for i in range(3) for j in range(3)]
            if sorted(cells) != list(range(1, 10)):
                continue
            rows = [sum(cells[i * 3:i * 3 + 3]) for i in range(3)]
            cols = [sum(cells[j::3]) for j in range(3)]
            diags = [cells[0] + cells[4] + cells[8], cells[2] + cells[4] + cells[6]]
            if all(s == 15 for s in rows + cols + diags):
                count += 1
    return count
`
