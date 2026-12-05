// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  strictEqual: { nums: [2, 2], threshold: 4 },
  single: { nums: [5], threshold: 4 },
  singleLarge: { nums: [1, 9, 1], threshold: 8 },
  plateau: { nums: [4, 4, 4, 4], threshold: 15 },
  smallNeighbour: { nums: [6, 2, 6, 6], threshold: 10 },
  noWindow: { nums: [1, 2, 1], threshold: 10 },
}

// Brute force over every window: the lengths k for which some window has every element above threshold / k.
export function qualifyingLengths({ nums, threshold }) {
  const found = []
  for (let k = 1; k <= nums.length; k++) {
    for (let i = 0; i + k <= nums.length; i++) {
      if (nums.slice(i, i + k).every(x => x * k > threshold)) { found.push(k); break }
    }
  }
  return found
}

const FRAME_PHASES = {
  'build-bounds': ['bounds'],
  'check-spans': ['check'],
  'return-result': ['done'],
}

const TEXT = {
  'input-output': 'The input is an object with nums, an array of 1 to 12 integers from 1 to 20, and a threshold from 1 to 100. The output is the length of a qualifying subarray, or -1 when none qualifies.',
  'expected-answer': 'For the current input, the answer is the length the trace returns, or -1 when the scan finds no qualifying span. The first qualifying element found decides the length.',
  'window-rule': 'A subarray of length k qualifies when every element in it is greater than threshold divided by k. Multiplying both sides by k shows the test: the smallest element times k must be greater than the threshold.',
  'edge-threshold-floor': 'The smallest threshold, 1, is still a strict bound. A product must be at least 2 to pass, so a single value of 1 is never enough on its own.',
  'edge-empty-input': 'An empty nums array is rejected by the input check. The rule needs at least one element, so there is no window to test before the trace starts.',
  'minimum-span': 'Each element can be the smallest value of some subarray. Its span stretches outward until a smaller value blocks it on each side.',
  'product-test': 'For that widest span of length L, the element x qualifies when x times L is greater than the threshold. The widest span gives the best chance, so one test per element is enough.',
  'stack-boundaries': 'A monotonic stack finds the nearest smaller value on each side in one pass. Each index is pushed and popped at most once, so all the bounds cost O(n) in total.',
  'all-windows': 'Trying every start and end, while tracking the running minimum, checks every window directly. It is correct, but it takes O(n²) time.',
  'every-length': 'For each length k, a window of that length is slid across the array and its minimum is tested against threshold divided by k. It is also O(n²), and it repeats work across lengths.',
  'monotonic-stack': 'Computing each element’s span with a stack gives every candidate window in linear time. The product test is then one multiplication per element.',
  'chosen-approach': 'Use the monotonic stack. It gives each element its widest span in O(n) time, and each span is tested with one multiplication.',
}

const EDGE = {
  'edge-strict-equality': 'Equality does not qualify. With nums [2, 2] and threshold 4, a length of 2 gives 2 × 2 = 4, which is not greater than 4, and no shorter window works either.',
  'edge-single-element': 'A single element is a subarray of length 1. With nums [5] and threshold 4, 5 × 1 = 5 is greater than 4, so the answer is 1.',
  'edge-single-large-value': 'One large value can be the whole answer. In [1, 9, 1] with threshold 8, the 9 alone satisfies 9 × 1 > 8, so the answer is 1 and the small neighbours do not matter.',
  'edge-full-plateau': 'Equal values form one plateau that can qualify as a whole. With [4, 4, 4, 4] and threshold 15, the full length 4 gives 4 × 4 = 16, which is above 15.',
  'edge-small-neighbour': 'A smaller neighbour cuts a span short. In [6, 2, 6, 6], the 2 blocks the wide window, so the 6s are only checked inside the span [6, 6], where 6 × 2 = 12 is above 10.',
  'edge-no-window': 'If no window clears its threshold, the answer is -1. With [1, 2, 1] and threshold 10, every window has a product of at most 3, far below 10.',
}

const EXAMPLE_FOR = {
  'edge-strict-equality': 'strictEqual',
  'edge-single-element': 'single',
  'edge-single-large-value': 'singleLarge',
  'edge-full-plateau': 'plateau',
  'edge-small-neighbour': 'smallNeighbour',
  'edge-no-window': 'noWindow',
}

export { TEXT as sceneText, EDGE as edgeText, EXAMPLE_FOR as edgeExampleKey }

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: 'This phase has no frame for the current input, so it is skipped.' }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
