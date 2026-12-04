// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Six authored teaching inputs. None is copied from a problem statement.
export const edgeExamples = {
  single: [5],
  distinct: [1, 2, 3],
  allEqual: [4, 4, 4],
  pair: [2, 2],
  ends: [9, 1, 1, 1, 9],
  mixed: [3, 5, 3, 6, 5, 5],
}

// Each edge-case scene names the example it teaches from.
export const EDGE_CASES = {
  'edge-single-element': { example: 'single', text: 'With one element, the only position has no partner, so its interval sum is 0. The example [5] gives [0]. This is the smallest valid input.' },
  'edge-no-repeats': { example: 'distinct', text: 'When every value is different, no position has a partner. Every interval sum is 0. The example [1,2,3] gives [0,0,0].' },
  'edge-all-equal': { example: 'allEqual', text: 'When all values match, every position is a partner of every other position. The example [4,4,4] gives [3,2,3]. The first position sums distances 1 and 2 to get 3, and the middle position sums 1 and 1 to get 2.' },
  'edge-adjacent-pair': { example: 'pair', text: 'Two equal neighbours are each other’s only partner, so each one gets distance 1. The example [2,2] gives [1,1]. The distance is an index difference, so neighbours are 1 apart, not 0.' },
  'edge-far-apart': { example: 'ends', text: 'Matching values at the two ends are far apart, so their distance uses the full index gap. The example [9,1,1,1,9] gives [4,3,2,3,4]. The 9s are 4 apart, and each middle 1 sums its distances to the other two 1s.' },
  'edge-interleaved': { example: 'mixed', text: 'Values can interleave, so a position’s partners are not one contiguous block. The example [3,5,3,6,5,5] gives [2,7,2,0,4,5]. The 3s are 2 apart, while the 5s at positions 1, 4 and 5 are summed separately.' },
  'edge-singleton-among-repeats': { example: 'mixed', text: 'A value that appears only once contributes nothing and receives 0. In the example [3,5,3,6,5,5], the 6 at position 3 has no partner, so its entry is 0. The other values are unaffected.' },
  'edge-maximum-length': { example: null, text: 'The parser accepts up to 30 values and rejects longer arrays, so the trace stays easy to inspect. Each value must be an integer from 1 to 20. Inputs outside these limits never reach the trace.' },
}

const TEXT = {
  'input-output': 'The input is an array of 1 to 30 integers, each from 1 to 20, given as JSON. The output has the same length, and entry i is the sum of |i - j| over every other index j whose value equals arr[i]. A position with no matching partner gets 0.',
  'expected-answer': 'Each position receives exactly one number, so the expected output has the same length as the input. That number is the total distance from the position to its same-value partners. The current run’s expected output is shown below.',
  'interval-rule': 'The distance between two positions is the absolute difference of their indices, not the count of elements between them. Only positions holding the same value count as partners. A position never adds a distance to itself.',
  'distance-split': 'For a partner on the left, the distance is the position minus the partner’s index. For a partner on the right, it is the partner’s index minus the position. Splitting the sum by side turns many pairs into a few running totals.',
  'running-sums': 'Within one value’s sorted list of positions, the left total for the j-th position is p times j minus the sum of earlier positions. The right total is the later position sum minus p times the later count. Both totals need only running sums.',
  'group-independence': 'Only positions with the same value interact, so each value can be handled as its own list. Lists for different values never add to each other. Grouping keeps the work for each value separate.',
  'all-pairs': 'Check every pair of indices and add their distance when the values match. This is correct but compares about n squared pairs. For 30 values that is 435 pairs, which is manageable here but does not scale.',
  'per-position-scan': 'For each position, scan the whole array and sum distances to matching values. This repeats the same comparisons for every position, so it is also quadratic. It reads simply but does the same work again and again.',
  'two-pass-running-state': 'Make one forward pass that keeps, per value, the count and index sum seen so far, then one backward pass for the right side. This avoids grouping, but it needs running state for both directions. It is linear, though the bookkeeping is harder to follow.',
  'chosen-strategy': 'Group positions by value, then sweep each group with running sums. Each position’s left and right totals come from sums inside its own group, so every group is handled in linear time. The trace below follows this approach.',
}

// Implementation scenes map to one trace phase each. Frames carry `phase` (and may carry `kind`).
const PHASE_SCENES = {
  'build-groups': 'group',
  'sweep-groups': 'sweep',
  'result': 'done',
}

const IMPLEMENTATION_NARRATION = {
  group: step => `Grouping comes first, so every value’s positions are known before any distance is added. ${step.message} Each list is built in increasing index order because the array is read left to right. These lists are what the sweep walks next.`,
  sweep: step => `Each position needs the distances to same-value positions on its left and on its right. ${step.message} Left distances come from p times the earlier count minus the earlier position sum. Right distances come from the later position sum minus p times the later count.`,
  done: step => `Every position has now received its interval sum. ${step.message} Each entry totals the distance to all positions that share its value. The result is returned in the original index order.`,
}

const FALLBACK = {
  'build-groups': 'No grouping frame is present in this run, so this scene shows the grouping description only. Each value is mapped to the list of positions where it appears.',
  'sweep-groups': 'No sweep frame is present in this run, so this scene shows the sweep description only. A sweep walks one group left to right and keeps running sums.',
  'result': 'No result frame is present in this run, so this scene shows the final description only. The output holds one interval sum per position.',
}

// One beat per matching frame for the implementation scenes; a text beat for every other scene.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    const steps = (run?.frames ?? []).filter(frame => (frame.kind ?? frame.phase) === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: IMPLEMENTATION_NARRATION[phase](step), step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  }
  if (EDGE_CASES[scene.id]) return [{ title: scene.title, narration: EDGE_CASES[scene.id].text }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
