// Count-based intersection: build a multiplicity map from nums1, then walk nums2 and
// consume one count per match so each value appears as often as both arrays supply it.

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with both arrays and an empty frequency map.' },
  { id: 'counting', label: 'Count nums1', description: 'Add one to the count of each value in nums1.' },
  { id: 'ready', label: 'Scan nums2', description: 'The map now holds every value of nums1 with its multiplicity.' },
  { id: 'checking', label: 'Check value', description: 'Look at the current nums2 value and read its remaining count.' },
  { id: 'match', label: 'Match', description: 'The count is positive: keep the value and consume one count.' },
  { id: 'no_match', label: 'No match', description: 'The count is zero or missing: skip this value.' },
  { id: 'done', label: 'Complete', description: 'Return the collected matches.' },
]

// Visual parse format: "1,2,2 | 2,2" (nums1 | nums2). Official constraints for the
// solver's list values are 0..1000; lengths are 1..1000 officially. Empty lists are
// accepted so the "one empty" boundary preset can run; a 12-item cap is a visual limit.
const VISUAL_MAX_LENGTH = 12

function parseList(part, name) {
  const body = part.trim()
  if (body === '') return []
  const values = body.split(',').map(token => token.trim())
  if (values.length > VISUAL_MAX_LENGTH) throw new Error(`${name} has more than ${VISUAL_MAX_LENGTH} values (visual limit).`)
  return values.map(token => {
    if (!/^-?\d+$/.test(token)) throw new Error(`${name} must contain whole numbers, found "${token}".`)
    const value = Number(token)
    if (value < 0 || value > 1000) throw new Error(`${name} values must be between 0 and 1000.`)
    return value
  })
}

export function parseInput(text) {
  const raw = String(text ?? '')
  const bar = raw.indexOf('|')
  if (bar < 0) throw new Error('Enter nums1 and nums2 separated by "|".')
  return { nums1: parseList(raw.slice(0, bar), 'nums1'), nums2: parseList(raw.slice(bar + 1), 'nums2') }
}

function freqSnapshot(freq) {
  return [...freq.entries()].sort((a, b) => a[0] - b[0]).map(([value, count]) => ({ value, count }))
}

export function buildTrace({ nums1, nums2 }) {
  const frames = []
  const freq = new Map()
  const result = []
  const push = fields => frames.push({
    nums1: [...nums1],
    nums2: [...nums2],
    freq: freqSnapshot(freq),
    result: [...result],
    currentIdx: -1,
    ...fields,
  })

  push({ phase: 'start', activeLine: 2, why: 'We begin with both arrays and an empty frequency map. We count nums1 first, then use those counts while scanning nums2.', compare: null, message: `Start: nums1=[${nums1}], nums2=[${nums2}], empty frequency map.` })

  for (const num of nums1) {
    freq.set(num, (freq.get(num) ?? 0) + 1)
    push({ phase: 'counting', activeLine: 4, why: `nums1 contains ${num}, so its count rises to ${freq.get(num)}. Counting every copy lets a value appear as often as nums1 supplies it.`, compare: null, message: `nums1 has ${num}: its count is now ${freq.get(num)}.` })
  }

  push({ phase: 'ready', activeLine: 6, why: 'The loop stops here because every value of nums1 has been counted. The map holds each value with its count, so nums2 can be scanned.', compare: null, message: 'Map built from nums1. Now scan nums2.' })

  nums2.forEach((num, i) => {
    const available = freq.get(num) ?? 0
    push({ phase: 'checking', activeLine: 7, currentIdx: i, why: `We look at nums2[${i}] = ${num}. Its remaining count is ${available}. The value is kept only when that count is above zero.`, compare: { left: { label: 'Remaining count', value: available }, right: { label: 'Needed', value: 1 }, op: available > 0 ? '>=' : '<', verdict: available > 0 ? 'At least one copy is left, so it matches.' : 'No copy is left, so it is skipped.' },
      message: `nums2[${i}]=${num}: remaining count ${available}.` })
    if (available > 0) {
      result.push(num)
      freq.set(num, available - 1)
      push({ phase: 'match', activeLine: 8, why: `${num} still has a count, so it joins the result. The count drops from ${available} to ${available - 1}, so a later copy cannot reuse the same nums1 entry.`, compare: null, currentIdx: i,
        message: `Keep ${num}. Count goes from ${available} to ${available - 1}.` })
    } else {
      push({ phase: 'no_match', activeLine: 7, why: `${num} has no count left, so nums1 cannot supply another copy. We skip it.`, compare: null, currentIdx: i, message: `Skip ${num}: no count left.` })
    }
  })

  push({ phase: 'done', activeLine: 10, why: `The loop stops here because every value of nums2 has been scanned. The function returns the matches ${result.length ? '[' + result + ']' : 'found, which is none'}.`, compare: null, currentIdx: -1, message: `Done. Intersection = [${result}].` })
  return { input: { nums1: [...nums1], nums2: [...nums2] }, result: [...result], frames }
}

export const code = [
  'FUNCTION intersect(nums1, nums2)',
  '  freq ← empty map',
  '  FOR EACH num IN nums1',
  '    freq[num] ← freq[num] + 1',
  '  result ← empty list',
  '  FOR EACH num IN nums2',
  '    IF freq[num] > 0 THEN',
  '      APPEND num TO result',
  '      freq[num] ← freq[num] - 1',
  '  RETURN result',
]

export const python = `def intersect(nums1, nums2):
    freq = {}
    for num in nums1:
        freq[num] = freq.get(num, 0) + 1
    result = []
    for num in nums2:
        if freq.get(num, 0) > 0:
            result.append(num)
            freq[num] -= 1
    return result`

// Pseudocode line -> Python line. Both versions have one statement per line in the same order.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10 }
