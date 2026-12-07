// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  singleBelow: { nums: [8], target: 3 },
  singleAbove: { nums: [8], target: 11 },
  singleEqual: { nums: [8], target: 8 },
  beforeAll: { nums: [4, 9, 12], target: -2 },
  afterAll: { nums: [4, 9, 12], target: 20 },
  between: { nums: [2, 6, 10, 14], target: 11 },
  negatives: { nums: [-9, -4, -1, 3], target: -5 },
}

// Expected answers for the examples above, checked by the node tests against a counting oracle.
export const edgeAnswers = {
  singleBelow: 0,
  singleAbove: 1,
  singleEqual: 0,
  beforeAll: 0,
  afterAll: 3,
  between: 3,
  negatives: 1,
}

// The inputs the rule scene draws: one target that is present and one that is not.
export const RULE_EXAMPLES = [{ nums: [1, 4, 7, 10], target: 7 }, { nums: [1, 4, 7, 10], target: 5 }]

// Which authored example each edge scene draws.
export const EDGE_FOR_SCENE = {
  'edge-single-below': 'singleBelow',
  'edge-single-above': 'singleAbove',
  'edge-single-equal': 'singleEqual',
  'edge-before-all': 'beforeAll',
  'edge-after-all': 'afterAll',
  'edge-between': 'between',
  'edge-negative-values': 'negatives',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASES_BY_SCENE = {
  'set-window': ['init'],
  'pick-middle': ['calc_mid'],
  'exact-match': ['found'],
  'move-lo': ['update_left'],
  'move-hi': ['update_right'],
  'return-insert': ['done'],
}

const TEXT = {
  'input-output': 'The input is an object with nums, a list of distinct values in ascending order, and target. The output is one index. It is where target is, or else where target would go to keep the list sorted.',
  'expected-answer': 'For the current input, the expected index is shown below. An index equal to the length of the list means target would go after the last value.',
  'rule-index-or-slot': 'If target is in the list, return its index. Otherwise, return the number of values smaller than target, which is the gap it would fill. In this list, 7 is found at index 2, and 5 would go into the gap at index 2.',
  'edge-single-below': 'With one value larger than the target, the target would go in front of it. The answer is index 0.',
  'edge-single-above': 'With one value smaller than the target, the target would go after it. The answer is index 1, which is the length of the list.',
  'edge-single-equal': 'With one value equal to the target, the first middle is a match. The answer is index 0.',
  'edge-before-all': 'A target smaller than every value belongs at the front. Every comparison moves hi left, and lo stays at 0.',
  'edge-after-all': 'A target larger than every value belongs after the last one. Every comparison moves lo right until it equals the length.',
  'edge-between': 'A target that falls between two values belongs in the gap between them. The window closes with lo on that gap.',
  'edge-negative-values': 'Negative values need no special care. The comparisons work the same way, and lo still ends on the right gap.',
  'sorted-halves': 'Because the list is sorted, one comparison at the middle tells which side the target belongs on. Every value on the other side can be ignored.',
  'window-shrinks': 'The window [lo, hi] holds the indices still in question. Each comparison removes the middle and one side, so the window shrinks by about half.',
  'lo-is-slot': 'When the window becomes empty without a match, every value left of lo is smaller than the target and every value from lo onward is larger. So lo is exactly the gap where the target belongs.',
  'linear-scan': 'One approach walks from the left until it reaches a value at least the target. That position is the answer. It may read every value, so the time grows with the length.',
  'count-smaller': 'Another approach counts how many values are smaller than the target. The count is the answer whether or not the target is present. It also reads every value.',
  'binary-search': 'The third approach keeps a window and halves it with each comparison. It returns early on a match, or returns lo when the window closes.',
  'chosen-strategy': 'Use binary search with a closed window [lo, hi]. Each step halves the window, so the time is logarithmic in the length. The extra memory is a few indices.',
}

const IMPLEMENTATION_TEXT = {
  'set-window': 'The window starts as the whole list.',
  'pick-middle': 'The middle index splits the window, and its value is compared with the target.',
  'exact-match': 'The middle value equals the target, so its index is the answer.',
  'move-lo': 'The middle value is below the target, so lo moves just past the middle.',
  'move-hi': 'The middle value is above the target, so hi moves just before the middle.',
  'return-insert': 'The window is empty, so lo is the gap where the target belongs.',
}

const MISSING_TEXT = {
  'exact-match': 'The target is not in the current list, so no middle ever matches. The search ends when the window closes instead.',
  'move-lo': 'No middle value in the current search is below the target, so lo never moves.',
  'move-hi': 'No middle value in the current search is above the target, so hi never moves.',
  'return-insert': 'The current input finds the target, so the search returns its index before the window closes.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES_BY_SCENE[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message ?? frame.why ?? ''}`.trim(), frame }))
    return [{ title: scene.title, narration: MISSING_TEXT[scene.id] ?? 'This step does not run for the current input. The next scene continues the same trace.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
