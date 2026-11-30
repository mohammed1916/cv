// Fenwick-tree counting over coordinate-compressed values, scanning right to left.
// Official constraints (verified against local-reference/leetcode/raw): 1 <= nums.length <= 10^5,
// -10^4 <= nums[i] <= 10^4.

export const phases = [
  { id: 'init', label: 'Compress', description: 'Map each distinct value to its rank (1 = smallest) and zero the Fenwick tree.' },
  { id: 'scan', label: 'Next element', description: 'Move to the next element, scanning from the right end toward the left.' },
  { id: 'rank', label: 'Find rank', description: 'Look up the compressed rank of the current value.' },
  { id: 'query', label: 'Count smaller', description: 'Sum the tree up to rank - 1: these are the smaller values already seen to the right.' },
  { id: 'update', label: 'Insert', description: 'Add one at the current rank so later (leftward) elements can count this value.' },
  { id: 'done', label: 'Complete', description: 'Return the count for every index.' },
]

export function parseInput(text) {
  let data
  try { data = JSON.parse(String(text ?? '')) } catch { throw new Error('Use { "nums": [numbers] }.') }
  const nums = data?.nums
  if (!Array.isArray(nums) || !nums.every(value => Number.isInteger(value))) throw new Error('Use { "nums": [numbers] }.')
  if (nums.length < 1 || nums.length > 100000) throw new Error('nums must have between 1 and 100000 values.')
  if (!nums.every(value => value >= -10000 && value <= 10000)) throw new Error('Each value must be between -10000 and 10000.')
  return { nums: [...nums] }
}

export function buildTrace({ nums }) {
  const vals = [...new Set(nums)].sort((a, b) => a - b)
  const rank = new Map(vals.map((value, index) => [value, index + 1]))
  const size = vals.length
  const tree = Array(size + 1).fill(0)
  const answer = Array(nums.length).fill(0)
  const frames = []
  const push = fields => frames.push({ ...fields, nums, ranks: vals, tree: [...tree], answer: [...answer] })
  const prefix = count => { let total = 0; for (let p = count; p > 0; p -= p & -p) total += tree[p]; return total }

  push({ phase: 'init', activeLine: 2, index: null, rank: null, query: null, why: `We do this step and repeat it until every value has been counted from right to left. First the values are replaced by small ranks (${vals.join(', ')}), so the tree needs only ${size} slots.`, compare: null, message: `Compress the values to ranks: ${vals.join(', ')}.` })
  push({ phase: 'init', activeLine: 3, index: null, rank: null, query: null, why: `The tree has one slot per rank, all zero, because nothing has been counted yet.`, compare: null, message: `Fenwick tree of ${size} ranks, all zero. Answer starts as all zeros.` })

  for (let i = nums.length - 1; i >= 0; i -= 1) {
    const r = rank.get(nums[i])
    push({ phase: 'scan', activeLine: 4, index: i, rank: null, query: null, why: `We move left from the right end, so every value already counted sits to the right of index ${i}.`, compare: null, message: `Visit index ${i} (value ${nums[i]}), scanning right to left.` })
    push({ phase: 'rank', activeLine: 5, index: i, rank: r, query: null, why: `Value ${nums[i]} maps to rank ${r} in the tree, so the tree can compare it with the other values by position.`, compare: null, message: `${nums[i]} has compressed rank ${r}.` })
    const smaller = prefix(r - 1)
    answer[i] = smaller
    push({ phase: 'query', activeLine: 6, index: i, rank: r, query: smaller, why: `Summing ranks below ${r} counts the values to the right that are strictly smaller than ${nums[i]}. That count is ${smaller}.`, compare: null, message: `${smaller} smaller value(s) already sit to the right of ${nums[i]}, so answer[${i}] = ${smaller}.` })
    for (let p = r; p <= size; p += p & -p) tree[p] += 1
    push({ phase: 'update', activeLine: 7, index: i, rank: r, query: smaller, why: `Later elements further left must count ${nums[i]}, so its rank ${r} gets one more in the tree.`, compare: null, message: `Add 1 at rank ${r} in the Fenwick tree.` })
  }

  push({ phase: 'done', activeLine: 8, index: null, rank: null, query: null, why: `The loop stops here because every index from 0 to ${nums.length - 1} has been visited. The counts are complete.`, compare: null, message: `Counts: [${answer.join(', ')}].` })
  return { input: { nums }, result: [...answer], frames }
}

export const code = [
  'FUNCTION countSmaller(nums)',
  '  ranks ← rank of each distinct value (1 = smallest)',
  '  tree ← Fenwick tree over the ranks, all zero; answer ← zeros',
  '  FOR i FROM last index DOWN TO 0',
  '    r ← ranks[nums[i]]',
  '    answer[i] ← Fenwick prefix sum up to r − 1',
  '    add 1 to the Fenwick tree at r',
  '  RETURN answer',
]

export const python = `def count_smaller(nums):
    ranks = {v: i + 1 for i, v in enumerate(sorted(set(nums)))}
    size = len(ranks)
    tree = [0] * (size + 1)
    answer = [0] * len(nums)
    for i in range(len(nums) - 1, -1, -1):
        rank = ranks[nums[i]]
        total = 0
        p = rank - 1
        while p > 0:
            total += tree[p]
            p -= p & -p
        answer[i] = total
        p = rank
        while p <= size:
            tree[p] += 1
            p += p & -p
    return answer`

// Pseudocode line -> the Python line that carries the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 8, 7: 14, 8: 18 }
