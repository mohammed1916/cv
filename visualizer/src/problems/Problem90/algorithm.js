// Sort first, then build subsets by choosing values left to right. At each level, skip a value
// equal to its left neighbour, because the subsets that start with it were already produced.
export const phases = [
  { id: 'init', label: 'Sort', description: 'Sort the values so equal values sit next to each other.' },
  { id: 'record', label: 'Record', description: 'Every path, including the empty one, is a subset. Record a copy of it.' },
  { id: 'skip', label: 'Skip duplicate', description: 'This value equals the value just before it at the same level, so skip this sibling choice.' },
  { id: 'choose', label: 'Choose', description: 'Take the value at index i and extend the current path.' },
  { id: 'recurse', label: 'Recurse', description: 'Search for subsets that continue after index i.' },
  { id: 'unchoose', label: 'Undo choice', description: 'Remove the last value so the next sibling can be tried.' },
  { id: 'done', label: 'Complete', description: 'Return every distinct subset.' },
]

// Official constraints: 1 <= length <= 10 and each value is an integer from -10 to 10.
// The walkthrough shows at most 8 values so the full search tree stays readable (visual limit).
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of integers, for example [1,2,2].')
  }
  if (!Array.isArray(values)) throw new Error('Input must be a JSON array of integers.')
  if (values.length < 1 || values.length > 10) throw new Error('The official range is 1 to 10 values.')
  for (const value of values) {
    if (!Number.isInteger(value) || value < -10 || value > 10) throw new Error('Each value must be an integer from -10 to 10.')
  }
  if (values.length > 8) throw new Error('Visual limit: the walkthrough shows at most 8 values so the whole search tree stays readable. The official limit is 10.')
  return [...values]
}

export function buildTrace(input) {
  const nums = [...input].sort((a, b) => a - b)
  const res = []
  const path = []
  const frames = []

  // Search tree: one node per recursive call, plus one node per skipped duplicate.
  const treeNodes = []
  const nodeById = new Map()
  let activeNodeId = null

  function addNode({ parentId = null, decision = null, choice = null, subset, pruneReason = null }) {
    const parent = parentId != null ? nodeById.get(parentId) : null
    const node = {
      id: treeNodes.length,
      parentId,
      depth: parent ? parent.depth + 1 : 0,
      decision,
      choice,
      subset: [...subset],
      pruneReason,
      children: [],
    }
    treeNodes.push(node)
    nodeById.set(node.id, node)
    if (parent) parent.children.push(node.id)
    return node.id
  }

  const snapshotTree = () => treeNodes.map(node => ({ ...node, children: [...node.children], subset: [...node.subset] }))

  const WHY = {
    init: 'Sorting puts equal values next to each other, so duplicates can be spotted by a neighbour check.',
    record: 'Every path reached is a subset, including the empty one, so it is recorded.',
    skip: 'Choosing an equal value here would repeat a subset already produced, so it is skipped.',
    choose: 'Taking this value extends the current path to form a new candidate subset.',
    recurse: 'Later choices must come after this index so each subset is built in one order only.',
    unchoose: 'Removing the last value restores the path so the next sibling choice can be tried.',
    done: 'Every distinct subset has been recorded, so the search is complete.',
  }

  function pushFrame(fields, nodeId) {
    activeNodeId = nodeId
    frames.push({
      why: WHY[fields.phase],
      compare: null,
      nums: [...nums],
      activeIndex: -1,
      path: [],
      res: res.map(entry => [...entry]),
      skipping: false,
      chosen: false,
      recorded: false,
      done: false,
      ...fields,
      treeNodes: snapshotTree(),
      activeNodeId,
    })
  }

  function backtrack(start, nodeId) {
    res.push([...path])
    pushFrame({ phase: 'record', why: `Every path reached is a subset, so [${path.join(', ')}] is recorded now.`, activeLine: 5, path: [...path], recorded: true, message: `Record [${path.join(', ')}]: total ${res.length}.` }, nodeId)

    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) {
        const prunedId = addNode({ parentId: nodeId, decision: 'pruned', choice: `skip ${nums[i]}`, subset: path, pruneReason: `same value as nums[${i - 1}] at this level` })
        pushFrame({ phase: 'skip', why: `nums[${i}]=${nums[i]} equals nums[${i - 1}]=${nums[i - 1]} at this level, so choosing it would repeat a subset already produced.`, activeLine: 8, activeIndex: i, path: [...path], skipping: true, compare: { left: { label: `Value at ${i}`, value: nums[i] }, right: { label: `Value at ${i - 1}`, value: nums[i - 1] }, op: '===', verdict: 'Equal to its left neighbour, so skip it.' }, message: `Skip nums[${i}]=${nums[i]}: it equals nums[${i - 1}] at this level.` }, prunedId)
        continue
      }

      path.push(nums[i])
      const childId = addNode({ parentId: nodeId, decision: 'chosen', choice: `take ${nums[i]}`, subset: path })
      pushFrame({ phase: 'choose', why: `Taking nums[${i}]=${nums[i]} extends [${path.slice(0, -1).join(', ')}] into the new candidate [${path.join(', ')}].`, activeLine: 9, activeIndex: i, path: [...path], chosen: true, message: `Choose nums[${i}]=${nums[i]}: path [${path.join(', ')}].` }, childId)
      pushFrame({ phase: 'recurse', why: `Later choices must start after index ${i}, so each subset is built in one order only.`, activeLine: 10, activeIndex: i, path: [...path], message: `Recurse so later choices start at index ${i + 1}.` }, childId)
      backtrack(i + 1, childId)

      path.pop()
      pushFrame({ phase: 'unchoose', why: `Removing nums[${i}]=${nums[i]} restores [${path.join(', ')}] so the next sibling can be tried.`, activeLine: 11, activeIndex: i, path: [...path], message: `Undo nums[${i}]=${nums[i]}: path [${path.join(', ')}].` }, nodeId)
    }
  }

  pushFrame({ phase: 'init', why: `Sorting [${input.join(', ')}] puts equal values next to each other, so duplicates can be spotted by a neighbour check.`, activeLine: 2, message: `Sort to [${nums.join(', ')}] so duplicates sit next to each other.` }, null)
  const rootId = addNode({ subset: [] })
  backtrack(0, rootId)
  pushFrame({ phase: 'done', why: `The search has covered every choice, leaving ${res.length} distinct subsets.`, activeLine: 13, path: [], done: true, message: `Done. ${res.length} distinct subsets.` }, null)
  return { input: [...input], result: res.map(entry => [...entry]), frames }
}

export const code = [
  'FUNCTION subsetsWithDup(nums)',
  '  sort nums',
  '  result ← empty list',
  '  FUNCTION backtrack(start, path)',
  '    ADD a copy of path TO result',
  '    FOR i ← start TO length(nums) − 1',
  '      IF i > start AND nums[i] = nums[i − 1] THEN',
  '        CONTINUE',
  '      APPEND nums[i] TO path',
  '      backtrack(i + 1, path)',
  '      REMOVE the last element FROM path',
  '  backtrack(0, empty path)',
  '  RETURN result',
]

export const python = `def subsets_with_dup(nums):
    nums.sort()
    result = []
    path = []
    def backtrack(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()
    backtrack(0)
    return result`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 13, 13: 14 }
