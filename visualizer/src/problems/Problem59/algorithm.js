// Fill the outer ring clockwise (top row, right column, bottom row, left column), then shrink the
// unfilled rectangle by one on each side and repeat until nothing is left.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an n by n grid of zeros and set the four boundaries to the full square.' },
  { id: 'check', label: 'Check boundaries', description: 'While the unfilled rectangle is not empty, fill another ring.' },
  { id: 'fill_top', label: 'Fill top row', description: 'Write left to right along the top boundary.' },
  { id: 'shrink_top', label: 'Move top inward', description: 'The top row is finished, so the top boundary moves down.' },
  { id: 'fill_right', label: 'Fill right column', description: 'Write top to bottom along the right boundary.' },
  { id: 'shrink_right', label: 'Move right inward', description: 'The right column is finished, so the right boundary moves left.' },
  { id: 'check_bottom', label: 'Check bottom row', description: 'A bottom row exists only if the top boundary is still above the bottom one.' },
  { id: 'fill_bottom', label: 'Fill bottom row', description: 'Write right to left along the bottom boundary.' },
  { id: 'shrink_bottom', label: 'Move bottom inward', description: 'The bottom row is finished, so the bottom boundary moves up.' },
  { id: 'check_left', label: 'Check left column', description: 'A left column exists only if the left boundary is still left of the right one.' },
  { id: 'fill_left', label: 'Fill left column', description: 'Write bottom to top along the left boundary.' },
  { id: 'shrink_left', label: 'Move left inward', description: 'The left column is finished, so the left boundary moves right.' },
  { id: 'done', label: 'Complete', description: 'Every cell holds a value in clockwise spiral order.' },
]

// Official constraint: 1 <= n <= 20.
export function parseInput(text) {
  const raw = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (!/^\d+$/.test(raw)) throw new Error('Enter an integer n between 1 and 20.')
  const n = Number(raw)
  if (n < 1 || n > 20) throw new Error('n must be between 1 and 20.')
  return n
}

export function buildTrace(n) {
  const frames = []
  const matrix = Array.from({ length: n }, () => Array(n).fill(0))
  const snapshot = () => matrix.map(row => [...row])
  let top = 0
  let bottom = n - 1
  let left = 0
  let right = n - 1
  let num = 1
  const WHY = {
    init: 'The spiral starts with an empty square and boundaries that cover the whole grid.',
    check: 'The loop only runs while the unfilled rectangle still has rows and columns.',
    fill_top: 'Filling the top row first continues the clockwise path from the top-left corner.',
    shrink_top: 'The top row is done, so it is removed from the unfilled rectangle.',
    fill_right: 'The right column runs down from the row below the top row, continuing the spiral.',
    shrink_right: 'The right column is done, so it is removed from the unfilled rectangle.',
    check_bottom: 'A bottom row is only a new row if it sits below the top row.',
    fill_bottom: 'The bottom row is written right to left, continuing the clockwise path.',
    shrink_bottom: 'The bottom row is done, so it is removed from the unfilled rectangle.',
    check_left: 'A left column is only new if it sits left of the right column.',
    fill_left: 'The left column is written bottom to top, closing the ring.',
    shrink_left: 'The left column is done, so the next ring starts one step inside.',
    done: 'Every cell has a value, so the spiral is complete.',
  }
  const push = fields => frames.push({ matrix: snapshot(), top, bottom, left, right, num, cell: null, why: WHY[fields.phase], compare: null, ...fields })

  push({ phase: 'init', activeLine: 2, message: `Create a ${n}×${n} grid of zeros.` })
  push({ phase: 'init', activeLine: 3, message: `Boundaries: top=${top}, bottom=${bottom}, left=${left}, right=${right}. Next value is ${num}.` })

  while (top <= bottom && left <= right) {
    push({ phase: 'check', activeLine: 4, message: `Unfilled rectangle rows ${top}..${bottom}, columns ${left}..${right}.`,
      why: `The loop continues while top (${top}) ≤ bottom (${bottom}) and left (${left}) ≤ right (${right}).`,
      compare: { left: { label: 'Top', value: top }, right: { label: 'Bottom', value: bottom }, op: '<=', verdict: 'Rows remain, so the ring continues.' } })

    for (let j = left; j <= right; j++) {
      matrix[top][j] = num
      num++
      push({ phase: 'fill_top', activeLine: 5, cell: [top, j], message: `Write ${matrix[top][j]} at row ${top}, column ${j}.`,
        why: `Column ${j} of the top row (${top}) is the next cell on the clockwise path, so it gets ${matrix[top][j]}.` })
    }
    top++
    push({ phase: 'shrink_top', activeLine: 6, message: `Top boundary moves down to ${top}.`,
      why: `Row ${top - 1} is full, so the unfilled rectangle now starts at row ${top}.` })

    for (let i = top; i <= bottom; i++) {
      matrix[i][right] = num
      num++
      push({ phase: 'fill_right', activeLine: 7, cell: [i, right], message: `Write ${matrix[i][right]} at row ${i}, column ${right}.`,
        why: `Row ${i} of the right column (${right}) continues the spiral downward, so it gets ${matrix[i][right]}.` })
    }
    right--
    push({ phase: 'shrink_right', activeLine: 8, message: `Right boundary moves left to ${right}.`,
      why: `Column ${right + 1} is full, so the unfilled rectangle now ends at column ${right}.` })

    push({ phase: 'check_bottom', activeLine: 9, message: `Is top (${top}) ≤ bottom (${bottom})? ${top <= bottom ? 'Yes, fill the bottom row.' : 'No, skip the bottom row.'}`,
      compare: { left: { label: 'Top', value: top }, right: { label: 'Bottom', value: bottom }, op: top <= bottom ? '<=' : '>', verdict: top <= bottom ? 'Yes, fill the bottom row.' : 'No, skip the bottom row.' } })
    if (top <= bottom) {
      for (let j = right; j >= left; j--) {
        matrix[bottom][j] = num
        num++
        push({ phase: 'fill_bottom', activeLine: 10, cell: [bottom, j], message: `Write ${matrix[bottom][j]} at row ${bottom}, column ${j}.`,
          why: `Column ${j} of the bottom row (${bottom}) is written right to left, so it gets ${matrix[bottom][j]}.` })
      }
      bottom--
      push({ phase: 'shrink_bottom', activeLine: 11, message: `Bottom boundary moves up to ${bottom}.` })
    }

    push({ phase: 'check_left', activeLine: 12, message: `Is left (${left}) ≤ right (${right})? ${left <= right ? 'Yes, fill the left column.' : 'No, skip the left column.'}`,
      compare: { left: { label: 'Left', value: left }, right: { label: 'Right', value: right }, op: left <= right ? '<=' : '>', verdict: left <= right ? 'Yes, fill the left column.' : 'No, skip the left column.' } })
    if (left <= right) {
      for (let i = bottom; i >= top; i--) {
        matrix[i][left] = num
        num++
        push({ phase: 'fill_left', activeLine: 13, cell: [i, left], message: `Write ${matrix[i][left]} at row ${i}, column ${left}.`,
          why: `Row ${i} of the left column (${left}) is written bottom to top, so it gets ${matrix[i][left]}.` })
      }
      left++
      push({ phase: 'shrink_left', activeLine: 14, message: `Left boundary moves right to ${left}.` })
    }
  }

  push({ phase: 'done', activeLine: 15, message: `The spiral is complete. Return the ${n}×${n} matrix.` })
  return { input: n, result: snapshot(), frames }
}

export const code = [
  'FUNCTION generateMatrix(n)',
  '  matrix ← n × n grid of zeros',
  '  top, bottom ← 0, n − 1;  left, right ← 0, n − 1;  num ← 1',
  '  WHILE top ≤ bottom AND left ≤ right DO',
  '    FOR j FROM left TO right: matrix[top][j] ← num; num ← num + 1',
  '    top ← top + 1',
  '    FOR i FROM top TO bottom: matrix[i][right] ← num; num ← num + 1',
  '    right ← right − 1',
  '    IF top ≤ bottom THEN',
  '      FOR j FROM right DOWN TO left: matrix[bottom][j] ← num; num ← num + 1',
  '      bottom ← bottom − 1',
  '    IF left ≤ right THEN',
  '      FOR i FROM bottom DOWN TO top: matrix[i][left] ← num; num ← num + 1',
  '      left ← left + 1',
  '  RETURN matrix',
]

export const python = `def generate_matrix(n):
    matrix = [[0] * n for _ in range(n)]
    top, bottom, left, right = 0, n - 1, 0, n - 1
    num = 1
    while top <= bottom and left <= right:
        for j in range(left, right + 1):
            matrix[top][j] = num
            num += 1
        top += 1
        for i in range(top, bottom + 1):
            matrix[i][right] = num
            num += 1
        right -= 1
        if top <= bottom:
            for j in range(right, left - 1, -1):
                matrix[bottom][j] = num
                num += 1
            bottom -= 1
        if left <= right:
            for i in range(bottom, top - 1, -1):
                matrix[i][left] = num
                num += 1
            left += 1
    return matrix`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 9, 7: 10, 8: 13, 9: 14, 10: 15, 11: 18, 12: 19, 13: 20, 14: 23, 15: 24 }
