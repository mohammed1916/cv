// Max consecutive ones (Problem 485). One pass: a 1 extends the current run and may raise the best run;
// a 0 resets the current run. The algorithm is linear for any length.
// Input: 0/1 values separated by commas or spaces. VISUAL_LIMIT keeps the displayed array small;
// it is a visual limit only, not a problem constraint.

export const VISUAL_LIMIT = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with best = 0 and current = 0.' },
  { id: 'scan', label: 'Scan bit', description: 'Read the bit at the cursor.' },
  { id: 'extend', label: 'Extend run', description: 'A 1 extends the current run by one.' },
  { id: 'record', label: 'Record best', description: 'Keep the larger of the best run and the current run.' },
  { id: 'reset', label: 'Reset run', description: 'A 0 breaks the run, so the current run restarts at zero.' },
  { id: 'done', label: 'Return', description: 'Return the best run length.' },
]

export function parseInput(text) {
  const tokens = String(text ?? '').trim().split(/[\s,]+/).filter(Boolean)
  if (tokens.length === 0) throw new Error('Enter a binary array, for example 1,1,0,1,1,1.')
  if (tokens.some(token => token !== '0' && token !== '1')) throw new Error('Use only 0 and 1 values.')
  if (tokens.length > VISUAL_LIMIT) throw new Error(`The visual keeps the array to ${VISUAL_LIMIT} elements or fewer (visual limit, not a problem constraint).`)
  return tokens.map(Number)
}

export function buildTrace(nums) {
  const frames = []
  let best = 0
  let current = 0
  let runStart = null
  let bestRange = null
  const push = fields => frames.push({ index: null, bit: null, current, best, runStart, bestRange, newBest: false, result: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'A run has length 0 before any bit is read, so the best run and the current run both start at 0.', message: 'Start with best = 0 and current = 0.' })
  for (let i = 0; i < nums.length; i++) {
    const bit = nums[i]
    push({ phase: 'scan', activeLine: 3, index: i, bit, why: `The loop repeats for every bit. The bit at index ${i} is ${bit}, and it decides whether the current run grows or breaks.`, compare: { left: { label: 'Bit', value: bit }, right: { label: '1', value: 1 }, op: '=', verdict: bit === 1 ? 'It is a 1, so the run grows.' : 'It is a 0, so the run breaks.' }, message: `Bit ${bit} at index ${i}.` })
    if (bit === 1) {
      if (current === 0) runStart = i
      current += 1
      push({ phase: 'extend', activeLine: 5, index: i, bit, why: `The bit is 1, so the current run grows by one to ${current}. The run is still unbroken, so its length is now ${current}.`, message: `A 1 extends the current run to ${current}.` })
      if (current > best) {
        best = current
        bestRange = { start: runStart, end: i }
        push({ phase: 'record', activeLine: 6, index: i, bit, newBest: true, why: `The current run ${current} is longer than the previous best ${current - 1}, so it replaces the best. The run covers indices ${runStart} to ${i}.`, compare: { left: { label: 'Current run', value: current }, right: { label: 'Best before', value: best - 1 }, op: '>', verdict: 'Longer, so it becomes the best.' }, message: `The best run becomes ${best} (indices ${runStart} to ${i}).` })
      } else {
        push({ phase: 'record', activeLine: 6, index: i, bit, why: `The current run ${current} is not longer than the best ${best}, so the best stays unchanged.`, compare: { left: { label: 'Current run', value: current }, right: { label: 'Best', value: best }, op: '<=', verdict: 'Not longer, so the best stays.' }, message: `best = max(${best}, ${current}) stays ${best}.` })
      }
    } else {
      current = 0
      runStart = null
      push({ phase: 'reset', activeLine: 8, index: i, bit, why: `A 0 means the block of 1s is broken here. The current run restarts at 0, and the best run is kept for later.`, message: 'A 0 breaks the run, so the current run is 0.' })
    }
  }

  push({ phase: 'done', activeLine: 9, result: best, why: `The loop stops here because every bit has been scanned. The longest unbroken block of 1s had length ${best}.`, message: `Return the best run: ${best}.` })
  return { input: nums, result: best, frames }
}

export const code = [
  'FUNCTION findMaxConsecutiveOnes(nums)',
  '  best ← 0, current ← 0',
  '  FOR EACH bit IN nums',
  '    IF bit = 1 THEN',
  '      current ← current + 1',
  '      best ← max(best, current)',
  '    ELSE',
  '      current ← 0',
  '  RETURN best',
]

export const python = `def find_max_consecutive_ones(nums):
    best = 0
    current = 0
    for bit in nums:
        if bit == 1:
            current += 1
            best = max(best, current)
        else:
            current = 0
    return best`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10 }
