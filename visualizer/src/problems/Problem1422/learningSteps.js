// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example below is authored for teaching; none is taken from a problem statement.

export const edgeExamples = {
  minimum: '01',
  allZeros: '00000',
  allOnes: '111',
  zeroAnswer: '10',
  forbiddenEmptyLeft: '1100',
  alternating: '0101',
  largest: '0'.repeat(250) + '1'.repeat(250),
}

// The mixed string used by the rule scenes and the problem scenes.
export const teachingExample = '0110'

// Every split into a nonempty left part and a nonempty right part, with its score.
export function scoreSplits(s) {
  const rows = []
  for (let cut = 1; cut < s.length; cut++) {
    const zeros = [...s.slice(0, cut)].filter(c => c === '0').length
    const ones = [...s.slice(cut)].filter(c => c === '1').length
    rows.push({ cut, zeros, ones, score: zeros + ones })
  }
  return rows
}

// Trace phases that feed each implementation scene. The solver tags each frame with a phase.
const FRAME_PHASES = {
  'count-ones': ['setup'],
  'move-split': ['move'],
  'score-split': ['score'],
  'return-best': ['result'],
}

// Narration for each text scene. Each has two to four full sentences in original wording.
const TEXT = {
  'input-output': 'The input is a string made only of the characters 0 and 1, with between 2 and 500 characters. The output is one number: the highest score that any valid split reaches.',
  'expected-answer': 'The answer is the largest score over all valid splits, so one high-scoring split fixes it. Once a higher score has been found, the lower ones no longer matter.',
  'split-rule': 'A split cuts the string into a left part and a right part. Its score is the zeros in the left part plus the ones in the right part, so both counts depend on the same cut.',
  'nonempty-rule': 'Both parts must contain at least one character, so the cut can only sit between two neighbouring positions. A string of length n therefore has n minus 1 possible cuts.',
  'edge-minimum-length': 'With exactly two characters there is only one valid split, with one character on each side. For the input 01 that split scores 2, because the zero is on the left and the one is on the right.',
  'edge-all-zeros': 'When every character is 0, the right part never holds a one, so only the zeros on the left count. Moving the cut right can only add to the score, so the last allowed cut wins, and for 00000 that gives 4.',
  'edge-all-ones': 'When every character is 1, the left part never holds a zero, so only the ones on the right count. Moving the cut right only removes ones, so the first allowed cut wins, and for 111 that gives 2.',
  'edge-zero-answer': 'For the input 10 there is only one split: its left part 1 has no zero, and its right part 0 has no one. The best score is therefore 0, a trivial answer that is still a valid result.',
  'edge-forbidden-empty-left': 'An empty left part would score every one in the string, which for 1100 would be 2. That split is not allowed, so the answer is the best of the valid cuts, which is 1.',
  'edge-alternating-bits': 'For 0101 the score rises and falls as the cut moves, so the best value must be remembered rather than taken from the last cut. The highest score is 3, reached when the cut sits after the third character.',
  'edge-largest-input': 'The longest allowed input has 500 characters, here 250 zeros followed by 250 ones. Cutting after the 250th character keeps every zero on the left and every one on the right, so the best score is 500, equal to the length.',
  'moving-cut': 'The reason comes first: moving the cut by one position changes exactly one character, so only one count can change. A zero that crosses into the left part adds one to the left count, and a one that leaves the right part removes one from the right count.',
  'running-counts': 'The reason is that a split score depends only on two totals, so keeping those two totals current is enough. Each move updates them in constant time, so no split needs a fresh count of the whole string.',
  'keep-best': 'The reason to track a best value is that the answer is the maximum over all cuts, not the score of the last cut. Each new score is compared with the best so far, and the larger of the two is kept.',
  'brute-force': 'The most direct method tries every cut and recounts both parts from scratch. It is simple and correct, but each cut rereads the string, so the work grows with the square of the length.',
  'prefix-arrays': 'A second method precomputes two arrays: the zeros in every prefix and the ones in every suffix. Each cut then reads its score in constant time, giving linear time, but the arrays cost O(n) extra memory.',
  'running-sweep': 'The running-count method keeps two integers while the cut sweeps once from left to right. It runs in linear time with constant extra space and needs no arrays, so it is the cheapest of the three.',
  'chosen-strategy': 'The chosen approach is the single sweep with two running counts, because it has the linear time of the prefix arrays without their memory. It is also easier to check than the brute force, which rereads the whole string at every cut.',
}

// Return one beat per frame for implementation scenes; a single narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    return steps.map(step => ({ title: scene.title, narration: step.message, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
