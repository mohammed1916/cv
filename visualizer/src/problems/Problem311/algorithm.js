// Row-by-column accumulation that skips zero entries of mat1 (and of mat2 inside the inner loop).
// Each non-zero product adds into exactly one result cell.

export const phases = [
  { id: 'init', label: 'Zero result', description: 'Create a result matrix of zeros with mat1 rows and mat2 columns.' },
  { id: 'skip', label: 'Skip zero', description: 'A zero in mat1 contributes nothing, so the whole row of mat2 is skipped.' },
  { id: 'multiply', label: 'Accumulate product', description: 'Multiply a non-zero mat1 entry by a non-zero mat2 entry and add into the matching result cell.' },
  { id: 'done', label: 'Product ready', description: 'Every non-zero product has been accumulated.' },
]

// Official constraints (from memory, not yet checked against local-reference raw): 1 <= m, k, n <= 100 and -100 <= values <= 100.
// Visual limit (labelled): the grid view shows up to 12 rows or columns per matrix.
export function parseInput(text) {
  let data
  try {
    data = typeof text === 'string' ? JSON.parse(text) : text
  } catch {
    throw new Error('Input must be JSON such as {"mat1": [[1, 0], [0, 2]], "mat2": [[3], [4]]}.')
  }
  if (!data || !Array.isArray(data.mat1) || !Array.isArray(data.mat2)) throw new Error('Use {"mat1": [[…]], "mat2": [[…]]} with two matrices.')
  const rectangular = matrix => matrix.length > 0 && matrix[0].length > 0 && matrix.every(row => Array.isArray(row) && row.length === matrix[0].length && row.every(v => Number.isInteger(v) && v >= -100 && v <= 100))
  if (!rectangular(data.mat1) || !rectangular(data.mat2)) throw new Error('Each matrix must be rectangular, non-empty, and hold integers from −100 to 100.')
  if (data.mat1[0].length !== data.mat2.length) throw new Error('mat1 must have as many columns as mat2 has rows.')
  const dims = [data.mat1.length, data.mat1[0].length, data.mat2[0].length]
  if (dims.some(d => d > 100)) throw new Error('Official limit: each dimension is at most 100.')
  if (dims.some(d => d > 12)) throw new Error('Visual limit: this grid view shows up to 12 rows or columns per matrix.')
  return { mat1: data.mat1, mat2: data.mat2 }
}

export function buildTrace({ mat1, mat2 }) {
  const rows = mat1.length
  const inner = mat2.length
  const cols = mat2[0].length
  const result = Array.from({ length: rows }, () => Array(cols).fill(0))
  const frames = []
  const snap = fields => frames.push({
    result: result.map(row => [...row]), r: null, k: null, c: null, value: null, b: null, ...fields,
  })

  snap({ phase: 'init', activeLine: 3, why: `We do this step and repeat it until every entry of mat1 has been read. Here the result is a ${rows}×${cols} grid of zeros, so nothing is added yet.`, compare: null,
    message: `Start with a ${rows}×${cols} result of zeros.` })
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < inner; k++) {
      const value = mat1[r][k]
      if (value === 0) {
        snap({ phase: 'skip', activeLine: 7, r, k, value,
          why: `mat1[${r}][${k}] is ${value}. Multiplying by zero gives zero, so row ${k} of mat2 never needs to be read for this entry.`,
          compare: { left: { label: `mat1[${r}][${k}]`, value }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'It is zero, so skip this entry.' },
          message: `mat1[${r}][${k}] = 0, so row ${k} of mat2 contributes nothing.` })
        continue
      }
      for (let c = 0; c < cols; c++) {
        const b = mat2[k][c]
        if (b === 0) continue
        result[r][c] += value * b
        snap({ phase: 'multiply', activeLine: 10, r, k, c, value, b,
          why: `mat1[${r}][${k}] = ${value} is not zero, and mat2[${k}][${c}] = ${b} is not zero either. Their product ${value * b} belongs to result[${r}][${c}], so it is added there.`,
          compare: { left: { label: `mat2[${k}][${c}]`, value: b }, right: { label: 'Zero', value: 0 }, op: '≠', verdict: 'Non-zero, so the product is added.' },
          message: `mat1[${r}][${k}] × mat2[${k}][${c}] = ${value} × ${b} = ${value * b}, added to result[${r}][${c}].` })
      }
    }
  }
  snap({ phase: 'done', activeLine: 11, why: `The loop stops here because every row of mat1 and every inner index has been visited. The result holds the sum of all non-zero products.`, compare: null,
    message: 'Every non-zero product has been accumulated.' })
  return { input: { mat1, mat2 }, result: result.map(row => [...row]), frames }
}

export const code = [
  'FUNCTION multiply(mat1, mat2)',
  '  rows, inner, cols ← sizes of mat1 and mat2',
  '  result ← rows × cols matrix of zeros',
  '  FOR r ← 0 TO rows − 1',
  '    FOR k ← 0 TO inner − 1',
  '      value ← mat1[r][k]',
  '      IF value = 0 THEN CONTINUE',
  '      FOR c ← 0 TO cols − 1',
  '        IF mat2[k][c] ≠ 0 THEN',
  '          result[r][c] ← result[r][c] + value × mat2[k][c]',
  '  RETURN result',
]

export const python = `def multiply(mat1, mat2):
    rows, inner, cols = len(mat1), len(mat2), len(mat2[0])
    result = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for k in range(inner):
            value = mat1[r][k]
            if value == 0:
                continue
            for c in range(cols):
                if mat2[k][c] != 0:
                    result[r][c] += value * mat2[k][c]
    return result`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 9, 9: 10, 10: 11, 11: 12 }
