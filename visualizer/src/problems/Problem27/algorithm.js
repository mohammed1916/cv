// Remove Element: keep every value that differs from val, in order, written to the front in place.
// k is the next write slot; nums[0 .. k-1] holds the kept values once the scan ends.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set k = 0, the next write slot for a kept value.' },
  { id: 'check', label: 'Check index', description: 'Look at nums[i] for the current scan index i.' },
  { id: 'skip', label: 'Skip match', description: 'nums[i] equals val, so it is not kept and k does not move.' },
  { id: 'place', label: 'Keep value', description: 'nums[i] differs from val, so write it into the write slot nums[k].' },
  { id: 'increment', label: 'Advance k', description: 'The write slot now holds a kept value, so move k forward.' },
  { id: 'done', label: 'Return', description: 'Return k, the number of kept values. They sit at the front in their original order.' },
]

// Official constraints: 0 <= nums.length <= 100, 0 <= nums[i] <= 50, 0 <= val <= 100.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter an object such as {"nums":[3,2,2,3],"val":3}.')
  }
  const { nums, val } = parsed ?? {}
  if (!Array.isArray(nums) || !nums.every(value => Number.isInteger(value))) throw new Error('"nums" must be an array of integers.')
  if (nums.length > 100) throw new Error('The official constraints allow at most 100 values.')
  if (nums.some(value => value < 0 || value > 50)) throw new Error('Values in "nums" must be between 0 and 50.')
  if (!Number.isInteger(val) || val < 0 || val > 100) throw new Error('"val" must be an integer from 0 to 100.')
  return { nums, val }
}

export function buildTrace({ nums, val }) {
  const arr = [...nums]
  const frames = []
  const snap = fields => frames.push({ i: null, k: 0, val, ...fields, arr: [...arr] })

  let k = 0
  snap({ why: `The write slot starts at index 0, so the first kept value will land there. Every ${val} will be left out.`, compare: null, phase: 'init', activeLine: 2, k, message: `k = 0. Remove every ${val}.` })
  for (let i = 0; i < nums.length; i++) {
    snap({ why: `Index ${i} is the next value to test, so nums[${i}] = ${arr[i]} is compared with val = ${val}.`, compare: { left: { label: 'nums[i]', value: arr[i] }, right: { label: 'val', value: val }, op: arr[i] === val ? '=' : '≠', verdict: arr[i] === val ? 'Equal, so this value is removed.' : 'Different, so this value is kept.' }, phase: 'check', activeLine: 3, i, k, message: `i = ${i}: nums[${i}] = ${arr[i]}.` })
    if (arr[i] === val) {
      snap({ why: `${arr[i]} equals ${val}, so it must not appear in the result. The write slot stays at nums[${k}].`, compare: null, phase: 'skip', activeLine: 4, i, k, message: `${arr[i]} equals ${val}, so skip it.` })
      continue
    }
    arr[k] = arr[i]
    snap({ why: `${arr[i]} differs from ${val}, so it is kept. It is copied to the write slot nums[${k}], which is at or behind index ${i}.`, compare: null, phase: 'place', activeLine: 5, i, k, message: `${arr[i]} differs from ${val}: write it to nums[${k}].` })
    k += 1
    snap({ why: `The slot nums[${k - 1}] now holds a kept value, so the next free slot is nums[${k}].`, compare: null, phase: 'increment', activeLine: 6, i, k, message: `k = ${k}.` })
  }
  snap({ why: `All ${nums.length} values have been scanned. The first ${k} slots hold the kept values, so the answer is ${k}.`, compare: null, phase: 'done', activeLine: 7, i: null, k, message: `Return k = ${k}. The first ${k} values are kept.` })
  return { input: { nums: [...nums], val }, result: arr.slice(0, k), frames }
}

export const code = [
  'FUNCTION removeElement(nums, val)',
  '  k ← 0',
  '  FOR i FROM 0 TO length(nums) − 1',
  '    IF nums[i] = val THEN skip this index',
  '    nums[k] ← nums[i]',
  '    k ← k + 1',
  '  RETURN k',
]

export const python = `def remove_element(nums, val):
    k = 0
    for i in range(len(nums)):
        if nums[i] == val:
            continue
        nums[k] = nums[i]
        k += 1
    return k`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8 }
