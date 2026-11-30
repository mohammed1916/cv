// Row-by-row histogram: heights[c] counts consecutive 1s above and including the current row in column c.
// Each row's heights are then swept with a monotonic stack, as in the histogram problem.
// Official constraints (checked by parseInput): 1 <= rows, columns <= 200, each cell is "0" or "1".
// Visual limit (labelled, not a solver limit): the scene shows at most 12 rows and 12 columns.

export const OFFICIAL_MAX_DIMENSION = 200
export const VISUAL_LIMIT = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with all column heights at 0 and best = 0.' },
  { id: 'row_start', label: 'Read row', description: 'Move to the next row of the matrix.' },
  { id: 'height_update', label: 'Update heights', description: 'A 1 extends the column height; a 0 resets it to 0.' },
  { id: 'stack_sweep', label: 'Sweep heights', description: 'Run the histogram sweep on the current heights. Column i is read here; the final step uses height 0.' },
  { id: 'area_calc', label: 'Measure rectangle', description: 'The popped column is the height of a rectangle whose width spans the columns between its neighbours on the stack.' },
  { id: 'stack_push', label: 'Push column', description: 'Push the column index, so later columns can measure it.' },
  { id: 'row_end', label: 'Row complete', description: 'The best rectangle whose bottom edge lies in this row is known. Keep the overall best.' },
  { id: 'done', label: 'Complete', description: 'Every row has been processed. The best area is the answer.' },
]

export function parseInput(text) {
  let rows
  try {
    rows = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON matrix of rows, for example [["1","0"],["1","1"]].')
  }
  if (!Array.isArray(rows) || rows.length === 0) throw new Error('The matrix must be a non-empty array of rows.')
  if (!rows.every(Array.isArray)) throw new Error('Every row must be an array.')
  const columns = rows[0].length
  if (columns === 0) throw new Error('Rows must contain at least one cell.')
  if (!rows.every(row => row.length === columns)) throw new Error('Every row must have the same number of cells.')
  if (!rows.every(row => row.every(cell => cell === '0' || cell === '1' || cell === 0 || cell === 1))) {
    throw new Error('Every cell must be "0" or "1".')
  }
  if (rows.length > OFFICIAL_MAX_DIMENSION || columns > OFFICIAL_MAX_DIMENSION) {
    throw new Error(`The matrix may be at most ${OFFICIAL_MAX_DIMENSION} by ${OFFICIAL_MAX_DIMENSION}.`)
  }
  if (rows.length > VISUAL_LIMIT || columns > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the scene shows at most ${VISUAL_LIMIT} rows and ${VISUAL_LIMIT} columns.`)
  }
  return rows.map(row => row.map(cell => String(cell)))
}

export function buildTrace(matrix) {
  const rows = matrix.map(row => [...row])
  const m = rows.length
  const n = rows[0].length
  const frames = []
  const heights = new Array(n).fill(0)
  let best = 0
  const emit = fields => frames.push({ row: -1, col: -1, i: -1, h: null, idx: null, span: null, area: 0,
    stack: [], rowBest: 0, ...fields, matrix: rows.map(r => [...r]), heights: [...heights], best })

  emit({ why: `Heights start at zero for all ${n} columns, so no column has a run of 1s yet.`, compare: null, phase: 'init', activeLine: 3, message: `Matrix ${m} × ${n}. Start with heights = [0] × ${n} and best = 0.` })

  for (let row = 0; row < m; row++) {
    emit({ why: `Row ${row} becomes the bottom edge, so each height now counts the 1s from this row upward.`, compare: null, phase: 'row_start', activeLine: 4, row, message: `Read row ${row}: [${rows[row].join(', ')}].` })

    for (let c = 0; c < n; c++) {
      heights[c] = rows[row][c] === '1' ? heights[c] + 1 : 0
      emit({ why: rows[row][c] === '1' ? `A 1 extends column ${c}, so its run grows to ${heights[c]}.` : `A 0 breaks column ${c}, so its run resets to 0.`, compare: { left: { label: 'cell', value: rows[row][c] }, right: { label: 'needed', value: '1' }, op: rows[row][c] === '1' ? '=' : '≠', verdict: rows[row][c] === '1' ? 'A 1 extends the height.' : 'A 0 resets the height to 0.' }, phase: 'height_update', activeLine: 5, row, col: c,
        message: `Cell (${row}, ${c}) is ${rows[row][c]}, so heights[${c}] becomes ${heights[c]}.` })
    }

    const stack = []
    let rowBest = 0
    for (let i = 0; i <= n; i++) {
      const h = i < n ? heights[i] : 0
      emit({ why: i < n ? `Column ${i} has height ${h}, so it is the next bar the sweep reads.` : 'Past the last column, height 0 flushes every column still on the stack.', compare: null, phase: 'stack_sweep', activeLine: 11, row, i, h, stack: [...stack], rowBest,
        message: i < n ? `Sweep column ${i} with height ${h}.` : 'Past the last column, use height 0 to flush the stack.' })

      while (stack.length && heights[stack[stack.length - 1]] > h) {
        const idx = stack.pop()
        const left = stack.length ? stack[stack.length - 1] + 1 : 0
        const width = i - left
        const area = heights[idx] * width
        rowBest = Math.max(rowBest, area)
        emit({ why: `Column ${idx} (height ${heights[idx]}) is taller than the incoming height ${h}, so its rectangle ends at column ${i - 1}.`, compare: { left: { label: 'popped height', value: heights[idx] }, right: { label: 'incoming height', value: h }, op: heights[idx] > h ? '>' : '≤', verdict: 'Taller, so its rectangle ends here.' }, phase: 'area_calc', activeLine: 13, row, i, h, idx, area, rowBest, stack: [...stack],
          span: { left, right: i - 1 },
          message: `Pop column ${idx} (height ${heights[idx]}). Columns ${left}..${i - 1} give width ${width}, area ${area}.` })
      }

      if (i < n) {
        stack.push(i)
        emit({ why: `Column ${i} (height ${h}) waits on the stack, because later columns may still extend it.`, compare: null, phase: 'stack_push', activeLine: 15, row, i, h, stack: [...stack], rowBest,
          message: `Push column ${i}. Stack from bottom to top: [${stack.join(', ')}].` })
      }
    }

    best = Math.max(best, rowBest)
    emit({ why: `Row ${row} gives a best of ${rowBest}, which is checked against the overall best.`, compare: { left: { label: 'row best', value: rowBest }, right: { label: 'best so far', value: best }, op: rowBest === best ? '=' : '<', verdict: rowBest === best ? 'Equal, so the overall best is unchanged.' : 'Smaller, so the overall best stays.' }, phase: 'row_end', activeLine: 6, row, rowBest, message: `Row ${row} gives a best of ${rowBest} for rectangles with their bottom edge here. Best so far: ${best}.` })
  }

  emit({ why: `All ${m} rows are processed, so ${best} is the largest rectangle of 1s.`, compare: null, phase: 'done', activeLine: 7, row: m, message: `Done. The largest rectangle of 1s has area ${best}.` })
  return { input: rows, result: best, frames }
}

export const code = [
  'FUNCTION maximalRectangle(matrix)',
  '  IF matrix is empty THEN RETURN 0',
  '  heights ← zeros(columns); best ← 0',
  '  FOR EACH row IN matrix',
  '    FOR c FROM 0 TO columns − 1: heights[c] ← heights[c] + 1 if row[c] = "1", else 0',
  '    best ← max(best, histogramArea(heights))',
  '  RETURN best',
  '',
  'FUNCTION histogramArea(heights)',
  '  stack ← empty; bestHere ← 0',
  '  FOR i FROM 0 TO columns (height 0 at i = columns)',
  '    WHILE stack is not empty AND heights[top] > h',
  '      idx ← POP stack; width ← i − (new top + 1, or 0)',
  '      bestHere ← max(bestHere, heights[idx] × width)',
  '    IF i < columns THEN PUSH i onto stack',
  '  RETURN bestHere',
]

export const python = `def maximal_rectangle(matrix):
    if not matrix:
        return 0
    columns = len(matrix[0])
    heights = [0] * columns
    best = 0
    for row in matrix:
        for c in range(columns):
            heights[c] = heights[c] + 1 if row[c] == "1" else 0
        best = max(best, histogram_area(heights))
    return best

def histogram_area(heights):
    stack = []
    best_here = 0
    for i in range(len(heights) + 1):
        h = heights[i] if i < len(heights) else 0
        while stack and heights[stack[-1]] > h:
            idx = stack.pop()
            width = i - (stack[-1] + 1 if stack else 0)
            best_here = max(best_here, heights[idx] * width)
        if i < len(heights):
            stack.append(i)
    return best_here`

// Pseudocode line -> Python line. Pseudocode line 8 is blank and is not used by any frame.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 7, 5: 9, 6: 10, 7: 11, 9: 13, 10: 14, 11: 16, 12: 18, 13: 19, 14: 21, 15: 23, 16: 24 }
