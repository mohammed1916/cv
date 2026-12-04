// Pure learning-scene data for Problem 1509. No JSX here, so the tests can import it directly.
import { buildTrace } from './algorithm.js'

// Requirement scenes: each one is a fixed input where the solver behaves in a way the scene explains.
// `answer` is the value the narration states; the test checks it against the solver.
export const EDGE_CASES = {
  'req-single-value': { input: [42], answer: 0, lesson: 'With one value, the range is already zero, so nothing has to change.' },
  'req-four-or-fewer': { input: [-900, 13, 700, 2], answer: 0, lesson: 'With four or fewer values, three changes can overwrite all but one value, so the rest match it.' },
  'req-five-values': { input: [10, 2, 7, 30, 4], answer: 2, lesson: 'With five values, three changes leave exactly two untouched values, so each split keeps a window of two.' },
  'req-all-equal': { input: [8, 8, 8, 8, 8, 8, 8], answer: 0, lesson: 'Repeated values sit next to each other after sorting, and every window of them has width zero.' },
  'req-outlier-high-end': { input: [5, 6, 7, 8, 9, 1000], answer: 2, lesson: 'One far value at the top means one best split spends all three changes on the high end.' },
  'req-outliers-both-ends': { input: [-100, 10, 11, 12, 13, 200, 300], answer: 3, lesson: 'With far values at both ends, the best split removes one low value and two high values.' },
  'req-value-limits': { input: [-1000, 1000, 0, 999, -999, 1000], answer: 1, lesson: 'Values at the limits of the range are compared with plain subtraction, and the result stays exact.' },
  'req-negatives-cross-zero': { input: [-7, -3, 0, 4, 9, -12], answer: 7, lesson: 'Negative values sort below zero, but the width is still the largest value minus the smallest kept value.' },
  'req-input-order': { input: [30, 1, 29, 2, 28, 3], answer: 2, lesson: 'The solver sorts a copy, so the order the values arrive in does not change the answer.' },
  'req-max-length': { input: [-933, -372, -118, -117, 290, -517, -803, 189, 451, 921, -745, 257, 169, 272, -589, -652, 681, 165, 707, 233], answer: 1384, lesson: 'Twenty values is the largest input the solver accepts, and the same four splits still apply.' },
}

// Plain-language narration for each text scene. Two to four full sentences each.
const TEXT = {
  'problem-goal': [
    'You are given a list of integers, and you may change at most three of them to any values.',
    'The goal is to make the gap between the largest and the smallest value as small as possible.',
    'The answer is that smallest possible gap, written as one number.',
  ],
  'problem-input-output': [
    'The input is a JSON array of one to twenty integers, each from -1000 to 1000.',
    'The output is a single number: the smallest range that can be reached.',
    'Each change replaces one entry with any value, so a change is a free choice.',
  ],
  'intuition-changes-are-free': [
    'Reason first: a changed value can be set to any number, so the best place for it is inside the range that already exists.',
    'That means a change only helps when it removes a value that sets one end of the range.',
    'So three changes can remove up to three extreme values, and nothing else needs to move.',
  ],
  'intuition-only-extremes': [
    'Reason first: a value in the middle of the sorted list never sets the range, because values on both sides of it stay in place.',
    'So only the smallest and largest values are worth changing.',
    'Removing some of the lowest values and some of the highest values, in total three, covers every useful choice.',
  ],
  'intuition-contiguous-window': [
    'Reason first: after the removals, the values that remain form one unbroken run in the sorted list, because removals only happen at the two ends.',
    'The spread of that run is the last value minus the first value.',
    'Each split of the three removals defines one window, and the answer is the narrowest of them.',
  ],
  'alt-brute-force': [
    'Brute force picks every set of three positions to change, then measures the range of the values that stay.',
    'It is exact, because a changed value can always be placed inside the remaining range.',
    'It costs about n cubed triples, each checked in n steps, so the time is O(n^4), which is slower than needed.',
  ],
  'alt-greedy-peel': [
    'Greedy peeling removes three times the outer value that sits farthest from its neighbour.',
    'It is short to write and fast, but it is not always right.',
    'On the input -16, -3, -17, 12, 11, 9, -12 it can leave a wider range than the best split, so it is rejected.',
  ],
  'alt-all-end-counts': [
    'This approach sorts once, then tries every pair of removals from the two ends with at most three in total.',
    'It is correct, and its cost is O(n log n) because of the sort, the same as the chosen method.',
    'It checks ten pairs instead of four, because it also tries pairs that can never win, so it is slightly more work.',
  ],
  'selection-chosen': [
    'The chosen approach sorts once, then checks only the four splits where the three changes remove a total of three values from the ends.',
    'Each split is a single subtraction, and the sort dominates the cost at O(n log n).',
    'It is correct, short to write, and avoids the cubic work of brute force.',
  ],
}

// Narration for each implementation scene, keyed by the trace phase it draws from.
const PHASE_OF_SCENE = { 'impl-setup': 'setup', 'impl-sort': 'sort', 'impl-window': 'window', 'impl-best': 'best', 'impl-done': 'done' }
const PHASE_NOTE = {
  setup: 'The solver reads the values and handles the short case first, so a short list stops before any sorting.',
  sort: 'The sorted copy puts the smallest and largest candidates at its two ends. The input array is left as it was.',
  window: 'The left count is how many values are removed from the low end, and the rest of the three come from the high end.',
  best: 'A window replaces the best only when it is strictly narrower, so an earlier window wins a tie.',
  done: 'Every split has been checked, so the narrowest width is the answer. Nothing more is compared after this point.',
}

function edgeNarration(edge) {
  return `${edge.lesson} For ${edge.input.length === 20 ? 'the twenty-value example' : `the input [${edge.input.join(', ')}]`}, the answer is ${edge.answer}.`
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const edge = EDGE_CASES[scene.id]
  if (edge) {
    const edgeRun = buildTrace(edge.input)
    return [{ title: scene.title, narration: edgeNarration(edge), run: edgeRun, step: edgeRun.frames.at(-1) }]
  }
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id].join(' ') }]
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) {
      return [{ title: scene.title, narration: 'This input does not need this operation, because a short list is answered before the sort.' }]
    }
    return frames.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[phase]}`, step }))
  }
  return [{ title: scene.title, narration: scene.title + '.' }]
}
