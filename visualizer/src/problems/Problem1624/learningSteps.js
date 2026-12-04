// Pure data and narration for the guided story. No JSX here: the scene component lives in LearningScenes.jsx.

// Authored edge inputs, one per edge scene. None is taken from a problem statement.
export const EDGE_EXAMPLES = {
  noRepeat: { s: 'quartz' },
  adjacentEndpoints: { s: 'hello' },
  wholeInterior: { s: 'kayak' },
}

// Maps each implementation scene to the trace phase whose frames it shows.
const IMPLEMENTATION_PHASE = {
  'impl-start': 'start',
  'impl-first': 'first',
  'impl-gap': 'gap',
  'impl-done': 'done',
}

const TEXT = {
  question: [
    'The input is one lowercase string s. You need the longest run of letters that sits strictly between two equal letters.',
    'If no letter repeats, the answer is -1.',
  ],
  'answer-shape': [
    'The answer is a count of letters, not a difference of indexes.',
    'Two equal letters at positions 2 and 5 have two letters between them (positions 3 and 4), so their gap is 2 and not 3.',
  ],
  'input-domain': [
    'The string has between 1 and 50 characters, and every character is a lowercase English letter.',
    'The visualizer rejects anything else before the trace starts, so every frame works on valid letters.',
  ],
  'letters-between': [
    'For two copies at positions i and j, the letters strictly between them number j - i - 1.',
    'The subtraction of one removes the later copy itself from the count.',
  ],
  'endpoints-excluded': [
    'The two equal letters that bound a gap are not counted.',
    'Only what lies between them contributes, which is why an adjacent pair scores 0 and not 1.',
  ],
  'no-repeat-edge': [
    'When every letter appears once, no pair of equal letters exists, so there is no gap to measure.',
    'The answer is -1, and the trace only stores first sightings before it finishes.',
  ],
  'adjacent-endpoints-edge': [
    'In hello the two l letters sit next to each other, so the letters between them are none.',
    'The gap is 0, which is a real answer and not the same as -1 for no repeat.',
  ],
  'whole-interior-edge': [
    'In kayak the two k letters bound the whole word, so every letter in the middle lies between them.',
    'The gap is 3 because a, y and a sit inside the k endpoints.',
  ],
  'earliest-copy': [
    'For a repeated letter, the widest gap always starts at its earliest position.',
    'Each later copy is compared against that first position, so only one index per letter needs to be stored.',
  ],
  'best-across-letters': [
    'Each letter can produce several gaps, and the answer keeps the largest one seen across all letters.',
    'In dcbaxdcb three letters each give a gap of 4, and the best stays 4.',
  ],
  'remember-first': [
    'Scan from left to right and store the index of each letter the first time it appears.',
    'Later copies do not replace the stored index, because the first copy is the one that gives the widest gap.',
  ],
  'measure-at-repeat': [
    'When a letter shows up again, subtract its stored first index from the current index and subtract one more.',
    'That number is the length of the substring strictly between the two equal letters.',
  ],
  'why-earliest-is-widest': [
    'Moving the left endpoint to a later copy can only shrink the interior.',
    'So the earliest copy paired with the current position is always at least as wide as any other pairing with that position.',
  ],
  'all-pairs': [
    'Compare every pair of positions i < j and, when the letters match, measure j - i - 1.',
    'This is correct and simple, but it checks about n squared over two pairs, which is slow for long strings.',
  ],
  'first-last-per-letter': [
    'Collect the positions of each letter, then measure from its first position to its last position.',
    'The widest gap for a letter always uses those two endpoints, so this is correct with one pass to group and one pass to measure.',
  ],
  'neighbour-copies-only': [
    'This variant measures only between consecutive copies of a letter.',
    'It misses the widest gap for a letter that repeats three or more times, so it is not enough.',
  ],
  'chosen-first-map': [
    'Use one left-to-right scan with a map from letter to first index.',
    'Each position is read once, each repeat gives a gap in constant time, and the map holds at most 26 letters.',
  ],
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty map and best set to -1, meaning no repeat has been found yet.',
  'impl-first': 'A letter seen for the first time gets stored with its index. The stored index is never replaced.',
  'impl-gap': 'A repeated letter measures the letters between its first copy and this position, then keeps the larger best.',
  'impl-done': 'After the scan, best is the answer. It stays -1 when no letter repeated.',
}

const IMPLEMENTATION_NO_FRAME = 'This phase does not happen for this input, so there is nothing to show here.'

function beat(scene, narration, extra = {}) {
  return { title: scene.title, narration, ...extra }
}

// Returns the narration beats for one scene. Implementation beats carry the trace frame they show.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  if (!id) return []
  if (IMPLEMENTATION_PHASE[id]) {
    const phase = IMPLEMENTATION_PHASE[id]
    const frames = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (!frames.length) return [beat(scene, IMPLEMENTATION_NO_FRAME)]
    return frames.map(frame => beat(scene, `${IMPLEMENTATION_TEXT[id]} ${frame.message}`, { step: frame }))
  }
  const lines = TEXT[id]
  if (!lines) return []
  return [beat(scene, lines.join(' '))]
}
