export function parseInput(text) {
  const nums = JSON.parse(text)
  const err = 'Enter a JSON array of 1-30 integers with 0 <= nums[i] < nums.length (visualization cap of 30).'
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 30 || !nums.every(v => Number.isInteger(v) && v >= 0 && v < nums.length)) throw new Error(err)
  return nums
}
export function buildTrace(nums) {
  const n = nums.length
  const diff = new Array(n + 1).fill(0)
  const frames = [{ phase: 'start', activeLine: 1, pythonLine: 3, i: -1, k: -1, diff: [...diff], score: 0, best: -1, bestK: 0, why: `We do one step per element, then one step per rotation, and stop after the last rotation. Each element adds one point to a range of rotations, so we record each range with two marks in a difference array, then sweep the marks once to find the best rotation. The array has ${n} slots, all zero for now.`, compare: null, message: 'Element nums[i] scores 1 whenever its rotated position is at least nums[i]. For each element that is one cyclic range of rotation counts k, so mark range ends in a difference array.' }]
  for (let i = 0; i < n; i++) {
    const v = nums[i]
    const start = (i + 1) % n
    const end = start + (n - v)
    if (end <= n) {
      diff[start] += 1; diff[end] -= 1
    } else {
      diff[start] += 1; diff[n] -= 1; diff[0] += 1; diff[end - n] -= 1
    }
    const why = end <= n
      ? `nums[${i}] = ${v} gives a range of ${n - v} rotations that starts at ${start} and ends at ${end - 1}, which fits inside the array. We add +1 at index ${start} and -1 at index ${end}, so the sweep turns on at ${start} and off after ${end - 1}.`
      : `nums[${i}] = ${v} gives ${n - v} rotations starting at ${start}. That range runs past the end of the array, so it is split: +1 at ${start}, -1 at ${n}, and +1 at 0, -1 at ${end - n}. The loop for element ${i} stops after these marks.`
    frames.push({ phase: 'mark', activeLine: end <= n ? 6 : 8, pythonLine: end <= n ? 10 : 15, i, k: -1, diff: [...diff], score: 0, best: -1, bestK: 0, why,
      compare: { left: { label: 'Range end', value: end }, right: { label: 'Array length', value: n }, op: end <= n ? '<=' : '>', verdict: end <= n ? 'The range fits, so one pair of marks is enough.' : 'The range wraps, so it needs two pairs of marks.' },
      message: `nums[${i}] = ${v} scores for ${n - v} consecutive k starting at k = ${start}${end <= n ? ` (k = ${start}..${end - 1})` : `, wrapping past ${n - 1} (k = ${start}..${n - 1} and 0..${end - n - 1})`}. Add +1 at the start of the range and -1 just after its end.` })
  }
  let best = -1, bestK = 0, score = 0
  for (let k = 0; k < n; k++) {
    score += diff[k]
    const better = score > best
    if (better) { best = score; bestK = k }
    frames.push({ phase: better ? 'best' : 'sweep', activeLine: better ? 12 : 11, pythonLine: better ? 20 : 19, i: -1, k, diff: [...diff], score, best, bestK,
      why: better ? `At k = ${k} the running sum is ${score}. The sweep has added the marks from index 0 through ${k}, so ${score} counts the elements that score at this rotation. It beats the old best of ${best}, so we record k = ${k}.` : `At k = ${k} the running sum is ${score}. It does not beat the best ${best}, so the best stays at k = ${bestK}. The strict comparison keeps the earlier k on a tie.`,
      compare: { left: { label: 'Running sum at k', value: score }, right: { label: 'Best so far', value: best }, op: better ? '>' : '<=', verdict: better ? 'Strictly greater, so this rotation becomes the best.' : 'Not greater, so the best stays unchanged.' },
      message: better ? `k = ${k}: running sum ${score} is a new best (strictly greater, so the smallest k wins ties).` : `k = ${k}: running sum ${score} does not beat ${best}.` })
  }
  frames.push({ phase: 'done', activeLine: 13, pythonLine: 21, i: -1, k: n - 1, diff: [...diff], score, best, bestK, why: `The loop stops here because k has reached the last rotation, ${n - 1}. The best rotation found is k = ${bestK} with score ${best}, so we return ${bestK}.`, compare: null, message: `Best rotation k = ${bestK} with score ${best}.` })
  return { input: nums, result: bestK, frames }
}
export const code = `set n to the length of nums, and diff to n + 1 zeros
for each index i with value v = nums[i]
  set start = (i + 1) mod n, and length = n - v
  set end = start + length
  if end is at most n then
    add 1 to diff[start] and subtract 1 from diff[end]
  otherwise (the range wraps around)
    add 1 to diff[start], subtract 1 from diff[n], add 1 to diff[0], subtract 1 from diff[end - n]
set best = -1, bestK = 0, score = 0
for k from 0 to n - 1
  add diff[k] to score
  if score is greater than best then set best = score and bestK = k
return bestK`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def best_rotation(nums):
    n = len(nums)
    diff = [0] * (n + 1)
    for i, v in enumerate(nums):
        start = (i + 1) % n
        length = n - v
        end = start + length
        if end <= n:
            diff[start] += 1
            diff[end] -= 1
        else:
            diff[start] += 1
            diff[n] -= 1
            diff[0] += 1
            diff[end - n] -= 1
    best, bestK, score = -1, 0, 0
    for k in range(n):
        score += diff[k]
        if score > best:
            best, bestK = score, k
    return bestK
`
