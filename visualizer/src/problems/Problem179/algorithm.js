// Largest Number: order the numbers by comparing a+b against b+a, then join them.
// Insertion sort keeps every comparison visible one step at a time.
// Official bounds (count and value ranges) are NOT verified here (see local draft).

export const phases = [
  { id: 'init', label: 'Start', description: 'Turn each number into its text form. Order is not decided yet.' },
  { id: 'compare', label: 'Compare a+b vs b+a', description: 'Decide whether the key belongs before its neighbour by comparing both concatenations.' },
  { id: 'shift', label: 'Shift', description: 'The neighbour loses to the key, so move it one slot right.' },
  { id: 'insert', label: 'Insert key', description: 'The key has found its place in the sorted prefix.' },
  { id: 'join', label: 'Join', description: 'Concatenate the ordered strings into one number.' },
  { id: 'done', label: 'Complete', description: 'Return the joined text, or "0" when every number was zero.' },
]

// Input is a non-empty JSON array of non-negative integers.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of non-negative integers.')
  }
  if (!Array.isArray(nums) || nums.length === 0) throw new Error('Enter a non-empty JSON array of integers.')
  for (const value of nums) {
    if (!Number.isInteger(value) || value < 0) throw new Error('Every value must be a non-negative integer.')
  }
  return nums
}

export function buildTrace(nums) {
  const frames = []
  const strs = nums.map(String)
  const snap = (fields) => frames.push({ strs: [...strs], i: null, j: null, key: null, pair: null, why: null, compare: null, ...fields })

  snap({
    phase: 'init', activeLine: 2,
    why: `We do this step and repeat it until every number is placed in its best spot. First, each number becomes text: ${strs.map(s => `"${s}"`).join(', ')}. Text lets us glue numbers together and compare the results.`,
    message: `Text forms: ${strs.join(', ')}. Compare pairs by a+b versus b+a.`,
  })

  for (let i = 1; i < strs.length; i++) {
    const key = strs[i]
    let j = i - 1
    snap({
      phase: 'compare', activeLine: 4, i, j, key, pair: null,
      why: `Position ${i} holds "${key}". Everything before it is already sorted, so "${key}" is the next number to place.`,
      message: `Take '${key}' from position ${i} as the key.`,
    })
    while (j >= 0) {
      const keyFirst = key + strs[j]
      const otherFirst = strs[j] + key
      const before = keyFirst > otherFirst
      snap({
        phase: 'compare', activeLine: 5, i, j, key, pair: [keyFirst, otherFirst],
        why: `Glue both orders to decide the pair. "${key}" before "${strs[j]}" gives "${keyFirst}", and "${strs[j]}" before "${key}" gives "${otherFirst}". The larger one wins the front spot.`,
        compare: { left: { label: `${key} + ${strs[j]}`, value: keyFirst }, right: { label: `${strs[j]} + ${key}`, value: otherFirst }, op: before ? '>' : '<=', verdict: before ? `Key goes before "${strs[j]}".` : `Key stays after "${strs[j]}".` },
        message: `'${keyFirst}' vs '${otherFirst}': ${before ? 'key goes before' : 'key stays after'} '${strs[j]}'.`,
      })
      if (!before) {
        snap({
          phase: 'compare', activeLine: 5, i, j, key, pair: [keyFirst, otherFirst],
          why: `The loop stops here because "${key}" does not beat "${strs[j]}". The sorted prefix is already in order around this spot, so the key stays at position ${j + 1}.`,
          compare: null,
          message: `Stop: '${key}' stays after '${strs[j]}'.`,
        })
        break
      }
      strs[j + 1] = strs[j]
      snap({
        phase: 'shift', activeLine: 6, i, j, key, pair: [keyFirst, otherFirst],
        why: `"${strs[j + 1]}" loses to "${key}", so it moves one slot right to position ${j + 1}, making room for the key.`,
        message: `Shift '${strs[j + 1]}' one slot right.`,
      })
      j -= 1
      if (j < 0) {
        snap({
          phase: 'compare', activeLine: 4, i, j, key, pair: null,
          why: `The loop stops here because the key reached the front of the list. There is no left neighbour left to compare, so "${key}" goes at position 0.`,
          message: `Stop: '${key}' reached the front.`,
        })
      }
    }
    strs[j + 1] = key
    snap({
      phase: 'insert', activeLine: 7, i, j: j + 1, key, pair: null,
      why: `The key "${key}" found its spot at position ${j + 1}. The sorted prefix now has ${i + 1} numbers.`,
      message: `Place '${key}' at position ${j + 1}.`,
    })
  }

  const joined = strs.join('')
  snap({
    phase: 'join', activeLine: 8,
    why: `Every number is in its best spot, so gluing the text forms in this order gives the largest possible number: "${joined}".`,
    message: `Join gives "${joined}".`,
  })
  const result = joined[0] === '0' ? '0' : joined
  snap({
    phase: 'done', activeLine: 9,
    why: `The loop stops here because every position has been handled. ${joined[0] === '0' ? 'The first digit is 0, so every value was zero and the answer is "0".' : `The answer is "${result}".`}`,
    message: result === '0' && joined !== '0' ? 'All values were zero, so the answer is "0".' : `Done: "${result}".`,
  })
  return { input: nums, result, frames }
}

export const code = [
  'FUNCTION largestNumber(nums)',
  '  strs ← each value in nums as text',
  '  FOR i FROM 1 TO length(strs) - 1',
  '    key ← strs[i]; j ← i - 1',
  '    WHILE j ≥ 0: IF key + strs[j] > strs[j] + key THEN continue ELSE stop',
  '      strs[j + 1] ← strs[j]; j ← j - 1',
  '    strs[j + 1] ← key',
  '  joined ← concatenation of strs',
  '  RETURN "0" IF joined starts with "0", ELSE joined',
]

export const python = `def largest_number(nums):
    strs = [str(n) for n in nums]
    for i in range(1, len(strs)):
        key = strs[i]
        j = i - 1
        while j >= 0 and key + strs[j] > strs[j] + key:
            strs[j + 1] = strs[j]
            j -= 1
        strs[j + 1] = key
    joined = ''.join(strs)
    return '0' if joined[0] == '0' else joined`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 9, 8: 10, 9: 11 }
