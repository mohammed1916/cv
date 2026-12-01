// The largest quotient keeps the first number as numerator and divides by the rest as one
// parenthesised chain: a / (b / c / ... / z). For two numbers no parentheses are needed.

export const phases = [
  { id: 'setup', label: 'Setup', description: 'Read the array and its length n.' },
  { id: 'basecase_one', label: 'One number', description: 'With one number there is nothing to divide, so return it.' },
  { id: 'basecase_two', label: 'Two numbers', description: 'With two numbers the only expression is a / b.' },
  { id: 'optimal', label: 'Numerator and denominator', description: 'The first number stays on top. Every later number goes into the denominator chain, in order.' },
  { id: 'compute', label: 'Assemble', description: 'Wrap the denominator chain in parentheses after the numerator.' },
  { id: 'return', label: 'Return', description: 'Return the expression string.' },
]

// Official constraints: 1 <= nums.length <= 10 and 2 <= nums[i] <= 1000.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array of integers, for example [1000,100,10,2].')
  }
  if (!Array.isArray(nums) || !nums.every(x => Number.isInteger(x))) throw new Error('Input must be an array of integers.')
  if (nums.length < 1 || nums.length > 10) throw new Error('The problem allows 1 to 10 numbers.')
  if (!nums.every(x => x >= 2 && x <= 1000)) throw new Error('Each number must be between 2 and 1000.')
  return nums
}

export function buildTrace(nums) {
  const frames = []
  const n = nums.length
  const push = fields => frames.push({ n, nums: [...nums], numerator: null, denominatorSoFar: [], expression: null, result: undefined, why: '', compare: null, ...fields })

  push({ phase: 'setup', activeLine: 2, why: `We keep the first number on top and repeat the chain of later numbers in the denominator until the list runs out. This list has n = ${n} numbers.`, message: `n = ${n}.` })

  if (n === 1) {
    push({ phase: 'basecase_one', activeLine: 3, why: 'With one number there is no division to make, so the only expression is that number. The rest of the method does not apply.', message: `n = 1: the only expression is ${nums[0]}.` })
    push({ phase: 'return', activeLine: 8, expression: String(nums[0]), result: String(nums[0]), why: `The loop has nothing to do, so the function stops here and returns "${nums[0]}".`, message: `Return "${nums[0]}".` })
    return { input: nums, result: String(nums[0]), frames }
  }

  if (n === 2) {
    push({ phase: 'basecase_two', activeLine: 4, expression: `${nums[0]}/${nums[1]}`, why: `With two numbers the only bracketing is ${nums[0]}/${nums[1]}, so no parentheses are needed.`, message: `n = 2: the only expression is ${nums[0]}/${nums[1]}.` })
    push({ phase: 'return', activeLine: 8, expression: `${nums[0]}/${nums[1]}`, result: `${nums[0]}/${nums[1]}`, why: `The function stops here because the two-number case is complete. It returns "${nums[0]}/${nums[1]}".`, message: `Return "${nums[0]}/${nums[1]}".` })
    return { input: nums, result: `${nums[0]}/${nums[1]}`, frames }
  }

  push({ phase: 'optimal', activeLine: 5, numerator: nums[0], why: `${nums[0]} stays on top. Dividing by a smaller quotient gives a larger result, so the denominator must be as small as possible.`, message: `Keep ${nums[0]} as the numerator.` })
  const denominatorSoFar = []
  for (let j = 1; j < n; j++) {
    denominatorSoFar.push(nums[j])
    push({ phase: 'optimal', activeLine: 6, numerator: nums[0], denominatorSoFar: [...denominatorSoFar], activeIndex: j,
      why: `Number ${j + 1} is ${nums[j]}. It goes after the slash in the denominator chain, so the chain so far is ${denominatorSoFar.join('/')}.`,
      message: `Add ${nums[j]} to the denominator chain: ${denominatorSoFar.join('/')}.` })
  }

  const expression = `${nums[0]}/(${nums.slice(1).join('/')})`
  push({ phase: 'compute', activeLine: 7, numerator: nums[0], denominatorSoFar: nums.slice(1), expression,
    why: `The loop stops after the last number, ${nums[n - 1]}, so the denominator chain is complete. Parentheses now wrap it after the numerator.`,
    message: `Assemble: ${expression}.` })
  push({ phase: 'return', activeLine: 8, numerator: nums[0], denominatorSoFar: nums.slice(1), expression, result: expression,
    why: `The function stops here and returns "${expression}". The parentheses keep every later number in the denominator.`,
    message: `Return "${expression}".` })
  return { input: nums, result: expression, frames }
}

export const code = [
  'FUNCTION optimalDivision(nums)',
  '  n ← length(nums)',
  '  IF n = 1 THEN RETURN str(nums[0])',
  '  IF n = 2 THEN RETURN nums[0] + "/" + nums[1]',
  '  numerator ← nums[0]',
  '  denominator ← nums[1] / nums[2] / ... / nums[n-1]',
  '  result ← numerator + "/(" + denominator + ")"',
  '  RETURN result',
]

export const python = `def optimalDivision(nums):
    n = len(nums)
    if n == 1:
        return str(nums[0])
    if n == 2:
        return f"{nums[0]}/{nums[1]}"
    numerator = str(nums[0])
    denominator = "/".join(str(x) for x in nums[1:])
    result = f"{numerator}/({denominator})"
    return result`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 8, 7: 9, 8: 10 }
