// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  singleValue: [3],
  allEqual: [5, 5, 5],
  duplicateBranch: [4, 4, 7],
  twoPairs: [2, 6, 2, 6],
  noDuplicates: [1, 5, 9],
  negativeCopies: [-3, 0, -3],
}

// Number of distinct orderings for each example above, checked by the node tests against a set-based oracle.
export const edgeAnswers = {
  singleValue: 1,
  allEqual: 1,
  duplicateBranch: 3,
  twoPairs: 6,
  noDuplicates: 6,
  negativeCopies: 3,
}

// The input the rule scene draws: one repeated value among three.
export const RULE_EXAMPLE = [3, 7, 3]

// Which authored example each edge scene draws.
export const EDGE_FOR_SCENE = {
  'edge-single-value': 'singleValue',
  'edge-all-equal': 'allEqual',
  'edge-duplicate-branch': 'duplicateBranch',
  'edge-two-pairs': 'twoPairs',
  'edge-no-duplicates': 'noDuplicates',
  'edge-negative-copies': 'negativeCopies',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASE_BY_SCENE = {
  'sorted-start': 'init',
  'skip-used-position': 'skip-used',
  'skip-duplicate-copy': 'skip-copy',
  'choose-position': 'choose',
  'record-permutation': 'record',
  'undo-choice': 'unchoose',
  'finish': 'done',
}

// A phase can run many times; a scene shows its first frames in run order and the walkthrough shows them all.
export const MAX_BEATS = 12

const TEXT = {
  'input-output': 'The input is a list of integers that may contain repeated values. The output is every distinct ordering of the whole list. Two orderings that read the same count once, even if they use different copies.',
  'expected-answer': 'For the current input, the number of distinct orderings is shown below. It is smaller than n factorial whenever a value repeats, because swapping two equal copies gives the same ordering.',
  'rule-distinct-orderings': 'An ordering uses every position of the list exactly once. Orderings are compared by their values, not by which copy sat where. In this example the two 3s can swap without making a new ordering, so there are 3, not 6.',
  'edge-single-value': 'A list with one value has exactly one ordering. The search chooses it, records it, and stops.',
  'edge-all-equal': 'When every value is the same, every ordering reads the same. The skip rule leaves only one branch open at each depth, so one ordering is recorded.',
  'edge-duplicate-branch': 'With one value repeated, starting from the second copy would only repeat the branch that starts from the first. The skip rule cuts that branch, leaving 3 distinct orderings.',
  'edge-two-pairs': 'Two values that each appear twice give 4 factorial divided by 2 times 2, which is 6 orderings. The skip rule removes the repeated branches for both pairs.',
  'edge-no-duplicates': 'With no repeated values, the skip rule never fires. The search finds all 6 orderings of three distinct values.',
  'edge-negative-copies': 'Negative values are treated like any other. Sorting puts the two copies of -3 together, and the skip rule handles them the same way.',
  'intuition-sort-groups': 'Sorting the list first puts equal copies side by side. Then a copy can check its left neighbour to see whether it is a twin.',
  'intuition-copy-order': 'Among equal copies, always use them from left to right. Any ordering can be built that way, and building it in only one way avoids repeats.',
  'intuition-skip-copy': 'A copy is skipped when its left twin is still unused at the same depth. Using it now would start a branch that the left twin already started.',
  'alt-generate-then-dedupe': 'One approach builds every ordering, including repeats, and removes duplicates with a set. It is correct but does n factorial work even when most orderings repeat.',
  'alt-count-map': 'Another approach keeps a count of each distinct value and chooses a value, not a position, at each depth. It never creates a repeat. It needs a separate map of counts.',
  'alt-sorted-skip': 'The third approach sorts, then backtracks over positions and skips a copy whose left twin is unused. It needs only the used flags already kept for ordinary permutations.',
  'chosen-strategy': 'Sort the values, then backtrack over positions with a used flag for each one, skipping repeated copies. Every recorded ordering is distinct, and no repeated branch is explored. The work is proportional to the number of distinct orderings times n.',
}

const IMPLEMENTATION_TEXT = {
  'sorted-start': 'The values are sorted so equal copies sit next to each other, and every position starts unused.',
  'skip-used-position': 'This position is already in the path, so it cannot be chosen again.',
  'skip-duplicate-copy': 'An equal copy to the left is still unused, so taking this copy now would repeat an earlier branch.',
  'choose-position': 'The position is free and is not a skipped copy, so its value joins the path.',
  'record-permutation': 'The path uses every position, so a copy of it is recorded.',
  'undo-choice': 'The deeper search has returned, so the value leaves the path and the position is free again.',
  'finish': 'Every branch has been tried, so the recorded orderings are the answer.',
}

const MISSING_TEXT = {
  'skip-used-position': 'The current input has one value, so no position is ever already in the path when the loop reaches it.',
  'skip-duplicate-copy': 'The current input has no repeated value, so the copy rule never fires. Every free position is a new branch.',
}

// One beat per trace frame (up to MAX_BEATS) for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_BY_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: MISSING_TEXT[scene.id] ?? 'This step does not run for the current input. The next scene continues the same trace.' }]
    const shown = frames.slice(0, MAX_BEATS)
    return shown.map((frame, index) => {
      const more = index === shown.length - 1 && frames.length > shown.length
        ? ` The walkthrough shows the other ${frames.length - shown.length} steps of this kind.` : ''
      return { title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}${more}`, frame }
    })
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
