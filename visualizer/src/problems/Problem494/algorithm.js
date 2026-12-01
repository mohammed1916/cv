// Backtracking over the numbers: each number takes a + or - sign, and the leaves that
// reach the target are counted.

// Visual limit (labelled): the trace shows every branch, so it accepts at most 10 numbers.
// The official range allows up to 20 numbers; the solver's own loop is not restricted.
export const VISUAL_LIMIT = 10

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with an empty sign choice and a count of zero.' },
  { id: 'choose', label: 'Choose sign', description: 'Give the current number a + or - sign and recurse on the next number.' },
  { id: 'check', label: 'Check total', description: 'All signs are chosen. Count this assignment only when the total equals the target.' },
  { id: 'done', label: 'Complete', description: 'Return the number of assignments that reach the target.' },
]

// Official constraints: 1 <= nums.length <= 20, 0 <= nums[i] <= 1000, sum(nums) <= 1000, -1000 <= target <= 1000.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"nums":[1,1,1],"target":1}.')
  }
  const { nums, target } = data ?? {}
  if (!Array.isArray(nums) || !nums.every(Number.isInteger)) throw new Error('nums must be an array of integers.')
  if (nums.length < 1 || nums.length > 20) throw new Error('nums must have between 1 and 20 values.')
  if (!nums.every(value => value >= 0 && value <= 1000)) throw new Error('Each nums value must be between 0 and 1000.')
  if (nums.reduce((sum, value) => sum + value, 0) > 1000) throw new Error('The sum of nums must be at most 1000.')
  if (!Number.isInteger(target) || target < -1000 || target > 1000) throw new Error('target must be an integer from -1000 to 1000.')
  return { nums, target }
}

export function buildTrace({ nums, target }) {
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual trace limit is ${VISUAL_LIMIT} numbers; the solver itself accepts up to 20.`)
  }
  const frames = []
  const hits = []
  let count = 0
  const push = fields => frames.push({ why: '', compare: null, ...fields, count, hits: [...hits] })

  push({ phase: 'start', activeLine: 2, i: 0, total: 0, signs: [], matched: null,
    why: `We do this step and repeat it until every number has a sign, then we check the total. Each number has two choices, + or -, so we try every pattern for ${nums.length} numbers and count the ones that reach ${target}.`,
    message: `Try every sign pattern for ${nums.length} numbers, aiming for ${target}.` })

  function dfs(i, total, signs) {
    if (i === nums.length) {
      const matched = total === target
      if (matched) {
        count += 1
        hits.push(signs.join(''))
      }
      push({ phase: 'check', activeLine: 5, i, total, signs, matched,
        why: matched
          ? `The loop stops here because every number has a sign. The total ${total} equals the target ${target}, so this pattern is counted.`
          : `The loop stops here because every number has a sign. The total ${total} differs from the target ${target}, so this pattern is not counted and the search backtracks.`,
        compare: { left: { label: 'Total', value: total }, right: { label: 'Target', value: target }, op: matched ? '=' : '≠', verdict: matched ? 'Equal, so count it.' : 'Not equal, so skip it.' },
        message: matched ? `Total ${total} equals ${target}: count the pattern ${signs.join('')}.`
          : `Total ${total} is not ${target}: this pattern is not counted.` })
      return
    }
    const value = nums[i]
    const plusTotal = total + value
    push({ phase: 'choose', activeLine: 7, i, sign: '+', total: plusTotal, signs: [...signs, '+'], matched: null,
      why: `Branch one for number ${i}: adding ${value} to the running total ${total} gives ${plusTotal}. The search follows this branch to the end before it tries the other sign.`,
      message: `Number ${i} is ${value}: choose +, total becomes ${plusTotal}.` })
    dfs(i + 1, plusTotal, [...signs, '+'])

    const minusTotal = total - value
    push({ phase: 'choose', activeLine: 8, i, sign: '-', total: minusTotal, signs: [...signs, '-'], matched: null,
      why: `The + branch has finished, so the search backtracks to number ${i} and tries -. Subtracting ${value} from ${total} gives ${minusTotal}.`,
      message: `Number ${i} is ${value}: choose -, total becomes ${minusTotal}.` })
    dfs(i + 1, minusTotal, [...signs, '-'])
  }

  dfs(0, 0, [])
  push({ phase: 'done', activeLine: 10, i: nums.length, total: null, signs: [], matched: null,
    why: `The search has tried every branch, so the recursion is finished. ${count} sign pattern${count === 1 ? '' : 's'} reached ${target}.`,
    message: `Done. ${count} sign pattern${count === 1 ? '' : 's'} reach ${target}.` })
  return { input: { nums, target }, result: count, frames }
}

export const code = [
  'FUNCTION findTargetSumWays(nums, target)',
  '  count ← 0',
  '  FUNCTION dfs(i, total)',
  '    IF i = length(nums) THEN',
  '      IF total = target THEN count ← count + 1',
  '      RETURN',
  '    dfs(i + 1, total + nums[i])   // choose +',
  '    dfs(i + 1, total − nums[i])   // choose −',
  '  dfs(0, 0)',
  '  RETURN count',
]

export const python = `def find_target_sum_ways(nums, target):
    count = 0
    def dfs(i, total):
        nonlocal count
        if i == len(nums):
            if total == target:
                count += 1
            return
        dfs(i + 1, total + nums[i])
        dfs(i + 1, total - nums[i])
    dfs(0, 0)
    return count`

// Pseudocode line -> Python line, for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12 }
