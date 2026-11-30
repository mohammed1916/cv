// Boyer-Moore voting with two candidate slots. At most two values can occur more
// than n/3 times, so one scan keeps two (value, votes) pairs; a verification pass
// then counts each surviving candidate and keeps only those above n/3.

export const phases = [
  { id: 'init', label: 'Start', description: 'Both candidate slots are empty with zero votes.' },
  { id: 'match', label: 'Vote for candidate', description: 'The element equals a candidate, so that candidate gains one vote.' },
  { id: 'adopt', label: 'Adopt candidate', description: 'An empty slot takes the element as its new candidate.' },
  { id: 'cancel', label: 'Cancel votes', description: 'The element matches neither candidate and both slots hold votes, so each loses one.' },
  { id: 'verify', label: 'Verify', description: 'Count each surviving candidate in the full array; keep it only if it occurs more than n/3 times.' },
  { id: 'done', label: 'Complete', description: 'Return the verified values in ascending order.' },
]

// Authored input format: a JSON array of integers. The size and value limits below
// are parse-time checks taken from the problem's usual constraints; they are not
// verified against the statement archive.
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of integers, for example [3, 2, 3].')
  }
  if (!Array.isArray(values)) throw new Error('The input must be a JSON array.')
  if (values.length < 1 || values.length > 50000) throw new Error('Use between 1 and 50000 elements.')
  if (!values.every(value => Number.isInteger(value) && Math.abs(value) <= 1e9)) {
    throw new Error('Every element must be an integer with absolute value at most 1000000000.')
  }
  return values
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

export function buildTrace(nums) {
  const n = nums.length
  const frames = []
  let cand1 = null
  let votes1 = 0
  let cand2 = null
  let votes2 = 0
  const push = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message,
    cand1, votes1, cand2, votes2,
    index: -1, value: null, processed: 0, checks: [], result: [],
    why: '', compare: null,
    ...extra,
  })

  push('init', 2, `Start with two empty candidate slots for ${n} elements.`, {
    why: `We do this step and repeat it until all ${n} elements have been read. Both slots start empty with zero votes, so no value has any votes yet.`,
  })
  nums.forEach((x, i) => {
    const processed = i + 1
    if (x === cand1) {
      votes1 += 1
      push('match', 4, `${x} matches candidate 1, so its votes rise to ${votes1}.`, {
        index: i, value: x, processed,
        why: `Element ${i + 1} is ${x}. It equals candidate 1 (${cand1}), so slot 1 gains a vote and now holds ${votes1}.`,
        compare: { left: { label: 'Element', value: x }, right: { label: 'Candidate 1', value: cand1 }, op: '=', verdict: 'Same value, so slot 1 gains a vote.' },
      })
    } else if (x === cand2) {
      votes2 += 1
      push('match', 5, `${x} matches candidate 2, so its votes rise to ${votes2}.`, {
        index: i, value: x, processed,
        why: `Element ${i + 1} is ${x}. It is not candidate 1, so the check moves on. It equals candidate 2 (${cand2}), so slot 2 gains a vote and now holds ${votes2}.`,
        compare: { left: { label: 'Element', value: x }, right: { label: 'Candidate 2', value: cand2 }, op: '=', verdict: 'Same value, so slot 2 gains a vote.' },
      })
    } else if (votes1 === 0) {
      cand1 = x
      votes1 = 1
      push('adopt', 6, `Slot 1 is empty, so ${x} becomes candidate 1 with one vote.`, {
        index: i, value: x, processed,
        why: `Element ${i + 1} is ${x}, which matches neither candidate. Slot 1 has no votes, so ${x} takes it with one vote.`,
        compare: { left: { label: 'Votes in slot 1', value: 0 }, right: { label: 'Votes that mean empty', value: 0 }, op: '=', verdict: 'Slot 1 is empty, so the element takes it.' },
      })
    } else if (votes2 === 0) {
      cand2 = x
      votes2 = 1
      push('adopt', 7, `Slot 2 is empty, so ${x} becomes candidate 2 with one vote.`, {
        index: i, value: x, processed,
        why: `Element ${i + 1} is ${x}, which matches neither candidate. Slot 1 still holds ${plural(votes1, 'vote')}, so the check moves to slot 2. Slot 2 is empty, so ${x} takes it with one vote.`,
        compare: { left: { label: 'Votes in slot 2', value: 0 }, right: { label: 'Votes that mean empty', value: 0 }, op: '=', verdict: 'Slot 2 is empty, so the element takes it.' },
      })
    } else {
      const before1 = votes1
      const before2 = votes2
      votes1 -= 1
      votes2 -= 1
      push('cancel', 8, `${x} matches neither candidate and both slots hold votes, so each candidate loses one vote.`, {
        index: i, value: x, processed,
        why: `Element ${i + 1} is ${x}, which matches neither candidate. Both slots hold votes (${before1} and ${before2}), so each loses one: slot 1 falls to ${votes1} and slot 2 to ${votes2}.`,
        compare: { left: { label: 'Votes in slot 1', value: before1 }, right: { label: 'Votes that mean empty', value: 0 }, op: '>', verdict: 'Slot 1 is not empty, so both slots lose one vote.' },
      })
    }
  })

  const candidates = [cand1, cand2].filter(c => c !== null).sort((a, b) => a - b)
  const checks = []
  const result = []
  push('verify', 9, 'Scan is finished. The result list starts empty.', {
    processed: n,
    why: `The loop stops here because all ${n} elements have been read. The slots name ${plural(candidates.length, 'possible majority value')}, but votes alone do not prove a count.`,
  })
  push('verify', 10, `Check the ${candidates.length} surviving candidate${candidates.length === 1 ? '' : 's'} against the whole array.`, {
    processed: n,
    why: `Each candidate still in a slot needs an exact count across all ${n} elements. Here there ${candidates.length === 1 ? 'is' : 'are'} ${plural(candidates.length, 'candidate')} to count.`,
  })
  for (const candidate of candidates) {
    const count = nums.filter(v => v === candidate).length
    const keep = 3 * count > n
    checks.push({ value: candidate, count, keep })
    if (keep) result.push(candidate)
    push('verify', 11, `${candidate} occurs ${count} times, ${keep ? 'more than' : 'not more than'} n/3, so it ${keep ? 'stays' : 'is discarded'}.`, {
      processed: n, checks: checks.map(c => ({ ...c })), result: [...result],
      why: `${candidate} appears ${plural(count, 'time')} in the array. Three times that count is ${3 * count}, which is compared with n = ${n}.`,
      compare: { left: { label: `Three times ${candidate}'s count`, value: 3 * count }, right: { label: 'n', value: n }, op: keep ? '>' : '<=', verdict: keep ? 'More than a third, so it stays.' : 'Not more than a third, so it is discarded.' },
    })
  }

  push('done', 12, result.length === 0 ? 'Done: no value occurs more than n/3 times.' : `Done: ${result.join(' and ')} occur more than n/3 times.`, {
    processed: n, checks: checks.map(c => ({ ...c })), result: [...result],
    why: `The loop stops here because both candidates have been checked. The function returns ${result.length === 0 ? 'an empty list, since no value passed' : `${result.join(' and ')} in ascending order`}.`,
  })
  return { input: nums, result: [...result], frames }
}

export const code = [
  'FUNCTION majorityElement(nums)',
  '  cand1 ← none, votes1 ← 0, cand2 ← none, votes2 ← 0',
  '  FOR EACH x IN nums',
  '    IF x = cand1 THEN votes1 ← votes1 + 1',
  '    ELSE IF x = cand2 THEN votes2 ← votes2 + 1',
  '    ELSE IF votes1 = 0 THEN cand1 ← x, votes1 ← 1',
  '    ELSE IF votes2 = 0 THEN cand2 ← x, votes2 ← 1',
  '    ELSE votes1 ← votes1 - 1, votes2 ← votes2 - 1',
  '  result ← empty list',
  '  FOR EACH c IN {cand1, cand2} WHERE c is set',
  '    IF occurrences(c) × 3 > n THEN ADD c TO result',
  '  RETURN sorted(result)',
]

export const python = `def majority_element(nums):
    cand1 = cand2 = None
    votes1 = votes2 = 0
    for x in nums:
        if x == cand1:
            votes1 += 1
        elif x == cand2:
            votes2 += 1
        elif votes1 == 0:
            cand1, votes1 = x, 1
        elif votes2 == 0:
            cand2, votes2 = x, 1
        else:
            votes1 -= 1
            votes2 -= 1
    result = []
    for c in (cand1, cand2):
        if c is not None and nums.count(c) * 3 > len(nums):
            result.append(c)
    return sorted(result)`

// Pseudocode line -> Python line, for every line a frame can highlight.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11, 8: 13, 9: 16, 10: 17, 11: 18, 12: 20 }
