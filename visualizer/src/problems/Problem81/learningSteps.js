// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  'edge-single-value': { nums: [7], target: 7 },
  'edge-not-rotated': { nums: [1, 2, 2, 4, 6], target: 4 },
  'edge-all-equal-miss': { nums: [3, 3, 3, 3], target: 5 },
  'edge-duplicates-hide': { nums: [2, 2, 2, 0, 2, 2], target: 0 },
  'edge-target-at-pivot': { nums: [5, 6, 1, 2, 3], target: 1 },
  'edge-absent-in-gap': { nums: [5, 6, 0, 1, 3, 4], target: 2 },
  'edge-negatives': { nums: [-1, 0, 3, -5, -3], target: -5 },
  'edge-out-of-range': { nums: [4, 5, 1, 2], target: 9 },
}

// Expected answers for the examples above, checked by the node tests against a plain membership oracle.
export const edgeAnswers = {
  'edge-single-value': true,
  'edge-not-rotated': true,
  'edge-all-equal-miss': false,
  'edge-duplicates-hide': true,
  'edge-target-at-pivot': true,
  'edge-absent-in-gap': false,
  'edge-negatives': true,
  'edge-out-of-range': false,
}

// The example the rule scene draws: a rotated array with repeats where the target is present.
export const ruleExample = { nums: [4, 4, 6, 1, 2, 4], target: 2 }

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASES_BY_SCENE = {
  'impl-start': ['init'],
  'impl-window': ['check_loop'],
  'impl-mid': ['calc_mid'],
  'impl-found': ['found'],
  'impl-duplicates': ['handle_duplicates'],
  'impl-sorted': ['left_sorted', 'right_sorted'],
  'impl-move': ['move_lo', 'move_hi'],
  'impl-not-found': ['not_found'],
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'The window starts as the whole array.',
  'impl-window': 'The loop runs while lo is at most hi, so at least one value is unchecked.',
  'impl-mid': 'The midpoint value is compared with the target.',
  'impl-found': 'The midpoint holds the target, so the search returns true.',
  'impl-duplicates': 'Both ends equal the midpoint, so neither half can be trusted as sorted.',
  'impl-sorted': 'Comparing nums[lo] with nums[mid] shows which half is in order.',
  'impl-move': 'The sorted half either holds the target range or it does not, and the window moves accordingly.',
  'impl-not-found': 'The window is empty, so the search returns false.',
}

const MISSING_TEXT = {
  'impl-found': 'The target is never at a midpoint for the current input, so this step does not run. The search ends at the empty-window step instead.',
  'impl-duplicates': 'The current input never has equal values at lo, mid and hi together, so no duplicate shrink happens. The sorted half is always visible.',
  'impl-not-found': 'The current input finds the target, so the window never becomes empty. The search returns true earlier.',
  'impl-move': 'The current input finds the target at the first midpoint, so the window never moves. The search stops right away.',
  'impl-sorted': 'The current input finds the target at the first midpoint, so no half needs to be tested. The search stops right away.',
}

const TEXT = {
  'chosen-strategy': 'Use binary search with a sorted-half test, plus an end shrink when the ends equal the midpoint. On most inputs each step halves the window. In the worst case of many repeats it still finishes after at most n steps, with constant extra memory.',
  'input-output': 'The input is an object with nums and target. nums was sorted in non-decreasing order, then rotated at one unknown point, and it may repeat values. The output is true when target appears in nums and false otherwise.',
  'expected-answer': 'Only presence matters, not the position or the number of copies. The search may therefore throw away any part of the array that cannot hold the target.',
  'rule-presence': 'Return true exactly when some position holds the target. Repeated values are allowed and change nothing about that rule. The rotation also does not change which values are present.',
  'edge-single-value': 'With one value, the first midpoint is that value. The answer is true only if it equals the target.',
  'edge-not-rotated': 'An array rotated by zero is simply sorted. The left half is always in order, so the search behaves like ordinary binary search.',
  'edge-all-equal-miss': 'When every value is the same and differs from the target, both ends always match the midpoint. The window shrinks by one from each end until it is empty, and the answer is false.',
  'edge-duplicates-hide': 'Here the ends and the midpoint are equal even though a smaller value hides inside. Shrinking the ends one step at a time is what eventually exposes it.',
  'edge-target-at-pivot': 'The target sits right after the drop, at the smallest value. The sorted-half test still steers the window toward it.',
  'edge-absent-in-gap': 'The target lies between two present values but is not itself present. Every half is ruled out in turn, so the window empties and the answer is false.',
  'edge-negatives': 'Negative values need no special care. The comparisons work the same way, and the target after the drop is still found.',
  'edge-out-of-range': 'A target larger than every value falls outside every sorted half. Each step discards a half until nothing is left.',
  'one-half-sorted': 'Split the window at the midpoint. Because there is at most one drop, at least one of the two halves has no drop and is in order. A sorted half is easy to test with its two end values.',
  'target-range-test': 'If the target lies between the end values of the sorted half, it can only be there. Otherwise that whole half can be discarded. Either way about half of the window goes away.',
  'equal-ends-shrink': 'When nums[lo], nums[mid] and nums[hi] are all equal, the drop could be on either side. Removing one value from each end is safe, because those ends are not the target. This is why repeats can make the search slower.',
  'linear-scan': 'One approach reads every value and checks it against the target. It is always correct and needs no reasoning about the rotation. It always reads up to n values, even when most could be skipped.',
  'find-pivot-first': 'Another approach first finds the drop, then runs ordinary binary search on the correct side. With repeated values the drop can be hard to locate, so finding it may cost a full scan. The two phases also add code.',
  'sorted-half-search': 'The third approach searches directly, using whichever half is sorted at each step. It only falls back to one-step shrinks when the ends hide the order. This is the method the visualizer runs.',
}

// One beat per matching trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES_BY_SCENE[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
    return [{ title: scene.title, narration: MISSING_TEXT[scene.id] ?? 'This step does not run for the current input. The next scene continues the same trace.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// The run for an authored example.
export function exampleRun(example) {
  return buildTrace({ nums: [...example.nums], target: example.target })
}
