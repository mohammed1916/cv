// Implement Rand10() Using Rand7(): draw two rand7 values, form one of 49 equally likely pairs
// idx = (row - 1) * 7 + col, accept idx 1..40 and map it to ((idx - 1) mod 10) + 1, and reject 41..49.
// Each value 1..10 then has exactly four accepted pairs, so the output is uniform.
// Input text: n, the number of rand10 samples. Official constraint (checked against local-reference raw
// text): 1 <= n <= 10^5.
//
// The rand7 source is a deterministic xorshift32 stream seeded inside buildTrace, so every run is
// reproducible. Real randomness is not used.

// Visual limit: frames are emitted for the first VISUAL_SAMPLES samples. All n samples are still drawn.
export const VISUAL_SAMPLES = 12

const SEED = 2463534242

function makeRand7(seed) {
  let state = seed >>> 0
  const draws = []
  const rand7 = () => {
    let x = state
    x ^= x << 13
    x ^= x >>> 17
    x ^= x << 5
    state = x >>> 0
    const value = (state % 7) + 1
    draws.push(value)
    return value
  }
  return { rand7, draws }
}

export const phases = [
  { id: 'start', label: 'Start', description: 'Set up the deterministic rand7 source and an empty tally of rand10 outputs.' },
  { id: 'draw', label: 'Draw two rand7', description: 'Call rand7 twice: the first is the row and the second is the column of a 7 by 7 grid.' },
  { id: 'combine', label: 'Combine pair', description: 'Turn the pair into one index from 1 to 49 with (row - 1) * 7 + col.' },
  { id: 'accept', label: 'Accept', description: 'Indices 1 to 40 are accepted, and each maps to one value from 1 to 10 uniformly.' },
  { id: 'reject', label: 'Reject and retry', description: 'Indices 41 to 49 are discarded so the answer stays uniform. Draw a new pair.' },
  { id: 'done', label: 'Complete', description: 'Return the n accepted samples.' },
]

// Official constraint: 1 <= n <= 10^5.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  const n = Number(trimmed)
  if (!/^\d+$/.test(trimmed) || !Number.isInteger(n) || n < 1 || n > 100000) {
    throw new Error('Enter the number of samples n as an integer from 1 to 100000.')
  }
  return n
}

export function buildTrace(n) {
  const { rand7, draws } = makeRand7(SEED)
  const frames = []
  const outputs = []
  const tally = new Array(10).fill(0)
  const snapshot = fields => ({ ...fields, tally: [...tally], outputs: outputs.slice(-12) })
  frames.push(snapshot({ phase: 'start', activeLine: 1, sample: 1, attempt: 0, row: null, col: null, idx: null,
    value: null,
    why: `We do this step and repeat it until ${n} rand10 values have been accepted. Each attempt draws two rand7 values and keeps the pair only when it lands in the 40 uniform slots.`,
    compare: null, message: `Draw ${n} samples. The rand7 source is a fixed stream, so the run is reproducible.` }))

  for (let sample = 1; sample <= n; sample++) {
    const show = sample <= VISUAL_SAMPLES
    let attempt = 0
    for (;;) {
      attempt++
      const row = rand7()
      const col = rand7()
      const idx = (row - 1) * 7 + col
      if (show) {
        frames.push(snapshot({ phase: 'draw', activeLine: 3, sample, attempt, row, col, idx: null, value: null,
          why: `Attempt ${attempt} of sample ${sample} draws two rand7 values, row ${row} and column ${col}. Together they pick one of 49 equally likely pairs.`,
          compare: null,
          message: `Sample ${sample}, attempt ${attempt}: rand7 gives row ${row} and column ${col}.` }))
        frames.push(snapshot({ phase: 'combine', activeLine: 4, sample, attempt, row, col, idx, value: null,
          why: `The pair becomes one index: (${row} - 1) × 7 + ${col} = ${idx}. Only indices 1 to 40 are kept, since they split evenly into 10 groups of 4.`,
          compare: { left: { label: 'Index', value: idx }, right: { label: 'Keep up to', value: 40 }, op: idx <= 40 ? '≤' : '>', verdict: idx <= 40 ? 'Kept, so the loop will stop on this attempt.' : 'Too high, so this pair is redrawn.' },
          message: `Index = (${row} - 1) × 7 + ${col} = ${idx}.` }))
      }
      if (idx <= 40) {
        const value = ((idx - 1) % 10) + 1
        tally[value - 1] += 1
        outputs.push(value)
        if (show) frames.push(snapshot({ phase: 'accept', activeLine: 5, sample, attempt, row, col, idx, value,
          why: `The loop stops here for sample ${sample} because index ${idx} is at most 40. Its value is ((${idx} - 1) mod 10) + 1 = ${value}, which is returned as this sample.`,
          compare: null,
          message: `Index ${idx} ≤ 40 is accepted: rand10 = ${value}.` }))
        break
      }
      if (show) frames.push(snapshot({ phase: 'reject', activeLine: 6, sample, attempt, row, col, idx, value: null,
        why: `Index ${idx} is above 40, so it is discarded. Going back to draw again keeps every value 1 to 10 equally likely; keeping it would bias the answer.`,
        compare: { left: { label: 'Index', value: idx }, right: { label: 'Keep up to', value: 40 }, op: '>', verdict: 'Rejected, so the attempt is repeated.' },
        message: `Index ${idx} > 40 is rejected. Draw a new pair.` }))
    }
  }

  const note = n > VISUAL_SAMPLES ? ` (visual limit: frames show the first ${VISUAL_SAMPLES} of ${n} samples)` : ''
  frames.push(snapshot({ phase: 'done', activeLine: 1, sample: n, attempt: 0, row: null, col: null, idx: null, value: null,
    why: `The loop stops here because all ${n} samples have been accepted. Each one is a value from 1 to 10, produced uniformly.`,
    compare: null,
    message: `Returned ${n} samples, each in 1 to 10.${note}` }))
  return { input: n, result: outputs, draws, frames }
}

export const code = [
  'FUNCTION rand10()',
  '  REPEAT',
  '    row ← rand7(), col ← rand7()',
  '    idx ← (row - 1) * 7 + col',
  '    IF idx ≤ 40 THEN RETURN (idx - 1) mod 10 + 1',
  '    ELSE discard idx and REPEAT',
]

export const python = `def rand10(rand7):
    while True:
        row = rand7()
        col = rand7()
        idx = (row - 1) * 7 + col
        if idx <= 40:
            return (idx - 1) % 10 + 1`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 2 }
