// Max sum of a rectangle no larger than K. For each column range [left, right], the matrix
// collapses to one sum per row. Running prefix sums over those rows give a rectangle sum
// running - prefix. We want the largest rectangle sum <= K, so for each running total we look
// up the smallest earlier prefix >= running - K (a sorted list plus binary search).

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the matrix size and set the best rectangle to none.' },
  { id: 'left', label: 'Fix left column', description: 'Start a new column range with all row sums at zero.' },
  { id: 'extend', label: 'Extend right column', description: 'Add column right to every row sum of the range.' },
  { id: 'row', label: 'Running prefix', description: 'Add one row sum to the running total for this column range.' },
  { id: 'search', label: 'Search prefix', description: 'Find the smallest earlier prefix that is at least running - K.' },
  { id: 'update', label: 'Update best', description: 'A found prefix gives a rectangle with sum at most K. Keep the larger one.' },
  { id: 'insert', label: 'Insert prefix', description: 'Insert the running total into the sorted prefix list.' },
  { id: 'done', label: 'Complete', description: 'Return the best rectangle sum, or none if every rectangle exceeds K.' },
]

// Input is JSON: {"matrix": [[...], ...], "K": n}. Domain rules used here: a non-empty
// rectangular matrix of finite numbers and a finite K. Official numeric bounds are not verified,
// so no extra limit is imposed.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON like {"matrix": [[...]], "K": n}.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Input must be a JSON object.')
  const { matrix, K } = data
  if (!Array.isArray(matrix) || matrix.length === 0) throw new Error('matrix must be a non-empty array of rows.')
  const width = Array.isArray(matrix[0]) ? matrix[0].length : 0
  if (width === 0) throw new Error('Each matrix row must be a non-empty array.')
  matrix.forEach(row => {
    if (!Array.isArray(row) || row.length !== width) throw new Error('Every matrix row must have the same length.')
    row.forEach(value => {
      if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error('Matrix values must be finite numbers.')
    })
  })
  if (typeof K !== 'number' || !Number.isFinite(K)) throw new Error('K must be a finite number.')
  return { matrix: matrix.map(row => [...row]), K }
}

// Smallest index whose value is >= target in a list sorted by value.
function lowerBound(list, target) {
  let lo = 0
  let hi = list.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (list[mid].value < target) lo = mid + 1
    else hi = mid
  }
  return lo
}

export function buildTrace(parsed) {
  const { matrix, K } = parsed
  const m = matrix.length
  const n = matrix[0].length
  const frames = []
  let best = null
  let bestRect = null
  const snap = fields => frames.push({
    m, n, K,
    left: null, right: null, row: null,
    colSums: null, running: null, target: null,
    prefixes: null, found: null, candidate: null,
    best, bestRect: bestRect ? { ...bestRect } : null,
    ...fields,
    // Copy arrays so a frame never changes after it is recorded.
    colSums: fields.colSums ? [...fields.colSums] : null,
    prefixes: fields.prefixes ? fields.prefixes.map(item => ({ ...item })) : null,
  })

  snap({ phase: 'init', activeLine: 2, why: `We do this step and repeat it for every pair of columns and every row, until every rectangle has been considered. The matrix is ${m}×${n} and K is ${K}, so no rectangle is recorded yet.`, message: `Matrix ${m}×${n}, K = ${K}. Best rectangle: none yet.` })
  for (let left = 0; left < n; left++) {
    const colSums = new Array(m).fill(0)
    snap({ phase: 'left', activeLine: 5, left, right: left - 1, colSums, why: `The left edge of the rectangles is column ${left}. Every row sum for this edge starts at 0, because no column has been added yet.`, message: `Fix left column ${left}. Row sums start at zero.` })
    for (let right = left; right < n; right++) {
      for (let row = 0; row < m; row++) colSums[row] += matrix[row][right]
      snap({ phase: 'extend', activeLine: 7, left, right, colSums, why: `Column ${right} joins the strip from column ${left}. Each row sum now covers columns ${left} to ${right}, so the strip collapses to one number per row.`, message: `Columns ${left}..${right}: row sums [${colSums.join(', ')}].` })
      const prefixes = [{ value: 0, row: -1 }]
      let running = 0
      snap({ phase: 'extend', activeLine: 8, left, right, colSums, prefixes, running, why: `The prefix list holds 0 for the empty top part of the strip. The running total is 0, ready to add the row sums from the top down.`, message: `Prefix list starts as [0], running total 0.` })
      for (let i = 0; i < m; i++) {
        running += colSums[i]
        const target = running - K
        snap({ phase: 'row', activeLine: 10, left, right, row: i, colSums, prefixes, running, target,
          why: `Row ${i} adds ${colSums[i]} to the running total, so running is ${running}. A rectangle that ends at row ${i} has sum at most K only if an earlier prefix is at least ${target}.`,
          message: `Row ${i}: running = ${running}. Need an earlier prefix ≥ ${running} - ${K} = ${target}.` })
        const index = lowerBound(prefixes, target)
        const found = index < prefixes.length ? prefixes[index] : null
        snap({ phase: 'search', activeLine: 12, left, right, row: i, colSums, prefixes, running, target,
          found: found ? found.value : null,
          why: found
            ? `Binary search finds the smallest earlier prefix that is at least ${target}, which is ${found.value}. The gap ${running} - ${found.value} is the rectangle sum.`
            : `Binary search finds no earlier prefix at least ${target}. Every earlier prefix is too small, so no rectangle ends at row ${i} here.`,
          compare: found ? { left: { label: 'Smallest prefix found', value: found.value }, right: { label: 'Target running - K', value: target }, op: '>=', verdict: 'Large enough, so the rectangle sum is at most K.' } : null,
          message: found ? `Smallest prefix ≥ ${target} is ${found.value}.` : `No prefix ≥ ${target}. No rectangle ends at row ${i} here.` })
        if (found) {
          const candidate = running - found.value
          const prevBest = best
          if (best === null || candidate > best) {
            best = candidate
            bestRect = { top: found.row + 1, bottom: i, left, right, sum: candidate }
          }
          snap({ phase: 'update', activeLine: 13, left, right, row: i, colSums, prefixes, running, target,
            found: found.value, candidate,
            why: `The rectangle from row ${found.row + 1} to row ${i}, in columns ${left} to ${right}, has sum ${candidate}. It replaces the best only if it is larger than ${prevBest === null ? 'nothing (no best yet)' : prevBest}.`,
            compare: { left: { label: 'New rectangle sum', value: candidate }, right: { label: 'Best before', value: prevBest ?? 'none' }, op: prevBest === null || candidate > prevBest ? '>' : '<=', verdict: prevBest === null || candidate > prevBest ? 'Larger, so it becomes the best.' : 'Not larger, so the best stays.' },
            message: `Rectangle sum ${running} - ${found.value} = ${candidate} ≤ ${K}. Best is now ${best}.` })
        }
        const at = lowerBound(prefixes, running)
        prefixes.splice(at, 0, { value: running, row: i })
        snap({ phase: 'insert', activeLine: 14, left, right, row: i, colSums, prefixes, running, target,
          found: found ? found.value : null, candidate: found ? running - found.value : null,
          why: `Insert the running total ${running} into the sorted prefix list. Later rows in this column range can then search it as an earlier top edge.`,
          message: `Insert prefix ${running} (row ${i}) into the sorted list.` })
      }
    }
  }

  snap({ phase: 'done', activeLine: 15, best, bestRect,
    why: `The loop stops here because every left column and every right column has been tried. ${best === null ? 'No rectangle has sum at most K, so the answer is none.' : `The largest rectangle sum at most K is ${best}.`}`,
    message: best === null ? 'Done. Every rectangle sum is greater than K, so the answer is none.' : `Done. Largest rectangle sum ≤ ${K} is ${best}.` })
  return { input: parsed, result: best, frames }
}

export const code = [
  'FUNCTION maxSumSubmatrix(matrix, K)',
  '  m, n ← row count, column count',
  '  best ← none',
  '  FOR left FROM 0 TO n - 1',
  '    colSums ← m zeros',
  '    FOR right FROM left TO n - 1',
  '      ADD matrix[row][right] TO colSums[row] for every row',
  '      prefixes ← sorted list holding 0; running ← 0',
  '      FOR each value IN colSums',
  '        running ← running + value',
  '        target ← running - K',
  '        v ← smallest prefix in prefixes with v ≥ target',
  '        IF v exists AND (best is none OR running - v > best) THEN best ← running - v',
  '        INSERT running INTO prefixes, keeping it sorted',
  '  RETURN best',
]

export const python = `import bisect

def maxSumSubmatrix(matrix, K):
    m, n = len(matrix), len(matrix[0])
    best = None
    for left in range(n):
        col_sums = [0] * m
        for right in range(left, n):
            for row in range(m):
                col_sums[row] += matrix[row][right]
            prefixes = [0]
            running = 0
            for value in col_sums:
                running += value
                target = running - K
                i = bisect.bisect_left(prefixes, target)
                if i < len(prefixes):
                    candidate = running - prefixes[i]
                    if best is None or candidate > best:
                        best = candidate
                bisect.insort(prefixes, running)
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 7, 6: 8, 7: 10, 8: 11, 9: 13, 10: 14, 11: 15, 12: 16, 13: 19, 14: 21, 15: 22 }
