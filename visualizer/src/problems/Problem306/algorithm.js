// Try every split of the first two terms, then extend the sequence while the digits keep matching.
// Terms are summed with BigInt, so long strings need no overflow handling.
//
// Constraints (checked against local-reference/leetcode/raw/additive-number.json): 1 <= length <= 35,
// digits only. Numbers with a leading zero may not appear as terms (except the single digit 0).

export const phases = [
  { id: 'init', label: 'Start', description: 'Try every split of the first two terms, leaving room for a third term.' },
  { id: 'split', label: 'Try split', description: 'Take the first two terms from this split and check the rest of the string.' },
  { id: 'skip', label: 'Skip split', description: 'A term with a leading zero is invalid, so this split is skipped.' },
  { id: 'match', label: 'Match term', description: 'The next term is the sum of the previous two and appears in the string.' },
  { id: 'mismatch', label: 'Mismatch', description: 'The expected sum does not appear where it must, so this split fails.' },
  { id: 'found', label: 'Found', description: 'Every digit is covered by an additive sequence.' },
  { id: 'done', label: 'Complete', description: 'Return the answer for the whole string.' },
]

const hasLeadingZero = text => text.length > 1 && text[0] === '0'

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let num = raw
  if (raw.startsWith('{')) {
    try {
      num = JSON.parse(raw).num
    } catch {
      throw new Error('Enter JSON like {"num": "112358"} or the digits alone.')
    }
  }
  if (typeof num !== 'string' || !/^[0-9]{1,35}$/.test(num)) {
    throw new Error('num must be 1 to 35 digits, with no other characters.')
  }
  return num
}

export function buildTrace(num) {
  const n = num.length
  const frames = []
  const state = { firstEnd: null, secondEnd: null, first: '', second: '', expected: null, cursor: 0, terms: [] }
  const snap = (phase, activeLine, message, { valid = null, why = '', compare = null } = {}) => frames.push({
    phase, activeLine, message, valid, why, compare, num,
    firstEnd: state.firstEnd, secondEnd: state.secondEnd,
    first: state.first, second: state.second,
    expected: state.expected, cursor: state.cursor, terms: [...state.terms],
  })

  snap('init', 2, 'Try each split of the first two terms. Each split needs at least one digit left for a third term.', {
    why: `We do this step and repeat it until a split covers the whole string or every split has failed. Here the string has ${n} digits, so the first term can end at position 1 to ${n - 2} and the second term after it.`,
  })
  let found = false
  search: for (let firstEnd = 1; firstEnd <= n - 2; firstEnd++) {
    for (let secondEnd = firstEnd + 1; secondEnd <= n - 1; secondEnd++) {
      const first = num.slice(0, firstEnd)
      const second = num.slice(firstEnd, secondEnd)
      Object.assign(state, { firstEnd, secondEnd, first, second, expected: null, cursor: secondEnd, terms: [first, second] })
      if (hasLeadingZero(first) || hasLeadingZero(second)) {
        snap('skip', 5, `Skip "${first}" and "${second}": a multi-digit term cannot start with 0.`, {
          why: `The terms "${first}" and "${second}" would start with 0 while having more than one digit, and that is not allowed. This split is skipped and the next one is tried.`,
        })
        continue
      }
      snap('split', 4, `Try first term "${first}" and second term "${second}".`, {
        why: `This split takes "${first}" as the first term and "${second}" as the second. The third term must be their sum, so the check can start at position ${secondEnd}.`,
      })
      let a = first
      let b = second
      let pos = secondEnd
      while (pos < n) {
        const expected = (BigInt(a) + BigInt(b)).toString()
        state.expected = expected
        state.cursor = pos
        if (!num.startsWith(expected, pos)) {
          snap('mismatch', 9, `The digits at position ${pos} do not start with ${expected}; this split fails.`, {
            why: `The loop stops here because the digits at position ${pos} are not ${expected}, the sum of the two terms before. No later term can fix that, so this split is abandoned.`,
            compare: { left: { label: 'Digits at position', value: num.slice(pos, pos + expected.length) }, right: { label: 'Expected sum', value: expected }, op: '≠', verdict: 'They differ, so this split fails.' },
          })
          break
        }
        pos += expected.length
        a = b
        b = expected
        state.first = a
        state.second = b
        state.cursor = pos
        state.terms = [...state.terms, expected]
        snap('match', 10, `Found term ${expected}; the next pair is "${a}" and "${b}".`, {
          why: `The digits at this position are ${expected}, which is the sum of the last two terms. It is accepted, and the window moves to "${a}" and "${b}" to find the next term.`,
          compare: { left: { label: 'Digits found', value: num.slice(pos - expected.length, pos) }, right: { label: 'Expected sum', value: expected }, op: '=', verdict: 'They match, so the sequence continues.' },
        })
      }
      if (pos === n) {
        found = true
        snap('found', 11, `The whole string is additive: ${state.terms.join(', ')}.`, {
          valid: true,
          why: `The loop stops here because the position ${pos} has reached the end of the string, which is length ${n}. Every digit belongs to the sequence ${state.terms.join(', ')}.`,
          compare: { left: { label: 'Position', value: pos }, right: { label: 'Length', value: n }, op: '=', verdict: 'The sequence covers every digit.' },
        })
        break search
      }
    }
  }
  if (found) snap('done', 11, 'Return true: the string is an additive number.', {
    valid: true,
    why: 'The loop stops here with a valid split, so the whole string is an additive sequence and the answer is true.',
  })
  else snap('done', 12, 'No split makes the whole string an additive sequence. Return false.', {
    valid: false,
    why: `The loop stops here because every split of the first two terms has been tried for the ${n}-digit string. None covers the whole string, so the answer is false.`,
  })
  return { input: num, result: found, frames }
}

export const code = [
  'FUNCTION isAdditiveNumber(num)',
  '  FOR EACH first_end FROM 1 TO length(num) − 2',
  '    FOR EACH second_end FROM first_end + 1 TO length(num) − 1',
  '      first ← num[0 : first_end]; second ← num[first_end : second_end]',
  '      IF first or second has a leading zero (and length > 1) THEN CONTINUE',
  '      pos ← second_end',
  '      WHILE pos < length(num)',
  '        expected ← str(int(first) + int(second))',
  '        IF num does not have expected at pos THEN BREAK',
  '        pos ← pos + length(expected); first ← second; second ← expected',
  '      IF pos = length(num) THEN RETURN true',
  '  RETURN false',
]

export const python = `def isAdditiveNumber(num):
    n = len(num)
    for first_end in range(1, n - 1):
        for second_end in range(first_end + 1, n):
            first = num[:first_end]
            second = num[first_end:second_end]
            if (len(first) > 1 and first[0] == '0') or (len(second) > 1 and second[0] == '0'):
                continue
            pos = second_end
            while pos < n:
                expected = str(int(first) + int(second))
                if not num.startswith(expected, pos):
                    break
                pos += len(expected)
                first, second = second, expected
            if pos == n:
                return True
    return False`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 3, 3: 4, 4: 5, 5: 7, 6: 9, 7: 10, 8: 11, 9: 12, 10: 14, 11: 16, 12: 18 }
