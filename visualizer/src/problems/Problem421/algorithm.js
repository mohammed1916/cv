// Maximum XOR of two numbers, decided one bit at a time from the highest bit (bit 30) down.
// For each bit, a candidate answer is the best answer so far with this bit set. The candidate is
// achievable when two numbers have prefixes (num >> bit) whose XOR equals candidate >> bit.
// Official constraints: 1 <= nums.length <= 2 * 10^5, 0 <= nums[i] <= 2^31 - 1
// (verified against local-reference raw statement).

export const MAX_BIT = 30

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with best = 0 and decide the highest bit first.' },
  { id: 'bit', label: 'Next bit', description: 'Move to the next bit, from bit 30 down to bit 0.' },
  { id: 'prefixes', label: 'Prefixes', description: 'Keep only the bits at and above this one for every number: num >> bit.' },
  { id: 'try', label: 'Try candidate', description: 'Set this bit in the best answer so far, giving a candidate.' },
  { id: 'keep', label: 'Keep bit', description: 'Two prefixes differ exactly by the candidate, so the bit can be 1.' },
  { id: 'skip', label: 'Leave bit 0', description: 'No two prefixes differ by the candidate, so this bit must stay 0.' },
  { id: 'done', label: 'Complete', description: 'Return the maximum XOR.' },
]

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter the numbers as a JSON array, for example [3, 10, 5].')
  }
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 200000) throw new Error('The array needs between 1 and 200000 numbers.')
  for (const value of nums) {
    if (!Number.isInteger(value) || value < 0 || value > 2 ** 31 - 1) throw new Error('Each number must be an integer from 0 to 2^31 - 1.')
  }
  return nums
}

export function buildTrace(nums) {
  const frames = []
  let best = 0
  const push = fields => frames.push({ best, ...fields })

  push({ phase: 'init', activeLine: 2, bit: null, prefixCount: 0, candidate: null, witness: null, compare: null,
    why: `We decide the answer one bit at a time, from bit 30 down to bit 0, and repeat until bit 0 is decided. Starting with best = 0 means no bit is set yet. The higher bit always wins, so bit 30 is tried first.`,
    message: `Start with best = 0 for ${nums.length} numbers.` })

  for (let bit = MAX_BIT; bit >= 0; bit--) {
    push({ phase: 'bit', activeLine: 3, bit, prefixCount: 0, candidate: null, witness: null, compare: null,
      why: `Bit ${bit} is the next bit to decide, with best = ${best} so far. Higher bits are already settled, so only this bit and the lower bits remain open.`,
      message: `Decide bit ${bit}.` })

    // Map each prefix to the first number that has it, so a witness pair can be reported.
    const firstOf = new Map()
    for (const num of nums) {
      const prefix = num >> bit
      if (!firstOf.has(prefix)) firstOf.set(prefix, num)
    }
    push({ phase: 'prefixes', activeLine: 4, bit, prefixCount: firstOf.size, candidate: null, witness: null, compare: null,
      why: `Keeping only the bits from ${bit} upward, each number becomes its prefix num >> ${bit}. Two numbers can differ at bit ${bit} only if their prefixes differ, so we collect the ${firstOf.size} distinct prefixes.`,
      message: `${firstOf.size} distinct prefix${firstOf.size === 1 ? '' : 'es'} at bit ${bit} and above.` })

    const candidate = best + 2 ** bit
    const target = candidate / 2 ** bit // candidate >> bit, as an exact integer
    push({ phase: 'try', activeLine: 5, bit, prefixCount: firstOf.size, candidate, witness: null,
      why: `Setting bit ${bit} gives the candidate ${candidate} = ${best} + 2^${bit}. For two prefixes to XOR to this candidate, their prefix XOR must equal ${target}, which is the candidate shifted right by ${bit}.`,
      compare: { left: { label: 'Candidate shifted', value: target }, right: { label: 'Prefix XOR needed', value: target }, op: '==', verdict: 'Look for two prefixes whose XOR is this target.' },
      message: `Candidate ${candidate} needs two prefixes whose XOR is ${target}.` })

    let witness = null
    for (const [prefix, first] of firstOf) {
      const partner = prefix ^ target
      if (firstOf.has(partner)) {
        witness = { a: first, b: firstOf.get(partner) }
        break
      }
    }
    if (witness) {
      best = candidate
      push({ phase: 'keep', activeLine: 6, bit, prefixCount: firstOf.size, candidate, witness,
        why: `${witness.a} and ${witness.b} have prefixes that XOR to ${target}, so their XOR has bit ${bit} set. The candidate is achievable, so bit ${bit} can be 1 and best becomes ${best}.`,
        compare: { left: { label: `${witness.a} XOR ${witness.b}`, value: witness.a ^ witness.b }, right: { label: 'Candidate', value: candidate }, op: '>=', verdict: 'The pair reaches the candidate, so keep the bit.' },
        message: `${witness.a} XOR ${witness.b} = ${witness.a ^ witness.b} has bit ${bit}. Keep it: best = ${best}.` })
    } else {
      push({ phase: 'skip', activeLine: 6, bit, prefixCount: firstOf.size, candidate, witness: null,
        why: `No two prefixes XOR to ${target}, so no pair of numbers can reach the candidate ${candidate}. Bit ${bit} cannot be 1 here, so it stays 0 and best stays ${best}.`,
        compare: { left: { label: 'Pairs found', value: 0 }, right: { label: 'Pairs needed', value: 1 }, op: '<', verdict: 'No pair, so bit stays 0.' },
        message: `No pair gives candidate ${candidate}. Bit ${bit} stays 0.` })
    }
  }

  push({ phase: 'done', activeLine: 7, bit: null, prefixCount: 0, candidate: null, witness: null, compare: null,
    why: `The loop stops here because bit 0 has been decided, so every bit from 30 down to 0 has been tried once. The highest XOR reachable is ${best}.`,
    message: `Done. Maximum XOR = ${best}.` })
  return { input: nums, result: best, frames }
}

export const code = [
  'FUNCTION maxXor(nums)',
  '  best ← 0',
  '  FOR bit FROM 30 DOWN TO 0',
  '    prefixes ← { num >> bit for each num }',
  '    candidate ← best + 2^bit',
  '    IF some prefix p in prefixes has (candidate >> bit) XOR p also in prefixes THEN best ← candidate',
  '  RETURN best',
]

export const python = `def max_xor(nums):
    best = 0
    for bit in range(30, -1, -1):
        prefixes = {num >> bit for num in nums}
        candidate = best | (1 << bit)
        target = candidate >> bit
        if any((p ^ target) in prefixes for p in prefixes):
            best = candidate
    return best`

// Pseudocode line -> Python line, so Python highlights follow the same step.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 9 }
