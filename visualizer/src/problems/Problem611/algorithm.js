export function parseInput(text) {
  const nums = JSON.parse(text)
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 1000 || nums.some(n => !Number.isInteger(n) || n < 0 || n > 1000)) throw new Error('Enter a JSON array of 1–1,000 integers from 0 to 1,000.')
  return nums
}

export function buildTrace(nums) {
  const a = [...nums].sort((x, y) => x - y)
  let count = 0
  const frames = [{ phase: 'start', sorted: a, i: -1, j: -1, k: -1, count, activeLine: 2, message: 'Sort so the largest side is the one we fix.',
    why: `Sorting the ${a.length} lengths puts them in order, so for a fixed largest side a[k] every smaller side sits to its left.` }]
  for (let k = a.length - 1; k >= 2; k--) {
    let i = 0, j = k - 1
    frames.push({ phase: 'fix', sorted: a, i, j, k, count, activeLine: 4, message: `Fix the longest side a[${k}] = ${a[k]}; start i at 0 and j at ${j}.`,
      why: `Fix a[${k}] = ${a[k]} as the longest side. Pointers i = 0 and j = ${j} scan the shorter sides to its left.` })
    while (i < j) {
      const sum = a[i] + a[j]
      const compare = { left: { label: `a[${i}] + a[${j}]`, value: sum }, right: { label: `a[${k}]`, value: a[k] }, op: sum > a[k] ? '>' : '<=',
        verdict: sum > a[k] ? 'The three lengths form a triangle, so every index from i up to j-1 works too.' : 'The sum is too small, so a[i] cannot work with this j.' }
      if (sum > a[k]) {
        count += j - i
        frames.push({ phase: 'hit', sorted: a, i, j, k, count, activeLine: 7, message: `${a[i]} + ${a[j]} > ${a[k]}: every index from i to j−1 also works, adding ${j - i}.`,
          compare, why: `Since a[${i}] + a[${j}] beats a[${k}], every i' from ${i} to ${j - 1} also beats it with a[${j}], adding ${j - i} triangles.` })
        j--
      } else {
        frames.push({ phase: 'miss', sorted: a, i, j, k, count, activeLine: 9, message: `${a[i]} + ${a[j]} ≤ ${a[k]}: this i is too small; advance it.`,
          compare, why: `Even the largest partner a[${j}] is too short with a[${i}], so a[${i}] is too small; move i right to try a longer side.` })
        i++
      }
    }
    // The pointers met (i = j): no more pairs remain for this largest side, so the scan stops.
    frames.push({ phase: 'fix', sorted: a, i, j, k, count, activeLine: 4, message: `Pointers meet at ${i}; no pairs left for a[${k}].`,
      why: `The loop stops because i = ${i} and j = ${j} have met, so every pair for a[${k}] has been checked. Move on to the next largest side.` })
  }
  frames.push({ phase: 'done', sorted: a, i: -1, j: -1, k: -1, count, result: count, activeLine: 11, message: `Valid triangles: ${count}.`,
    why: `All largest sides have been tried, so the outer loop stops and returns ${count}.` })
  return { input: nums, result: count, frames }
}

export const code = `const a = [...nums].sort((x, y) => x - y)
let count = 0
for (let k = a.length - 1; k >= 2; k--) {
  let i = 0
  let j = k - 1
  while (i < j) {
    if (a[i] + a[j] > a[k]) {
      count += j - i
      j--
    } else {
      i++
    }
  }
}
return count`.split('\n').map((text, index) => ({ line: index + 1, text }))

// The family visualizer reports its own step numbers (1 setup, 4 update, 5 return).
export const LINE_MAP = { 1: 1, 4: 8, 5: 15 }

export const python = `def triangle_number(nums):
    a = sorted(nums)
    count = 0
    for k in range(len(a) - 1, 1, -1):
        left, right = 0, k - 1
        while left < right:
            if a[left] + a[right] > a[k]:
                count += right - left
                right -= 1
            else:
                left += 1
    return count`
