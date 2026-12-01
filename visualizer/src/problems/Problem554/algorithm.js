// Every row's internal seams (running sums of brick widths, excluding the row end) are
// counted. A vertical line through the most common seam crosses the fewest bricks.

export const phases = [
  { id: 'iterate', label: 'Walk rows', description: 'Start each row at position 0 and walk its bricks from left to right.' },
  { id: 'edge_count', label: 'Count seams', description: 'Add each brick width to the position, then count that seam. The row end is not a seam.' },
  { id: 'find_max', label: 'Best seam', description: 'Find the seam position shared by the most rows.' },
  { id: 'result', label: 'Result', description: 'Rows minus the best seam count is the fewest bricks a line can cut.' },
]

// Official constraints: 1 <= rows <= 10^4, every row has equal total width, widths are positive,
// and at most 2 * 10^4 bricks in total. The walkthrough shows at most 12 rows and width 200 (visual limit).
export function parseInput(text) {
  let wall
  try {
    wall = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array of rows, for example [[1,2],[2,1]].')
  }
  if (!Array.isArray(wall) || wall.length === 0) throw new Error('The wall needs at least one row.')
  if (wall.length > 10000) throw new Error('The problem allows at most 10000 rows.')
  if (!wall.every(row => Array.isArray(row) && row.length >= 1 && row.every(w => Number.isInteger(w) && w >= 1 && w <= 2147483647))) {
    throw new Error('Each row must be a non-empty array of positive integer widths.')
  }
  const bricks = wall.reduce((sum, row) => sum + row.length, 0)
  if (bricks > 20000) throw new Error('The problem allows at most 20000 bricks in total.')
  const width = wall[0].reduce((a, b) => a + b, 0)
  if (!wall.every(row => row.reduce((a, b) => a + b, 0) === width)) throw new Error('Every row must have the same total width.')
  if (wall.length > 12) throw new Error('Visual limit: the walkthrough shows up to 12 rows.')
  if (width > 200) throw new Error('Visual limit: the walkthrough shows a total width up to 200.')
  return wall
}

export function buildTrace(wall) {
  const frames = []
  const edgeCount = {}
  const width = wall[0].reduce((a, b) => a + b, 0)
  const push = fields => frames.push({
    rows: wall.length, width, rowIndex: -1, position: 0, changed: null, best: null, bestPositions: [], result: undefined, why: '', compare: null,
    ...fields, edgeCount: { ...edgeCount },
  })

  push({ phase: 'iterate', activeLine: 2, why: `We walk every row and repeat the seam count until all ${wall.length} rows are read, then take the seam that the most rows share. The map starts empty.`, message: 'Start with an empty edge-count map.' })

  wall.forEach((row, rowIndex) => {
    push({ phase: 'iterate', activeLine: 4, rowIndex, position: 0, why: `Row ${rowIndex + 1} starts at position 0, the left wall. Its seams are the running sums of its bricks.`, message: `Row ${rowIndex + 1}: start at position 0.` })
    let position = 0
    for (let i = 0; i < row.length - 1; i++) {
      position += row[i]
      edgeCount[position] = (edgeCount[position] || 0) + 1
      push({ phase: 'edge_count', activeLine: 7, rowIndex, position, changed: position,
        why: `A vertical line at ${position} would pass this seam, so every row with a seam there is cut one fewer time. This row adds one to that seam.`,
        message: `Brick ${row[i]} ends at ${position}. Seam count there is now ${edgeCount[position]}.` })
    }
    push({ phase: 'iterate', activeLine: 5, rowIndex, position, why: `The inner loop stops before the last brick of row ${rowIndex + 1}. The row end is the wall edge, not a seam, so it is not counted.`, message: `Row ${rowIndex + 1} ends at the wall edge. No seam is counted there.` })
  })

  const best = Math.max(0, ...Object.values(edgeCount))
  const bestPositions = Object.keys(edgeCount).filter(key => edgeCount[key] === best).map(Number)
  push({ phase: 'find_max', activeLine: 8, best, bestPositions, rowIndex: wall.length - 1,
    why: `The seam loop is finished, so we compare the counts. The best seam is shared by ${best} row(s), and no seam can be shared by more rows than there are.`,
    compare: { left: { label: 'Rows through best seam', value: best }, right: { label: 'Rows', value: wall.length }, op: '<=', verdict: 'The best seam is at most the row count, so it is a valid cut count.' },
    message: best === 0 ? 'No internal seams. Every row must be cut.' : `Most common seam: ${best} row(s) at position ${bestPositions.join(', ')}.` })
  const result = wall.length - best
  push({ phase: 'result', activeLine: 9, best, bestPositions, rowIndex: wall.length - 1, result,
    why: `The loop stops here. Rows that do not share the best seam must each be cut once, so the fewest bricks cut is ${wall.length} − ${best} = ${result}.`,
    message: `Fewest bricks cut: ${wall.length} − ${best} = ${result}.` })
  return { input: wall, result, frames }
}

export const code = [
  'FUNCTION leastBricks(wall)',
  '  edgeCount ← empty map',
  '  FOR EACH row IN wall',
  '    position ← 0',
  '    FOR EACH brick IN row EXCEPT the last',
  '      position ← position + brick width',
  '      edgeCount[position] += 1',
  '  best ← largest value in edgeCount (0 if empty)',
  '  RETURN length(wall) − best',
]

export const python = `def leastBricks(wall):
    edge_count = {}
    for row in wall:
        position = 0
        for brick in row[:-1]:
            position += brick
            edge_count[position] = edge_count.get(position, 0) + 1
    best = max(edge_count.values(), default=0)
    return len(wall) - best`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
