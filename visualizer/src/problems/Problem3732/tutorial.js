import { bestTripleInfo, code } from './algorithm.js'

// Narration for each kind of frame. Each case is explained once, the first time a replacement produces it.
const LIMIT = 100000

const START = {
  title: 'Replace one value, then take the best triple',
  reason: 'Only triples that include the replaced position change. Such a triple’s product is a straight line in the new value, so its best value sits at an end of the allowed range. Testing -100000 and 100000 at each position is enough.',
}

const CASES = {
  'case-zero': {
    title: 'A zero in the triple',
    reason: 'A triple with a 0 has product 0. No special rule is needed: 0 loses to any positive triple and beats any negative one, so the comparison handles it by itself.',
  },
  'case-duplicates': {
    title: 'Duplicate values',
    reason: 'Duplicates are allowed, and each copy sits at its own position. Sorting places equal values side by side, and the chosen ends still point at different positions, so nothing special is needed.',
  },
  'case-positive': {
    title: 'Three positive values',
    reason: 'Larger positive values give a larger product, so the three largest values win.',
  },
  'case-two-negatives': {
    title: 'Two negatives and a positive',
    reason: 'Two negatives multiply to a positive. Pair the two most negative values with the largest value, because their two minus signs cancel.',
  },
  'case-negative-product': {
    title: 'The product must be negative',
    reason: 'This triple has an odd number of negatives, so its product is negative. The best one is the least negative, which the three largest values give.',
  },
}

const DONE = {
  title: 'Keep the largest product',
  reason: 'Every position has been tried with both bounds, so the largest product found is the answer.',
}

// Which case a triple belongs to, checked in order: zero, duplicates, then the sign pattern.
export function caseOf(triple) {
  if (triple.includes(0)) return 'case-zero'
  if (triple[0] === triple[1] || triple[1] === triple[2]) return 'case-duplicates'
  const negatives = triple.filter(v => v < 0).length
  if (negatives === 0) return 'case-positive'
  if (negatives === 2) return 'case-two-negatives'
  return 'case-negative-product'
}

const pairText = triple => triple.join(' × ')

export function replacementTutorial({ run, step }) {
  const text = code.find(line => line.line === step.activeLine)?.text
  if (step.phase === 'start') {
    return { code: text, title: START.title, reason: START.reason, action: step.message, variables: { length: run.input.nums.length, bounds: `[${-LIMIT}, ${LIMIT}]` }, focus: ['nums'], reasonKey: 'start', spoken: { reason: START.reason, impact: step.message } }
  }
  if (step.phase === 'done') {
    return { code: text, title: DONE.title, reason: DONE.reason, action: step.message, variables: { maximum: step.best }, focus: ['nums'], reasonKey: 'done', spoken: { reason: DONE.reason, impact: step.message } }
  }
  // Try frames: the modified array is the input with one position replaced by one bound.
  const modified = run.input.nums.map((v, j) => (j === step.at ? step.value : v))
  const info = bestTripleInfo(modified)
  const key = caseOf(info.triple)
  const entry = CASES[key]
  return {
    code: text,
    title: entry.title,
    reason: entry.reason,
    action: step.message,
    variables: { position: step.at, replaced: step.value, triple: pairText(info.triple), product: step.product },
    focus: ['nums'],
    reasonKey: key,
    spoken: { reason: entry.reason, impact: step.message },
  }
}

// One narration per frame for the guided trace: the case's reason the first time it appears, then only what happened.
export function narrateRun(run) {
  const seen = new Set()
  return run.frames.map(step => {
    const scene = replacementTutorial({ run, step })
    if (seen.has(scene.reasonKey)) return step.message
    seen.add(scene.reasonKey)
    return `${scene.reason} ${step.message}`
  })
}
