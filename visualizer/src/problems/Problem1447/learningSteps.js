// Narration and fixed edge examples for the guided story. Pure JavaScript, no JSX.
import { buildTrace } from './algorithm.js'

export const gcd = (a, b) => {
  while (b) [a, b] = [b, a % b]
  return a
}

// Requirement edge scenes. Each one runs on its own fixed input, so its answer never depends on the example the learner picked.
// `focus` names one denominator whose numerators the scene lists; `count` and `answer` are the results the narration states.
export const EDGE_SCENES = [
  {
    id: 'edge-input-limits', title: 'Input limits', n: 1, focus: null, count: 0,
    narration: 'The solver accepts whole numbers from 1 to 100 and rejects anything else. Zero and 101 both produce an error instead of a list. The smallest valid input, n = 1, is the first case the rest of this stage examines.',
  },
  {
    id: 'edge-empty-answer', title: 'Smallest input', n: 1, focus: null, count: 0, answer: [],
    narration: 'With n = 1 no denominator above one exists, so the outer loop never runs. A proper fraction needs a numerator below its denominator, and that is impossible here. The correct answer is an empty list.',
  },
  {
    id: 'edge-single-fraction', title: 'One fraction', n: 2, focus: 2, count: 1, answer: ['1/2'],
    narration: 'With n = 2 the only denominator is 2, and its only numerator below 2 is 1. The gcd of 1 and 2 is 1, so 1/2 is kept. The answer is a one-element list, the smallest non-empty answer the loop can produce.',
  },
  {
    id: 'edge-proper-only', title: 'Only proper fractions', n: 3, focus: 3, count: 3, answer: ['1/2', '1/3', '2/3'],
    narration: 'With n = 3 the numerators for denominator 3 are 1 and 2 only. The pair 3/3 is never generated because the numerator loop stops before the denominator. Values equal to or above one are excluded by the loop bounds, not by a separate test.',
  },
  {
    id: 'edge-prime-denominator', title: 'Prime denominator', n: 5, focus: 5, count: 9, answer: ['1/2', '1/3', '2/3', '1/4', '3/4', '1/5', '2/5', '3/5', '4/5'],
    narration: 'With n = 5 the denominator 5 is prime, so no numerator from 1 to 4 shares a factor with it. All four fractions 1/5 through 4/5 are kept. A prime denominator never causes a skip, so every candidate for it survives.',
  },
  {
    id: 'edge-composite-denominator', title: 'Composite denominator', n: 6, focus: 6, count: 11,
    narration: 'With n = 6 the denominator 6 has factors 2 and 3, so numerators 2, 3 and 4 share a factor with it and are skipped. Only 1/6 and 5/6 survive for this denominator. The gcd check catches a shared factor of any size, not only the smallest prime.',
  },
  {
    id: 'edge-repeated-value', title: 'Repeated value', n: 4, focus: 4, count: 5, answer: ['1/2', '1/3', '2/3', '1/4', '3/4'],
    narration: 'With n = 4 the fraction 2/4 has the same value as 1/2, which was already listed under denominator 2. The gcd of 2 and 4 is 2, so 2/4 is skipped. Each value therefore appears once, in lowest terms.',
  },
  {
    id: 'edge-upper-limit', title: 'Largest input', n: 100, focus: null, count: 3043,
    narration: 'With n = 100 the solver still finishes, and it lists 3043 fractions. Each denominator from 2 to 100 contributes one fraction for every numerator that shares no factor with it. The trace is long, so the visual shows only the count and the recent kept fractions.',
  },
]

// Text scenes: one beat each, narration written for this visual.
const TEXT = {
  'problem-question': 'The task asks for every fraction strictly between zero and one whose denominator is at most n. Each fraction must be in lowest terms, so 2/4 does not appear separately from 1/2. The answer is a list of fraction strings in denominator order.',
  'problem-output': 'The only input is the whole number n. The output is the list of reduced fractions, each written as a numerator, a slash, and a denominator. Each fraction appears once, so the length of the list is the number of fractions.',
  'int-reduced-test': 'A fraction a/b is in lowest terms exactly when a and b share no factor above one. The gcd is the largest common factor, so a gcd of one means no shared factor exists. The check therefore reduces the question to one gcd for each candidate.',
  'int-one-form': 'Every positive rational number has exactly one lowest-terms form. If a candidate is not reduced, its reduced form has a smaller denominator and is generated when that smaller denominator is processed. Keeping only reduced candidates therefore lists each value exactly once.',
  'int-proper-pairs': 'Every fraction strictly between zero and one has a numerator smaller than its denominator, and both are positive integers. Enumerating pairs with the numerator below the denominator covers every candidate. Nothing outside those pairs can be an answer.',
  'alt-trial-division': 'Test each pair by trying every divisor from 2 up to the smaller number, and keep the pair when no divisor divides both. This is the simplest code and needs no helper function. The total cost is about n cubed steps, because each pair may need a scan proportional to n.',
  'alt-prime-marking': 'For each denominator, find its distinct prime factors and cross out every numerator divisible by one of them. This avoids repeated gcd calls, and marking one prime p touches about n divided by p numerators. It is faster in practice, but it needs a prime list and more bookkeeping than the gcd check.',
  'alt-euclid': 'For each pair, compute the gcd with the Euclidean algorithm and keep the pair when the gcd is one. Euclid takes about log n steps per pair, so the whole run costs roughly n squared times log n. The code is short and states the rule directly, and it stays close to the output size.',
  'select-euclid': 'The Euclid gcd approach is the one implemented. It is the simplest correct method, and its logarithmic factor is small for n up to 100. Prime marking would scale better for much larger n, but it adds code this visual does not need.',
}

// Implementation scenes: one scene per trace operation kind, drawn from the frames with that phase.
const IMPLEMENTATION = {
  'impl-start': 'start',
  'impl-denominator': 'denominator',
  'impl-numerator': 'numerator',
  'impl-check': 'check',
  'impl-keep': 'keep',
  'impl-skip': 'skip',
  'impl-done': 'done',
}

const OPERATION_NOTE = {
  start: 'The list begins empty before any loop runs.',
  denominator: 'The outer loop chooses the next denominator.',
  numerator: 'The inner loop tries the next numerator below that denominator.',
  check: 'The gcd of the pair decides whether the fraction is reduced.',
  keep: 'A gcd of one means the fraction joins the result.',
  skip: 'A larger gcd means the value is already listed, so the fraction is skipped.',
  done: 'The loops have finished and the list is returned.',
}

export const IMPLEMENTATION_PHASE = IMPLEMENTATION

export function getLearningSteps({ scene, run }) {
  const edge = EDGE_SCENES.find(item => item.id === scene.id)
  if (edge) return [{ title: scene.title, narration: edge.narration }]
  if (IMPLEMENTATION[scene.id]) {
    if (!run) return []
    const phase = IMPLEMENTATION[scene.id]
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${step.message} ${OPERATION_NOTE[phase]}`, step }))
  }
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id] }]
  return []
}

// The fixed run a requirement edge scene describes.
export function edgeRun(sceneId) {
  const edge = EDGE_SCENES.find(item => item.id === sceneId)
  return edge ? buildTrace(edge.n) : null
}

export const ALTERNATIVES = [
  { id: 'alt-trial-division', name: 'Trial division per pair', time: 'about n cubed', note: 'Simplest code, slowest of the three.' },
  { id: 'alt-prime-marking', name: 'Prime marking', time: 'about n squared times log log n', note: 'Fast, but needs a prime list.' },
  { id: 'alt-euclid', name: 'Euclid gcd per pair', time: 'about n squared times log n', note: 'Short and direct. Chosen.' },
]
