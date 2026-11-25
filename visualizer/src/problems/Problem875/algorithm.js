// Binary search on the eating speed. Each candidate speed is tested by summing the hours per pile.
export const phases = [
  { id: 'init', label: 'Start', description: 'The speed lies between 1 and the largest pile. At that speed every pile takes one hour.' },
  { id: 'search', label: 'Search range', description: 'While lo < hi, the minimum speed is still unknown.' },
  { id: 'mid', label: 'Pick speed', description: 'Test the midpoint speed.' },
  { id: 'hours', label: 'Count hours', description: 'Each pile takes ceil(pile / speed) hours, and the hours add up.' },
  { id: 'decide', label: 'Compare with h', description: 'The speed works when the total hours are at most h.' },
  { id: 'narrow_hi', label: 'Keep lower half', description: 'The speed works, so the minimum is at most mid.' },
  { id: 'narrow_lo', label: 'Keep upper half', description: 'The speed is too slow, so the minimum is greater than mid.' },
  { id: 'done', label: 'Complete', description: 'lo = hi is the least speed that finishes in time.' },
]

// Official constraints (checked against the local statement record):
// 1 <= piles.length <= 10^4, piles.length <= h <= 10^9, 1 <= piles[i] <= 10^9.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON object with piles and h.')
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Enter a JSON object with piles and h.')
  const { piles, h } = value
  if (!Array.isArray(piles) || piles.length < 1 || piles.length > 10000) throw new Error('piles must be an array of 1 to 10000 numbers.')
  if (!piles.every(pile => Number.isInteger(pile) && pile >= 1 && pile <= 1e9)) throw new Error('Each pile must be an integer from 1 to 1000000000.')
  if (!Number.isInteger(h) || h < piles.length || h > 1e9) throw new Error(`h must be an integer from ${piles.length} to 1000000000.`)
  return { piles: piles.slice(), h }
}

export function buildTrace({ piles, h }) {
  let lo = 1
  let hi = Math.max(...piles)
  let mid = null
  let hours = null
  let fits = null
  const frames = []
  const snap = (phase, activeLine, message) => frames.push({
    phase, activeLine, message, lo, hi, mid, hours, fits, piles: piles.slice(), h,
  })

  snap('init', 2, `Piles: [${piles.join(', ')}], h = ${h}. Search speeds in [${lo}, ${hi}].`)
  while (lo < hi) {
    snap('search', 3, `Search range [${lo}, ${hi}].`)
    mid = Math.floor((lo + hi) / 2)
    snap('mid', 4, `Test speed ${mid} bananas per hour.`)
    hours = 0
    for (const pile of piles) hours += Math.ceil(pile / mid)
    snap('hours', 5, `At speed ${mid} the piles take ${hours} hours in total.`)
    fits = hours <= h
    snap('decide', 6, `${hours} ${fits ? '≤' : '>'} ${h}: speed ${mid} ${fits ? 'works' : 'is too slow'}.`)
    if (fits) {
      hi = mid
      snap('narrow_hi', 6, `Keep the lower half: hi = ${mid}.`)
    } else {
      lo = mid + 1
      snap('narrow_lo', 7, `Keep the upper half: lo = ${mid + 1}.`)
    }
  }

  mid = null
  hours = null
  fits = null
  snap('done', 8, `Minimum speed = ${lo}.`)
  return { input: { piles, h }, result: lo, frames }
}

export const code = [
  'FUNCTION minEatingSpeed(piles, h)',
  '  lo ← 1; hi ← max(piles)',
  '  WHILE lo < hi',
  '    mid ← (lo + hi) // 2',
  '    hours ← sum of ceil(pile / mid) over piles',
  '    IF hours ≤ h THEN hi ← mid',
  '    ELSE lo ← mid + 1',
  '  RETURN lo',
]

export const python = `def min_eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum((pile + mid - 1) // mid for pile in piles)
        if hours <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 9, 8: 10 }
