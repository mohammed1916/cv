// 0/1 knapsack over sums: reachable[s] says some chosen subset of the numbers so far adds up to s.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set up the total and, when it is even, the target and the reachable table with only sum 0 reachable.' },
  { id: 'parity', label: 'Check parity', description: 'Two equal halves need an even total. An odd total cannot be split.' },
  { id: 'item', label: 'Take number', description: 'Consider the next number. Each reachable sum may now also be reached by adding this number.' },
  { id: 'sweep', label: 'Sweep sums', description: 'Sweep the sums from the target down to the number, so each number is used at most once.' },
  { id: 'done', label: 'Complete', description: 'Return whether the target sum is reachable.' },
]

// Official constraints: 1 <= nums.length <= 200 and 1 <= nums[i] <= 100.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('nums must be a JSON array of integers, for example [1,5,11,5].')
  }
  if (!Array.isArray(nums) || nums.some(value => !Number.isInteger(value))) {
    throw new Error('nums must be a JSON array of integers, for example [1,5,11,5].')
  }
  if (nums.length < 1 || nums.length > 200) throw new Error('nums must have between 1 and 200 values.')
  if (nums.some(value => value < 1 || value > 100)) throw new Error('Each value must be between 1 and 100.')
  return nums
}

// Unrestricted solver (used by the tests as the reference behaviour of the algorithm).
export function solve(nums) {
  const total = nums.reduce((sum, value) => sum + value, 0)
  if (total % 2 !== 0) return false
  const target = total / 2
  const reachable = new Array(target + 1).fill(false)
  reachable[0] = true
  for (const num of nums) {
    for (let s = target; s >= num; s--) {
      if (reachable[s - num]) reachable[s] = true
    }
    if (reachable[target]) return true
  }
  return reachable[target]
}

// Visual limit (not a solver limit): each frame stores the full reachable table.
export const VISUAL_TOTAL_LIMIT = 600

export function buildTrace(nums) {
  const total = nums.reduce((sum, value) => sum + value, 0)
  if (total > VISUAL_TOTAL_LIMIT) {
    throw new Error(`Visual trace limit: this view traces totals up to ${VISUAL_TOTAL_LIMIT}. The solver accepts the full official range.`)
  }
  const frames = []
  let target = null
  let reachable = []
  const push = fields => frames.push({ index: null, num: null, newSums: [], result: null, ...fields, target, reachable: [...reachable], total })

  push({ phase: 'init', activeLine: 2, why: `We try each number once and repeat until every number is used, asking whether some subset reaches half the total. The loop stops early once the target is reachable. Here the two halves must have equal sums, so together they add to the total ${total}.`, message: `Total is ${total}.` })

  if (total % 2 !== 0) {
    push({ phase: 'parity', activeLine: 3, why: `Compare the remainder ${total % 2} of ${total} divided by 2 with 0. Equal halves need an even total, so an odd remainder ends the search.`,
      compare: { left: { label: 'Total mod 2', value: total % 2 }, right: { label: 'Even needs', value: 0 }, op: '≠', verdict: 'Odd, so no split exists.' },
      message: `Total ${total} is odd, so no two halves are equal.`, result: false })
    push({ phase: 'done', activeLine: 3, why: 'The check stops the search early, because an odd total cannot be split into two equal sums.', message: 'Return false.', result: false })
    return { input: nums, result: false, frames }
  }
  push({ phase: 'parity', activeLine: 3, why: `Compare the remainder ${total % 2} with 0. It matches, so the total is even and each half must sum to ${total / 2}.`,
    compare: { left: { label: 'Total mod 2', value: total % 2 }, right: { label: 'Even needs', value: 0 }, op: '=', verdict: 'Even, so a split may exist.' },
    message: `Total ${total} is even, so the target is ${total / 2}.` })

  target = total / 2
  reachable = new Array(target + 1).fill(false)
  reachable[0] = true
  push({ phase: 'init', activeLine: 4, why: `One half must sum to ${target}, so the table tracks sums from 0 to ${target}.`, message: `Target = ${total} / 2 = ${target}.` })
  push({ phase: 'init', activeLine: 5, why: 'Before any number is chosen, only the empty sum 0 can be formed.', message: 'Only sum 0 is reachable with no numbers chosen.' })

  for (let index = 0; index < nums.length; index++) {
    const num = nums[index]
    push({ phase: 'item', index, num, activeLine: 6, why: `Take nums[${index}] = ${num}. Every sum already reachable can now also gain ${num}.`, message: `Take nums[${index}] = ${num}.` })
    const newSums = []
    for (let s = target; s >= num; s--) {
      if (reachable[s - num] && !reachable[s]) {
        reachable[s] = true
        newSums.push(s)
      }
    }
    newSums.reverse()
    push({ phase: 'sweep', index, num, newSums, activeLine: 8,
      why: newSums.length
        ? `Sweeping down from ${target} to ${num} keeps each number to one use. ${newSums.join(', ')} were unreachable and are now reached by adding ${num}.`
        : `Sweeping down from ${target} to ${num} finds no sum that becomes reachable with ${num}.`,
      message: newSums.length
        ? `Sums ${newSums.join(', ')} become reachable by adding ${num}.`
        : `Adding ${num} reaches no new sum.` })
    if (reachable[target]) {
      push({ phase: 'done', index, num, activeLine: 9, result: true,
        why: `The target ${target} is now reachable, so the loop stops early. One subset sums to ${target}, and the other half must sum to ${target} too.`,
        message: `Target ${target} is reachable, so return true.` })
      return { input: nums, result: true, frames }
    }
  }

  push({ phase: 'done', activeLine: 10, result: reachable[target],
    why: `The loop stops after the last number. Target ${target} is ${reachable[target] ? 'reachable' : 'not reachable'}, which is the answer.`,
    message: `After all numbers, target ${target} is ${reachable[target] ? 'reachable' : 'not reachable'}.` })
  return { input: nums, result: reachable[target], frames }
}

export const code = [
  'FUNCTION canPartition(nums)',
  '  total ← sum of nums',
  '  IF total is odd THEN RETURN false',
  '  target ← total / 2',
  '  reachable ← false for sums 0..target; reachable[0] ← true',
  '  FOR EACH num IN nums',
  '    FOR s FROM target DOWN TO num',
  '      IF reachable[s - num] THEN reachable[s] ← true',
  '    IF reachable[target] THEN RETURN true',
  '  RETURN reachable[target]',
]

export const python = `def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    reachable = [False] * (target + 1)
    reachable[0] = True
    for num in nums:
        for s in range(target, num - 1, -1):
            if reachable[s - num]:
                reachable[s] = True
        if reachable[target]:
            return True
    return reachable[target]`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 8, 7: 9, 8: 10, 9: 12, 10: 14 }
