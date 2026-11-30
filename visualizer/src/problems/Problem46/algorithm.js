// Backtracking with a used[] flag per position: choose one unused value at each depth,
// recurse, then undo the choice so the next value can be tried.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty path and every position unused.' },
  { id: 'skip', label: 'Skip used', description: 'This position is already in the path, so the loop moves on.' },
  { id: 'choose', label: 'Choose', description: 'Mark the position used, append its value to the path, and recurse for the next depth.' },
  { id: 'record', label: 'Record', description: 'The path uses every value once, so store a copy of it.' },
  { id: 'unchoose', label: 'Undo choice', description: 'Remove the value and mark the position unused so the next choice can be tried.' },
  { id: 'done', label: 'Complete', description: 'Every permutation has been recorded.' },
]

// Official constraints: 1 <= nums.length <= 6, -10 <= nums[i] <= 10, all values distinct.
export function parseInput(text) {
  let value = text
  if (typeof value === 'string') {
    try { value = JSON.parse(value) } catch { throw new Error('Use a JSON array of distinct integers, such as [1,2,3].') }
  }
  if (!Array.isArray(value) || value.length < 1 || value.length > 6) throw new Error('Use an array of 1 to 6 integers.')
  if (value.some(v => !Number.isInteger(v) || v < -10 || v > 10)) throw new Error('Values are integers from -10 to 10.')
  if (new Set(value).size !== value.length) throw new Error('All values must be distinct.')
  return value
}

export function buildTrace(nums) {
  const n = nums.length
  const result = []
  const used = Array(n).fill(false)
  const path = []
  const frames = []
  // Frames copy the small path and used arrays; results are referenced by count, since
  // results are never edited after they are recorded.
  const push = fields => frames.push({
    ...fields,
    path: [...path],
    used: [...used],
    found: result.length,
  })

  push({ why: 'Nothing is chosen yet, so every position starts unused.', compare: null, phase: 'init', index: -1, value: null, activeLine: 2, message: 'Start with an empty path and every position unused.' })

  function backtrack() {
    if (path.length === n) {
      result.push([...path])
      push({ why: `The path has ${path.length} values, one for each of the ${n} positions, so it is a full permutation.`, compare: { left: { label: 'path length', value: path.length }, right: { label: 'n', value: n }, op: '=', verdict: 'Equal, so this permutation is complete.' }, phase: 'record', index: -1, value: null, activeLine: 5,
        message: `Complete permutation #${result.length}: [${path.join(', ')}].` })
      return
    }
    for (let i = 0; i < n; i++) {
      if (used[i]) {
        push({ why: `Position ${i} is already used, so value ${nums[i]} would appear twice in this permutation.`, compare: { left: { label: `used[${i}]`, value: true }, right: { label: 'unused', value: false }, op: '≠', verdict: 'Used, so this position is skipped.' }, phase: 'skip', index: i, value: nums[i], activeLine: 7,
          message: `Position ${i} (value ${nums[i]}) is already in the path: skip it.` })
        continue
      }
      used[i] = true
      path.push(nums[i])
      push({ why: `Position ${i} is free, so ${nums[i]} can extend the path to length ${path.length}.`, compare: null, phase: 'choose', index: i, value: nums[i], activeLine: 8,
        message: `Choose nums[${i}] = ${nums[i]}; path is [${path.join(', ')}].` })
      backtrack()
      path.pop()
      used[i] = false
      push({ why: `The branch that started with ${nums[i]} is finished, so it leaves the path and position ${i} is free again.`, compare: null, phase: 'unchoose', index: i, value: nums[i], activeLine: 10,
        message: `Undo nums[${i}] = ${nums[i]}: remove it and mark position ${i} unused.` })
    }
  }

  backtrack()
  push({ why: 'The search has tried every choice, so the recorded list is complete.', compare: null, phase: 'done', index: -1, value: null, activeLine: 12, message: `Done: ${result.length} permutations.` })
  return { input: nums, result, frames }
}

export const code = [
  'FUNCTION permute(nums)',
  '  result ← empty list; used[i] ← false for every i; path ← empty',
  '  FUNCTION backtrack()',
  '    IF length(path) = length(nums) THEN',
  '      ADD a copy of path TO result, then RETURN',
  '    FOR i FROM 0 TO length(nums) − 1',
  '      IF used[i] THEN CONTINUE',
  '      used[i] ← true; APPEND nums[i] TO path',
  '      backtrack()',
  '      REMOVE the last value FROM path; used[i] ← false',
  '  backtrack()',
  '  RETURN result',
]

export const python = `def permute(nums):
    result = []
    used = [False] * len(nums)
    path = []
    def backtrack():
        if len(path) == len(nums):
            result.append(list(path))
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False
    backtrack()
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 9, 7: 11, 8: 12, 9: 14, 10: 15, 11: 17, 12: 18 }
