// Scene-to-frame mapping for the guided story. Kept free of JSX and imports so the node test can load it directly.

// Six authored inputs for the edge-case scenes. They are written for this lesson, not taken from any problem statement.
export const edgeExamples = {
  twoValues: [4, 4],
  overlap: [1, 1, 1],
  zeroNegative: [-3, 3, 0, 0, -1],
  distinctSums: [6, 1, -2, 7, 3],
  separatedMatch: [7, 2, 2, 7],
  longRun: [-9, 0, -8, 1, -7, 2, -6, 3, -5, 4],
}

// Each adjacent pair with its start index and sum.
export function adjacentPairs(nums) {
  const pairs = []
  for (let start = 0; start + 1 < nums.length; start++) pairs.push({ start, sum: nums[start] + nums[start + 1] })
  return pairs
}

// The first repeated pair sum, as the earlier and later start indices, or null when every sum is different.
export function firstRepeat(nums) {
  const seen = new Map()
  for (const { start, sum } of adjacentPairs(nums)) {
    if (seen.has(sum)) return { first: seen.get(sum), second: start, sum }
    seen.set(sum, start)
  }
  return null
}

const PHASE_SCENES = {
  'record-sums': ['record'],
  'match-found': ['match'],
  'return-answer': ['done'],
}

// Why each trace phase happens. The frame message adds what this particular step found.
const PHASE_WHY = {
  record: 'Each adjacent pair gets one sum, and the map keeps the first start index for that sum.',
  match: 'A sum that is already in the map belongs to an earlier pair, and that pair starts at a different position.',
  done: 'When the scan ends, the answer is decided by whether a repeat was seen.',
}

const NO_MATCH_NARRATION = 'No two pairs in this input share a sum, so the match step never runs. The scan finishes with every sum different.'

const TEXT = {
  'input-output': 'The input is an object with an nums array of 2 to 12 integers, each from -9 to 9. The output is true when two different length-two subarrays have the same sum, and false otherwise.',
  'expected-answer': 'For the current input, the answer depends only on the sums of adjacent pairs. The implementation stage shows how those sums decide it.',
  'pair-rule': 'A length-two subarray is two neighbouring values, so an array of n values has n minus 1 of them. Two such subarrays are different when they start at different positions, even if they share a value.',
  'edge-two-values': 'Two values form exactly one length-two subarray. With only one pair there is nothing to compare against, so the answer is false.',
  'edge-overlap': 'In this array of three equal ones, the pairs starting at positions 0 and 1 overlap. They are still different subarrays, so their equal sums of 2 make the answer true.',
  'edge-zero-negative': 'Zero and negative values are ordinary numbers in the sums. Here the pairs at positions 0 and 2 both sum to zero, so the answer is true.',
  'edge-distinct-sums': 'Every adjacent sum in this array is different, so no two pairs can match. The scan finishes without a repeat, and the answer is false.',
  'edge-separated-match': 'The first and last pairs of this array do not overlap, and both sum to 9. Two separate subarrays with equal sums make the answer true.',
  'edge-long-run': 'This ten-value array has nine adjacent pairs, and their sums step up by one each time. No sum repeats, so the scan reaches the end and the answer is false.',
  'edge-value-bounds': 'Each value is between -9 and 9, so each pair sum is between -18 and 18. The sums are small integers, which keeps the map of sums easy to follow.',
  'edge-short-input': 'An array with one value has no pair at all. The input check rejects it before any step runs, so there is no answer to compute.',
  'pair-sum': 'Each adjacent pair gets one sum. Writing the sums down turns the question into a question about repeated numbers.',
  'remember-first': 'When a sum appears again, the earlier start index tells you where the first matching pair is. A map from sum to start index keeps exactly that information.',
  'stop-early': 'The first repeat already proves the answer is true, so the scan can stop there. Later pairs cannot change that result.',
  'all-pairs': 'Compare every pair of adjacent pairs with each other. This is simple and correct, but the number of comparisons grows with the square of the array length.',
  'sort-sums': 'Sort the list of pair sums, then check neighbours for equality. This needs about n log n work, and the original positions are lost.',
  'hash-first': 'Scan once and store each sum in a map with its start index. Each lookup is constant time on average, so the whole scan is linear.',
  'chosen-strategy': 'The map approach is the choice here, because it finds a repeat in one pass and still reports the earlier index. Each pair is read once and stored once.',
}

const EDGE_NARRATION = {
  'edge-two-values': 'Here the array is four and four. Its only pair sums to 8, so the answer is false.',
  'edge-overlap': 'Here the array is one, one, one. The two overlapping pairs both sum to 2, so the answer is true.',
  'edge-zero-negative': 'Here the array mixes negative values, zeros and positive values. The pairs at positions 0 and 2 both sum to 0, so the answer is true.',
  'edge-distinct-sums': 'Here the sums are 7, -1, 5 and 10. None repeat, so the answer is false.',
  'edge-separated-match': 'Here the array is seven, two, two, seven. Its first and last pairs both sum to 9, so the answer is true.',
  'edge-long-run': 'Here the nine pair sums run from -9 up to -1. None repeat, so the answer is false.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASE_SCENES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[step.phase]} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: NO_MATCH_NARRATION }]
  }
  return [{ title: scene.title, narration: EDGE_NARRATION[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
