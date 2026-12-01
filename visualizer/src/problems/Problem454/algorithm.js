// Count the sums of pairs from the first two arrays, then for each pair from the last two arrays
// count how many stored sums are its negation. Repeated values keep their multiplicity.
export const phases = [
  { id: 'start', label: 'Start', description: 'Read the four arrays and start with an empty table of pair sums.' },
  { id: 'building_map', label: 'Record pair sum', description: 'Add one to the count of the sum a + b for this pair from nums1 and nums2.' },
  { id: 'map_complete', label: 'Table complete', description: 'Every pair from nums1 and nums2 is recorded, so each sum is stored with its multiplicity.' },
  { id: 'checking', label: 'Look up complement', description: 'For this pair from nums3 and nums4, look up the table entry for the negated sum.' },
  { id: 'found', label: 'Add matches', description: 'The table holds this many pairs whose sum cancels the pair; add all of them to the total.' },
  { id: 'done', label: 'Complete', description: 'Return the number of index tuples whose four values sum to zero.' },
]

// Visual limit, not an official constraint: at most 6 values per array keep every snapshot readable.
export const VISUAL_MAX_LENGTH = 6

// Official constraints (checked against local reference): 1 <= n <= 200, all four arrays have length n,
// and every value is between -2^28 and 2^28.
export function parseInput(text) {
  const lines = String(text ?? '').split(/\r?\n/).map(line => line.trim()).filter(line => line.length > 0)
  if (lines.length !== 4) throw new Error('Enter four lines, one comma-separated array per line (nums1 to nums4).')
  const arrays = lines.map((line, index) => {
    const parts = line.split(',').map(part => part.trim())
    if (parts.some(part => !/^-?\d+$/.test(part))) throw new Error(`nums${index + 1} must contain only comma-separated integers.`)
    return parts.map(Number)
  })
  const length = arrays[0].length
  if (arrays.some(array => array.length !== length)) throw new Error('All four arrays must have the same length.')
  if (length > VISUAL_MAX_LENGTH) throw new Error(`The visual accepts at most ${VISUAL_MAX_LENGTH} values per array.`)
  if (arrays.some(array => array.some(value => Math.abs(value) > 2 ** 28))) throw new Error('Values must be between -2^28 and 2^28.')
  return arrays
}

export function buildTrace(arrays) {
  const [nums1, nums2, nums3, nums4] = arrays
  const frames = []
  const pairCount = new Map()
  let total = 0

  // Each frame is a full snapshot: a copy of the pair-sum table and the indices in use at that moment.
  const push = fields => frames.push({
    pairs: [...pairCount],
    total,
    sum: null,
    need: null,
    matched: null,
    ia: null,
    ib: null,
    ic: null,
    id: null,
    ...fields,
  })

  push({ phase: 'start', activeLine: 2, why: `We store every pair sum from nums1 and nums2, then repeat over each pair from nums3 and nums4 until all pairs are checked. A tuple sums to zero when the two halves cancel, so the table starts empty.`, message: `Build pair sums from nums1 (${nums1.length} values) and nums2 (${nums2.length} values).` })

  nums1.forEach((a, ia) => nums2.forEach((b, ib) => {
    const sum = a + b
    pairCount.set(sum, (pairCount.get(sum) ?? 0) + 1)
    push({ phase: 'building_map', activeLine: 5, sum, ia, ib, why: `${a} + ${b} = ${sum}. Adding one to the count for ${sum} means the table keeps how many pairs share that sum, so repeated sums are not lost.`, message: `${a} + ${b} = ${sum}; the table now has ${pairCount.get(sum)} pair(s) with that sum.` })
  }))

  push({ phase: 'map_complete', activeLine: 6, why: `The two nested loops over nums1 and nums2 stop here because every pair has been recorded. The table holds ${pairCount.size} distinct sum(s), each with its count.`, message: `Table complete: ${pairCount.size} distinct sums. Now check pairs from nums3 and nums4.` })

  nums3.forEach((c, ic) => nums4.forEach((d, id) => {
    const need = -(c + d)
    const matched = pairCount.get(need) ?? 0
    push({ phase: 'checking', activeLine: 9, need, ic, id, matched, why: `${c} + ${d} = ${c + d}. A tuple sums to zero only if the first pair sums to ${need}, so the table is checked for ${need}.`,
      compare: { left: { label: 'Pairs with sum', value: matched }, right: { label: 'Needed', value: 0 }, op: matched > 0 ? '>' : '=', verdict: matched > 0 ? 'Some pairs match, so they all count.' : 'No pair matches, so nothing is added.' },
      message: `${c} + ${d} = ${c + d}; look for sum ${need}: ${matched} pair(s).` })
    if (matched > 0) {
      total += matched
      push({ phase: 'found', activeLine: 9, need, ic, id, matched, why: `The table holds ${matched} pair(s) with sum ${need}, and each one makes a zero-sum tuple with this pair. The total grows by ${matched} to ${total}.`, message: `Found ${matched} pair(s). Total is now ${total}.` })
    }
  }))

  push({ phase: 'done', activeLine: 10, why: `The loop stops here because every pair from nums3 and nums4 has been checked. The total of ${total} counts every index tuple whose four values sum to zero.`, message: `Done: ${total} index tuples sum to zero.` })
  return { input: arrays, result: total, frames }
}

export const code = [
  'FUNCTION fourSumCount(nums1, nums2, nums3, nums4)',
  '  pairCount ← empty map',
  '  FOR EACH a IN nums1',
  '    FOR EACH b IN nums2',
  '      pairCount[a + b] ← pairCount[a + b] + 1, missing counts as 0',
  '  total ← 0',
  '  FOR EACH c IN nums3',
  '    FOR EACH d IN nums4',
  '      total ← total + pairCount[−(c + d)], missing counts as 0',
  '  RETURN total',
]

export const python = `def four_sum_count(nums1, nums2, nums3, nums4):
    pair_count = {}
    for a in nums1:
        for b in nums2:
            pair_count[a + b] = pair_count.get(a + b, 0) + 1
    total = 0
    for c in nums3:
        for d in nums4:
            total += pair_count.get(-(c + d), 0)
    return total`

// Pseudocode line -> Python line. The listings have the same ten steps.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10 }
