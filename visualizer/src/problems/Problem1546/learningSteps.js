import { buildTrace } from './algorithm.js'

// Authored example inputs for the edge scenes. None of them is taken from a LeetCode statement.
export const edgeExamples = {
  'edge-single-element': { nums: [3], target: 3 },
  'edge-zero-values': { nums: [0, 0, 0, 0], target: 0 },
  'edge-no-target': { nums: [2, 2, 2], target: 5 },
  'edge-whole-array': { nums: [1, 2, -1, 3], target: 5 },
  'edge-negative-values': { nums: [-2, 3, -1, -1, 2], target: 0 },
  'edge-prefix-zero-start': { nums: [2, -2, 2, -2], target: 0 },
}

export const IMPLEMENTATION_IDS = ['start', 'extend', 'match', 'cut', 'remember', 'done']

const EDGE_TEXT = {
  'edge-single-element': 'A one-element array has only one possible subarray, the element itself. It counts only when that value equals the target.',
  'edge-zero-values': 'Zeros leave the prefix sum unchanged, so every zero is a subarray on its own when the target is zero. A run of zeros therefore gives one subarray per zero.',
  'edge-no-target': 'When no contiguous run adds up to the target, no subarray can be taken and the count stays at zero. The set never holds the value prefix minus target.',
  'edge-whole-array': 'The whole array can be the only match when its total equals the target. The starting prefix 0 is remembered from the beginning, so the final prefix minus target can still find it.',
  'edge-negative-values': 'Negative numbers make the prefix sum fall, so an earlier prefix can be the one that matches later. Dropping an older prefix just because it looks old would miss these subarrays.',
  'edge-prefix-zero-start': 'The starting prefix 0 is remembered before any number is read, so a subarray beginning at index 0 can match. After a cut the set holds only the cut prefix, which becomes the new starting point.',
}

const TEXT = {
  'problem-input': 'The input is a list of integers and one target integer. The visualization accepts up to 30 numbers from -9 to 9 and a target from -20 to 20, so every prefix sum stays small enough to display.',
  'problem-answer': 'The answer is the largest count of subarrays whose sums equal the target, with no two chosen subarrays sharing an index. A subarray is a contiguous run of the list, so one element on its own can count.',
  'requirement-disjoint': 'Chosen subarrays may not share any index. Once one is taken, every index up to its end is off limits for the next choice. The solver enforces this by clearing the remembered prefixes after each cut.',
  'requirement-count': 'The answer is only a number: how many disjoint subarrays sum to the target. The subarrays themselves are never returned, so the trace needs only a counter. Each cut adds one to that counter.',
  'intuition-prefix': 'Let P be the running prefix sum. The subarray after index i up to index j sums to the target exactly when P at j minus P at i equals the target. So each end j needs an earlier prefix equal to P minus target.',
  'intuition-set-lookup': 'A set answers whether a prefix has been seen in constant average time. Checking each end against the set replaces re-adding every possible subarray.',
  'intuition-earliest-end': 'Among disjoint choices, taking the subarray that ends earliest leaves the most room for later ones. That exchange argument is why the greedy scan is safe.',
  'alt-enumerate': 'List every subarray whose sum equals the target, then sort them by end index. Scan in that order and take each one that starts after the last taken end. This is correct, but listing every subarray takes O(n^2) time.',
  'alt-dp': 'Let best at j be the most disjoint subarrays inside the first j numbers. At each end, compare keeping best at j minus one with one more subarray that starts after a matching start. This is correct, and it also needs O(n^2) time for all starts.',
  'alt-no-reset': 'Remember every prefix and never forget any, counting each new match. This counts overlapping subarrays too, so it answers a different question. Clearing the set after each cut is what enforces disjointness.',
  'selection-greedy-prefix': 'The chosen approach scans once, keeps a set of prefixes, and cuts at the first match. That runs in O(n) time, and clearing the set after each cut keeps the subarrays disjoint. The enumeration method serves as the check on small inputs.',
}

const LEAD = {
  start: 'Set the prefix to zero and put zero in the set before reading any number.',
  extend: 'Add the current number to the running prefix sum.',
  match: 'Compute prefix minus target and check whether the set already holds that value.',
  cut: 'A match closes a subarray, so count it and clear the set down to the current prefix.',
  remember: 'No match means this prefix may start a later subarray, so add it to the set.',
  done: 'Return the count after every number has been processed.',
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (IMPLEMENTATION_IDS.includes(id)) {
    if (!run?.frames) return []
    const steps = run.frames.filter(frame => frame.phase === id)
    if (!steps.length) return [{ title: scene.title, narration: LEAD[id], step: null }]
    return steps.map(step => ({ title: scene.title, narration: `${LEAD[id]} ${step.message}`, step }))
  }
  if (EDGE_TEXT[id]) {
    const result = buildTrace(edgeExamples[id]).result
    return [{ title: scene.title, narration: `${EDGE_TEXT[id]} For this example the answer is ${result}.` }]
  }
  return [{ title: scene.title, narration: TEXT[id] ?? scene.title }]
}
