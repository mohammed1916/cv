// Pure learning-scene data for Problem 1619. No JSX here: the component lives in LearningScenes.jsx.
// Every narration is written for this solver's mechanics: sort, drop k from each end by position, average the rest.

// Inputs for the edge-case scenes. Each one is authored for this guide (not taken from any statement).
export const edgeExamples = {
  'edge-equal-values': JSON.stringify({ arr: Array(20).fill(7) }),
  'edge-two-outliers': JSON.stringify({ arr: [1000, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 0] }),
  'edge-ordered-twenty': JSON.stringify({ arr: Array.from({ length: 20 }, (_, i) => 20 - i) }),
  'edge-forty-values': JSON.stringify({ arr: Array.from({ length: 40 }, (_, i) => (i * 13) % 41) }),
};

const kOf = run => (run?.input?.arr?.length ?? 0) / 20;

// Narration for scenes whose text does not depend on the trace. Each beat is two to four sentences.
const TEXT = {
  'input-output': [
    'The input is an array of integers, and its length is 20 or 40. Every value is between 0 and 1000.',
    'The output is one number: the mean of the values that remain after the ends are trimmed.',
  ],
  'expected-result': [
    'Line the values up from smallest to largest. Remove the k smallest and the k largest, where k is five percent of the length.',
    'Average only what is left, so the answer is the mean of the middle ninety percent.',
  ],
  'length-rule': [
    'The length must be 20 or 40, so that five percent of it is a whole number of values.',
    'The input parser rejects any other length before the solver runs.',
  ],
  'value-rule': [
    'Every value is an integer from 0 to 1000. Whole numbers keep the sum exact and the trace easy to follow.',
    'Values outside that range are rejected by the parser.',
  ],
  'five-percent-rule': [
    'Five percent of the length gives k, the count to drop from each end. For 20 values k is 1, and for 40 values k is 2.',
    'Exactly k values leave from the bottom and exactly k from the top.',
  ],
  'positional-trim-rule': [
    'The trim removes positions, not values. After sorting, the first k slots and the last k slots are the ones dropped.',
    'If a value repeats, only the copies sitting in those end slots leave, so the number removed is always exactly 2k.',
  ],
  'denominator-rule': [
    'After trimming, n minus 2k values remain. The mean divides the sum of those kept values by n minus 2k.',
    'Dividing by the full length n would pull the answer toward zero, which is wrong.',
  ],
  'edge-equal-values': [
    'When many values are equal, the trim still removes exactly k from each end by position.',
    'Here every value is 7, so the mean must be 7 whichever copies are dropped. The check is that equal values are not all removed by value.',
  ],
  'edge-two-outliers': [
    'A single very large value and a single very small value sit at the two ends after sorting.',
    'Both are exactly the values the k-from-each-end rule removes, so the mean is taken over the middle values only.',
  ],
  'edge-ordered-twenty': [
    'This input is in descending order, so it must be sorted before any trimming can happen.',
    'Once sorted, one value leaves each end and 18 values remain. The trim depends on sorted position, not on where a value sat in the input.',
  ],
  'edge-forty-values': [
    'With 40 values, k is 2, so two values leave each end and 36 remain.',
    'The count removed scales with the length, and the denominator is 36, not 40.',
  ],
  'intuition-tails': [
    'Sorting makes both tails easy to find: they are the first k and the last k positions.',
    'Without sorting you would have to search for the smallest and largest values again and again. After one sort, the trim is just a choice of slice.',
  ],
  'intuition-positions': [
    'Trimming by position keeps the rule exact when values repeat. A value at a boundary is handled by where it sits in the sorted order.',
    'That is why exactly 2k values are removed every time.',
  ],
  'intuition-mean-of-middle': [
    'The mean of the middle is the sum of the middle divided by how many middle values there are.',
    'Once the slice is chosen, the sum is one pass over the kept values, and the answer is that total divided by the kept count.',
  ],
  'alt-repeated-scan': [
    'Repeatedly find the current smallest and largest value, remove each one, and repeat k times for each end.',
    'Every removal scans the remaining values, so the work grows like n times k. It is correct, but it repeats work that one sort does once.',
  ],
  'alt-counting': [
    'Values are integers from 0 to 1000, so you can count how many times each value appears.',
    'Walk the counts from the bottom to drop k values, then from the top to drop k values. This avoids comparing values, but it needs 1001 counters.',
  ],
  'alt-select': [
    'A selection method can locate the k-th smallest and k-th largest value without fully sorting.',
    'The difficulty is ties: the cut must be made by rank, so equal values at a boundary need careful handling.',
  ],
  'chosen-strategy': [
    'Sort once, slice off k values from each end, and average what remains.',
    'Sorting costs n log n, which is quick at these sizes. The slice keeps the rule by position, and the average divides by the kept count.',
  ],
};

const IMPLEMENTATION = {
  'impl-start': 'start',
  'impl-sort': 'sort',
  'impl-trim': 'trim',
  'impl-sum': 'sum',
  'impl-done': 'done',
};

const TRIM_NOTE = {
  trim: 'The loop works through the k bottom slots, then the k top slots, and each removal is recorded by position.',
  sort: 'Sorting puts the smallest values at the front and the largest at the back, so the tails sit at known positions.',
  sum: 'The kept values are the slots from k up to n minus k, and each one is added to the running total.',
  start: 'The solver reads the length and computes k as n divided by 20. This k is how many values are dropped from each end.',
  done: 'The total is divided by the kept count, not by the original length, which is what makes this a mean of the middle.',
};

// Beats for one scene. Implementation scenes take their beats only from the matching trace frames.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION[scene.id];
  if (phase) {
    if (!run) return [];
    const frames = run.frames.filter(frame => frame.phase === phase);
    return frames.map(frame => ({
      title: scene.title,
      narration: `${frame.message} ${TRIM_NOTE[phase]}`,
      step: frame,
    }));
  }
  const lines = TEXT[scene.id];
  if (!lines) return [{ title: scene.title, narration: scene.title + '.' }];
  if (scene.id === 'length-rule' && run) {
    return [{ title: scene.title, narration: `The current input has ${run.input.arr.length} values, so k is ${kOf(run)}. ${lines.join(' ')}` }];
  }
  return [{ title: scene.title, narration: lines.join(' ') }];
}
