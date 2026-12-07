// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: [[3, 7]],
  touching: [[2, 4], [4, 6]],
  contained: [[1, 10], [3, 5]],
  unsorted: [[8, 9], [1, 3], [2, 5]],
  disjoint: [[1, 2], [4, 5], [7, 8]],
  chain: [[1, 3], [2, 5], [4, 8]],
  equalStarts: [[2, 3], [2, 7]],
}

// Expected merged lists for the examples above, checked by the node tests against an independent oracle.
export const edgeAnswers = {
  single: [[3, 7]],
  touching: [[2, 6]],
  contained: [[1, 10]],
  unsorted: [[1, 5], [8, 9]],
  disjoint: [[1, 2], [4, 5], [7, 8]],
  chain: [[1, 8]],
  equalStarts: [[2, 7]],
}

// Which authored example each edge scene draws.
export const EDGE_FOR_SCENE = {
  'edge-single-interval': 'single',
  'edge-touching-ends': 'touching',
  'edge-contained': 'contained',
  'edge-unsorted-input': 'unsorted',
  'edge-all-disjoint': 'disjoint',
  'edge-chain-merge': 'chain',
  'edge-equal-starts': 'equalStarts',
}

// Trace phase that feeds each implementation scene (see storyGuide.json).
export const SCENE_PHASE = {
  'input-order': 'init',
  'sort-by-start': 'sorted',
  'take-next': 'eval',
  'compare-last-end': 'check',
  'append-block': 'append',
  'extend-block': 'merge',
  'return-result': 'done',
}

const TRACE_TEXT = {
  'input-order': 'The intervals arrive in the order the input gives them. That order says nothing about which intervals touch.',
  'sort-by-start': 'Sorting by start moves intervals that can overlap next to each other. The merged list starts empty.',
  'take-next': 'The loop takes the next interval in sorted order. It can only reach back to the most recent merged block.',
  'compare-last-end': 'The condition compares the last merged end with this start. A smaller end means a gap; otherwise the intervals share a point.',
  'append-block': 'With a gap before this interval, no merged block can reach it. It is appended as a new block.',
  'extend-block': 'The last merged block and this interval touch or overlap, so the block grows to the larger of the two ends.',
  'return-result': 'Every interval has been appended or merged into the last block. The merged list is the answer.',
}

const TEXT = {
  'input-output': 'The input is a list of [start, end] pairs in any order. The output is a list of intervals where every group that overlaps or touches is combined into one. The output intervals do not overlap each other.',
  'expected-answer': 'For the current input, the merged list is shown below. Each output interval covers exactly the points covered by its group. The list is ordered by start.',
  'rule-closed-overlap': 'Intervals are closed, so both endpoints belong to them. Two intervals merge when they share at least one point, which includes touching at an endpoint. A gap of any size keeps them apart.',
  'edge-single-interval': 'With one interval there is nothing to merge. The answer is that same interval. The loop appends it and returns.',
  'edge-touching-ends': 'Here one interval ends at 4 and the next starts at 4. They share that point, so they become one interval. The answer is [2, 6].',
  'edge-contained': 'The second interval sits inside the first. Merging must not shorten the block, so the end stays at the larger value. The answer is [1, 10].',
  'edge-unsorted-input': 'The input is not in order of start. After sorting, [1, 3] and [2, 5] become neighbours and merge. The interval [8, 9] stays separate.',
  'edge-all-disjoint': 'No two intervals share a point here. Every interval becomes its own block. The answer has the same number of intervals as the input.',
  'edge-chain-merge': 'The first and last intervals do not overlap each other directly. The middle one links them, so all three merge into one block. Merging must therefore carry the running end forward.',
  'edge-equal-starts': 'Two intervals start at the same point. They always overlap, and the merged end is the larger end. The answer is [2, 7].',
  'sort-brings-neighbours': 'After sorting by start, intervals that overlap sit next to each other. An interval cannot overlap a block that ends before an earlier, separate block. This is why one pass is enough after the sort.',
  'only-last-block': 'Once the list is sorted, each new interval can only reach the most recent merged block. All earlier blocks end before that block starts. So only one end value has to be compared.',
  'keep-larger-end': 'When an interval joins a block, the block end becomes the larger of the two ends. An interval inside the block leaves the end unchanged. A longer interval pushes it further right.',
  'compare-every-pair': 'One approach checks every pair of intervals and joins any two that overlap, repeating until nothing changes. It is correct but can repeat many passes. The number of pair checks grows with the square of the list length.',
  'coverage-line': 'Another approach marks every covered point on a number line and reads off the covered runs. It is easy to check by hand. Its cost depends on the size of the coordinates, not on the number of intervals.',
  'sort-and-sweep': 'The third approach sorts by start and sweeps once, keeping only the last merged block. Each interval is compared one time after the sort. The sort costs O(n log n) and the sweep costs O(n).',
  'chosen-strategy': 'Sort by start, then sweep once and either append a new block or extend the last one. The sort dominates the cost at O(n log n). The extra space is the output list.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = SCENE_PHASE[scene.id]
  if (phase) {
    if (!run?.frames) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${TRACE_TEXT[scene.id]} ${frame.message}`, frame }))
    return [{ title: scene.title, narration: `No interval in the current input needs this step, so it is skipped. The next scene continues the same trace.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
