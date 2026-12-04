// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored inputs for the requirement and edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  identical: { nums1: [6, 2, 6], nums2: [2, 6] },
  disjoint: { nums1: [0, 4], nums2: [7, 9] },
  subset: { nums1: [3, 3], nums2: [3, 8, 8, 1] },
  single: { nums1: [9], nums2: [0] },
  repeats: { nums1: [5, 5, 5, 2], nums2: [1, 1] },
  boundary: { nums1: [0, 9, 9, 4], nums2: [9, 0, 2] },
}

// The answer pair for one input, computed by the same trace the visual uses.
export function answerOf({ nums1, nums2 }) {
  return buildTrace({ nums1, nums2 }).result
}

export const formatList = values => `[${values.join(', ')}]`
export const formatPair = ([only1, only2]) => `[${formatList(only1)}, ${formatList(only2)}]`

const RULE = 'Each answer list holds the distinct values from one array that are missing from the other array. Only presence matters, so a repeated value counts once. Both lists are returned as a pair, and the order inside each list is free.'

const EDGE = {
  'edge-identical': ['identical', 'When both arrays hold the same distinct values, nothing is only in one array. Every value is shared, so both difference lists are empty.'],
  'edge-disjoint': ['disjoint', 'When no value appears in both arrays, every distinct value is kept. Each list is simply the distinct values of its own array.'],
  'edge-subset': ['subset', 'When every value of nums1 also appears in nums2, the first list is empty. The second list keeps only the extra values of nums2.'],
  'edge-single-value': ['single', 'With one value in each array, one comparison decides everything. A different value leaves each side in its own list.'],
  'edge-repeats': ['repeats', 'Repeated values count once, because each array is reduced to its distinct values. The three 5s collapse into one entry in the first list.'],
  'edge-shared-values': ['boundary', 'A value present in both arrays is left out of both lists, even when it repeats on one side. Here 0 and 9 are shared, so only 4 and 2 remain.'],
  'edge-boundary-values': ['boundary', 'Zero and nine are the smallest and largest values this visualizer accepts. They follow the same membership rule as every other value, with nothing special at the ends of the range.'],
  'edge-output-order': ['repeats', 'The problem accepts the two lists in any order, so the visualizer sorts each list for stable display. The first list is shown as [2, 5] even though 5 appears first in the input.'],
}

const TEXT = {
  'input-output': 'The input is two arrays, nums1 and nums2, each with 1 to 10 integers from 0 to 9, given as JSON. The output is a pair of lists: the first holds the values found only in nums1, and the second holds the values found only in nums2. The visual shows the current input.',
  'expected-answer': 'The expected answer is the pair of difference lists for the current input. Each value appears at most once in its list, and the visual sorts each list for display.',
  'membership-rule': RULE,
  'distinct-values': 'A repeated value adds nothing new to a membership question. Turning each array into a set of distinct values keeps one copy of each value. The sets are the only data the rest of the method needs.',
  'membership-check': 'For each distinct value of nums1, the question is whether nums2 contains it. A set answers that question in about one step, without scanning nums2 again. The same check runs in reverse for nums2.',
  'two-lists-mirror': 'The two answers are mirror images: one lists what only the first array has, and the other lists what only the second array has. A value shared by both arrays is excluded from both lists.',
  'nested-scan': 'Compare each value of nums1 against every value of nums2. This is correct and needs no extra structure. Its work grows with the product of the two lengths.',
  'sorted-two-pointer': 'Sort both arrays, then walk through them together with two pointers. Equal values line up, so a mismatch reveals a value that exists on only one side. The sorting step dominates the cost.',
  'hash-sets': 'Build a set for each array, then test each distinct value against the other set. Each membership test takes about one step. The total work is proportional to the lengths of the two arrays.',
  'chosen-approach': 'Hash sets are the chosen approach, because each array is read once to build its set and each membership test is quick. The visualizer follows this method in its trace. Sorting would also work, but the problem accepts the lists in any order, so the extra sort is unnecessary.',
}

const IMPLEMENTATION = {
  sets: 'Each array is reduced to its distinct values first, so repeats cannot affect membership.',
  compare: 'Each distinct value is checked against the other array\'s set, and a shared value never enters either list.',
  done: 'The function returns the pair [only1, only2], and each list holds distinct values only.',
}

// One beat per frame for the implementation scenes; edge-case and text scenes get a single beat.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (id === 'walkthrough') {
    if (!run) return []
    return run.frames.map((step, index) => ({
      title: scene.title,
      narration: `Trace step ${index + 1} of ${run.frames.length}, in the ${step.phase} phase. ${step.message}`,
      step,
    }))
  }
  if (IMPLEMENTATION[id]) {
    const steps = run ? run.frames.filter(frame => frame.phase === id) : []
    if (!steps.length) return [{ title: scene.title, narration: `${IMPLEMENTATION[id]} This phase has no step for the current input.` }]
    return steps.map(step => ({ title: scene.title, narration: `${step.message} ${IMPLEMENTATION[id]}`, step }))
  }
  if (EDGE[id]) {
    const [key, text] = EDGE[id]
    const example = edgeExamples[key]
    return [{ title: scene.title, narration: `${text} For this example the answer is ${formatPair(answerOf(example))}.` }]
  }
  return [{ title: scene.title, narration: TEXT[id] ?? scene.title }]
}
