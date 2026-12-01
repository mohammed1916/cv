// Walk each unvisited index along nums (a permutation) until the walk returns to a visited index.
// Each walk covers exactly one cycle, so its length is the size of that cycle.
export const VISUAL_MAX_LENGTH = 16

export const phases = [
  { id: 'init', label: 'Start', description: 'Create visited flags (all false) and longest = 0.' },
  { id: 'scan', label: 'Next start', description: 'Consider index i as the start of a cycle.' },
  { id: 'skip', label: 'Skip', description: 'This index was already counted in an earlier cycle, so move on.' },
  { id: 'start', label: 'Begin walk', description: 'Set size = 0 and curr = i for a new walk.' },
  { id: 'check', label: 'Check', description: 'Continue while curr has not been visited.' },
  { id: 'mark', label: 'Mark visited', description: 'Mark curr as visited so the walk never counts it twice.' },
  { id: 'jump', label: 'Jump', description: 'Follow the pointer: curr = nums[curr].' },
  { id: 'count', label: 'Count', description: 'The walk has one more element in this cycle.' },
  { id: 'record', label: 'Record cycle', description: 'Keep the larger of longest and this cycle size.' },
  { id: 'done', label: 'Complete', description: 'Return the longest cycle length.' },
]

// Official constraints: nums is a permutation of 0..n-1 with 1 <= n <= 10^5.
// The visual accepts up to VISUAL_MAX_LENGTH entries; the solver itself is not limited by this.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array such as [5,4,0,3,1,6,2].')
  }
  if (!Array.isArray(nums)) throw new Error('Input must be a JSON array.')
  const n = nums.length
  if (n < 1 || n > 100000) throw new Error('The array length must be between 1 and 10^5.')
  const seen = new Set()
  for (const value of nums) {
    if (!Number.isInteger(value) || value < 0 || value >= n) throw new Error(`Every value must be an integer from 0 to ${n - 1}.`)
    if (seen.has(value)) throw new Error('Values must be unique (nums must be a permutation).')
    seen.add(value)
  }
  if (n > VISUAL_MAX_LENGTH) throw new Error(`Visual limit: the array view shows at most ${VISUAL_MAX_LENGTH} entries.`)
  return nums
}

export function buildTrace(nums) {
  const n = nums.length
  const frames = []
  const visited = new Array(n).fill(false)
  const cycles = []
  let longest = 0

  const push = fields => frames.push({
    i: null, curr: null, size: 0, path: [], visited: [...visited], cycles: cycles.map(c => ({ ...c })),
    longest, ...fields,
  })

  push({ phase: 'init', activeLine: 3, why: `We need one visited flag per index, all false at the start, and a longest cycle of 0. There are ${n} indices.`, message: `Start: n = ${n}, all ${n} visited flags are false, longest = 0.` })
  for (let i = 0; i < n; i++) {
    if (visited[i]) {
      push({ phase: 'skip', activeLine: 6, i, why: `Index ${i} was already visited while walking an earlier cycle, so it is part of that cycle. Counting it again would be wrong, so we skip it.`, message: `Index ${i} is already visited, so it belongs to an earlier cycle. Skip.` })
      continue
    }
    push({ phase: 'scan', activeLine: 5, i, why: `Index ${i} is unvisited, so it starts a new cycle. We will walk from it until we return to an index we have already seen.`, message: `Index ${i} is unvisited: walk its cycle.` })
    let size = 0
    let curr = i
    const path = []
    push({ phase: 'start', activeLine: 7, i, curr, size, path: [], why: `The walk starts at ${i} and the cycle size is 0 before any step is counted.`, message: `Start the walk at ${i} with size = 0.` })
    while (!visited[curr]) {
      push({ phase: 'check', activeLine: 9, i, curr, size, path: [...path], why: `Index ${curr} is not visited yet, so it belongs to this cycle and the walk continues.`, message: `visited[${curr}] is false, so the walk continues.` })
      visited[curr] = true
      path.push(curr)
      push({ phase: 'mark', activeLine: 10, i, curr, size, path: [...path], why: `We mark ${curr} visited now, so no later walk will count it again.`, message: `Mark visited[${curr}] = true.` })
      const next = nums[curr]
      push({ phase: 'jump', activeLine: 11, i, curr: next, size, path: [...path], why: `The rule nums[${curr}] = ${next} tells us which index comes next in the cycle.`, message: `Jump: curr = nums[${curr}] = ${next}.` })
      curr = next
      size++
      push({ phase: 'count', activeLine: 12, i, curr, size, path: [...path], why: `We have counted one more index in this cycle, so the size is now ${size}.`, message: `size = ${size}.` })
    }
    push({ phase: 'check', activeLine: 9, i, curr, size, path: [...path], why: `The loop stops here because index ${curr} is already visited. The walk has returned to a known index, so the cycle is closed with ${size} indices.`, message: `visited[${curr}] is true, so the cycle is closed with size ${size}.` })
    cycles.push({ start: i, size })
    const before = longest
    longest = Math.max(longest, size)
    push({ phase: 'record', activeLine: 13, i, curr, size, path: [...path],
      why: `We keep the larger of the best cycle so far and this cycle of ${size}.`,
      compare: { left: { label: 'This cycle', value: size }, right: { label: 'Longest before', value: before }, op: size > before ? '>' : '<=', verdict: size > before ? 'Longer, so it becomes the longest.' : 'Not longer, so the longest stays.' },
      message: `Record: longest = max(${before}, ${size}) = ${longest}.` })
  }
  push({ phase: 'done', activeLine: 14, why: `The loop stops here because every index has been visited. The longest cycle has ${longest} indices.`, message: `Done: the longest cycle has ${longest} indices.` })
  return { input: nums, result: longest, frames }
}

export const code = [
  'FUNCTION arrayNesting(nums)',
  '  n ← length(nums)',
  '  visited ← n flags, all false',
  '  longest ← 0',
  '  FOR i FROM 0 TO n − 1',
  '    IF visited[i] THEN CONTINUE',
  '    size ← 0',
  '    curr ← i',
  '    WHILE NOT visited[curr]',
  '      visited[curr] ← true',
  '      curr ← nums[curr]',
  '      size ← size + 1',
  '    longest ← max(longest, size)',
  '  RETURN longest',
]

export const python = `class Solution:
    def arrayNesting(self, nums):
        n = len(nums)
        visited = [False] * n
        longest = 0
        for i in range(n):
            if visited[i]:
                continue
            size = 0
            curr = i
            while not visited[curr]:
                visited[curr] = True
                curr = nums[curr]
                size += 1
            longest = max(longest, size)
        return longest`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 9, 8: 10, 9: 11, 10: 12, 11: 13, 12: 14, 13: 15, 14: 16 }
