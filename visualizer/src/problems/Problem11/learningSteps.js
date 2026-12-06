// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  twoWalls: [5, 2],
  equalWalls: [4, 4, 4],
  zeroWalls: [0, 6, 0, 7],
  allZero: [0, 0, 0, 0],
  tallMiddle: [3, 1, 8, 1, 3],
  tallEnds: [9, 2, 5, 9],
}

// Each implementation scene shows the trace frames of one phase of the algorithm.
const TRACE_PHASE = {
  'impl-setup': 'start',
  'impl-area': 'compute',
  'impl-move': 'move',
  'impl-return': 'done',
}

const TEXT = {
  'problem-input-output': 'The input is an array of heights, one per vertical line, with 2 to 50 values in this visualizer. The output is the largest amount of water that two of those lines can hold together with the x-axis. Each pair is a container, so the answer is a single number.',
  'problem-expected-answer': 'For the current heights, the answer is the largest container area found by checking pairs of walls. Each area is the distance between the two walls times the shorter of the two heights. The answer is that largest area.',
  'requirement-water-rule': 'A container is made of two walls and the floor between them. The water level is set by the shorter wall, because water spills over a shorter wall first. So the area is the width between the walls multiplied by the shorter height.',
  'edge-two-walls': 'The smallest valid input has two walls, so there is exactly one container. Its width is one and its height is the shorter wall. The answer is that single area.',
  'edge-equal-walls': 'When two walls have the same height, the shorter-wall rule does not choose one side, so either pointer may move. The algorithm moves the right pointer here, and the answer is still the best area found over all pairs.',
  'edge-zero-wall': 'A zero-height wall holds no water, so any container that uses it has area zero. The other pairs still count, so a zero wall only removes itself from consideration.',
  'edge-all-zero': 'If every height is zero, every container has area zero. The algorithm still checks the pairs as usual, and the final answer is zero.',
  'edge-shorter-wall': 'In this example the wall at index 1 is only two high, so every container that uses it is limited to height two. Keeping it while moving the other wall inward cannot raise its level, so it can be discarded.',
  'edge-tall-middle': 'A tall wall in the middle does not help when the outer walls are short. The width is smaller for any pair that uses it against an inner partner, so the widest pair at the ends can still be the best.',
  'edge-widest-ends': 'Here the two tall walls at the ends form the widest container, and they are both tall. The first pair checked is the widest one, so it can set the answer straight away.',
  'edge-repeated-height': 'Repeated heights mean ties at the pointers. A tie still moves one pointer inward, and the answer is the best area over every pair the pointers visit.',
  'intuition-widest-start': 'Start with the widest possible container, the pair at the two ends. Its width is the largest possible, so any better container must trade some width for height. The rest of the search is about finding such a trade.',
  'intuition-shorter-wall': 'The water level is set by the shorter wall. Moving the taller wall inward keeps the same limit and shrinks the width, so that move can never help. Only moving the shorter wall can raise the limit.',
  'intuition-shrink-inward': 'So the shorter wall is discarded and the search moves inward from it. Each step checks one new pair and removes one wall, so the whole search takes one pass over the array.',
  'alt-all-pairs': 'Checking every pair of walls is simple and always correct. It looks at about n squared pairs, which becomes slow when there are many lines. It is the baseline to beat.',
  'alt-move-both': 'Moving both pointers at each step looks like a faster search, but it can skip the best container. The pointer on the taller side must be kept, so moving one side at a time is required.',
  'alt-two-pointers': 'Two pointers from the ends, moving the shorter wall inward, check each useful pair once. This gives a linear pass and keeps the answer correct because discarded walls can never help again.',
  'select-two-pointers': 'The chosen method is two pointers from the ends. It keeps the correctness of checking every pair while doing one pass over the array, so it is linear in the number of walls.',
}

// Scenes that draw from one edge example or a text beat. Each returns a single narrated beat.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message ?? ''}`.trim(), step }))
    return [{ title: scene.title, narration: `This input has no ${phase} step, so the scene is skipped.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
