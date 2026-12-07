// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  emptyList: { nums: [], target: 4 },
  singleMatch: { nums: [6], target: 6 },
  absentBetween: { nums: [1, 3, 5, 9], target: 4 },
  allEqual: { nums: [2, 2, 2, 2], target: 2 },
  runAtEnd: { nums: [1, 4, 7, 7, 7], target: 7 },
  belowAll: { nums: [5, 6, 8], target: 1 },
  runInMiddle: { nums: [0, 3, 3, 3, 6, 9], target: 3 },
}

// Expected ranges for the examples above, checked by the node tests against a scanning oracle.
export const edgeAnswers = {
  emptyList: [-1, -1],
  singleMatch: [0, 0],
  absentBetween: [-1, -1],
  allEqual: [0, 3],
  runAtEnd: [2, 4],
  belowAll: [-1, -1],
  runInMiddle: [1, 3],
}

// The input the rule scene draws: a run of three copies with values on both sides.
export const RULE_EXAMPLE = { nums: [1, 2, 5, 5, 5, 8], target: 5 }

// Which authored example each edge scene draws.
export const EDGE_FOR_SCENE = {
  'edge-empty-list': 'emptyList',
  'edge-single-match': 'singleMatch',
  'edge-absent-between': 'absentBetween',
  'edge-all-equal': 'allEqual',
  'edge-run-at-end': 'runAtEnd',
  'edge-below-all': 'belowAll',
  'edge-run-in-middle': 'runInMiddle',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASES_BY_SCENE = {
  'set-window': ['init'],
  'left-midpoint': ['first_mid'],
  'left-move': ['first_move'],
  'left-fixed': ['first_found'],
  'right-start': ['last_start'],
  'right-midpoint': ['last_mid'],
  'right-move': ['last_move'],
  'return-range': ['done'],
}

const TEXT = {
  'input-output': 'The input is an object with nums, a list sorted in non-decreasing order, and target. The output is a pair: the first and the last index that hold target. When target does not occur, the pair is [-1, -1].',
  'expected-answer': 'For the current input, the expected pair is shown below. When target occurs once, both numbers in the pair are the same index.',
  'rule-first-and-last': 'Because the list is sorted, all copies of the target sit next to each other in one run. The answer names where that run starts and where it ends. In this example the run covers indices 2 to 4.',
  'edge-empty-list': 'An empty list holds no values at all. The left window is empty from the start, so the target cannot be found. The answer is [-1, -1].',
  'edge-single-match': 'A single value that equals the target is a run of length one. The first and last index are both 0.',
  'edge-absent-between': 'The target falls between two values in the list but is not one of them. The left search stops at the spot where it would go, and that spot holds a different value. The answer is [-1, -1].',
  'edge-all-equal': 'When every value is the target, the run covers the whole list. The first index is 0 and the last is the final index.',
  'edge-run-at-end': 'The run of copies can reach the end of the list. The right search then moves its lower bound all the way to the end, and the last index is the final one.',
  'edge-below-all': 'A target smaller than every value would belong before index 0. The left search ends at index 0, which holds a larger value, so the answer is [-1, -1].',
  'edge-run-in-middle': 'Here the run sits between smaller and larger values. The left search finds where it starts, and the right search finds where it stops.',
  'left-boundary': 'The first index of the target is a boundary: everything before it is smaller, and everything from it onward is at least the target. A binary search can find that boundary by asking only whether a value is below the target.',
  'right-boundary': 'The last index is another boundary: everything up to it is at most the target, and everything after it is larger. The same halving search finds it with the question "is this value at most the target?".',
  'two-searches': 'Each boundary needs its own search, and each search halves its window at every step. The second search can start at the first boundary, because the run cannot begin earlier.',
  'linear-scan': 'One approach reads the list from left to right and notes the first and last copy. It is simple and always correct. It reads every value, so it takes time proportional to the length.',
  'find-then-spread': 'Another approach finds any copy with binary search, then walks left and right until the copies end. It is fast when the run is short. A long run makes the walk as slow as a full scan.',
  'two-boundary-searches': 'The third approach runs two boundary searches, one for each end of the run. Neither search depends on how long the run is. Both stay logarithmic.',
  'chosen-strategy': 'Run a left-boundary search, check that it landed on the target, then run a right-boundary search from there. Each search halves its window, so the time is logarithmic. The extra memory is a few indices.',
}

const IMPLEMENTATION_TEXT = {
  'set-window': 'The left search starts with a window that covers every index.',
  'left-midpoint': 'The midpoint of the left window is compared with the target.',
  'left-move': 'One bound moves so the window keeps the first possible position.',
  'left-fixed': 'The left window has closed, so the candidate is checked against the target.',
  'right-start': 'The right search starts from the first position.',
  'right-midpoint': 'The midpoint of the right window is compared with the target.',
  'right-move': 'One bound moves so the window keeps the last possible position.',
  'return-range': 'Both searches are finished, so the range is returned.',
}

const MISSING_TEXT = {
  'left-midpoint': 'The list is empty, so the left window is empty from the start and no midpoint is read.',
  'left-move': 'The list is empty, so the left window never moves.',
  'right-start': 'The target is absent from the current input, so the right search never starts. The answer is returned straight after the left search.',
  'right-midpoint': 'The target is absent from the current input, so the right search never reads a midpoint.',
  'right-move': 'The target is absent from the current input, so the right window never moves.',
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
