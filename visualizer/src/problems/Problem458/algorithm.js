// Poor Pigs: each pig's fate is an outcome label (which test round it dies in, or survival).
// With `states` labels per pig, `pigs` pigs give states^pigs distinct labels, one per bucket.

export const phases = [
  { id: 'start', label: 'Count states', description: 'Each pig has floor(minutesToTest / minutesToDie) + 1 possible outcomes.' },
  { id: 'init', label: 'Zero pigs', description: 'Start with no pigs: one labelling covers a single bucket.' },
  { id: 'check', label: 'Compare capacity', description: 'Is states^pigs enough labels to give every bucket its own?' },
  { id: 'add', label: 'Add a pig', description: 'Not enough labels yet, so add one pig and multiply the labels by states.' },
  { id: 'done', label: 'Complete', description: 'The smallest pig count whose labels reach every bucket.' },
]

// Official constraints: 1 <= buckets <= 1000 and 1 <= minutesToDie <= minutesToTest <= 100.
export function parseInput(text) {
  const tokens = String(text ?? '').trim().split(/[\s,]+/).filter(Boolean)
  if (tokens.length !== 3) throw new Error('Enter three integers: buckets, minutesToDie, minutesToTest.')
  const [buckets, minutesToDie, minutesToTest] = tokens.map(token => {
    if (!/^\d+$/.test(token)) throw new Error(`"${token}" is not a positive integer.`)
    return Number(token)
  })
  if (buckets < 1 || buckets > 1000) throw new Error('buckets must be between 1 and 1000.')
  if (minutesToDie < 1) throw new Error('minutesToDie must be at least 1.')
  if (minutesToDie > minutesToTest || minutesToTest > 100) throw new Error('Require minutesToDie <= minutesToTest <= 100.')
  return { buckets, minutesToDie, minutesToTest }
}

// Writes `value` in base `base` using exactly `width` digits, most significant first.
function digitsOf(value, base, width) {
  const digits = []
  let rest = value
  for (let i = 0; i < width; i++) {
    digits.unshift(rest % base)
    rest = Math.floor(rest / base)
  }
  return digits
}

export function buildTrace({ buckets, minutesToDie, minutesToTest }) {
  const frames = []
  const rounds = Math.floor(minutesToTest / minutesToDie)
  const states = rounds + 1
  let pigs = 0
  let capacity = 1

  const snap = fields => frames.push({
    buckets, minutesToDie, minutesToTest, rounds, states, pigs, capacity, ...fields,
  })

  snap({ phase: 'start', activeLine: 2, why: `We do this step and repeat it until the label count reaches the bucket count. First, ${minutesToTest} / ${minutesToDie} gives ${rounds} test round(s), so each pig has ${states} outcomes: it dies in one round or survives.`, message: `${minutesToTest} / ${minutesToDie} gives ${rounds} test round(s), so each pig has ${states} outcomes (die in round 1..${rounds}, or survive).` })
  snap({ phase: 'init', activeLine: 3, why: 'Start with zero pigs. With no pigs there is exactly one labelling, the empty one, which can tell apart only a single bucket.', message: 'Start with 0 pigs: 1 labelling, enough for only one bucket.' })

  while (capacity < buckets) {
    snap({ phase: 'check', activeLine: 4,
      why: `The loop repeats while the labels are too few. ${states}^${pigs} = ${capacity} labels cannot give ${buckets} buckets their own labelling, so another pig is needed.`,
      compare: { left: { label: 'labels', value: capacity }, right: { label: 'buckets', value: buckets }, op: '<', verdict: 'Too few labels, so add a pig.' },
      message: `${states}^${pigs} = ${capacity} labels, fewer than ${buckets} buckets. Keep going.` })
    pigs += 1
    capacity *= states
    snap({ phase: 'add', activeLine: 5, why: `Not enough labels, so one more pig joins. It can end in any of the ${states} outcomes, so the label count multiplies by ${states}.`, message: `Add a pig: ${states}^${pigs} = ${capacity} labels.` })
  }

  const exampleBucket = buckets - 1
  snap({
    phase: 'check', activeLine: 4, capacity, pigs,
    why: `The loop stops here because ${capacity} labels is at least ${buckets} buckets. Each bucket can now get its own labelling, so ${pigs} pig(s) is enough.`,
    compare: { left: { label: 'labels', value: capacity }, right: { label: 'buckets', value: buckets }, op: '>=', verdict: 'Enough labels, so the loop stops.' },
    message: `${states}^${pigs} = ${capacity} labels, at least ${buckets} buckets. Stop.`,
  })
  snap({
    phase: 'done', activeLine: 6, pigs, capacity,
    why: `The answer is ${pigs} pig(s). Each bucket has its own base-${states} label, and bucket ${exampleBucket} is shown as those digits.`,
    result: pigs,
    exampleBucket,
    exampleDigits: digitsOf(exampleBucket, states, pigs),
    message: `Minimum pigs: ${pigs}. Example: bucket ${exampleBucket} is labelled by each pig's outcome, read as base-${states} digits.`,
  })
  return { input: { buckets, minutesToDie, minutesToTest }, result: pigs, frames }
}

export const code = [
  'FUNCTION poorPigs(buckets, minutesToDie, minutesToTest)',
  '  states ← floor(minutesToTest / minutesToDie) + 1',
  '  pigs ← 0',
  '  WHILE states ^ pigs < buckets',
  '    pigs ← pigs + 1',
  '  RETURN pigs',
]

export const python = `def poor_pigs(buckets, minutes_to_die, minutes_to_test):
    states = minutes_to_test // minutes_to_die + 1
    pigs = 0
    while states ** pigs < buckets:
        pigs += 1
    return pigs`

// Pseudocode line -> Python line (the lines correspond one to one).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
