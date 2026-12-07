// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  singleHit: { nums: [5], target: 5 },
  singleMiss: { nums: [5], target: 2 },
  notRotated: { nums: [1, 3, 6, 8, 11], target: 8 },
  rotatedByOne: { nums: [12, 2, 4, 7, 9], target: 12 },
  targetAtDrop: { nums: [8, 10, 13, 1, 3, 5], target: 1 },
  absentInGap: { nums: [6, 9, 11, 2, 4], target: 3 },
  twoValues: { nums: [9, 4], target: 4 },
}

// Expected indices for the examples above, checked by the node tests against a linear-search oracle.
export const edgeAnswers = {
  singleHit: 0,
  singleMiss: -1,
  notRotated: 3,
  rotatedByOne: 0,
  targetAtDrop: 3,
  absentInGap: -1,
  twoValues: 1,
}

// The input the rule scene draws: a rotated array whose target sits after the drop.
export const RULE_EXAMPLE = { nums: [7, 9, 1, 3, 5], target: 3 }

// Which authored example each edge scene draws.
export const EDGE_FOR_SCENE = {
  'edge-single-hit': 'singleHit',
  'edge-single-miss': 'singleMiss',
  'edge-not-rotated': 'notRotated',
  'edge-rotated-by-one': 'rotatedByOne',
  'edge-target-at-drop': 'targetAtDrop',
  'edge-absent-in-gap': 'absentInGap',
  'edge-two-values': 'twoValues',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASES_BY_SCENE = {
  'set-window': ['init'],
  'check-window': ['check_loop'],
  'pick-middle': ['calc_mid'],
  'test-match': ['found'],
  'left-sorted': ['check_left_range'],
  'right-sorted': ['check_right_range'],
  'keep-left': ['move_hi'],
  'keep-right': ['move_lo'],
  'report-missing': ['not_found'],
}

const TEXT = {
  'input-output': 'The input is an object with nums and target. nums holds distinct values that were sorted in ascending order and then rotated at one unknown point. The output is the index of target in nums, or -1 when target is not there.',
  'expected-answer': 'For the current input, the expected index is shown below. An index of -1 means the target does not appear anywhere in the array.',
  'rule-index-or-missing': 'Return the position where nums holds the target. The values are distinct, so there is at most one such position. If no position holds the target, return -1.',
  'edge-single-hit': 'With one value, the first middle is that value. It equals the target, so the answer is index 0.',
  'edge-single-miss': 'With one value that differs from the target, the first middle fails. The window then closes, and the answer is -1.',
  'edge-not-rotated': 'An array rotated by zero places is simply sorted. The left half is always sorted, so the search behaves like ordinary binary search.',
  'edge-rotated-by-one': 'Rotating by one place moves the largest value to the front. The target here is that front value. The search still steers toward it with the sorted-half test.',
  'edge-target-at-drop': 'The target is the smallest value, sitting right after the drop. The range tests keep discarding the half that cannot hold it until the middle lands on it.',
  'edge-absent-in-gap': 'The target lies between two values in the array but is not itself present. Each sorted half is ruled out in turn. The window closes and the answer is -1.',
  'edge-two-values': 'With two values, the middle is the first one. If it is not the target, one more step checks the other value.',
  'one-half-sorted': 'Split the window at the middle. Because the array has at most one drop, at least one of the two halves has no drop and is in order. The ends of that half tell its full value range.',
  'range-test': 'Compare the target with the two end values of the sorted half. If it lies between them, it can only be in that half. Otherwise that whole half can be discarded.',
  'discard-half': 'Either way, about half of the window is thrown away at each step. The window shrinks until the middle is the target or nothing is left.',
  'linear-scan': 'One approach reads every value until it finds the target. It is always correct and needs no reasoning about the rotation. It may read all n values, even when most could be skipped.',
  'find-rotation-first': 'Another approach first finds the drop with one binary search, then searches the correct side with a second one. It is logarithmic, but it needs two separate searches and more code.',
  'sorted-half-search': 'The third approach searches directly, using whichever half is sorted at each step. It needs only one loop and still halves the window every time.',
  'chosen-strategy': 'Use one binary search with a sorted-half test at each step. Each step halves the window, so the time is logarithmic in the length. The extra memory is a few indices.',
}

const IMPLEMENTATION_TEXT = {
  'set-window': 'The window starts as the whole array.',
  'check-window': 'The loop runs while lo is at most hi, so at least one index is still unchecked.',
  'pick-middle': 'The middle index splits the window, and its value is compared with the target.',
  'test-match': 'The middle value equals the target, so its index is the answer.',
  'left-sorted': 'The left half runs in order, so its ends give its value range.',
  'right-sorted': 'The left half is not in order, so the right half must be.',
  'keep-left': 'The range test points left, so hi moves just below the middle.',
  'keep-right': 'The range test points right, so lo moves just above the middle.',
  'report-missing': 'The window is empty, so the target is not in the array.',
}

const MISSING_TEXT = {
  'test-match': 'The target is never at a middle index for the current input, so this step does not run. The search ends when the window closes instead.',
  'left-sorted': 'The current input finds the target before any half needs testing, so this step does not run.',
  'right-sorted': 'The left half is sorted every time a half is tested on the current input, so the right half is never the one tested.',
  'keep-left': 'The current input never keeps the left side, so hi never moves. The window only moves to the right, or the search ends.',
  'keep-right': 'The current input never keeps the right side, so lo never moves. The window only moves to the left, or the search ends.',
  'report-missing': 'The current input finds the target, so the window never closes. The search returns the index instead.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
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
