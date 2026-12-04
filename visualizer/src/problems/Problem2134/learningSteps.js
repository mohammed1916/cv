// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  noOnes: [0, 0, 0, 0],
  allOnes: [1, 1, 1],
  singleOne: [1],
  linearGroup: [0, 0, 1, 1, 0, 0],
  wrapContiguous: [1, 0, 0, 1, 1],
  oppositePair: [1, 0, 1, 0],
}

// Each implementation scene draws its beats from the trace frames of one phase.
const FRAME_PHASES = {
  'window-size': ['count'],
  'first-window': ['start'],
  'slide-window': ['slide'],
  'result': ['done'],
}

const TEXT = {
  'input-output': 'The input is a circular array of 0s and 1s, with 1 to 30 values. The output is the fewest swaps that bring every 1 into one block, where the last position is treated as adjacent to the first. A swap exchanges two values anywhere in the array.',
  'expected-answer': 'The answer is a count of swaps, not a new array. For the current input, the answer below is what the trace will return.',
  'circular-rule': 'Because the array is a circle, a block may start near the end and continue at the front. Only the number of ones matters for the block length, and the answer is the number of ones that must move into the block. Every zero inside the block is one swap.',
  'intuition-window': 'Let k be the number of ones. The final block is a window of exactly k consecutive positions on the circle. Counting the ones already inside a window tells you how many swaps that window would need.',
  'intuition-slide': 'Moving the window one step to the right removes one value on the left and adds one value on the right. Only those two values can change the count, so each move is a constant-time update.',
  'intuition-count': 'Swaps equal k minus the most ones any single window can hold. A window holding many ones leaves few ones outside to move in.',
  'alt-brute': 'A direct method checks every starting position, and for each one counts the ones in its window of length k. That is correct, but each window is recounted from scratch.',
  'alt-prefix': 'Prefix sums over the doubled array give the number of ones in any window in constant time. This also works, but it needs an extra array of running totals.',
  'alt-complement': 'Minimising the zeros inside a window is an equivalent view, since window length is fixed at k. It leads to the same sliding update, with the roles of 0 and 1 swapped.',
  'chosen-strategy': 'Slide one window of length k around the circle, keeping a running count of the ones inside. The answer is k minus the best count, so the method needs one pass and O(1) extra space.',
  'edge-no-ones': 'With no ones there is nothing to group, so no swap is needed. The trace returns zero before it slides any window.',
  'edge-all-ones': 'With only ones, the block is already complete. Every window holds all k ones, so the answer is zero.',
  'edge-single-element': 'A single value is trivially grouped. The window length equals the array length, so there is nothing outside it.',
  'edge-already-grouped': 'The ones sit in one block without needing the wraparound. The best window is that block, so no ones lie outside and the answer is zero.',
  'edge-wraparound-group': 'The ones at both ends are neighbours on the circle, so they already form one block across the seam. The window that wraps the seam holds all of them, and the answer is zero.',
  'edge-opposite-ones': 'Two ones on opposite sides of a four-value circle cannot share a window of length two. The best window holds one of them, so one swap is needed.',
  'edge-ones-at-ends': 'The ones at the ends of the array are adjacent on the circle, so no swap is needed for them. This shows the circle matters, not the array edges.',
  'edge-seam-swap': 'When the best window wraps past the last position, the swap that finishes the block also crosses the seam. The window is still a contiguous circular range, so the formula is unchanged.',
}

const EDGE_EXAMPLE = {
  'edge-no-ones': 'noOnes',
  'edge-all-ones': 'allOnes',
  'edge-single-element': 'singleOne',
  'edge-already-grouped': 'linearGroup',
  'edge-wraparound-group': 'wrapContiguous',
  'edge-opposite-ones': 'oppositePair',
  'edge-ones-at-ends': 'wrapContiguous',
  'edge-seam-swap': 'oppositePair',
}

// Each beat is one frame of the trace (implementation scenes) or one text beat (every other scene).
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${TEXT_FOR_PHASE[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${TEXT_FOR_PHASE[scene.id]} This input does not reach this phase, so the trace skips it.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

const TEXT_FOR_PHASE = {
  'window-size': 'The window must be as long as the number of ones. Counting them fixes the length of every window we will test.',
  'first-window': 'Start with the window at position zero and count the ones inside it. This count is the baseline for the slide.',
  'slide-window': 'Move the window one position to the right, wrapping at the end of the array. Only the value leaving on the left and the value entering on the right change the count.',
  'result': 'Once every window is checked, the best window is known. Each one outside that window must be swapped in.',
}

export { EDGE_EXAMPLE }
