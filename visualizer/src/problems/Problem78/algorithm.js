// Backtracking over the input order. Every node of the recursion is one subset: the path
// taken so far. Each child extends the path with a later element, so no subset repeats.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start at the root with the empty path and index 0.' },
  { id: 'record', label: 'Record', description: 'Every node of the search is a valid subset, so store a copy of the current path.' },
  { id: 'choose', label: 'Include', description: 'Append nums[i] to the path, then explore subsets that contain it.' },
  { id: 'recurse', label: 'Recurse', description: 'Continue from index i + 1 so later calls only add later elements.' },
  { id: 'unchoose', label: 'Undo', description: 'Remove nums[i] and try the next element for this node.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded subset.' },
]

// Official constraints: 1 <= n <= 10, -10 <= nums[i] <= 10, all values distinct.
// Deliberate deviation: the value range is not enforced, because the authored preset
// "Five independent choices" uses 11 and 16. Distinctness and the length limit are enforced.
// The empty array is accepted as an edge case and gives [[]].
// Visual limit: the scene draws every node, so at most 6 values (64 subsets).
export const MAX_VISUAL_VALUES = 6
export const MAX_FRAMES = 20000

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array such as [1,2,3].')
  }
  if (!Array.isArray(nums) || !nums.every(Number.isInteger)) throw new Error('Input must be a JSON array of integers.')
  if (nums.length > 10) throw new Error('The problem allows at most 10 values.')
  if (new Set(nums).size !== nums.length) throw new Error('All values must be distinct.')
  if (nums.length > MAX_VISUAL_VALUES) throw new Error(`Visual limit: this scene shows at most ${MAX_VISUAL_VALUES} values.`)
  return nums
}

export function buildTrace(input) {
  const nums = [...input]
  const frames = []
  const result = []
  const path = []
  const nodes = []
  let activeNode = null
  const push = fields => {
    if (frames.length >= MAX_FRAMES) throw new Error('Visual limit: this trace has too many steps to show.')
    frames.push({
      why: null, compare: null,
      ...fields,
      path: [...path],
      res: result.map(subset => [...subset]),
      nodes: nodes.map(node => ({ ...node, subset: [...node.subset] })),
      activeNode,
    })
  }

  push({ phase: 'init', activeLine: 9, start: 0, current: null,
    why: nums.length === 0
      ? 'With no values there is nothing to include, so the empty subset is the whole answer.'
      : `The empty path is the root. The loop will try the ${nums.length} values from index 0 to ${nums.length - 1}.`,
    message: nums.length === 0 ? 'No values: the only subset is the empty set.' : 'Start at the root with the empty path and index 0.' })

  function backtrack(start, parent) {
    const id = nodes.length
    nodes.push({ id, parent, subset: [...path], depth: path.length })
    activeNode = id
    result.push([...path])
    push({ phase: 'record', activeLine: 4, start, current: null,
      why: path.length === 0
        ? 'The empty path is a valid subset on its own, so it is recorded before any value is added.'
        : `The path [${path.join(', ')}] is already a valid subset, so it is recorded before extending it.`,
      message: `Record subset [${path.join(', ')}].` })
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i])
      activeNode = id
      push({ phase: 'choose', activeLine: 6, start, current: i,
        why: `Index ${i} is still inside the array, so nums[${i}] = ${nums[i]} can join the path.`,
        compare: { left: { label: 'Index i', value: i }, right: { label: 'Length', value: nums.length }, op: '<', verdict: 'Still inside the array, so this value is included.' },
        message: `Include nums[${i}] = ${nums[i]}. Path [${path.join(', ')}].` })
      push({ phase: 'recurse', activeLine: 7, start, current: i,
        why: `Starting the next call at ${i + 1} means only values after ${nums[i]} can join [${path.join(', ')}], so each subset is built in one order.`,
        message: `Recurse with index ${i + 1}, so later calls add only later values.` })
      backtrack(i + 1, id)
      activeNode = id
      path.pop()
      push({ phase: 'unchoose', activeLine: 8, start, current: i,
        why: `Removing ${nums[i]} restores the path to [${path.join(', ')}], so the loop can try the next value from the same prefix.`,
        message: `Undo nums[${i}] = ${nums[i]}. Path [${path.join(', ')}].` })
    }
  }

  backtrack(0, null)
  activeNode = null
  push({ phase: 'done', activeLine: 10, start: null, current: null,
    why: `The search recorded ${result.length} nodes, one per subset, so the collected list is every subset.`,
    message: `Done. ${result.length} subsets found.` })
  return { input: [...input], result: result.map(subset => [...subset]), frames }
}

export const code = [
  'FUNCTION subsets(nums)',
  '  result ← empty list',
  '  FUNCTION backtrack(start, path)',
  '    ADD copy of path TO result',
  '    FOR i FROM start TO length(nums) − 1',
  '      APPEND nums[i] TO path',
  '      backtrack(i + 1, path)',
  '      REMOVE the last value FROM path',
  '  backtrack(0, empty path)',
  '  RETURN result',
]

export const python = `def subsets(nums):
    result = []
    path = []
    def backtrack(start):
        result.append(path.copy())
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()
    backtrack(0)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11 }
