// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs. None of them is copied from a problem statement.
export const edgeExamples = {
  single: { nums1: [7], nums2: [2], k1: 1, k2: 1 },
  noOperations: { nums1: [3, 8], nums2: [6, 1], k1: 0, k2: 0 },
  budgetCoversAll: { nums1: [2, 6], nums2: [5, 3], k1: 5, k2: 2 },
  tiedLargest: { nums1: [4, 9, 9], nums2: [4, 1, 1], k1: 1, k2: 2 },
  zeroDifferences: { nums1: [0, 5], nums2: [0, 5], k1: 2, k2: 0 },
  largeGap: { nums1: [100000], nums2: [0], k1: 0, k2: 99999 },
}

// Edge-case scenes that show one of the authored examples above.
export const EDGE_SCENE_EXAMPLE = {
  'edge-single-pair': 'single',
  'edge-no-operations': 'noOperations',
  'edge-budget-covers-all': 'budgetCoversAll',
  'edge-tied-largest': 'tiedLargest',
  'edge-split-budget': 'tiedLargest',
  'edge-zero-differences': 'zeroDifferences',
  'edge-large-gap': 'largeGap',
}

// Implementation scenes map one-to-one onto the trace phases.
const PHASE_OF_SCENE = {
  'measure-differences': 'setup',
  'probe-threshold': 'search',
  'cap-at-threshold': 'cap',
  'spend-leftovers': 'reduce',
  'return-sum': 'done',
}

const REASON = {
  setup: 'Each pair contributes one absolute difference. The two budgets are added together, because either array can absorb a unit change.',
  search: 'A probe asks whether lowering every difference above the threshold fits the budget. If it fits, a smaller threshold might too, so the search moves down; otherwise it moves up.',
  cap: 'Once the smallest affordable threshold is known, every difference above it is cut down to that threshold. This takes the cheapest cuts that flatten the largest gaps.',
  reduce: 'Only leftover operations remain, and they fall on differences that sit exactly at the threshold. Each one lowers its value by one.',
  done: 'No operation is left to place, so the final differences are settled. The answer is the sum of their squares.',
}

// Beat used when the trace has no frame for a phase for this input.
const SKIPPED = {
  search: 'Every difference is zero, so the search range is empty and no threshold needs to be probed. The threshold is simply zero.',
  reduce: 'Either no operation is left after the cut, or the threshold is zero, so no difference can be lowered further. This step is skipped for this input.',
}

// Narration for scenes that are not drawn from the trace.
export const TEXT = {
  'input-output': 'The input is a JSON object with two arrays, nums1 and nums2, of the same length, plus two budgets k1 and k2. The output is the smallest possible sum of squared differences after the allowed unit changes. The visualizer accepts up to 30 pairs with values from 0 to 100000 and budgets up to one billion.',
  'expected-answer': 'For the current input, the answer is the sum of the squares of the final differences. Each difference is the absolute gap between one pair of values, after the best allowed reductions. The number shown is the result the algorithm returns.',
  'budget-rule': 'Each unit change lowers one absolute difference by one, and it can be spent on either array. Both budgets pool into one total, so only k1 plus k2 matters. Spending on the largest difference first removes the most from the square sum.',
  'edge-single-pair': 'With one pair, the only difference is the one the budget must shrink. Here the gap is 5 and the budget is 2, so the difference drops to 3 and the answer is 9. A single pair shows the rule without any competition between values.',
  'edge-no-operations': 'With no operations, nothing can change, so the answer is the sum of the original squared differences. The example has gaps 3 and 7, giving 9 + 49 = 58. This is the baseline every other case improves on.',
  'edge-budget-covers-all': 'When the budget is at least the total of all differences, every difference can be driven to zero. Here the gaps are 3 and 3, the total is 6, and the budget is 7. The answer is 0, and the leftover operation has nothing to lower.',
  'edge-tied-largest': 'Two differences can tie at the largest value, and the threshold lowers both of them together. The example has differences 0, 8 and 8 with budget 3, so the threshold is 7 and one operation is left. That leftover lowers only one of the tied values, leaving 0, 6 and 7 and the answer 85.',
  'edge-split-budget': 'Only the total budget matters, so k1 = 1 and k2 = 2 act exactly like a single budget of 3. Any split of the same total gives the same answer. Here the split does not change the answer 85, because each unit change shrinks one gap by one either way.',
  'edge-zero-differences': 'If every pair already matches, every difference is zero. The search finds threshold zero at once, and no operation can lower anything below zero. The example has two equal pairs, so the answer is 0 and the budget of 2 is simply unused.',
  'edge-large-gap': 'One difference can be as large as 100000, and the budget can be almost as large. Here the gap is 100000 and the budget is 99999, so the threshold settles at 1. The final difference is 1, so the answer is 1.',
  'edge-empty': 'The two arrays must have at least one pair, and the visualizer rejects an empty input before any step runs. With no pair there is no difference to reduce, so the question does not arise. Every example shown here has at least one pair.',
  'lower-the-top': 'The square sum is dominated by its largest differences, so an operation is best spent on the largest gap. Lowering a small gap saves little, while lowering the top gap saves the most. The whole problem becomes deciding how far to push the top gaps down.',
  'threshold-question': 'Instead of lowering one difference at a time, ask a question about a threshold t. Could every difference above t be lowered to t within budget? The cost of that cut is the sum of the excesses above t, and it grows as t drops.',
  'leftover-ties': 'Once the threshold is fixed, a few operations may remain. They are spent on differences that sit exactly at the threshold, lowering each by one. Fewer operations are left than there are differences at or above the threshold, so the leftovers always fit.',
  'one-unit-at-a-time': 'The most direct method spends each operation on the current largest difference, using a max heap. That is correct, because each operation removes as much from the square sum as it can at that moment. The catch is the operation count, which can reach two billion, so stepping through each one is too slow.',
  'sort-and-level': 'Sort the differences from largest to smallest and lower the top group down level by level. Each level costs the group size times the gap to the next value. This is also correct, but the bookkeeping for partial levels is fiddly to get right.',
  'threshold-search': 'Binary search the threshold instead. Each probe costs one pass over the differences, and about seventeen probes cover values up to 100000. This finds the same threshold as lowering level by level, with far less bookkeeping.',
  'chosen-strategy': 'Use binary search on the threshold, then spend the leftovers on tied differences. Each probe is one pass over the pairs, and the search needs about seventeen probes for the largest possible difference. The work is linear in the number of pairs for each probe.',
}

// One beat per trace frame for the implementation scenes; a single text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${REASON[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: SKIPPED[phase] ?? scene.title }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
