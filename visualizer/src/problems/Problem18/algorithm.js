// Sort, fix the first two values with two nested loops, then close the rest with two pointers.
// Equal neighbours are skipped at each fixed position so every distinct quadruplet is reported once.

export const phases = [
  { id: 'sort', label: 'Sort', description: 'Sort a copy of the values so equal values are adjacent and pointers can move monotonically.' },
  { id: 'fix_i', label: 'Fix first value', description: 'Choose nums[i] as the first member of each quadruplet.' },
  { id: 'skip_i', label: 'Skip repeated first value', description: 'This first value equals the previous one, so its quadruplets were already found.' },
  { id: 'fix_j', label: 'Fix second value', description: 'Choose nums[j] as the second member, then place l just after j and r at the end.' },
  { id: 'skip_j', label: 'Skip repeated second value', description: 'This second value equals the previous one under the same first value, so its quadruplets were already found.' },
  { id: 'calc', label: 'Compute sum', description: 'Add the four chosen values and compare the sum with the target.' },
  { id: 'found', label: 'Record quadruplet', description: 'The sum equals the target, so the quadruplet is recorded.' },
  { id: 'move_l', label: 'Move left pointer', description: 'Move l right: after a match it avoids reusing the same quadruplet, and after a small sum it needs a larger value.' },
  { id: 'skip_l', label: 'Skip repeated third value', description: 'Skip values equal to the one just used at l, so duplicate quadruplets are not recorded.' },
  { id: 'move_r', label: 'Move right pointer', description: 'The sum is above the target, so move r left to find a smaller value.' },
  { id: 'done', label: 'Return quadruplets', description: 'Return every distinct quadruplet whose sum equals the target.' },
]

// Official constraints: 1 <= nums.length <= 200, -10^9 <= nums[i], target <= 10^9.
// Visual limit (not an official constraint): the step view shows at most 12 values.
export const VISUAL_LIMIT = 12

export function parseInput(raw) {
  let input
  try {
    input = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON object such as {"nums": [1, 0, -1, 0, -2, 2], "target": 0}.')
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Enter a JSON object with "nums" and "target".')
  const { nums, target } = input
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 200) throw new Error('Official constraint: nums holds 1 to 200 integers.')
  if (nums.some(value => !Number.isInteger(value) || Math.abs(value) > 1e9)) {
    throw new Error('Official constraint: each value is an integer from -1000000000 to 1000000000.')
  }
  if (!Number.isInteger(target) || Math.abs(target) > 1e9) throw new Error('Official constraint: target is an integer from -1000000000 to 1000000000.')
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the step view shows at most ${VISUAL_LIMIT} values. The solver itself accepts up to 200.`)
  }
  return { nums, target }
}

export function buildTrace({ nums, target }) {
  const frames = []
  const result = []
  const n = nums.length
  const sorted = [...nums].sort((a, b) => a - b)
  const snapshot = (fields) => frames.push({
    i: null, j: null, l: null, r: null, sum: null, compare: null, sorted: [...sorted], result: result.map(quad => [...quad]), target, ...fields,
  })

  if (n < 4) {
    snapshot({ phase: 'done', activeLine: 17, why: 'With fewer than four values no quadruplet can exist, so the answer is empty.', message: 'Fewer than four values: return an empty list.' })
    return { input: { nums, target }, result: [], frames }
  }

  snapshot({ phase: 'sort', activeLine: 2, why: `Sorting [${nums.join(', ')}] makes equal values adjacent, so repeats can be skipped and the pointers move in one direction.`, message: `Sort a copy of the values: [${sorted.join(', ')}].` })

  for (let i = 0; i <= n - 4; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) {
      snapshot({ phase: 'skip_i', activeLine: 5, i, why: `Value ${sorted[i]} repeats the previous first value, so its quadruplets were already found.`, message: `nums[${i}] = ${sorted[i]} equals nums[${i - 1}], so this first value is skipped.` })
      continue
    }
    snapshot({ phase: 'fix_i', activeLine: 4, i, why: `Value ${sorted[i]} at i = ${i} is new, so every quadruplet starting with it is searched.`, message: `Fix i = ${i} (value ${sorted[i]}).` })

    for (let j = i + 1; j <= n - 3; j++) {
      if (j > i + 1 && sorted[j] === sorted[j - 1]) {
        snapshot({ phase: 'skip_j', activeLine: 7, i, j, why: `Second value ${sorted[j]} repeats under i = ${i}, so its quadruplets were already covered.`, message: `nums[${j}] = ${sorted[j]} equals nums[${j - 1}], so this second value is skipped.` })
        continue
      }
      let l = j + 1
      let r = n - 1
      snapshot({ phase: 'fix_j', activeLine: 8, i, j, l, r, why: `With i = ${i} and j = ${j} fixed, pointers l = ${l} and r = ${r} close the remaining pair.`, message: `Fix j = ${j} (value ${sorted[j]}). Set l = ${l} and r = ${r}.` })

      while (l < r) {
        const s = sorted[i] + sorted[j] + sorted[l] + sorted[r]
        snapshot({ phase: 'calc', activeLine: 10, i, j, l, r, sum: s, why: `The sum ${s} of these four values is compared with target ${target}.`, compare: { left: { label: 'Sum', value: s }, right: { label: 'Target', value: target }, op: s === target ? '=' : s < target ? '<' : '>', verdict: s === target ? 'Equal, so this is a match.' : s < target ? 'Too small, so l moves right.' : 'Too large, so r moves left.' }, message: `${sorted[i]} + ${sorted[j]} + ${sorted[l]} + ${sorted[r]} = ${s}, target ${target}.` })

        if (s === target) {
          result.push([sorted[i], sorted[j], sorted[l], sorted[r]])
          snapshot({ phase: 'found', activeLine: 12, i, j, l, r, sum: s, why: `Sum ${s} equals ${target}, so [${sorted[i]}, ${sorted[j]}, ${sorted[l]}, ${sorted[r]}] is recorded.`, compare: { left: { label: 'Sum', value: s }, right: { label: 'Target', value: target }, op: '=', verdict: 'Match, so record it.' }, message: `Sum is ${target}: quadruplet [${sorted[i]}, ${sorted[j]}, ${sorted[l]}, ${sorted[r]}] recorded. Total ${result.length}.` })
          l++
          snapshot({ phase: 'move_l', activeLine: 13, i, j, l, r, sum: s, why: `After the match, l moves from ${l - 1} to ${l} so this quadruplet is not reused.`, message: `Move l right to ${l} so the same quadruplet is not used again.` })
          while (l < r && sorted[l] === sorted[l - 1]) {
            l++
            snapshot({ phase: 'skip_l', activeLine: 14, i, j, l, r, sum: s, why: `Value ${sorted[l - 1]} repeats, so l skips to ${l} to avoid a duplicate quadruplet.`, message: `nums[${l - 1}] equals the value just used, so l moves on to ${l}.` })
          }
        } else if (s < target) {
          l++
          snapshot({ phase: 'move_l', activeLine: 15, i, j, l, r, sum: s, why: `Sum ${s} is below ${target}, so l moves from ${l - 1} to ${l} for a larger value.`, compare: { left: { label: 'Sum', value: s }, right: { label: 'Target', value: target }, op: '<', verdict: 'Too small, so move l right.' }, message: `Sum ${s} is below ${target}: move l right to ${l} for a larger value.` })
        } else {
          r--
          snapshot({ phase: 'move_r', activeLine: 16, i, j, l, r, sum: s, why: `Sum ${s} is above ${target}, so r moves from ${r + 1} to ${r} for a smaller value.`, compare: { left: { label: 'Sum', value: s }, right: { label: 'Target', value: target }, op: '>', verdict: 'Too large, so move r left.' }, message: `Sum ${s} is above ${target}: move r left to ${r} for a smaller value.` })
        }
      }
    }
  }

  snapshot({ phase: 'done', activeLine: 17, why: `All i and j pairs are checked; ${result.length} distinct quadruplet(s) were found.`, message: `Done: ${result.length} distinct quadruplet(s).` })
  return { input: { nums, target }, result: result.map(quad => [...quad]), frames }
}

export const code = [
  'FUNCTION fourSum(nums, target)',
  '  nums ← sorted copy of nums',
  '  result ← empty list',
  '  FOR i ← 0 TO length(nums) - 4',
  '    IF i > 0 AND nums[i] = nums[i-1] THEN CONTINUE',
  '    FOR j ← i + 1 TO length(nums) - 3',
  '      IF j > i + 1 AND nums[j] = nums[j-1] THEN CONTINUE',
  '      l ← j + 1, r ← length(nums) - 1',
  '      WHILE l < r',
  '        s ← nums[i] + nums[j] + nums[l] + nums[r]',
  '        IF s = target THEN',
  '          ADD [nums[i], nums[j], nums[l], nums[r]] TO result',
  '          l ← l + 1',
  '          WHILE l < r AND nums[l] = nums[l-1] DO l ← l + 1',
  '        ELSE IF s < target THEN l ← l + 1',
  '        ELSE r ← r - 1',
  '  RETURN result',
]

export const python = `def four_sum(nums, target):
    nums = sorted(nums)
    result = []
    for i in range(len(nums) - 3):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        for j in range(i + 1, len(nums) - 2):
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue
            l, r = j + 1, len(nums) - 1
            while l < r:
                s = nums[i] + nums[j] + nums[l] + nums[r]
                if s == target:
                    result.append([nums[i], nums[j], nums[l], nums[r]])
                    l += 1
                    while l < r and nums[l] == nums[l - 1]:
                        l += 1
                elif s < target:
                    l += 1
                else:
                    r -= 1
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 10, 9: 11, 10: 12, 11: 13, 12: 14, 13: 15, 14: 16, 15: 18, 16: 20, 17: 22 }
