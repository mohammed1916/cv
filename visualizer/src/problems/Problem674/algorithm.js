export function parseInput(text) {
  const nums = JSON.parse(text)
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 10000 || nums.some(v => !Number.isInteger(v) || Math.abs(v) > 1000000000)) throw new Error('Enter a non-empty JSON array of up to 10,000 integers.')
  return nums
}

// A window [l, r] always holds a strictly increasing run. When nums[r] does not exceed nums[r - 1], the run
// restarts at r; otherwise the window grows. The best window length is the answer.
export function buildTrace(nums) {
  let best = 1
  let l = 0
  const frames = [{ phase: 'start', l: 0, r: 0, best, activeLine: L('let best = 1'), pythonLine: P('best = 1'), why: 'We scan left to right and repeat: a value larger than its neighbour extends the current run, otherwise the run restarts at that value. Stop after the last value and return the longest run. Here a single value is a run of length 1.', compare: null, message: 'A single value is an increasing run of length 1.' }]
  for (let r = 1; r < nums.length; r++) {
    if (nums[r] <= nums[r - 1]) {
      l = r
      frames.push({ phase: 'reset', l, r, best, activeLine: L('if (nums[r] <= nums[r - 1])'), pythonLine: P('if nums[r] <= nums[r - 1]'), why: `The run cannot continue across ${nums[r]} because it does not exceed ${nums[r - 1]}. The window must start over at ${r}, so l moves to ${r}.`, compare: { left: { label: 'nums[r]', value: nums[r] }, right: { label: 'nums[r-1]', value: nums[r - 1] }, op: '<=', verdict: 'Not increasing, so the run restarts.' }, message: `${nums[r]} does not exceed ${nums[r - 1]}: the run restarts at index ${r}.` })
    } else {
      frames.push({ phase: 'grow', l, r, best, activeLine: L('if (nums[r] <= nums[r - 1])'), pythonLine: P('if nums[r] <= nums[r - 1]'), why: `${nums[r]} is larger than ${nums[r - 1]}, so the increasing run continues and the window keeps its start at ${l}.`, compare: { left: { label: 'nums[r]', value: nums[r] }, right: { label: 'nums[r-1]', value: nums[r - 1] }, op: '>', verdict: 'Increasing, so the run grows.' }, message: `${nums[r]} > ${nums[r - 1]}: the window grows to length ${r - l + 1}.` })
    }
    best = Math.max(best, r - l + 1)
    frames.push({ phase: 'best', l, r, best, activeLine: L('best = Math.max'), pythonLine: P('best = max(best'), why: `The window now spans ${l}…${r}, which is ${r - l + 1} values long. We keep the longer of this window and the best so far, so the best is at least the window.`, compare: { left: { label: 'Window length', value: r - l + 1 }, right: { label: 'Best', value: best }, op: '<=', verdict: 'The best is at least this window, so it is kept.' }, message: `Window ${l}…${r} has length ${r - l + 1}; best is now ${best}.` })
  }
  frames.push({ phase: 'done', l, r: nums.length - 1, best, result: best, activeLine: L('return best'), pythonLine: P('return best'), why: `The loop stops here because every index from 1 to ${nums.length - 1} has been scanned. The longest increasing run found is ${best}.`, compare: null, message: `Longest continuous increasing run: ${best}.` })
  return { input: nums, result: best, frames }
}

const SOURCE = `function findLengthOfLCIS(nums) {
  let best = 1
  let start = 0
  for (let r = 1; r < nums.length; r++) {
    if (nums[r] <= nums[r - 1]) start = r
    best = Math.max(best, r - start + 1)
  }
  return best
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def find_length_of_lcis(nums):
    best = 1
    start = 0
    for r in range(1, len(nums)):
        if nums[r] <= nums[r - 1]:
            start = r
        best = max(best, r - start + 1)
    return best`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
