export function parseInput(text) {
  const nums = JSON.parse(text)
  const ok = Array.isArray(nums) && nums.length >= 1 && nums.length <= 300 && nums.every(Number.isInteger) && [...nums].sort((a, b) => a - b).every((v, i) => v === i)
  if (!ok) throw new Error('Enter a JSON permutation of 0..n-1 with 1-300 elements, e.g. [1,0,2] (visualization cap: 300).')
  return nums
}
export function buildTrace(nums) {
  const frames = [{ phase: 'start', activeLine: 1, pythonLine: 2, index: -1, offenders: [],
    why: 'We do this step and repeat it for each position until one value sits more than one slot from home, or every position has been checked. Local inversions are adjacent and always global, so equal counts means no far-off inversion exists.',
    message: 'Local inversions are adjacent and always global. Equal counts means there is no non-local inversion, which happens exactly when every |nums[i] - i| is at most 1.' }]
  const offenders = []
  for (let i = 0; i < nums.length; i++) {
    const dev = Math.abs(nums[i] - i)
    if (dev > 1) {
      offenders.push(i)
      frames.push({ phase: 'violation', activeLine: 3, pythonLine: 4, index: i, dev, offenders: [...offenders],
        why: `At position ${i} the value is ${nums[i]}, which is ${dev} slots from its home. A value that far away makes an inversion with a non-adjacent position, which a local swap count cannot explain. So the answer is False.`,
        compare: { left: { label: '|value - index|', value: dev }, right: { label: 'Allowed', value: 1 }, op: '>', verdict: 'Too far: the loop breaks here and returns False.' },
        message: `|${nums[i]} - ${i}| = ${dev} exceeds 1: value ${nums[i]} sits ${dev} slots from home, creating an inversion between non-adjacent positions. Return False.` })
      frames.push({ phase: 'done', activeLine: 4, pythonLine: 4, index: i, dev, offenders: [...offenders],
        why: `The loop stops at position ${i}, so the rest of the array is never read. One far-off value is enough to prove a non-local inversion exists, so we return False.`,
        message: 'Global inversions exceed local inversions: False.' })
      return { input: [...nums], result: false, frames }
    }
    frames.push({ phase: 'check', activeLine: 3, pythonLine: 3, index: i, dev, offenders: [],
      why: `Position ${i} holds ${nums[i]}, so the distance to its home is ${dev}. That is within 1, so this value is allowed and the loop continues to the next position.`,
      compare: { left: { label: '|value - index|', value: dev }, right: { label: 'Allowed', value: 1 }, op: '<=', verdict: 'Within the limit: continue the loop.' },
      message: `|${nums[i]} - ${i}| = ${dev}, within 1: this value is at most one step from its sorted position.` })
  }
  frames.push({ phase: 'done', activeLine: 6, pythonLine: 5, index: nums.length - 1, dev: 0, offenders: [],
    why: 'The loop ran through every position without a break, so no value is too far from home. The loop stops here and returns True.',
    message: 'Every value is within one slot of its home, so all inversions are local: True.' })
  return { input: [...nums], result: true, frames }
}
export const code = `function isIdealPermutation(nums) {
  for (let i = 0; i < nums.length; i++) {
    const dev = Math.abs(nums[i] - i)
    if (dev > 1) return false
  }
  return true
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def is_ideal_permutation(nums):
    for i, x in enumerate(nums):
        if abs(x - i) > 1:
            return False
    return True
`
