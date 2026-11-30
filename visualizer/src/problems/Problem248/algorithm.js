// Strobogrammatic Number III: count strobogrammatic numbers in an inclusive range [low, high].
// Only lengths between len(low) and len(high) can matter. For each length, the candidates come
// from the same outside-in layering used by Problem 247, and the bounds are checked directly:
// a bound only constrains the first or last length, so inner lengths count in full.

export const PAIRS = [['0', '0'], ['1', '1'], ['6', '9'], ['8', '8'], ['9', '6']]

// Visual limit (labelled): the step-by-step trace covers bounds up to this many digits. The solver
// below runs for bounds of up to 15 digits.
export const MAX_VISUAL_DIGITS = 6

export const phases = [
  { id: 'init', label: 'Start', description: 'Start the count at zero.' },
  { id: 'length', label: 'Length', description: 'Generate the strobogrammatic candidates of this length. Only lengths between the bounds matter.' },
  { id: 'check', label: 'Outside range', description: 'The candidate is outside [low, high] for its length, so it is not counted.' },
  { id: 'count', label: 'Count', description: 'The candidate is inside [low, high], so add one to the count.' },
  { id: 'done', label: 'Return', description: 'Every length has been checked; return the count.' },
]

// Unverified against the official statement (not in local-reference): bounds are decimal strings
// without leading zeros, at most 15 digits each, and low <= high.
export function parseInput(text) {
  const parts = String(text ?? '').split(',').map(part => part.trim())
  if (parts.length !== 2) throw new Error('Enter two bounds separated by a comma, such as 80, 2000.')
  const [low, high] = parts
  for (const bound of [low, high]) {
    if (!/^(0|[1-9][0-9]*)$/.test(bound)) throw new Error('Each bound must be a decimal number without leading zeros.')
    if (bound.length > 15) throw new Error('Each bound may have at most 15 digits (unverified official bound).')
  }
  if (BigInt(low) > BigInt(high)) throw new Error('low must not be greater than high.')
  return { low, high }
}

// Solver without tracing: every strobogrammatic string of length n, with no leading zero unless n is 1.
export function strobogrammaticOfLength(n) {
  const half = Math.floor(n / 2)
  let layer = n % 2 === 1 ? ['0', '1', '8'] : ['']
  for (let k = 1; k <= half; k++) {
    const final = k === half
    const next = []
    for (const s of layer) {
      for (const [a, b] of PAIRS) {
        if (final && n > 1 && a === '0') continue
        next.push(a + s + b)
      }
    }
    layer = next
  }
  return layer
}

// Solver: the count for the whole inclusive range. The bounds only matter at the first and last length.
export function countStrobogrammatic(low, high) {
  let total = 0
  for (let length = low.length; length <= high.length; length++) {
    for (const s of strobogrammaticOfLength(length)) {
      if ((length !== low.length || s >= low) && (length !== high.length || s <= high)) total += 1
    }
  }
  return total
}

export function buildTrace(parsed) {
  const { low, high } = parsed
  if (high.length > MAX_VISUAL_DIGITS) {
    throw new Error(`Visual limit: the step view covers bounds up to ${MAX_VISUAL_DIGITS} digits. countStrobogrammatic handles up to 15.`)
  }
  const frames = []
  let total = 0
  const counted = []
  // The bound comparison for one candidate: the lower bound applies to the first length, the upper bound to the last.
  const boundCompare = (s, length) => {
    if (length === low.length && s < low) return { left: { label: 'Candidate', value: s }, right: { label: 'Low bound', value: low }, op: '<', verdict: 'Too small for the lower bound, so it is not counted.' }
    if (length === high.length && s > high) return { left: { label: 'Candidate', value: s }, right: { label: 'High bound', value: high }, op: '>', verdict: 'Too large for the upper bound, so it is not counted.' }
    if (length === low.length) return { left: { label: 'Candidate', value: s }, right: { label: 'Low bound', value: low }, op: '>=', verdict: 'At least the lower bound.' }
    if (length === high.length) return { left: { label: 'Candidate', value: s }, right: { label: 'High bound', value: high }, op: '<=', verdict: 'At most the upper bound.' }
    return null
  }
  // Each frame is a complete snapshot: the count and the numbers counted so far are copied.
  const emit = fields => frames.push({
    low,
    high,
    length: null,
    candidateCount: null,
    candidate: null,
    inRange: null,
    result: null,
    why: null,
    compare: null,
    ...fields,
    total,
    counted: [...counted],
  })

  emit({ phase: 'init', activeLine: 2, why: `We start with total ${total}. Every length from ${low.length} to ${high.length} will be checked, and each candidate is tested against ${low} and ${high}.`, message: `Count strobogrammatic numbers from ${low} to ${high} inclusive.` })

  for (let length = low.length; length <= high.length; length++) {
    const candidates = strobogrammaticOfLength(length)
    emit({
      phase: 'length',
      activeLine: 3,
      length,
      candidateCount: candidates.length,
      why: `Length ${length} is between the bound lengths, so it can hold answers. There are ${candidates.length} candidates built outside-in, with no leading zero.`,
      message: `Length ${length}: ${candidates.length} strobogrammatic candidates. ${length === low.length ? `Lower bound ${low} applies. ` : ''}${length === high.length ? `Upper bound ${high} applies.` : ''}`.trim(),
    })
    for (const s of candidates) {
      const inRange = (length !== low.length || s >= low) && (length !== high.length || s <= high)
      if (inRange) {
        total += 1
        counted.push(s)
        emit({ phase: 'count', activeLine: 5, length, candidate: s, inRange: true, why: `'${s}' passes the bound check for length ${length}, so it joins the count. The count goes from ${total - 1} to ${total}.`, compare: boundCompare(s, length), message: `'${s}' is inside the range: count ${total}.` })
      } else {
        emit({ phase: 'check', activeLine: 5, length, candidate: s, inRange: false, why: `'${s}' fails a bound check for length ${length}, so the count stays at ${total}.`, compare: boundCompare(s, length), message: `'${s}' is outside the bounds for length ${length}.` })
      }
    }
  }

  emit({ phase: 'done', activeLine: 6, result: total, why: `The loop stops here because every length from ${low.length} to ${high.length} has been checked. The count is ${total}.`, message: `Return ${total}.` })
  return { input: parsed, result: total, frames }
}

export const code = [
  'FUNCTION countStrobogrammatic(low, high)',
  '  total ← 0',
  '  FOR length ← len(low) TO len(high)',
  '    FOR EACH s IN strobogrammaticOfLength(length)   (outside-in layers, no leading 0)',
  '      IF (length ≠ len(low) OR s ≥ low) AND (length ≠ len(high) OR s ≤ high) THEN total ← total + 1',
  '  RETURN total',
]

export const python = `def count_strobogrammatic_in_range(low, high):
    total = 0
    for length in range(len(low), len(high) + 1):
        for s in strobogrammatic_of_length(length):
            if (length != len(low) or s >= low) and (length != len(high) or s <= high):
                total += 1
    return total

def strobogrammatic_of_length(n):
    pairs = [('0', '0'), ('1', '1'), ('6', '9'), ('8', '8'), ('9', '6')]
    layer = ['0', '1', '8'] if n % 2 else ['']
    for k in range(1, n // 2 + 1):
        final = k == n // 2
        nxt = []
        for s in layer:
            for a, b in pairs:
                if final and n > 1 and a == '0':
                    continue
                nxt.append(a + s + b)
        layer = nxt
    return layer`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7 }
