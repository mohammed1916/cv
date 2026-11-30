// Circular house robber: the first and last houses cannot both be robbed, so solve the linear problem twice,
// once without the last house and once without the first house, and keep the larger total.

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the houses. A single house is the answer by itself.' },
  { id: 'init', label: 'Start pass', description: 'Start a linear pass over one range with prev2 = prev1 = 0.' },
  { id: 'pick', label: 'Choose', description: 'Best total ending at this house: either skip it (prev1) or rob it on top of prev2.' },
  { id: 'shift', label: 'Shift', description: 'Store the chosen best in this pass and move the two running values forward.' },
  { id: 'pass_done', label: 'Pass result', description: 'The last running value is the best total for this pass.' },
  { id: 'done', label: 'Complete', description: 'Return the larger of the two pass results.' },
]

// Official constraints (not yet checked against local-reference raw statements): 1 <= length <= 100, 0 <= value <= 1000.
export const MAX_HOUSES = 100
export const MAX_VALUE = 1000

// Input form: a JSON array of house values, for example [2,3,2].
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Use a JSON array of house values, for example [2,3,2].')
  }
  if (!Array.isArray(nums)) throw new Error('The input must be an array.')
  if (nums.length < 1) throw new Error('Provide at least one house.')
  if (nums.length > MAX_HOUSES) throw new Error(`The problem allows at most ${MAX_HOUSES} houses.`)
  if (!nums.every(value => Number.isInteger(value) && value >= 0 && value <= MAX_VALUE)) {
    throw new Error(`Every house value must be an integer from 0 to ${MAX_VALUE}.`)
  }
  return [...nums]
}

export function buildTrace(nums) {
  const frames = []
  const n = nums.length
  const dp1 = Array(n).fill(null)
  const dp2 = Array(n).fill(null)

  // Every frame copies the arrays it shows, so earlier frames stay unchanged.
  const snapshot = (phase, activeLine, message, fields) => frames.push({
    phase,
    activeLine,
    message,
    nums: [...nums],
    pass: 0,
    index: -1,
    prev2: null,
    prev1: null,
    cur: null,
    dp1: [...dp1],
    dp2: [...dp2],
    result: null,
    why: null,
    compare: null,
    ...fields,
  })

  const idea = 'We do this step and repeat it until every house in both straight ranges has been considered.'
  snapshot('start', 1, n === 1 ? `One house: the answer is ${nums[0]}.` : `${n} houses in a circle. Solve two linear passes.`,
    { why: n === 1 ? `${idea} With one house there is nothing to compare, so its value is the answer.`
      : `${idea} The circle cannot rob both ends, so the houses are cut into two straight ranges: 0..${n - 2} and 1..${n - 1}.` })

  if (n === 1) {
    snapshot('done', 8, `One house: return ${nums[0]}.`, { result: nums[0], cur: nums[0],
      why: `The loop stops here because there is only one house. The answer is its value, ${nums[0]}.` })
    return { input: [...nums], result: nums[0], frames }
  }

  // Runs the linear DP on indices lo..hi-1 and records each chosen value in the matching table.
  const runPass = (passNo, lo, hi, table) => {
    let prev2 = 0
    let prev1 = 0
    snapshot('init', 3, `Pass ${passNo}: indices ${lo}..${hi - 1}, start with prev2 = 0, prev1 = 0.`,
      { pass: passNo, prev2, prev1, dp1: [...dp1], dp2: [...dp2],
        why: `This pass starts with empty running values, because no house before index ${lo} is counted in this range.` })
    for (let i = lo; i < hi; i++) {
      const cur = Math.max(prev1, prev2 + nums[i])
      const rob = prev2 + nums[i]
      snapshot('pick', 5, `Pass ${passNo}, house ${i} (value ${nums[i]}): max(${prev1}, ${prev2} + ${nums[i]}) = ${cur}.`,
        { pass: passNo, index: i, prev2, prev1, cur, dp1: [...dp1], dp2: [...dp2],
          why: `Robbing house ${i} gives ${prev2} + ${nums[i]} = ${rob}. Skipping it keeps the best so far, ${prev1}. The bigger total is kept.`,
          compare: { left: { label: 'Rob house', value: rob }, right: { label: 'Skip house', value: prev1 }, op: rob > prev1 ? '>' : '<=',
            verdict: rob > prev1 ? 'Robbing is better here, so the total grows.' : 'Skipping is at least as good, so the best stays.' } })
      table[i] = cur
      prev2 = prev1
      prev1 = cur
      snapshot('shift', 6, `Store ${cur} at house ${i}; now prev2 = ${prev2}, prev1 = ${prev1}.`,
        { pass: passNo, index: i, prev2, prev1, cur, dp1: [...dp1], dp2: [...dp2],
          why: `The chosen best ${cur} is stored for house ${i}. It moves into prev1, and the old prev1 ${prev2} moves into prev2 for the next house.` })
    }
    snapshot('pass_done', 7, `Pass ${passNo} result = ${prev1}.`,
      { pass: passNo, index: -1, prev2, prev1, cur: prev1, dp1: [...dp1], dp2: [...dp2],
        why: `The loop stops here because every house from ${lo} to ${hi - 1} has been handled. The last running value, ${prev1}, is the best for this range.` })
    return prev1
  }

  const first = runPass(1, 0, n - 1, dp1)
  const second = runPass(2, 1, n, dp2)
  const result = Math.max(first, second)
  snapshot('done', 9, `Result = max(${first}, ${second}) = ${result}.`,
    { pass: 0, index: -1, prev2: null, prev1: null, cur: result, dp1: [...dp1], dp2: [...dp2], result,
      why: `The loop stops here because both passes are finished. The answer is the larger pass result, ${result}.`,
      compare: { left: { label: 'Without last house', value: first }, right: { label: 'Without first house', value: second }, op: first > second ? '>' : '<=',
        verdict: first > second ? 'The pass without the last house wins.' : 'The pass without the first house wins or ties.' } })

  return { input: [...nums], result, frames }
}

export const code = [
  'FUNCTION rob(nums)',
  '  FUNCTION robRange(lo, hi)',
  '    prev2 ← 0; prev1 ← 0',
  '    FOR i FROM lo TO hi - 1',
  '      cur ← max(prev1, prev2 + nums[i])',
  '      prev2 ← prev1; prev1 ← cur',
  '    RETURN prev1',
  '  IF length(nums) = 1 THEN RETURN nums[0]',
  '  RETURN max(robRange(0, n - 1), robRange(1, n))',
]

export const python = `def rob(nums):
    def rob_range(lo, hi):
        prev2 = prev1 = 0
        for i in range(lo, hi):
            cur = max(prev1, prev2 + nums[i])
            prev2, prev1 = prev1, cur
        return prev1
    if len(nums) == 1:
        return nums[0]
    return max(rob_range(0, len(nums) - 1), rob_range(1, len(nums)))`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10 }
