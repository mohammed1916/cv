// Requirement scenes: each one is a separate edge case with its own fixed example.
// The answers are written by hand and checked against the solver in learningSteps.test.mjs.
export const EDGE_CASES = [
  {
    id: 'single-element', title: 'One value', input: { arr: [7], k: 1 }, answer: [7],
    say: 'A single value is its own median, so its distance from the median is zero. The solver still returns exactly one value, and this array has only one to offer. It shows that k can equal the length even when the array is tiny.',
  },
  {
    id: 'two-elements', title: 'Two values', input: { arr: [-3, 10], k: 1 }, answer: [10],
    say: 'With two values, the lower median is the first one in sorted order, which is -3. The distance from -3 to 10 is 13, while -3 itself has distance zero. The larger distance wins, so 10 is the strongest value.',
  },
  {
    id: 'repeated-values', title: 'Repeated values', input: { arr: [4, 4, 4, 4, 4], k: 3 }, answer: [4, 4, 4],
    say: 'Every value is the same, so every distance is zero and the median is 4. The tie-break on value changes nothing, and the solver returns k copies of 4. Repeated values stay as separate entries, so the count of answers still matches k.',
  },
  {
    id: 'equal-distance-tie', title: 'Equal distances', input: { arr: [5, 3, 7, 6], k: 2 }, answer: [7, 3],
    say: 'The values 3 and 7 are both two steps from the median 5. Equal distances are broken by the larger value, so 7 comes before 3. The value 6 is only one step away, so it ranks below both.',
  },
  {
    id: 'lower-median-even', title: 'Lower median on even length', input: { arr: [2, 9, 4, 12], k: 2 }, answer: [12, 9],
    say: 'Four values have two middle positions, and the solver takes the lower one. Here the lower middle is 4, so 9 does not become the anchor. The strongest two are 12 at distance 8 and 9 at distance 5.',
  },
  {
    id: 'negative-and-zero', title: 'Zero median and negatives', input: { arr: [-5, 0, 0, 3, -2], k: 3 }, answer: [-5, 3, -2],
    say: 'Here the median is zero, and negative values are measured by absolute distance just like positive ones. The two zeros sit at distance zero, so they are the weakest entries. The answer is -5 at distance 5, then 3 at distance 3, then -2 at distance 2.',
  },
  {
    id: 'value-limits', title: 'Value limits', input: { arr: [-1000, 1000, 0], k: 2 }, answer: [1000, -1000],
    say: 'The two extremes sit at the largest possible distance from a median of 0. Both have distance 1000, so the tie goes to the larger value, which puts 1000 first. The second slot goes to -1000, the other extreme.',
  },
  {
    id: 'whole-array', title: 'k equals the length', input: { arr: [4, 8, 1], k: 3 }, answer: [8, 1, 4],
    say: 'When k equals the length, every value is returned, so the answer is the whole array reordered by strength. The input order is not kept: 8 comes first because it is farthest from the median 4. The result is a ranking, not a copy of the input.',
  },
  {
    id: 'duplicate-median', title: 'Copies of the median', input: { arr: [6, 2, 6, 9, 6, 1], k: 4 }, answer: [1, 2, 9, 6],
    say: 'Several copies of the median sit at distance zero, so they are the weakest values. The median is still the third of six sorted values, so the copies do not shift the anchor. The top four are 1, 2, 9, and then one copy of 6.',
  },
]

const TEXT_SCENES = {
  'input-output': {
    title: 'Input and output',
    narration: 'The input is an object with an integer array arr and an integer k. The output is the k strongest values, listed in strength order. The strength is judged against a median that the solver computes from the sorted array.',
  },
  'strength-meaning': {
    title: 'What strength means',
    narration: 'The strength of a value is how far it sits from the median, measured as an absolute distance. A value far below the middle and a value far above it can both be strong. Equal distances are settled by preferring the larger value.',
  },
  'median-anchor': {
    title: 'A fixed reference',
    narration: 'The reason to start with the median is that it is one fixed reference point for the whole array. Distances only compare fairly when every value is measured from the same centre. The solver uses the lower middle position, so the reference is always a value that appears in the array.',
  },
  'distance-strength': {
    title: 'Distance as strength',
    narration: 'The reason to use absolute distance is that the problem treats both sides of the centre the same way. Subtracting the median and taking the absolute value turns each value into one number. Larger numbers then mean stronger values, whichever side they sit on.',
  },
  'tie-break': {
    title: 'Breaking ties',
    narration: 'The reason for a tie-break is that two values can be equally far from the median while the answer still has to be unique. Preferring the larger value is a fixed rule, so every run picks the same entries. That is why the ranking uses distance first and value second.',
  },
  'brute-force-count': {
    title: 'Count the stronger values',
    narration: 'Brute force asks, for each value, how many values are strictly stronger than it, and keeps it when that count is below k. Each value is compared with every other value, so the cost is about n squared comparisons. It is the simplest version to check, but it slows down quickly as the array grows.',
  },
  'heap-of-k': {
    title: 'Keep a heap of k',
    narration: 'A heap of size k keeps the strongest values seen so far while the array is scanned once. Each value costs about log k work, so the total is about n log k. It helps when k is small, but the code is more involved and it still needs the median first.',
  },
  'quickselect': {
    title: 'Partition with quickselect',
    narration: 'Quickselect partitions the values around a pivot to find the k-th strongest without sorting everything. On average it does about n work, which looks faster on paper. The partition and tie rules are harder to get right, and the worst case is quadratic.',
  },
  'sort-by-strength': {
    title: 'Sort by strength',
    narration: 'The solver sorts by a two-part key: distance in descending order, then value in descending order. It then takes the first k entries. Sorting costs about n log n, which is quick for up to 1000 values and easy to check by reading the code.',
  },
}

// Each implementation scene draws its beats from the trace frames of one phase.
const IMPLEMENTATION_SCENES = {
  'read-input': { phase: 'start', title: 'Read the input', reason: 'The solver starts by reading the array and k, because every later step depends on them.' },
  'sort-values': { phase: 'sort', title: 'Sort a copy', reason: 'A sorted copy gives the middle position directly, and the original array is left in place.' },
  'find-median': { phase: 'median', title: 'Find the lower median', reason: 'The lower median sits at index (n - 1) // 2 of the sorted copy.' },
  'rank-strength': { phase: 'rank', title: 'Rank by strength', reason: 'Each value gets a distance from the median, and the ranking sorts by distance and then by value.' },
  'take-strongest': { phase: 'take', title: 'Take the strongest', reason: 'Taking the first k entries of the ranking gives the strongest values in order.' },
  'return-answer': { phase: 'done', title: 'Return the answer', reason: 'The solver returns exactly the k values collected from the ranking.' },
}

export function sceneIds() {
  return [...EDGE_CASES.map(c => c.id), ...Object.keys(TEXT_SCENES), ...Object.keys(IMPLEMENTATION_SCENES)]
}

export function getLearningSteps({ scene, run }) {
  const edge = EDGE_CASES.find(c => c.id === scene.id)
  if (edge) {
    return [{ title: edge.title, narration: `${edge.say} Answer: [${edge.answer.join(', ')}].` }]
  }
  if (TEXT_SCENES[scene.id]) {
    return [{ title: TEXT_SCENES[scene.id].title, narration: TEXT_SCENES[scene.id].narration }]
  }
  const impl = IMPLEMENTATION_SCENES[scene.id]
  if (impl) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === impl.phase)
      .map(step => ({ title: impl.title, narration: `${impl.reason} ${step.message}`, step }))
  }
  return []
}
