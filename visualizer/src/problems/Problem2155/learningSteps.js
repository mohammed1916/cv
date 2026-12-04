// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example below is authored for this tutorial; none is copied from a problem statement.

export const edgeExamples = {
  zerosOnly: [0, 0, 0],
  onesOnly: [1, 1, 1],
  singleOne: [1],
  tieEnds: [1, 0],
  tieMiddle: [0, 1, 0, 1],
  longest: [1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 0, 1, 1],
}

// Trace frame phase for each implementation scene. Frames carry `phase`, so the filter reads that field.
const FRAME_PHASES = {
  'impl-start': ['start'],
  'impl-score': ['score'],
  'impl-move': ['move'],
  'impl-done': ['done'],
}

const TEXT = {
  'input-output': 'The input is a JSON array of 1 to 40 values, and each value is 0 or 1. The output is every split index that reaches the highest score. Splits run from 0, before the first element, to n, after the last.',
  'expected-answer': 'The answer is the list of split indices with the best score, in increasing order. Several indices can tie, so the answer is a list rather than a single number.',
  'split-rule': 'A split at index i gives zeros before i plus ones from i onward. Moving one element from the right side to the left side changes the score by a single point. Every split can therefore be scored from the one before it.',
  'running-score': 'Start at split 0 with the score equal to the total number of ones. Each element that moves left changes the score by one point, so the scores can be tracked with two counters. Each split is then compared with the best score so far.',
  'one-element-moves': 'When a zero moves left, the score gains one point because that zero now counts as a zero on the left. When a one moves left, the score loses one point because that one no longer counts on the right. The two counters carry the whole update.',
  'incremental-update': 'Recomputing a split from scratch would scan the array again for each split. Updating from the previous split costs constant work, so one pass over the array scores all splits.',
  'brute-force-count': 'The direct method counts zeros and ones for every split separately. That is simple and correct, but each split rescans the array, so the work grows with the square of the length.',
  'prefix-sums': 'Precompute how many zeros lie before each index and how many ones lie from each index onward. Each split then reads two stored numbers. This is linear in time, but it stores two extra arrays.',
  'running-counts': 'Keep only the two counters and the best score while sweeping the splits once. This is linear in time with constant extra space. It is the method the visualizer runs.',
  'chosen-strategy': 'Sweep the split from left to right with running counts. Update the score by one point per element and keep every index that reaches the best score. One pass gives all answers.',
  'edge-empty-rejected': 'The problem needs at least one value, and the visualizer rejects an empty array before any step runs. With no split scores there is nothing to compare, so no answer is produced.',
}

// Requirement edge cases. Each names one authored example; the scene shows its result from the trace.
export const EDGE_SCENES = {
  'edge-all-zeros': { example: 'zerosOnly', text: 'When every value is zero, every element moves left and adds a point. The best split is the last one, after all the values.' },
  'edge-all-ones': { example: 'onesOnly', text: 'When every value is one, the score only falls as elements move left. The best split is index 0, before any element.' },
  'edge-single-element': { example: 'singleOne', text: 'A single one gives the best score at split 0, where the one still counts on the right. A single zero would instead win at split 1.' },
  'edge-tie-ends': { example: 'tieEnds', text: 'Two different splits can tie for the best score. Here the split before the first element and the split after the last element both reach the same score.' },
  'edge-several-best': { example: 'tieMiddle', text: 'Several indices can reach the best score, and all of them belong in the answer. The sweep keeps a list and adds every index that equals the best score.' },
  'edge-longest-input': { example: 'longest', text: 'The longest allowed input has 40 values. The sweep still makes one pass, so the work grows linearly with the length.' },
  'edge-score-steps': { example: 'tieMiddle', text: 'This example shows how the score changes from one split to the next. Each step moves one element, so the score goes up by one for a zero and down by one for a one.' },
  'edge-empty-rejected': { example: null, text: TEXT['edge-empty-rejected'] },
};

export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id];
  if (phases) {
    if (!run) return [];
    const steps = run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase));
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }));
    return [{ title: scene.title, narration: `This step is not reached for the current input.` }];
  }
  if (EDGE_SCENES[scene.id]) return [{ title: scene.title, narration: EDGE_SCENES[scene.id].text }];
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
