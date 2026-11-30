// Greedy layers: each jump covers every index reachable from the previous jump's range.
// The range ends at curEnd; when the scan reaches curEnd, one more jump is committed and
// the next range ends at the farthest index seen so far.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with no jumps, the first range ending at index 0, and farthest reach 0.' },
  { id: 'reach', label: 'Extend reach', description: 'From index i one jump can reach i + nums[i]; keep the farthest reach seen so far.' },
  { id: 'check', label: 'Range check', description: 'Has the scan reached the end of the current jump range?' },
  { id: 'jump', label: 'Commit jump', description: 'At the end of the range, spend one jump; the next range ends at the farthest reach.' },
  { id: 'break', label: 'Finish early', description: 'The next range already reaches the last index, so the scan can stop.' },
  { id: 'done', label: 'Complete', description: 'The jump count is the minimum number of jumps to reach the last index.' },
]

// Visual limit (not a solver limit): the bar chart is drawn for short arrays only.
export const VISUAL_LIMIT = 40

// Official constraints: 1 <= length <= 10^4, 0 <= nums[i] <= 1000, and the last index is reachable.
export function parseInput(text) {
  let value = text
  if (typeof value === 'string') {
    try { value = JSON.parse(value) } catch { throw new Error('Use a JSON array of non-negative integers, such as [2,3,1,1,4].') }
  }
  if (!Array.isArray(value) || value.length < 1 || value.length > 10000) throw new Error('Use an array of 1 to 10000 integers.')
  if (value.some(v => !Number.isInteger(v) || v < 0 || v > 1000)) throw new Error('Each value is an integer from 0 to 1000.')
  const n = value.length
  let reach = 0
  for (let i = 0; i <= reach && i < n; i++) reach = Math.max(reach, i + value[i])
  if (reach < n - 1) throw new Error('The last index must be reachable from index 0.')
  return value
}

export function buildTrace(nums) {
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the bar chart shows at most ${VISUAL_LIMIT} values. The solver itself has no such limit.`)
  }
  const n = nums.length
  let jumps = 0
  let curEnd = 0
  let farthest = 0
  const frames = []
  // Each frame stores plain numbers, so it never refers to later state.
  const push = fields => frames.push({ compare: null, ...fields, jumps, curEnd, farthest })

  push({ why: `Nothing has been jumped yet, so the range ends at index ${curEnd} and the farthest reach is ${farthest}.`, phase: 'init', i: -1, activeLine: 2, message: 'Start: jumps = 0, curEnd = 0, farthest = 0.' })
  for (let i = 0; i < n - 1; i++) {
    const prevFar = farthest
    farthest = Math.max(farthest, i + nums[i])
    push({ why: `From index ${i}, one jump of ${nums[i]} reaches index ${i + nums[i]}, which is compared with the farthest reach ${prevFar}.`, compare: { left: { label: `i + nums[${i}]`, value: i + nums[i] }, right: { label: 'Farthest so far', value: prevFar }, op: i + nums[i] > prevFar ? '>' : '<=', verdict: i + nums[i] > prevFar ? 'Reaches further, so farthest grows.' : 'Does not reach further, so farthest stays.' }, phase: 'reach', i, activeLine: 4,
      message: `i = ${i}: nums[${i}] = ${nums[i]} reaches index ${i + nums[i]}, so farthest = ${farthest}.` })
    const atEnd = i === curEnd
    push({ why: `The scan is at index ${i} and the current range ends at ${curEnd}, so a jump is committed only on an exact match.`, compare: { left: { label: 'Index', value: i }, right: { label: 'Range end', value: curEnd }, op: atEnd ? '=' : '≠', verdict: atEnd ? 'At the range end, so a jump is due.' : 'Still inside the range.' }, phase: 'check', i, activeLine: 5,
      message: atEnd ? `i = ${i} is the end of the current range (curEnd = ${curEnd}), so a jump is due.`
        : `i = ${i} is inside the current range, which ends at ${curEnd}.` })
    if (atEnd) {
      jumps += 1
      curEnd = farthest
      push({ why: `Index ${i} is the range end, so one jump is spent; the next range ends at the farthest reach ${farthest}.`, phase: 'jump', i, activeLine: 7, message: `jumps = ${jumps}; the next range ends at index ${curEnd}.` })
      if (curEnd >= n - 1) {
        push({ why: `The new range ends at ${curEnd}, which already covers the last index ${n - 1}, so no further jump is needed.`, compare: { left: { label: 'Range end', value: curEnd }, right: { label: 'Last index', value: n - 1 }, op: '>=', verdict: 'Covers the last index, so stop.' }, phase: 'break', i, activeLine: 8, message: `curEnd = ${curEnd} reaches the last index ${n - 1}, so stop.` })
        break
      }
    }
  }
  push({ why: `The scan is finished and the range covers the last index, so the ${jumps} jumps counted are the minimum.`, phase: 'done', i: n - 1, activeLine: 9, message: `Done: minimum jumps = ${jumps}.` })
  return { input: nums, result: jumps, frames }
}

export const code = [
  'FUNCTION jump(nums)',
  '  jumps ← 0; curEnd ← 0; farthest ← 0',
  '  FOR i FROM 0 TO length(nums) − 2',
  '    farthest ← MAX(farthest, i + nums[i])',
  '    IF i = curEnd THEN',
  '      jumps ← jumps + 1',
  '      curEnd ← farthest',
  '      IF curEnd ≥ length(nums) − 1 THEN BREAK',
  '  RETURN jumps',
]

export const python = `def jump(nums):
    jumps, cur_end, farthest = 0, 0, 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == cur_end:
            jumps += 1
            cur_end = farthest
            if cur_end >= len(nums) - 1:
                break
    return jumps`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10 }
