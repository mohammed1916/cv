// Rolling DP: at each house, either rob it (prev2 + money) or skip it (prev1).
// Official constraints (checked against local-reference raw statement): 1 <= nums.length <= 100, 0 <= nums[i] <= 400.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the two rolling states prev2 and prev1 to 0.' },
  { id: 'take', label: 'Take house', description: 'Robbing this house earns prev2 + money.' },
  { id: 'skip', label: 'Skip house', description: 'Skipping this house keeps the best total so far, prev1.' },
  { id: 'best', label: 'Choose best', description: 'The best total up to this house is the larger of take and skip.' },
  { id: 'shift', label: 'Shift window', description: 'Move the rolling states forward one house.' },
  { id: 'done', label: 'Complete', description: 'prev1 holds the maximum amount that can be robbed.' },
]

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the houses as a JSON array of numbers, for example [2, 7, 9].')
  }
  if (!Array.isArray(parsed)) throw new Error('Input must be an array of house values.')
  if (parsed.length < 1 || parsed.length > 100) throw new Error('The array must contain between 1 and 100 houses.')
  parsed.forEach((value, index) => {
    if (!Number.isInteger(value) || value < 0 || value > 400) {
      throw new Error(`House ${index} must be an integer from 0 to 400.`)
    }
  })
  return parsed
}

export function buildTrace(nums) {
  const frames = []
  let prev2 = 0
  let prev1 = 0
  const base = () => ({ nums, prev2, prev1 })
  frames.push({ ...base(), phase: 'init', i: -1, money: null, take: 0, skip: 0, curr: 0, activeLine: 2, compare: null,
    why: `We do this step and repeat it until every house has been considered. Before any house, prev2 = 0 and prev1 = 0, because nothing has been robbed yet.`,
    message: 'Start with prev2 = 0 and prev1 = 0: nothing robbed yet.' })

  nums.forEach((money, i) => {
    const take = prev2 + money
    frames.push({ ...base(), phase: 'take', i, money, take, skip: 0, curr: 0, activeLine: 4, compare: null,
      why: `House ${i} is worth ${money}. Robbing it is only allowed with the best total from two houses back, prev2 = ${prev2}, so the take total is ${prev2} + ${money} = ${take}.`,
      message: `House ${i} (value ${money}): taking it earns prev2 + ${money} = ${take}.` })
    const skip = prev1
    frames.push({ ...base(), phase: 'skip', i, money, take, skip, curr: 0, activeLine: 5, compare: null,
      why: `Skipping house ${i} means the best total is whatever we already had for the previous house, prev1 = ${skip}.`,
      message: `Skipping house ${i} keeps prev1 = ${skip}.` })
    const curr = Math.max(take, skip)
    frames.push({ ...base(), phase: 'best', i, money, take, skip, curr, activeLine: 6,
      why: `Compare taking house ${i} (${take}) with skipping it (${skip}). The larger one is the best total up to this house.`,
      compare: { left: { label: 'Take', value: take }, right: { label: 'Skip', value: skip }, op: take > skip ? '>' : '<=',
        verdict: take > skip ? 'Taking wins, so the best becomes the take total.' : 'Skipping wins or ties, so the best stays at the skip total.' },
      message: `Best up to house ${i} = max(${take}, ${skip}) = ${curr}.` })
    prev2 = prev1
    prev1 = curr
    frames.push({ ...base(), phase: 'shift', i, money, take, skip, curr, activeLine: 8, compare: null,
      why: `Move the window forward: the old prev1 becomes prev2, and the new best ${curr} becomes prev1 for the next house.`,
      message: `Shift: prev2 = ${prev2}, prev1 = ${prev1}.` })
  })

  const result = prev1
  frames.push({ ...base(), phase: 'done', i: nums.length - 1, money: null, take: 0, skip: 0, curr: result, activeLine: 9, compare: null,
    why: `The loop stops here because every house from 0 to ${nums.length - 1} has been processed. prev1 holds the best total, ${result}.`,
    message: `Maximum robbed amount = ${result}.` })
  return { input: nums, result, frames }
}

export const code = [
  'FUNCTION rob(nums)',
  '  prev2 ← 0; prev1 ← 0',
  '  FOR EACH house i WITH money = nums[i]',
  '    take ← prev2 + money',
  '    skip ← prev1',
  '    curr ← max(take, skip)',
  '    prev2 ← prev1',
  '    prev1 ← curr',
  '  RETURN prev1',
]

export const python = `def rob(nums):
    prev2 = 0
    prev1 = 0
    for money in nums:
        take = prev2 + money
        skip = prev1
        curr = max(take, skip)
        prev2 = prev1
        prev1 = curr
    return prev1`

// Pseudocode line -> Python line (1-based, python lines: 1 def, 2-3 init, 4 for, 5-9 body, 10 return).
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10 }
