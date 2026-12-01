// Binary search over [left, right]. The oracle guess(num) returns -1 when num is above the
// picked number, 1 when it is below, and 0 when it matches.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the search range to [1, n].' },
  { id: 'check', label: 'Check range', description: 'Continue while the range is not empty.' },
  { id: 'calc', label: 'Middle', description: 'Compute mid without overflowing.' },
  { id: 'call', label: 'Ask oracle', description: 'Call guess(mid) to learn whether the pick is lower, higher or equal.' },
  { id: 'lower', label: 'Too high', description: 'guess(mid) is -1, so the pick is below mid: discard mid and above.' },
  { id: 'higher', label: 'Too low', description: 'guess(mid) is 1, so the pick is above mid: discard mid and below.' },
  { id: 'found', label: 'Found', description: 'guess(mid) is 0, so mid is the picked number.' },
  { id: 'done', label: 'Complete', description: 'Return the answer.' },
]

// Input text: "n ; pick", e.g. "73 ; 46". Official constraints (checked against the local
// statement copy): 1 <= n <= 2^31 - 1 and 1 <= pick <= n.
const MAX_N = 2147483647

export function parseInput(text) {
  const parts = String(text ?? '').split(';')
  if (parts.length !== 2) throw new Error('Enter n, a semicolon, then the picked number, for example "73 ; 46".')
  const nText = parts[0].trim()
  const pickText = parts[1].trim()
  if (!/^\d+$/.test(nText) || !/^\d+$/.test(pickText)) throw new Error('n and pick must be positive integers.')
  const n = Number(nText)
  const pick = Number(pickText)
  if (n < 1 || n > MAX_N) throw new Error('n must be between 1 and 2^31 - 1.')
  if (pick < 1 || pick > n) throw new Error('pick must be between 1 and n.')
  return { n, pick }
}

// Returns {input, result, frames}. Frames are complete snapshots of the range and the last response.
export function buildTrace({ n, pick }) {
  const frames = []
  let left = 1
  let right = n
  let mid = null
  let response = null
  let calls = 0

  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    why: '',
    compare: null,
    n,
    left,
    right,
    mid,
    response,
    calls,
    found: false,
    ...extra,
  })

  snap('init', 2, `Range [1, ${n}] for the picked number.`, {
    why: `We do this step and repeat it, halving the range, until the guess matches the pick or the range is empty. The pick is somewhere in [1, ${n}], so that is the range we start with.`,
  })

  let result = -1
  while (left <= right) {
    snap('check', 3, `left (${left}) <= right (${right}), so the range is not empty.`, {
      why: `The range [${left}, ${right}] still holds ${right - left + 1} candidate${right - left + 1 === 1 ? '' : 's'}, so the loop continues.`,
      compare: { left: { label: 'left', value: left }, right: { label: 'right', value: right }, op: '<=', verdict: 'The range is not empty, so search again.' },
    })
    mid = left + Math.floor((right - left) / 2)
    snap('calc', 4, `mid = ${left} + floor((${right} - ${left}) / 2) = ${mid}.`, {
      why: `The middle guess is ${mid}. Computing it as left + (right - left) / 2 avoids overflow when left and right are large.`,
    })
    response = pick > mid ? 1 : pick < mid ? -1 : 0
    calls += 1
    snap('call', 5, `guess(${mid}) is called (call ${calls}).`, {
      why: `Ask the oracle about ${mid}. Its answer says whether the pick is below, above or equal to ${mid}. This is call ${calls}.`,
    })

    if (response === 0) {
      result = mid
      snap('found', 6, `guess(${mid}) = 0, so ${mid} is the picked number.`, {
        found: true,
        why: `The loop stops here because guess(${mid}) returned 0, so ${mid} is the picked number. No more guesses are needed.`,
        compare: { left: { label: 'guess(mid)', value: response }, right: { label: 'Match', value: 0 }, op: '=', verdict: 'Exact match, so the search ends.' },
      })
      break
    }
    if (response < 0) {
      right = mid - 1
      snap('lower', 8, `guess(${mid}) = -1, so the pick is below ${mid}. right = ${right}.`, {
        why: `guess(${mid}) returned -1, so the pick is below ${mid}. Setting right to ${right} discards ${mid} and everything above it.`,
        compare: { left: { label: 'guess(mid)', value: response }, right: { label: 'Match', value: 0 }, op: '<', verdict: 'Too high: the pick is below the guess.' },
      })
    } else {
      left = mid + 1
      snap('higher', 9, `guess(${mid}) = 1, so the pick is above ${mid}. left = ${left}.`, {
        why: `guess(${mid}) returned 1, so the pick is above ${mid}. Setting left to ${left} discards ${mid} and everything below it.`,
        compare: { left: { label: 'guess(mid)', value: response }, right: { label: 'Match', value: 0 }, op: '>', verdict: 'Too low: the pick is above the guess.' },
      })
    }
  }

  snap('done', result === -1 ? 9 : 6, result === -1 ? 'Range is empty: no answer (not reachable for valid input).' : `Return ${result}.`, {
    found: result !== -1,
    why: result === -1
      ? 'The loop stops here because left has passed right, so the range is empty. This cannot happen for a valid pick.'
      : `The loop stops here because the pick was found in ${calls} guess call${calls === 1 ? '' : 's'}. Return ${result}.`,
  })
  return { input: { n, pick }, result, frames }
}

export const code = [
  'FUNCTION guessNumber(n)',
  '  left ← 1, right ← n',
  '  WHILE left ≤ right',
  '    mid ← left + floor((right − left) / 2)',
  '    res ← guess(mid)',
  '    IF res = 0 THEN RETURN mid',
  '    IF res < 0 THEN right ← mid − 1',
  '    ELSE left ← mid + 1',
  '  RETURN −1',
]

export const python = `def guess_number(n, guess):
    left, right = 1, n
    while left <= right:
        mid = left + (right - left) // 2
        res = guess(mid)
        if res == 0:
            return mid
        if res < 0:
            right = mid - 1
        else:
            left = mid + 1
    return -1`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 8, 8: 10, 9: 12 }
