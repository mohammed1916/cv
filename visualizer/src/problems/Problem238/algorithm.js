// Product of array except self, without division: a left pass stores prefix products,
// then a right pass multiplies in suffix products.

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the length of the input.' },
  { id: 'init', label: 'Initialise', description: 'Make the output array all ones.' },
  { id: 'left_start', label: 'Left pass start', description: 'Set the running prefix product to 1.' },
  { id: 'left_assign', label: 'Left: store prefix', description: 'Store the product of everything left of this index.' },
  { id: 'left_update', label: 'Left: extend prefix', description: 'Multiply the running prefix by this number.' },
  { id: 'right_start', label: 'Right pass start', description: 'Set the running suffix product to 1.' },
  { id: 'right_assign', label: 'Right: multiply suffix', description: 'Multiply the stored prefix by the product of everything right of this index.' },
  { id: 'right_update', label: 'Right: extend suffix', description: 'Multiply the running suffix by this number.' },
  { id: 'done', label: 'Complete', description: 'Return the output array.' },
]

// Official constraints: 2 <= length <= 10^5, values -30..30, and the answer fits in 32 bits.
// Visual limit: at most 10 elements so every product fits in the strip. The solver itself has no such cap.
export const VISUAL_MAX_ELEMENTS = 10

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the numbers as a JSON array of integers, for example [2, 3, -1, 4].')
  }
  if (!Array.isArray(nums)) throw new Error('Input must be a JSON array of integers.')
  if (nums.length < 2) throw new Error('The array needs at least two elements.')
  if (nums.length > VISUAL_MAX_ELEMENTS) throw new Error(`Visual limit: at most ${VISUAL_MAX_ELEMENTS} elements. The official limit is far larger.`)
  if (!nums.every(value => Number.isInteger(value))) throw new Error('Every element must be an integer.')
  return nums
}

export function buildTrace(input) {
  const nums = [...input]
  const n = nums.length
  const frames = []
  const output = Array(n).fill(1)
  const snap = fields => frames.push({
    nums: [...nums], output: [...output], prefix: 1, suffix: 1, activeIdx: null, pass: 'none', message: '', ...fields,
  })

  snap({ phase: 'start', activeLine: 2, why: `We do this step and repeat it until every index has been visited. The array has ${n} elements, so there are ${n} output slots to fill.`, compare: null, message: `The array has ${n} elements.` })
  snap({ phase: 'init', activeLine: 3, why: `Every output slot starts at 1. Multiplying by 1 changes nothing, so each slot can be filled in by the two passes that follow.`, compare: null, message: 'Start with every output value set to 1.' })

  let prefix = 1
  snap({ phase: 'left_start', activeLine: 4, prefix, pass: 'left', why: 'The left pass starts with prefix = 1. Nothing is to the left of index 0, so the empty product is 1.', compare: null, message: 'Left pass: prefix = 1, sweeping left to right.' })
  for (let i = 0; i < n; i++) {
    output[i] = prefix
    snap({ phase: 'left_assign', activeLine: 6, prefix, activeIdx: i, pass: 'left',
      why: `output[${i}] takes the prefix ${prefix}, which is the product of every number left of index ${i}. The number at index ${i} itself is left out.`, compare: null,
      message: `output[${i}] = prefix = ${prefix}, the product of everything left of index ${i}.` })
    prefix = prefix * nums[i] + 0
    snap({ phase: 'left_update', activeLine: 7, prefix, activeIdx: i, pass: 'left',
      why: `Multiply the prefix by nums[${i}] (${nums[i]}) so it covers indices 0 to ${i}. The next index will read this value.`, compare: null,
      message: `prefix × nums[${i}] (${nums[i]}) gives prefix = ${prefix}.` })
  }

  let suffix = 1
  snap({ phase: 'right_start', activeLine: 8, prefix, suffix, pass: 'right', why: 'The right pass starts with suffix = 1. Nothing is to the right of the last index, so its empty product is 1.', compare: null, message: 'Right pass: suffix = 1, sweeping right to left.' })
  for (let i = n - 1; i >= 0; i--) {
    output[i] = output[i] * suffix + 0 // + 0 turns -0 (zero times a negative) into 0
    snap({ phase: 'right_assign', activeLine: 10, prefix, suffix, activeIdx: i, pass: 'right',
      why: `output[${i}] already holds the prefix product. Multiplying by the suffix ${suffix}, the product of every number right of index ${i}, gives ${output[i]}.`, compare: null,
      message: `output[${i}] × suffix (${suffix}) gives ${output[i]}: prefix product times suffix product.` })
    suffix = suffix * nums[i] + 0
    snap({ phase: 'right_update', activeLine: 11, prefix, suffix, activeIdx: i, pass: 'right',
      why: `Multiply the suffix by nums[${i}] (${nums[i]}) so it covers indices ${i} to ${n - 1}. The next index to the left will read this value.`, compare: null,
      message: `suffix × nums[${i}] (${nums[i]}) gives suffix = ${suffix}.` })
  }

  snap({ phase: 'done', activeLine: 12, prefix, suffix, pass: 'done',
    why: `The loop stops here because the right pass has reached index 0 and every index has its prefix and suffix product. The output is [${output.join(', ')}].`, compare: null,
    message: `Done: output = [${output.join(', ')}].` })
  return { input: nums, result: [...output], frames }
}

export const code = [
  'FUNCTION productExceptSelf(nums)',
  '  n ← length(nums)',
  '  output ← n ones',
  '  prefix ← 1',
  '  FOR i ← 0 TO n − 1',
  '    output[i] ← prefix',
  '    prefix ← prefix × nums[i]',
  '  suffix ← 1',
  '  FOR i ← n − 1 DOWN TO 0',
  '    output[i] ← output[i] × suffix',
  '    suffix ← suffix × nums[i]',
  '  RETURN output',
]

export const python = `def product_except_self(nums):
    n = len(nums)
    output = [1] * n
    prefix = 1
    for i in range(n):
        output[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        output[i] *= suffix
        suffix *= nums[i]
    return output`

// Pseudocode line -> Python line (1-based). The two solutions have the same line order.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12 }
