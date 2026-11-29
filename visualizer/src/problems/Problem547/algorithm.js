// Union-find over the cities. Each direct link merges two trees; the provinces are the roots left at the end.
//
// Official constraints (checked against the local statement archive): 1 <= n <= 200,
// isConnected is n x n, values are 0 or 1, isConnected[i][i] = 1, and the matrix is symmetric.
// The solver accepts the full range; the trace is limited to VISUAL_LIMIT cities so the matrix stays readable.

export const VISUAL_LIMIT = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Every city starts as its own province: parent[i] = i.' },
  { id: 'scan', label: 'Check pair', description: 'Look at the pair (i, j) with j > i in the adjacency matrix.' },
  { id: 'skip', label: 'No direct link', description: 'The pair is not directly connected, so nothing changes.' },
  { id: 'find', label: 'Find roots', description: 'Follow parent links to each city\'s root, compressing the path as we go.' },
  { id: 'union', label: 'Merge', description: 'The two cities have different roots, so attach one root under the other.' },
  { id: 'same', label: 'Already merged', description: 'Both cities already share a root, so no merge is needed.' },
  { id: 'done', label: 'Complete', description: 'Count the roots: each root is one province.' },
]

export function parseInput(text) {
  let matrix
  try {
    matrix = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the adjacency matrix as JSON, e.g. [[1,1,0],[1,1,0],[0,0,1]].')
  }
  if (!Array.isArray(matrix) || matrix.length < 1 || matrix.length > 200) throw new Error('The matrix needs between 1 and 200 rows.')
  const n = matrix.length
  matrix.forEach((row, i) => {
    if (!Array.isArray(row) || row.length !== n) throw new Error('The matrix must be square.')
    row.forEach((value, j) => {
      if (value !== 0 && value !== 1) throw new Error('Matrix values must be 0 or 1.')
      if (i === j && value !== 1) throw new Error('Every city is connected to itself: isConnected[i][i] must be 1.')
      if (value !== matrix[j][i]) throw new Error('The matrix must be symmetric.')
    })
  })
  return matrix
}

// Unrestricted solver: union-find with path compression.
export function solveProvinces(matrix) {
  const n = matrix.length
  const parent = Array.from({ length: n }, (_, i) => i)
  const find = x => {
    if (parent[x] !== x) parent[x] = find(parent[x])
    return parent[x]
  }
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (matrix[i][j] === 1) {
        const rootI = find(i)
        const rootJ = find(j)
        if (rootI !== rootJ) parent[rootI] = rootJ
      }
    }
  }
  return parent.filter((p, i) => p === i).length
}

export function buildTrace(matrix) {
  if (matrix.length > VISUAL_LIMIT) {
    throw new Error(`Visual trace limit: ${VISUAL_LIMIT} cities at most. The solver itself accepts up to 200.`)
  }
  const n = matrix.length
  const frames = []
  const parent = Array.from({ length: n }, (_, i) => i)
  const countRoots = () => parent.filter((p, i) => p === i).length
  const push = fields => frames.push({
    parent: [...parent], pair: null, roots: null, provinces: countRoots(), matrix: matrix.map(row => [...row]),
    message: '', why: '', compare: null, ...fields,
  })
  const find = x => {
    if (parent[x] !== x) {
      const before = parent[x]
      parent[x] = find(parent[x])
      if (before !== parent[x]) push({ phase: 'find', activeLine: 5, pair: [x], message: `Shorten the path: city ${x} now points straight at root ${parent[x]}.` })
    }
    return parent[x]
  }

  push({ phase: 'init', activeLine: 3, why: 'Each city starts alone, so the count begins at n and falls with every merge.', message: `${n} cities start as ${n} separate provinces, each city being its own root.` })

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      push({ phase: 'scan', activeLine: 8, pair: [i, j], why: 'Only the upper triangle is checked, since the matrix is symmetric.', message: `Check whether cities ${i} and ${j} are directly connected.` })
      if (matrix[i][j] !== 1) {
        push({ phase: 'skip', activeLine: 9, pair: [i, j], why: 'A direct link is what merges cities, so a missing link changes nothing.',
          compare: { left: { label: `Link ${i}-${j}`, value: matrix[i][j] }, right: { label: 'Direct link', value: 1 }, op: '≠', verdict: 'No direct link, so nothing merges.' }, message: `Cities ${i} and ${j} are not directly connected, so there is nothing to merge.` })
        continue
      }
      const rootI = find(i)
      const rootJ = find(j)
      push({ phase: 'find', activeLine: 10, pair: [i, j], roots: [rootI, rootJ], why: 'Two cities are in the same province exactly when their roots match.', message: `Roots: city ${i} has root ${rootI}, city ${j} has root ${rootJ}.` })
      if (rootI === rootJ) {
        push({ phase: 'same', activeLine: 11, pair: [i, j], roots: [rootI, rootJ], why: 'The two cities already share a province, so merging again would not change the count.',
          compare: { left: { label: `Root of ${i}`, value: rootI }, right: { label: `Root of ${j}`, value: rootJ }, op: '=', verdict: 'Same root, so nothing to merge.' }, message: `Both share root ${rootI}. Nothing to merge.` })
        continue
      }
      parent[rootI] = rootJ
      push({ phase: 'union', activeLine: 11, pair: [i, j], roots: [rootI, rootJ], why: 'Different roots mean two separate provinces, so attaching one root under the other joins them.',
        compare: { left: { label: `Root of ${i}`, value: rootI }, right: { label: `Root of ${j}`, value: rootJ }, op: '≠', verdict: 'Different roots, so merge them.' }, message: `Join the two groups by attaching root ${rootI} under root ${rootJ}. Provinces now ${countRoots()}.` })
    }
  }

  const provinces = countRoots()
  push({ phase: 'done', activeLine: 12, pair: null, why: 'Each remaining root stands for one province, so counting roots gives the answer.', message: `Done. ${provinces} province${provinces === 1 ? '' : 's'}.` })
  return { input: matrix, result: provinces, frames }
}

export const code = [
  'FUNCTION findCircleNum(isConnected)',
  '  n ← length(isConnected)',
  '  parent[i] ← i for every city i',
  '  FUNCTION find(x)',
  '    IF parent[x] ≠ x THEN parent[x] ← find(parent[x])',
  '    RETURN parent[x]',
  '  FOR i FROM 0 TO n - 1',
  '    FOR j FROM i + 1 TO n - 1',
  '      IF isConnected[i][j] = 1 THEN',
  '        rootI ← find(i); rootJ ← find(j)',
  '        IF rootI ≠ rootJ THEN parent[rootI] ← rootJ',
  '  RETURN the number of i with parent[i] = i',
]

export const python = `def find_circle_num(is_connected):
    n = len(is_connected)
    parent = list(range(n))
    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    for i in range(n):
        for j in range(i + 1, n):
            if is_connected[i][j] == 1:
                root_i, root_j = find(i), find(j)
                if root_i != root_j:
                    parent[root_i] = root_j
    return sum(1 for i in range(n) if parent[i] == i)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 14 }
