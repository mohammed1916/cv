// Pure data and narration for the guided story. No JSX here: the picture lives in LearningScenes.jsx.

// Authored edge cases. Each requirement scene shows one of these arrays.
export const edgeCases = [
  { id: 'already-sorted', title: 'Already sorted', input: [0, 2, 2, 5], text: 'When the array is already non-decreasing, nothing has to go. The answer is 0, and the scan proves it by finding no break at all.' },
  { id: 'single-value', title: 'One value', input: [7], text: 'A single value is always sorted, so the answer is 0. There is no pair of neighbours that could be out of order.' },
  { id: 'strictly-descending', title: 'Strictly descending', input: [9, 7, 4, 2], text: 'When every value is smaller than the one before it, only one element can stay. Removing the other three values leaves a sorted array of length one.' },
  { id: 'one-dip', title: 'One dip', input: [1, 5, 2, 3, 8], text: 'A single value that breaks the order can be removed on its own. Here the block of length one at index 1 is enough to leave a sorted array.' },
  { id: 'equal-boundary', title: 'Equal values at the join', input: [3, 3, 3, 1, 3, 3], text: 'Equal neighbours count as sorted, so a prefix value may sit right before a suffix value of the same size. The join only needs the prefix end to be less than or equal to the suffix start.' },
  { id: 'whole-prefix-or-suffix', title: 'Remove a whole side', input: [8, 0, 4, 4, 1, 9], text: 'The removed block may begin at index 0 or end at the last index. Then one whole side of the array is removed, and the other side is kept as it is.' },
  { id: 'contiguous-block', title: 'One contiguous block', input: [5, 1, 6, 2, 7, 3, 8], text: 'The removed part must be one unbroken run of positions. Values cannot be skipped in the middle and kept, so the answer counts every position between the two kept sides.' },
  { id: 'shortest-wins', title: 'Shortest block wins', input: [2, 6, 1, 5, 3, 9, 4], text: 'Many blocks may work, and the question asks for the shortest one. The solver compares every valid join and keeps the smallest gap it finds.' },
];

export const edgeExamples = edgeCases.slice(0, 6).map(({ title, input }) => ({ label: title, input: JSON.stringify(input) }));

const EDGE_TEXT = Object.fromEntries(edgeCases.map(e => [e.id, e]));

// Implementation scenes: one per trace phase. Each leads with a plain sentence, then the frame's own message.
const LEAD = {
  start: 'Nothing is removed yet; the solver sets up its pointers before it scans.',
  suffix: 'Scan from the right end: while each value is no larger than the one after it, the sorted suffix keeps growing.',
  prefix: 'Scan from the left end in the same way to find where the sorted prefix stops.',
  pair: 'Two pointers test whether the prefix value at i can sit directly before the suffix value at j.',
  done: 'Every candidate join has been compared, so the best block found is the answer.',
};

const TEXT = {
  'input-output': 'You get an array of small digits. You return how many values to remove from one contiguous block so the rest is non-decreasing.',
  'expected-result': 'A valid answer is a single number: the length of the shortest block. Removing a block of that length must leave the other values in order.',
  'two-ends': 'The kept values form a sorted prefix at the left and a sorted suffix at the right. The removed block sits between them.',
  'two-pointers-idea': 'Find how far each end is already sorted. Then join the two ends with the smallest gap that still keeps the order.',
  'join-rule': 'A prefix value and a suffix value can touch only when the prefix value is no larger than the suffix value. Otherwise the join is invalid.',
  'try-every-block': 'The obvious method tries every block, from shortest to longest, and checks what is left. That takes cubic time for each attempt, which is slow for long arrays.',
  'keep-one-side': 'Keeping only the sorted prefix, or only the sorted suffix, is not enough. The best answer can keep values from both ends.',
  'two-ends-join': 'Measure both sorted ends once, then move two pointers forward to find the smallest valid join. Each pointer only moves right, so the scan takes linear time.',
  'chosen-approach': 'Use the two-ends join with two forward pointers. It finds the smallest removal in one pass after the two ends are measured.',
};

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const id = scene.id;
  if (EDGE_TEXT[id]) return [{ title: scene.title, narration: EDGE_TEXT[id].text }];
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id] }];
  const phase = { 'impl-start': 'start', 'impl-suffix': 'suffix', 'impl-prefix': 'prefix', 'impl-pair': 'pair', 'impl-done': 'done' }[id];
  if (phase) {
    const frames = run.frames.filter(f => f.phase === phase);
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${LEAD[phase]} ${step.message}`, step }));
    return [{ title: scene.title, narration: `${LEAD[phase]} This trace has no ${phase} step for this input, so the solver moves on.` }];
  }
  if (id === 'walkthrough') return [];
  return [{ title: scene.title, narration: scene.title }];
}
