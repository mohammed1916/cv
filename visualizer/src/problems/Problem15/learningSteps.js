// Scene-to-frame mapping for the guided story. Pure JS with no JSX, so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. None is copied from a problem statement.
export const edgeExamples = {
  minimum: [4, -1, -3],
  noSolution: [1, 2, 4, 8],
  allZero: [0, 0, 0, 0],
  repeated: [-2, 1, -2, 1, -2, 1, 2],
  mixedUnsorted: [5, -8, 0, -3, 8, -5, 3],
  extreme: [100000, -100000, 0, 99999, -99999],
}

// Implementation scenes draw their beats from these trace phases.
const PHASE_SCENES = {
  'phase-sort': ['sort'],
  'phase-fix-i': ['fix_i'],
  'phase-skip-i': ['skip_i'],
  'phase-calc': ['calc'],
  'phase-found': ['found'],
  'phase-move-l': ['move_l'],
  'phase-skip-l': ['skip_l'],
  'phase-move-r': ['move_r'],
  'phase-done': ['done'],
}

const PHASE_EMPTY = {
  'phase-skip-i': 'No value repeats its predecessor in this input, so no first value is skipped.',
  'phase-found': 'No zero-sum triple exists in this input, so nothing is recorded.',
  'phase-skip-l': 'No second value repeats the one just used, so no left-pointer skip happens.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of integers. This visual accepts at most twelve values, which is a display limit, not a rule of the problem. The output is a list of triples whose values sum to zero.',
  'expected-answer': 'For the current input, the answer lists each distinct zero-sum triple once. Triples are compared by their values, so the order of the output is not what makes two answers equal.',
  'triple-rule': 'A triple uses three different positions in the array, not three different values. Repeated values can still form a valid triple. Equal triples must appear only once in the output.',
  'edge-minimum-length': 'The smallest legal input has exactly three values, so there is one possible triple. With [4, -1, -3] the three values sum to zero, and that single triple is returned.',
  'edge-no-solution': 'Every value in [1, 2, 4, 8] is positive, so no three of them can sum to zero. The search still runs, records nothing, and the answer is an empty list.',
  'edge-all-zero': 'Three zeros sum to zero, so [0, 0, 0] is valid. With four zeros, several position choices give the same value triple, and it must be reported only once.',
  'edge-repeated-values': 'The array holds several copies of -2 and 1, so many position choices give the same value triple. The skip rules keep [-2, 1, 1] once. This is the case the duplicate checks exist for.',
  'edge-unsorted-mixed-signs': 'The input is not sorted and mixes negative and positive values. Sorting a copy first fixes the order, so the search finds all five triples whatever order the input arrived in.',
  'edge-zero-member': 'A zero can be the middle value of a triple, as in [-5, 0, 5]. The search treats zero like any other value and does not need a special case.',
  'edge-extreme-values': 'Values at the official magnitude of 100000 are ordinary integers to the search. Their sums stay within normal integer range, so no special handling is needed. Two triples are found here.',
  'edge-short-input': 'Fewer than three values cannot form a triple. The visualizer rejects such input before any step runs, and the solver would return an empty list.',
  'sorted-groups': 'Sorting puts equal values next to each other. Repeats become easy to spot, and the two pointers can then move in one direction only.',
  'fix-one-value': 'Fix one value as the first member. The other two must sum to its negation, which is a two-sum search over the sorted values after it.',
  'pointer-direction': 'With the rest sorted, a sum that is too small needs a larger left value, and a sum that is too large needs a smaller right value. Each move discards values that cannot complete a zero sum.',
  'brute-triple-loop': 'Try every combination of three positions and keep the ones that sum to zero. It is simple to get right, but checking all triples takes time proportional to n cubed.',
  'pair-lookup': 'For each first value, scan the later values and look up the partner that would make zero in a set. This removes one loop, but duplicate handling is harder and the set costs extra memory.',
  'sorted-two-pointers': 'Sort once, fix each first value, and close the pair with two pointers. The work is about n squared, and repeats are skipped by comparing with the previous value.',
  'chosen-strategy': 'The chosen approach is sort, then two pointers. It runs in O(n²) time after an O(n log n) sort, and skipping repeats yields each distinct triple directly.',
}

function narrate(step) {
  return `${step.why ?? ''} ${step.message ?? ''}`.trim();
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASE_SCENES[scene.id];
  if (phases) {
    if (!run) return [];
    const steps = run.frames.filter(frame => phases.includes(frame.phase));
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: narrate(step), step }));
    return [{ title: scene.title, narration: PHASE_EMPTY[scene.id] ?? 'This phase does not run for the current input.' }];
  }
  const text = TEXT[scene.id] ?? scene.title;
  return [{ title: scene.title, narration: text }];
}
