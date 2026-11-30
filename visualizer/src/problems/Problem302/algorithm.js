// Smallest rectangle enclosing all black pixels, given one known black pixel (x, y).
// Because the black pixels form one connected region, the columns that contain black pixels
// form a contiguous block that includes y, and the same holds for rows and x.
// So four binary searches find the four edges, one probe at a time.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start from the known black pixel. No edge is known yet.' },
  { id: 'probe', label: 'Probe', description: 'Binary search: test the middle column or row and halve the range that can hold the edge.' },
  { id: 'bound', label: 'Edge found', description: 'The search has converged, so this edge of the rectangle is fixed.' },
  { id: 'done', label: 'Complete', description: 'Combine the four edges into the rectangle area.' },
]

// Official-style constraints: image is a non-empty binary matrix with equal-length rows, image[x][y] is black,
// and black pixels form one 4-connected region. The LeetCode statement is not in the local archive, so these
// are unverified.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use binary image rows and coordinates x, y of a black pixel.')
  }
  const { image, x, y } = parsed ?? {}
  if (!Array.isArray(image) || image.length === 0 || !image.every(row => typeof row === 'string' && /^[01]+$/.test(row) && row.length === image[0].length)) {
    throw new Error('Use binary image rows (strings of 0 and 1) of equal length.')
  }
  if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= image.length || y >= image[0].length) {
    throw new Error('x and y must be row and column indexes inside the image.')
  }
  if (image[x][y] !== '1') throw new Error('The given pixel image[x][y] must be black ("1").')
  if (!isConnected(image)) throw new Error('Black pixels must form one connected region.')
  return { image: [...image], x, y }
}

function isConnected(image) {
  const m = image.length
  const n = image[0].length
  let total = 0
  let start = null
  for (let r = 0; r < m; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (image[r][c] === '1') {
        total += 1
        start ??= [r, c]
      }
    }
  }
  if (total === 0) return false
  const seen = new Set([`${start[0]},${start[1]}`])
  const queue = [start]
  while (queue.length) {
    const [r, c] = queue.shift()
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr
      const nc = c + dc
      const key = `${nr},${nc}`
      if (nr < 0 || nc < 0 || nr >= m || nc >= n || image[nr][nc] !== '1' || seen.has(key)) continue
      seen.add(key)
      queue.push([nr, nc])
    }
  }
  return seen.size === total
}

export function buildTrace({ image, x, y }) {
  const m = image.length
  const n = image[0].length
  const bounds = { left: null, right: null, top: null, bottom: null }
  const frames = []
  const snap = fields => frames.push({ image, x, y, search: null, lo: null, hi: null, mid: null, black: null, why: null, compare: null, ...fields, bounds: { ...bounds } })

  const hasBlackColumn = c => image.some(row => row[c] === '1')
  const hasBlackRow = r => image[r].includes('1')

  // First index in [lo, hi) whose test is true; the test is false...true across the range.
  function lower(search, lo, hi, test, line, label) {
    let a = lo
    let b = hi
    while (a < b) {
      const mid = Math.floor((a + b) / 2)
      const black = test(mid)
      const why = black
        ? `${label}: the range is [${a}, ${b}) and its middle is ${mid}. That ${search === 'left' || search === 'right' ? 'column' : 'row'} has black pixels, so the edge is at ${mid} or earlier and the range moves to [${a}, ${mid}).`
        : `${label}: the range is [${a}, ${b}) and its middle is ${mid}. That ${search === 'left' || search === 'right' ? 'column' : 'row'} has no black pixels, so the edge is after ${mid} and the range moves to [${mid + 1}, ${b}).`
      snap({ phase: 'probe', activeLine: line, search, lo: a, hi: b, mid, black, why,
        compare: { left: { label: 'Range start', value: a }, right: { label: 'Range end', value: b }, op: '<', verdict: `The range [${a}, ${b}) is not empty, so keep probing.` },
        message: `${label}: inspect ${mid}; it ${black ? 'contains' : 'has no'} black pixels.` })
      if (black) b = mid
      else a = mid + 1
    }
    return a
  }

  // First index in [lo, hi) whose test is false; the test is true...false across the range.
  function upper(search, lo, hi, test, line, label) {
    let a = lo
    let b = hi
    while (a < b) {
      const mid = Math.floor((a + b) / 2)
      const black = test(mid)
      const why = black
        ? `${label}: the range is [${a}, ${b}) and its middle is ${mid}. That ${search === 'right' ? 'column' : 'row'} has black pixels, so the edge is after ${mid} and the range moves to [${mid + 1}, ${b}).`
        : `${label}: the range is [${a}, ${b}) and its middle is ${mid}. That ${search === 'right' ? 'column' : 'row'} has no black pixels, so the edge is at ${mid} or earlier and the range moves to [${a}, ${mid}).`
      snap({ phase: 'probe', activeLine: line, search, lo: a, hi: b, mid, black, why,
        compare: { left: { label: 'Range start', value: a }, right: { label: 'Range end', value: b }, op: '<', verdict: `The range [${a}, ${b}) is not empty, so keep probing.` },
        message: `${label}: inspect ${mid}; it ${black ? 'contains' : 'has no'} black pixels.` })
      if (black) a = mid + 1
      else b = mid
    }
    return a
  }

  snap({ phase: 'init', activeLine: 2, why: `We do this probe and halve step for each of the four edges, and repeat it until each search range is empty. Start from the known black pixel (${x}, ${y}); no edge is known yet.`,
    message: `Start from black pixel (${x}, ${y}). Search the four edges with binary search.` })

  bounds.left = lower('left', 0, y, hasBlackColumn, 3, 'Left edge')
  snap({ phase: 'bound', activeLine: 3, search: 'left', lo: 0, hi: y, why: `The loop stops here because the left search range is empty. The first black column is ${bounds.left}, so no black pixel lies further left.`, message: `Left edge is column ${bounds.left}.` })

  bounds.right = upper('right', y + 1, n, hasBlackColumn, 4, 'Right edge')
  snap({ phase: 'bound', activeLine: 4, search: 'right', lo: y + 1, hi: n, why: `The loop stops here because the right search range is empty. The first column past the black region is ${bounds.right}, so the rectangle ends before it.`, message: `Right edge (exclusive) is column ${bounds.right}.` })

  bounds.top = lower('top', 0, x, hasBlackRow, 5, 'Top edge')
  snap({ phase: 'bound', activeLine: 5, search: 'top', lo: 0, hi: x, why: `The loop stops here because the top search range is empty. The first black row is ${bounds.top}, so no black pixel lies higher.`, message: `Top edge is row ${bounds.top}.` })

  bounds.bottom = upper('bottom', x + 1, m, hasBlackRow, 6, 'Bottom edge')
  snap({ phase: 'bound', activeLine: 6, search: 'bottom', lo: x + 1, hi: m, why: `The loop stops here because the bottom search range is empty. The first row past the black region is ${bounds.bottom}, so the rectangle ends before it.`, message: `Bottom edge (exclusive) is row ${bounds.bottom}.` })

  const area = (bounds.right - bounds.left) * (bounds.bottom - bounds.top)
  snap({ phase: 'done', activeLine: 7, result: area,
    why: `All four edges are known, so the rectangle is fixed. It spans rows ${bounds.top} to ${bounds.bottom - 1} and columns ${bounds.left} to ${bounds.right - 1}, and its area is the height times the width.`,
    message: `Rectangle rows ${bounds.top}..${bounds.bottom - 1}, columns ${bounds.left}..${bounds.right - 1}: area ${area}.` })
  return { input: { image, x, y }, result: area, frames }
}

export const code = [
  'FUNCTION minArea(image, x, y)',
  '  m ← number of rows, n ← number of columns',
  '  left ← first column in [0, y) with a black pixel, or y (binary search)',
  '  right ← first column in [y + 1, n) with no black pixel, or n (binary search)',
  '  top ← first row in [0, x) with a black pixel, or x (binary search)',
  '  bottom ← first row in [x + 1, m) with no black pixel, or m (binary search)',
  '  RETURN (right - left) * (bottom - top)',
]

export const python = `def min_area(image, x, y):
    m, n = len(image), len(image[0])
    def lower(lo, hi, black):
        while lo < hi:
            mid = (lo + hi) // 2
            if black(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
    def upper(lo, hi, black):
        while lo < hi:
            mid = (lo + hi) // 2
            if black(mid):
                lo = mid + 1
            else:
                hi = mid
        return lo
    left = lower(0, y, lambda c: any(image[r][c] == '1' for r in range(m)))
    right = upper(y + 1, n, lambda c: any(image[r][c] == '1' for r in range(m)))
    top = lower(0, x, lambda r: '1' in image[r])
    bottom = upper(x + 1, m, lambda r: '1' in image[r])
    return (right - left) * (bottom - top)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 19, 4: 20, 5: 21, 6: 22, 7: 23 }
