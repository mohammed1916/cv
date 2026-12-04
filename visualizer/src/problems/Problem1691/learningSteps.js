// Pure narration and example data for the guided story. No JSX in this file.
// Every beat is 2 to 4 sentences. Trace beats come from the frames of the same run the walkthrough uses.

export const examples = [
  { label: 'Mixed stack', input: '[[4,2,6],[3,5,1],[2,2,2],[5,4,3]]' },
  { label: 'Equal boxes', input: '[[3,3,3],[3,3,3],[3,3,3]]' },
  { label: 'Single box', input: '[[9,2,5]]' },
  { label: 'Turned boxes', input: '[[5,1,4],[2,6,3]]' },
  { label: 'Fits two sides, not three', input: '[[1,1,5],[2,2,4]]' },
  { label: 'Nested chain', input: '[[1,2,3],[2,3,4],[3,4,5]]' },
];

const byLabel = label => examples.find(e => e.label === label).input;

// Requirement scenes that need a concrete input get one here. Scenes not listed use no example.
export const edgeExamples = {
  'single-box': byLabel('Single box'),
  'equal-boxes': byLabel('Equal boxes'),
  rotations: byLabel('Turned boxes'),
  'strict-fit': byLabel('Fits two sides, not three'),
  incomparable: byLabel('Turned boxes'),
  'nested-chain': byLabel('Nested chain'),
  'order-matters': byLabel('Nested chain'),
  'input-limits': byLabel('Mixed stack'),
};

// Narration for scenes that do not replay the trace.
const TEXT = {
  'input-output': 'You receive a list of boxes, and each box has three sides. The answer is the largest total height of one stack, where each box sits on a box it fits under. The output is a single whole number.',
  'expected-output': 'A box can be turned, so any of its three sides may act as its height. A stack is a list of boxes, and its height is the sum of their chosen heights. The answer is the tallest of all valid stacks.',
  'single-box': 'One box has no partner, so the answer is its tallest side. Because the box can be turned, the height is the largest of its three numbers. For the input [9,2,5] that gives 9.',
  'equal-boxes': 'A box may sit on an identical box, because the fit test uses less than or equal on every side. Three identical 3 x 3 x 3 boxes stack to height 9. Equal sides count as fitting.',
  rotations: 'Each box can be turned in any direction, so we first sort its sides from smallest to largest. After sorting, the fit test is one comparison per side. The two boxes in this example never fit, so only the taller single box counts, giving 6.',
  'strict-fit': 'A box must fit under the one beneath it on all three sides, not just on two. The boxes [1,1,5] and [2,2,4] agree on two sides, but the height 5 does not fit under 4. So the answer is 5, not 9.',
  incomparable: 'Two boxes can be incomparable, meaning each is larger than the other on some side. Neither can join the other in a stack. The answer then comes from the single box with the taller sorted height, which is 6 here.',
  'nested-chain': 'When each box fits under the next, the whole list forms one stack. Its height is the sum of the heights, here 3 + 4 + 5 = 12. A nested chain uses every box, so it is the best case.',
  'order-matters': 'After sorting, each box is at least as large on every side as the one before it. So the size of the boxes fixes the order of any stack. We only need to check each box against the boxes that come earlier in the sorted list.',
  'input-limits': 'The input must be a list of 1 to 20 boxes, and each side must be a whole number from 1 to 100. Any other input gets an error message instead of a run. The Mixed stack example is within these limits.',
  'sorted-sides': 'Turning a box does not change its sides, so sorting its three numbers gives one fixed form. Comparing two boxes now needs only three checks in sorted order. This removes the choice of orientation from every later test.',
  'lex-order': 'After every box is sorted, we sort the boxes themselves. If one box fits under another, it never comes later in this order. So every chain we build is read in a consistent direction.',
  'extend-stack': 'For each box, the best stack that ends on it is either the box alone or the best earlier stack it fits on, plus its own height. This is a longest-chain dynamic programme over the sorted list. Each step only looks back at boxes already settled.',
  'brute-force': 'Try every subset of boxes and every order, check each neighbour, and keep the tallest valid stack. This is correct, but the number of orders grows factorially with the box count. It is useful as a checker on tiny inputs only.',
  'greedy-tallest': 'Repeatedly place the tallest box that still fits on top. This is quick, but a choice made early can block a taller stack later. So the greedy total is not always the best answer.',
  'sorted-dp': 'Sort each box and the list of boxes, then keep the best stack ending at each box. Each box checks the earlier boxes once, which is O(n^2) comparisons after sorting. Every compatible chain is considered without trying every order.',
  'chosen-approach': 'We choose the sorted dynamic programme: sort each box, sort the boxes, and extend stacks. It is exact, because each box checks every earlier box it could sit on. The cost is O(n^2) comparisons after the sort.',
};

// Why each trace phase happens, spoken before the frame's own message.
const WHY = {
  sort: 'Turning a box is allowed, so its sides are sorted first, which fixes one form for every box.',
  order: 'Sorting the boxes lexicographically puts any box that fits under another before it.',
  extend: 'Each box is tried on top of every earlier box it fits, and the tallest stack wins.',
  done: 'The answer is the tallest stack that ends at any box, so we take the largest best value.',
};

const TRACE = ['sort', 'order', 'extend', 'done'];

// Returns the beats for one scene. Implementation scenes filter the trace frames by phase.
export function getLearningSteps({ scene, run }) {
  if (TRACE.includes(scene.id)) {
    if (!run) return [];
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: `${WHY[scene.id]} ${step.message}`.trim(), step }));
  }
  const text = TEXT[scene.id];
  if (!text) return [];
  return [{ title: scene.title, narration: text }];
}
