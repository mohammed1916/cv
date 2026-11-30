// Union-find over the grid: each new land cell starts an island, and each land neighbour in a
// different island merges it, so the island count goes down by one.
//
// Constraints: the local notes for this problem are an unverified draft (no official numeric
// bounds were checked), so parseInput enforces only shape and in-bounds positions.
// VISUAL LIMIT: the trace draws every cell and copies the union-find array into each frame, so
// it accepts at most VISUAL_LIMIT_CELLS cells and VISUAL_LIMIT_OPERATIONS operations.

export const VISUAL_LIMIT_CELLS = 400
export const VISUAL_LIMIT_OPERATIONS = 60

export const phases = [
  { id: 'init', label: 'Start', description: 'Every cell is its own union-find root. No land yet, so the count is 0.' },
  { id: 'duplicate', label: 'Already land', description: 'The cell is already land, so the count is recorded unchanged.' },
  { id: 'add', label: 'Add land', description: 'The cell becomes land and starts as a new island, so the count rises by one.' },
  { id: 'merge', label: 'Merge check', description: 'Compare with a land neighbour; a different island joins and the count falls by one.' },
  { id: 'record', label: 'Record', description: 'Append the island count after this operation.' },
  { id: 'done', label: 'Complete', description: 'Every operation has produced its count.' },
]

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON like {"m": 3, "n": 3, "positions": [[0, 0], [1, 1]]}.')
  }
  const { m, n, positions } = data ?? {}
  if (!Number.isInteger(m) || !Number.isInteger(n) || m < 1 || n < 1) throw new Error('m and n must be positive integers.')
  if (!Array.isArray(positions)) throw new Error('positions must be an array of [row, col] pairs.')
  for (const pair of positions) {
    if (!Array.isArray(pair) || pair.length !== 2 || !Number.isInteger(pair[0]) || !Number.isInteger(pair[1])) {
      throw new Error('Each position must be a [row, col] pair of integers.')
    }
    if (pair[0] < 0 || pair[0] >= m || pair[1] < 0 || pair[1] >= n) {
      throw new Error(`Position [${pair[0]}, ${pair[1]}] is outside the ${m} x ${n} grid.`)
    }
  }
  if (m * n > VISUAL_LIMIT_CELLS || positions.length > VISUAL_LIMIT_OPERATIONS) {
    throw new Error(`Visual limit: this trace draws at most ${VISUAL_LIMIT_CELLS} cells and ${VISUAL_LIMIT_OPERATIONS} operations.`)
  }
  return { m, n, positions: positions.map(([row, col]) => [row, col]) }
}

// Cells are numbered row * n + col. Frames store copies of land, parent and answer.
export function buildTrace({ m, n, positions }) {
  const parent = Array.from({ length: m * n }, (_, id) => id)
  const land = new Set()
  const answer = []
  const frames = []
  let count = 0
  let operation = null
  const cell = (row, col) => row * n + col
  const find = start => {
    let x = start
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]
      x = parent[x]
    }
    return x
  }
  const snap = (phase, activeLine, message, active = null, neighbor = null, why = '', compare = null) => frames.push({
    phase, activeLine, message, count, operation, active, neighbor, why, compare,
    land: [...land],
    parent: [...parent],
    answer: [...answer],
  })

  snap('init', 2, 'Every grid cell starts as its own union-find root. No land yet, so the count is 0.', null, null,
    `We do this step and repeat it until every operation is processed. Each cell starts as its own island root, nothing is land yet, so the count is 0.`)
  positions.forEach(([row, col], index) => {
    operation = index
    const id = cell(row, col)
    if (land.has(id)) {
      answer.push(count)
      snap('duplicate', 4, `(${row}, ${col}) is already land: the count stays ${count}.`, [row, col], null,
        `(${row}, ${col}) is already land, so this operation changes nothing. The loop skips the rest of it and records ${count} again.`,
        { left: { label: 'Cell state', value: 'land' }, right: { label: 'Needed to add', value: 'water' }, op: '!=', verdict: 'Not water, so skip this operation.' })
      return
    }
    land.add(id)
    count += 1
    snap('add', 5, `(${row}, ${col}) becomes land as a new island; count is ${count}.`, [row, col], null,
      `(${row}, ${col}) was water, so it becomes land. A new cell starts as its own island, so the count goes from ${count - 1} to ${count}.`)
    for (const [nr, nc] of [[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]]) {
      if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue
      const neighborId = cell(nr, nc)
      if (!land.has(neighborId)) continue
      const a = find(id)
      const b = find(neighborId)
      if (a === b) {
        snap('merge', 7, `Neighbour (${nr}, ${nc}) is already in the same island; nothing changes.`, [row, col], [nr, nc],
          `Neighbour (${nr}, ${nc}) is land and already in the same island as (${row}, ${col}). Joining them again would count one island twice, so the count stays ${count}.`,
          { left: { label: 'Island of new cell', value: a }, right: { label: 'Island of neighbour', value: b }, op: '=', verdict: 'Same island, so no merge.' })
        continue
      }
      parent[a] = b
      count -= 1
      snap('merge', 7, `Join (${nr}, ${nc}) to (${row}, ${col}): two islands become one; count is ${count}.`, [row, col], [nr, nc],
        `Neighbour (${nr}, ${nc}) is land in a different island. Joining the two makes one island from two, so the count drops by one to ${count}.`,
        { left: { label: 'Island of new cell', value: a }, right: { label: 'Island of neighbour', value: b }, op: '!=', verdict: 'Different islands, so they merge and the count falls by one.' })
    }
    answer.push(count)
    snap('record', 8, `Operation ${index + 1} records ${count} island${count === 1 ? '' : 's'}.`, [row, col], null,
      `After operation ${index + 1}, the grid holds ${count} island${count === 1 ? '' : 's'}. Recording it puts this count at position ${index + 1} of the answer.`)
  })
  operation = null
  snap('done', 9, `All ${positions.length} operations are processed.`, null, null,
    `The loop stops here because all ${positions.length} operations have been processed. The answer list is the final result.`)
  return { input: { m, n, positions }, result: [...answer], frames }
}

export const code = [
  'FUNCTION numIslands2(m, n, positions)',
  '  parent[i] ← i for every cell; land ← empty set; count ← 0; answer ← empty list',
  '  FOR EACH (row, col) IN positions',
  '    IF cell is already land THEN APPEND count TO answer; CONTINUE',
  '    MARK cell as land; count ← count + 1',
  '    FOR EACH in-bounds neighbour that is land',
  '      IF find(cell) ≠ find(neighbour) THEN union them; count ← count − 1',
  '    APPEND count TO answer',
  '  RETURN answer',
]

export const python = `def numIslands2(m, n, positions):
    parent = list(range(m * n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    land = set()
    count = 0
    answer = []
    for row, col in positions:
        cell = row * n + col
        if cell in land:
            answer.append(count)
            continue
        land.add(cell)
        count += 1
        for nr, nc in ((row - 1, col), (row + 1, col), (row, col - 1), (row, col + 1)):
            if 0 <= nr < m and 0 <= nc < n and nr * n + nc in land:
                a, b = find(cell), find(nr * n + nc)
                if a != b:
                    parent[a] = b
                    count -= 1
        answer.append(count)
    return answer`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 11, 4: 13, 5: 16, 6: 18, 7: 21, 8: 24, 9: 25 }
