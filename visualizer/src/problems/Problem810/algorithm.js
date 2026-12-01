export function parseInput(text) {
  const nums = JSON.parse(text)
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 24 || nums.some(v => !Number.isInteger(v) || v < 0 || v > 65535)) throw new Error('Enter a JSON array of 1-24 integers in [0, 65535] (visualization caps).')
  return [...nums]
}
export function buildTrace(nums) {
  const frames = []
  const prefix = []
  const push = (phase, activeLine, message, extra = {}) => frames.push({ phase, activeLine, message, prefix: [...prefix], index: -1, x: 0, ...extra })
  push('start', L('set x to 0'), 'Alice moves first and loses if erasing a number leaves XOR 0. If the board already has XOR 0, she wins immediately.', { why: 'Alice moves first, so what matters is the XOR of the whole board. We start the running XOR at 0 and fold every number in before any decision.', pythonLine: 2 })
  let x = 0
  for (let i = 0; i < nums.length; i++) {
    x ^= nums[i]
    prefix.push(x)
    push('xor', L('set x to x XOR v'), `Fold in ${nums[i]}: running XOR = ${x} (binary ${x.toString(2)}).`, { index: i, x, why: `Number ${i + 1} of ${nums.length} is ${nums[i]}; XOR with the running value gives x = ${x}. We repeat this fold for every remaining number.`, pythonLine: 4 })
  }
  const even = nums.length % 2 === 0
  let result
  if (x === 0) {
    result = true
    push('decide', L('if x is 0'), 'Total XOR is 0 before Alice moves, so she wins immediately.', { x, why: 'The loop has ended, so x is the XOR of every number. The first check asks whether that total is already 0.', compare: { left: { label: 'Total XOR', value: x }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'Equal, so Alice wins before she moves.' }, pythonLine: 5 })
  } else if (even) {
    result = true
    push('decide', L('if x is 0'), `XOR is ${x} (nonzero) and n = ${nums.length} is even. If every number were equal to the total XOR, then the n equal numbers would XOR to 0 when n is even, contradicting the nonzero total. So Alice always has an erase that keeps the XOR nonzero, and Bob is the one who runs out of safe moves.`, { x, why: `The loop has ended with XOR ${x}, which is not 0, so the first check fails. The count ${nums.length} is even, so the parity rule decides and Alice wins.`, compare: { left: { label: 'Count mod 2', value: 0 }, right: { label: 'Even', value: 0 }, op: '=', verdict: 'Even count with nonzero XOR, so Alice wins.' }, pythonLine: 5 })
  } else {
    result = false
    push('decide', L('if x is 0'), `XOR is ${x} (nonzero) and n = ${nums.length} is odd. Here the parity works against Alice: with an odd count, the standard argument shows Bob can always answer with a move that keeps the XOR nonzero, so Alice is the one left facing XOR 0.`, { x, why: `The loop has ended with XOR ${x}, which is not 0, so the first check fails. The count ${nums.length} is odd, so the parity rule says Alice loses.`, compare: { left: { label: 'Count mod 2', value: 1 }, right: { label: 'Even', value: 0 }, op: '≠', verdict: 'Odd count with nonzero XOR, so Alice loses.' }, pythonLine: 5 })
  }
  push('done', result ? L('return true') : L('return false'), result ? 'Alice wins.' : 'Alice loses.', { x, why: result ? 'The loop stops here: the decision is final and the function returns true, so Alice wins.' : 'The loop stops here: the decision is final and the function returns false, so Alice loses.', pythonLine: 5 })
  return { input: nums, result, frames }
}
export const code = `let n be the number of numbers in nums
set x to 0
for each number v in nums
  set x to x XOR v
if x is 0 or the count of numbers is even, return true
return false`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def chalkboard_xor_game(nums):
    x = 0
    for v in nums:
        x ^= v
    return x == 0 or len(nums) % 2 == 0
`
