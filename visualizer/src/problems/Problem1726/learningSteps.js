// Narration for the guided story. Pure JS: every beat is built from the trace frames or from the edge examples below.
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs. Each one isolates one requirement from the story.
export const edgeExamples = {
  singleValue: '[7]',
  noMatch: '[2,5,9]',
  oneCollision: '[3,5,15,1]',
  powersOfTwo: '[1,2,4,8,16]',
}

const EDGE_SCENE_KEYS = {
  'edge-single-value': 'singleValue',
  'edge-no-match': 'noMatch',
  'edge-one-collision': 'oneCollision',
  'edge-powers-of-two': 'powersOfTwo',
}

export const edgeSceneIds = Object.keys(EDGE_SCENE_KEYS)

// The full trace for an edge example, so its scene can show its own numbers whatever the current input is.
export function edgeRun(sceneId) {
  return buildTrace(parseInput(edgeExamples[EDGE_SCENE_KEYS[sceneId]]))
}

const IMPLEMENTATION_PHASES = { pair: 'pair', group: 'group', done: 'done' }

function pairBeat(scene, frame) {
  const { pair: [a, b], product: p } = frame
  const seen = frame.snapshot.counts[p]
  const first = seen === 1
    ? 'No earlier pair has this product, so this pair starts a new bucket.'
    : `An earlier pair already has product ${p}, so this pair joins that bucket.`
  return {
    title: scene.title,
    narration: `Multiply ${a} and ${b} to get ${p}. ${first} The bucket for ${p} now holds ${seen} pair${seen === 1 ? '' : 's'}.`,
    step: frame,
  }
}

function groupBeat(scene, frame) {
  const { product: p, c } = frame
  const combos = c * (c - 1) / 2
  const add = 8 * combos
  return {
    title: scene.title,
    narration: `Product ${p} has ${c} pairs in its bucket. Any two of them form a matching pair of pairs, and there are ${combos} such combinations. Each one gives 8 ordered tuples, so ${add} tuples are added to the total of ${frame.snapshot.answer}.`,
    step: frame,
  }
}

function doneBeat(scene, frame) {
  return {
    title: scene.title,
    narration: `Every bucket has been added to the total. The running total is ${frame.result}, and that is the number of ordered tuples.`,
    step: frame,
  }
}

const TEXT = {
  'input-output': 'The input is a JSON array of distinct positive integers. The output is one number: how many ordered tuples (a, b, c, d) of distinct values satisfy a × b = c × d.',
  'expected-count': 'Each tuple is counted separately for every order, so a different order of the same values is a different tuple. The total for the current input is the answer shown at the end of the walkthrough.',
  'distinct-values': 'A tuple needs four different values, one for each slot a, b, c and d. A repeated value is not allowed, even when the products would match. The solver therefore only pairs different positions, with i less than j.',
  'equal-products': 'A tuple (a, b, c, d) counts when a × b equals c × d. The first two entries form one pair and the last two form the other. Only the two products are compared, so the match does not depend on which value is listed first.',
  'eight-orders': 'Two unordered pairs with the same product give one match. Swapping inside the first pair, swapping inside the second pair, and swapping the two pairs gives 2 × 2 × 2 = 8 ordered tuples. Each match therefore adds 8.',
  'unordered-pairs': 'The loops use i less than j, so each unordered pair appears once. If both orders of a pair were counted, every bucket would be inflated and the choose-two count would be wrong.',
  'product-buckets': 'Group the pairs by their product, so each bucket holds every unordered pair with that product. Two pairs can only match when they sit in the same bucket. This turns the search over four values into a count per bucket.',
  'choose-two': 'If a product has c pairs, any two of those c pairs form a matching pair of pairs. The number of such combinations is c × (c − 1) / 2. A bucket with one pair adds nothing.',
  'why-eight': 'Each matched pair of pairs can be written in 8 orders: two swaps inside the pairs and one swap of the pairs. The 8 is a fixed factor, not another search. The answer is 8 times the sum of c × (c − 1) / 2 over all buckets.',
  'four-loops': 'Try all four positions a, b, c and d and test the equality directly. This is the simplest idea, but its work grows as n to the fourth power, so it is slow for larger lists.',
  'pair-map': 'Build every unordered pair once and count the products in a map. This costs O(n^2) time and O(n^2) space, and it needs one pass over the pairs plus one pass over the buckets.',
  'sorted-products': 'Compute every pair product, sort the list, and count runs of equal values. It finds the same buckets, but the sort adds a log factor and the map is easier to read.',
  'chosen-pair-map': 'We choose the pair map. It runs in O(n^2) time and avoids a fourth nested loop. The walkthrough builds the buckets one pair at a time, then adds 8 for each matching pair of pairs.',
}

function edgeNarration(sceneId) {
  const run = edgeRun(sceneId)
  const counts = run.frames.at(-1).snapshot.counts
  const products = Object.keys(counts).map(Number).sort((a, b) => a - b)
  const repeats = products.filter(p => counts[p] > 1)
  switch (sceneId) {
    case 'edge-single-value':
      return `The list ${edgeExamples.singleValue} has one value, so no pair of distinct positions exists. With no pair there is nothing to match, and the answer is ${run.result}.`
    case 'edge-no-match':
      return `The list ${edgeExamples.noMatch} gives ${products.length} pairs with products ${products.join(', ')}. All of them are different, so no bucket holds two pairs. The answer is ${run.result}.`
    case 'edge-one-collision':
      return `The list ${edgeExamples.oneCollision} has two pairs with product 15: 3 × 5 and 15 × 1. That single collision is one matching pair of pairs, worth 8 ordered tuples. The answer is ${run.result}.`
    case 'edge-powers-of-two':
      return `The list ${edgeExamples.powersOfTwo} has repeated products ${repeats.join(', ')}, and each comes from exactly two pairs. Each of these ${repeats.length} buckets adds one matching pair of pairs, so it contributes 8. The answer is ${run.result}.`
    default:
      return ''
  }
}

// One or more beats per scene. Every scene yields at least one beat when a run is given.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id

  if (IMPLEMENTATION_PHASES[id]) {
    const frames = run.frames.filter(frame => frame.phase === IMPLEMENTATION_PHASES[id])
    if (!frames.length) {
      const note = id === 'group'
        ? 'No product repeats in this input, so no bucket holds two pairs and this step adds nothing.'
        : 'This step has no frames for the current input.'
      return [{ title: scene.title, narration: `${note} The walkthrough moves on to the next step.` }]
    }
    if (id === 'pair') return frames.map(frame => pairBeat(scene, frame))
    if (id === 'group') return frames.map(frame => groupBeat(scene, frame))
    return frames.map(frame => doneBeat(scene, frame))
  }

  if (EDGE_SCENE_KEYS[id]) return [{ title: scene.title, narration: edgeNarration(id) }]
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id] }]
  return [{ title: scene.title, narration: 'This step shows one part of the counting method.' }]
}
