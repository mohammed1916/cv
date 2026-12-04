// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from a statement.
export const edgeExamples = {
  pair: [4, 6],
  repeated: [1, 1, 3, 3],
  failedCandidate: [1, 2, 3, 5, 6, 7],
  unsorted: [9, 3, 7, 5],
  oddGap: [1, 2, 3, 4],
  zeroGap: [5, 5, 7, 7],
}

// Scene id -> the trace phase whose frames it shows.
const IMPLEMENTATION = {
  'sort-list': 'sort',
  'try-partner': 'candidate',
  'pair-up': 'pair',
  'dead-end': 'fail',
  result: 'done',
}

const PHASE_TEXT = {
  sort: 'Sorting puts every lower value before its partner, so the smallest value is the first candidate lower value.',
  candidate: 'The smallest value is a lower value, and its partner gives the gap 2k. The gap must be positive and even.',
  pair: 'Take the lowest unused value and remove the value 2k above it. Each completed pair gives one original value at the midpoint.',
  fail: 'The partner needed for the lowest value is missing, so this k is rejected and the next candidate is tried.',
  done: 'The completed pairs form the original array, or the result is empty when no k works.',
}

const NO_FRAME = {
  'sort-list': 'Sorting always runs, so this step is shown for every input.',
  'try-partner': 'No positive even gap exists from the smallest value, so no candidate is tried and the result is empty.',
  'pair-up': 'No candidate reaches a pairing step for this input, so there is no pair to build.',
  'dead-end': 'No candidate fails for this input, so the dead-end step does not run. The first candidate that completes is the answer.',
  result: 'The result step always runs and returns the recovered array, or an empty array when no k works.',
}

const TEXT = {
  'input-output': 'The input is an even-length list of integers from 1 to 1000, with at most 20 values, given as JSON. The output is the original array, which has half as many values.',
  'expected-answer': 'The answer is the original array for this input. If no array fits, the answer is empty.',
  'pairing-rule': 'Each original value x produces a lower observation x - k and a higher observation x + k. The smallest observation must be a lower value, and its partner is exactly 2k above it. Once k is known, every other observation is forced into a pair.',
  'edge-two-values': 'Two observations form one pair, so they recover exactly one midpoint. The gap between them must be even and positive, and the midpoint is the average. The example [4, 6] gives the original [5].',
  'edge-repeated': 'Equal observations are counted, not merged. Each copy of the lowest value needs its own copy of the value 2k above it. The example [1, 1, 3, 3] gives [2, 2].',
  'edge-failed-candidate': 'A smaller even gap can look right and still fail later, when some needed partner is missing. The procedure must then try the next candidate. The example [1, 2, 3, 5, 6, 7] rejects gap 2 and recovers [3, 4, 5].',
  'edge-unsorted': 'The input order is arbitrary, so sorting comes first. Without sorting, the smallest observation would not be known. The example [9, 3, 7, 5] sorts to [3, 5, 7, 9] and gives [4, 8].',
  'edge-odd-gap': 'A candidate whose gap is odd cannot come from a single k, so it is skipped. Only even gaps give an integer k. The example [1, 2, 3, 4] skips the gap 1 and recovers [2, 3].',
  'edge-zero-gap': 'A candidate equal to the smallest value has gap zero, which is not a positive k, so it is skipped. The example [5, 5, 7, 7] skips zero and recovers [6, 6].',
  'edge-max-value': 'Values reach 1000, so the sums and gaps stay inside the input domain. The pair [998, 1000] has gap 2, which gives k = 1 and the original [999].',
  'edge-empty': 'An empty array has no observations, so there is nothing to recover. The visualizer rejects it before any step runs, and an input needs at least two values.',
  'lowest-is-lower': 'Every pair has one lower and one higher observation, so the smallest observation overall must be a lower value. Nothing smaller exists to be its partner. This fixes which value to start from.',
  'gap-gives-k': 'A lower value and its higher partner differ by 2k, so the gap between them reveals k. Trying each remaining value as the partner gives each possible k once. Only positive even gaps are worth checking.',
  'greedy-bottom': 'After k is fixed, the smallest unused value must be a lower value, because any value below it has already been paired. Pairing from the bottom is therefore forced, not a guess.',
  'try-every-matching': 'A brute-force search could try every way to split the observations into pairs. It is correct, but the number of matchings grows very quickly with the input size.',
  'try-every-k': 'A search over every k from 1 to 500 with a greedy pass is also correct. It repeats the same pass for many values of k, even when the smallest value rules most of them out.',
  'sorted-halves': 'Pairing the lower half of the sorted values with the upper half is quick. It only works when every pair shares one gap, which the input does not guarantee, so it must still be checked.',
  'chosen-strategy': 'Sort the observations, try each positive even gap from the smallest value, and pair greedily with a count map. The first candidate that pairs completely gives the answer.',
};

// Narration for each guided beat. Implementation scenes draw one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION[scene.id];
  if (phase) {
    const steps = (run?.frames ?? []).filter(frame => frame.phase === phase || frame.kind === phase);
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[phase]} ${step.message}`, step }));
    return [{ title: scene.title, narration: NO_FRAME[scene.id] }];
  }
  if (scene.id === 'expected-answer' && run) {
    const answer = run.result?.length ? `[${run.result.join(', ')}]` : 'empty';
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this input the answer is ${answer}.` }];
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
