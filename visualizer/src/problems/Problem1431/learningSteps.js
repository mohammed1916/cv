// Scene-to-frame mapping for the guided story. Pure JS, no JSX, so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed teaching examples for the requirement scenes. Each one isolates a single rule. They are authored here, not copied from a statement.
export const edgeExamples = {
  minimalPair: { candies: [1, 2], extraCandies: 0 },
  allZero: { candies: [0, 0, 0], extraCandies: 0 },
  exactTie: { candies: [2, 5, 3], extraCandies: 2 },
  uniqueMaxNoExtra: { candies: [4, 9, 7], extraCandies: 0 },
  repeatedMaxNoExtra: { candies: [6, 2, 6], extraCandies: 0 },
  extraCoversAll: { candies: [1, 3, 0], extraCandies: 100 },
  boundaryValues: { candies: [100, 100], extraCandies: 100 },
  oneShortGap: { candies: [10, 9, 0], extraCandies: 1 },
}

// The flags each edge scene states. The node test checks the solver returns exactly these.
export const edgeAnswers = {
  minimalPair: [false, true],
  allZero: [true, true, true],
  exactTie: [false, true, true],
  uniqueMaxNoExtra: [false, true, false],
  repeatedMaxNoExtra: [true, false, true],
  extraCoversAll: [true, true, true],
  boundaryValues: [true, true],
  oneShortGap: [true, true, false],
}

// Requirement scenes: one per edge case. Each key is the scene id and names the example it uses.
export const EDGE_SCENES = {
  'edge-minimal-pair': { example: 'minimalPair', title: 'Smallest list: two children', narration: 'A list needs at least two children, so this is the smallest input the solver accepts. The greatest count is 2, and with no extra candies the first child at 1 stays below it. The second child equals that greatest count, so the flags are [false, true].' },
  'edge-all-zero': { example: 'allZero', title: 'Everyone holds zero', narration: 'When every child holds zero candies and there are no extras, every total is zero. Each child ties the greatest count, and a tie counts as having the most. The flags are [true, true, true].' },
  'edge-exact-tie': { example: 'exactTie', title: 'Extra lands exactly on the maximum', narration: 'Here the extra candies close the gap exactly. The third child has 3 and receives 2 extra, reaching 5, which equals the greatest count of 5. Equality counts, so the flags are [false, true, true].' },
  'edge-unique-max-no-extra': { example: 'uniqueMaxNoExtra', title: 'One maximum, no extra', narration: 'With no extra candies, only a child who already holds the greatest count can be flagged. The second child has 9, the only maximum, and the others fall short. The flags are [false, true, false].' },
  'edge-repeated-max': { example: 'repeatedMaxNoExtra', title: 'Maximum appears twice', narration: 'When the greatest count appears more than once, every child holding it is flagged. Both children with 6 match the greatest count, and the child with 2 does not. The flags are [true, false, true].' },
  'edge-extra-covers-all': { example: 'extraCoversAll', title: 'Extra covers every gap', narration: 'If the extra candies are at least the gap between the smallest and largest counts, every child reaches the greatest count. The answer is trivially all true, and the same comparison confirms it for each child. Here the extra is 100 against a gap of 3, so the flags are [true, true, true].' },
  'edge-boundary-values': { example: 'boundaryValues', title: 'Largest allowed values', narration: 'The limits allow counts and extras up to 100, so the largest values are valid input. Both children hold 100 and receive 100 extra, giving totals of 200 that are above the greatest original count of 100. Both are flagged, so the flags are [true, true].' },
  'edge-one-short-gap': { example: 'oneShortGap', title: 'Extra closes a gap of one', narration: 'A child with 9 needs one more candy to match a child with 10. With an extra of 1, that total is exactly 10, so the child is flagged. The child with 0 receives only 1 and is not, so the flags are [true, true, false].' },
}

const TEXT = {
  'input-output': 'The input is an object with a list of candy counts and a number of extra candies. The output is one true or false for each child, in the same order as the list.',
  'expected-flags': 'A child gets true when their count plus the extra is at least the greatest original count, so ties count. Otherwise the flag is false. Each flag answers whether that child could end up with the most.',
  'intuition-one-target': 'Reason first: every child is measured against the same bar, the greatest original count. That bar does not change between children, so it only has to be found once. After that, each child needs a single comparison.',
  'intuition-add-first': 'Reason first: the extra candies are given to one child at a time, in imagination, and nobody else changes. So the number to compare is that child\'s count plus the extra. Comparing the bare count would miss children who catch up with the bonus.',
  'intuition-ties-count': 'Reason first: the question asks whether a child could have the most, and sharing the most is allowed. So the test is at least the bar, not strictly greater. A strict comparison would wrongly drop children who tie.',
  'alt-brute-force': 'Brute force gives each child the extra and then scans every child to find the largest total. That scan costs O(n), and repeating it for all n children costs O(n squared). It is easy to get right, but it repeats the same maximum search over and over.',
  'alt-sort-copy': 'Sort a copy of the counts from largest to smallest and read the top value as the bar. Sorting costs O(n log n), which is slower than one scan. It also does more work than needed, because only the single greatest count is used.',
  'alt-single-max': 'Find the greatest original count once with a single scan, then compare each child against it. This costs O(n) time and O(n) for the output. It is the simplest approach that does not repeat work, so the solver uses it.',
  'selection-chosen': 'The chosen approach is one maximum scan followed by one comparison per child. Compared with brute force, it avoids repeating the scan for each child, and compared with sorting, it avoids the extra log factor. One fixed bar answers every child.',
}

// Implementation scenes: each one draws its beats from the trace frames with one phase.
const IMPLEMENTATION = {
  'impl-start': { phase: 'start', reason: 'Nothing has been tested yet, so the list of flags starts empty.' },
  'impl-maximum': { phase: 'maximum', reason: 'The bar is the greatest original count, found with one pass over the list.' },
  'impl-test': { phase: 'test', reason: 'Each child is tested once, in order, by adding the extra to that child and comparing with the bar.' },
  'impl-done': { phase: 'done', reason: 'Every child has been tested, so the flags are returned in the original order.' },
}

// Returns the beats for a scene. Edge scenes use their fixed example, so they never depend on the current run.
export function getLearningSteps({ scene, run }) {
  const edge = EDGE_SCENES[scene.id]
  if (edge) return [{ title: edge.title, narration: edge.narration }]
  const impl = IMPLEMENTATION[scene.id]
  if (impl) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === impl.phase)
    return frames.map(step => ({ title: scene.title, narration: `${impl.reason} ${step.message}`, step }))
  }
  if (scene.id === 'walkthrough') {
    if (!run) return []
    return run.frames.map(step => ({ title: step.phase, narration: step.message, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
