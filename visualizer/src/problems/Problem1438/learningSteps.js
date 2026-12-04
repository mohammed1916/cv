// Pure data and narration for the guided story. No JSX here, so the tests can import it directly.

// Fixed inputs for the requirement scenes. Each one shows a single rule or boundary the solver treats differently.
export const EDGE_CASES = {
  'single-value': { input: { nums: [6], limit: 0 }, answer: 1 },
  'equal-values': { input: { nums: [7, 7, 7, 7], limit: 0 }, answer: 4 },
  'distinct-values': { input: { nums: [1, 3, 6, 10], limit: 0 }, answer: 1 },
  'tie-run': { input: { nums: [5, 5, 9, 9, 9, 5], limit: 0 }, answer: 3 },
  'exact-limit': { input: { nums: [2, 5, 9], limit: 3 }, answer: 2 },
  'whole-array': { input: { nums: [4, 6, 5, 4, 7], limit: 3 }, answer: 5 },
  'spike-shrinks-left': { input: { nums: [3, 4, 12, 5, 6], limit: 2 }, answer: 2 },
  'best-at-start': { input: { nums: [1, 1, 1, 50, 60, 70], limit: 0 }, answer: 3 },
  'best-at-end': { input: { nums: [60, 70, 2, 2, 2, 2], limit: 0 }, answer: 4 },
  'extreme-values': { input: { nums: [0, 99, 0, 99, 0], limit: 98 }, answer: 1 },
  'empty-rejected': { text: '{"nums":[],"limit":3}' },
}

// Narration for every text scene. Each entry is 2 to 4 full sentences.
const TEXT = {
  'input-output': 'The input is an object with nums and limit. The output is the length of the longest contiguous slice whose largest and smallest values differ by no more than limit. Skipped values do not count, because the slice has to be unbroken.',
  'expected-result': 'The answer is one number, the length of that slice. Every slice counted must keep its spread at or below the limit. No longer slice may qualify, so the answer is the largest length found.',
  'window-check': 'A window is valid exactly when its largest value minus its smallest value is at most the limit. Those two extremes decide validity, so there is no need to test every pair inside the window. The plan is to read the current maximum and minimum quickly as the window slides.',
  'monotone-queue': 'The window needs its maximum and minimum at every step, and the left end only moves forward. A value that is smaller than a newer value can never be the maximum while that newer value stays in the window. Dropping such values keeps each queue ordered, with its front holding the extreme.',
  'left-only-moves-forward': 'The right end adds one index at a time, and the left end removes one index at a time. Each index therefore enters the window once and leaves it at most once. The total number of shrink steps is at most n, so the whole scan stays linear.',
  'brute-force': 'Check every contiguous slice and find its largest and smallest value by scanning it. There are about n squared slices, and each scan takes linear time, so the naive version costs O(n^3). It is simple and correct, but it is too slow for long inputs.',
  'sorted-window': 'Keep the window values in an ordered set so its smallest and largest elements are always available. Each add and remove costs O(log n), so the whole scan takes O(n log n). This works, but it needs an ordered structure that is less direct than two queues.',
  'rescan-window': 'Whenever the window becomes invalid, rescan its values to recompute the maximum and minimum. A single rescan costs O(n), and many rescans can happen, so the worst case is O(n^2). It is easy to write, but it repeats work that the queues avoid.',
  'chosen-deques': 'Two monotonic queues give the current maximum and minimum in constant time. Each index enters and leaves each queue at most once, so the total time is O(n) with O(n) extra space. We choose this approach because it is linear and the window stays easy to follow.',
  ...Object.fromEntries(Object.entries({
    'single-value': 'Only one value exists, so the only window is that value. A single value has no spread, so the limit does not change the result.',
    'equal-values': 'Every value is 7, so the spread of any window is 0. That fits even a limit of 0, so the whole array is valid.',
    'distinct-values': 'Each neighbour differs from the next, so any two-element window has a spread of at least 2. With a limit of 0, only one value can stay in the window at a time.',
    'tie-run': 'A limit of 0 means the window may hold only equal values. The longest run of equal values is the three 9s, and the trailing 5 cannot join them.',
    'exact-limit': 'The spread of 2 and 5 is exactly 3, and a spread equal to the limit is allowed. Adding 9 raises the spread to 7, so 9 has to stay outside the window.',
    'whole-array': 'The largest value is 7 and the smallest is 4, so the spread of the entire array is 3. That equals the limit, so the whole array is valid.',
    'spike-shrinks-left': 'The value 12 pushes the spread far above the limit of 2. The left end must move past 3, then 4, before the window fits again, which leaves only 12. The run 5, 6 later also has length 2, so the answer is 2.',
    'best-at-start': 'The run 1, 1, 1 is the longest stretch that fits a limit of 0. The later values 50, 60 and 70 each begin windows that are shorter.',
    'best-at-end': 'The four 2s at the right end form the longest valid stretch. The values 60 and 70 cannot share a window with a 2 when the limit is 0.',
    'extreme-values': 'Every neighbouring pair differs by 99, which is more than the limit of 98. The window can hold only one value at a time, so the answer is 1.',
    'empty-rejected': 'An empty nums list has no slice to measure, so the parser refuses it before the trace starts. The message asks for between 1 and 30 entries. The visual therefore never runs on an empty array.',
  }).map(([id, text]) => [id, text])),
}

// Implementation scenes map to the trace phases that they show.
const IMPLEMENTATION = { 'extend-window': 'extend', 'shrink-window': 'shrink', 'record-length': 'record' }

// The reason is spoken first, then the trace's own message follows it.
function reasonFor(step) {
  if (step.phase === 'extend') return step.snapshot.right === null
    ? 'Nothing has been scanned yet, so both queues begin empty.'
    : 'A new value enters on the right, so only the new end can change the maximum or minimum.'
  if (step.phase === 'shrink') return 'The window is invalid, so its left end must move forward until the spread fits the limit.'
  return step.snapshot.right === null
    ? 'The scan is finished, so the best length seen is the answer.'
    : 'Every index now has a valid window that ends at the right end, so its length is a candidate.'
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE_CASES[id]) {
    const { input, text } = EDGE_CASES[id]
    const answer = EDGE_CASES[id].answer
    const narration = answer === undefined ? TEXT[id] : `${TEXT[id]} The answer is ${answer}.`
    return [{ title: scene.title, narration, input: input ?? null, text: text ?? null }]
  }
  if (IMPLEMENTATION[id]) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === IMPLEMENTATION[id])
      .map(step => ({ title: scene.title, narration: `${reasonFor(step)} ${step.message}`, step }))
  }
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id] }]
  return []
}
