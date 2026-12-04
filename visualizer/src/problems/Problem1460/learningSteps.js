// Pure data and narration for the guided story. No JSX here: the component lives in LearningScenes.jsx.

// Edge-case scenes use fixed inputs, so their answers do not depend on the reader's current input.
// Each `answer` is checked against the solver by learningSteps.test.mjs.
export const EDGE_CASES = {
  'req-single-value': { input: { target: [7], arr: [7] }, answer: true },
  'req-single-mismatch': { input: { target: [1], arr: [2] }, answer: false },
  'req-reordered': { input: { target: [2, 7, 5], arr: [5, 2, 7] }, answer: true },
  'req-repeated-value': { input: { target: [4, 4, 9, 9], arr: [9, 4, 9, 4] }, answer: true },
  'req-same-set-wrong-counts': { input: { target: [1, 1, 2, 2], arr: [1, 2, 2, 2] }, answer: false },
  'req-all-equal-values': { input: { target: [6, 6, 6, 6, 6], arr: [6, 6, 6, 6, 6] }, answer: true },
  'req-value-extremes': { input: { target: [1, 20, 1, 20], arr: [20, 1, 20, 1] }, answer: true },
  'req-longest-input': (() => {
    const target = Array.from({ length: 30 }, (_, i) => (i % 20) + 1);
    return { input: { target, arr: [...target].reverse() }, answer: true };
  })(),
  'req-identical-arrays': { input: { target: [3, 8, 8, 1], arr: [3, 8, 8, 1] }, answer: true },
};

// Text scenes. Narration is 2 to 4 full sentences, written for this page.
export const SCENE_TEXT = {
  'problem-question': 'We are given two arrays of the same length, target and arr. A move reverses any contiguous piece of arr, and moves can be repeated as often as needed. The question is whether arr can be made equal to target.',
  'problem-answer': 'The output is a single boolean: true if some sequence of reversals works, and false otherwise. Equal contents with equal counts can always be matched, so the decision depends only on what the arrays hold. The walkthrough at the end shows how the solver reaches that decision.',

  'req-single-value': 'A single value is the smallest possible input, with one position in each array. Both arrays hold the same lone value, so no move is needed and the check passes. The answer is true.',
  'req-single-mismatch': 'With one position, the only value in each array is different, and reversing a single element changes nothing. The tally ends with one value at +1 and another at -1. The answer is false.',
  'req-reordered': 'Every value here is distinct, so the arrays differ only in order. Reversals of length two swap neighbours, and that is enough to rearrange the values into any order. The answer is true.',
  'req-repeated-value': 'A value that appears more than once may sit in different positions in each array. Only the number of copies of each value matters, so the positions of the copies do not. The answer is true.',
  'req-same-set-wrong-counts': 'Both arrays contain only the values 1 and 2, so comparing the sets of values would call them equal. The counts differ, because target has two 1s and arr has only one 1. The answer is false.',
  'req-all-equal-values': 'When every value is the same, the order cannot matter at all. Any arrangement of identical values is identical, so the check passes for every reversal. The answer is true.',
  'req-value-extremes': 'The smallest and largest allowed values, 1 and 20, can both appear. The tally keys them like any other value, so the boundary needs no special case. The answer is true.',
  'req-longest-input': 'Thirty positions is the largest allowed length, and the tally still needs only one pass per array. The first twenty values run from 1 to 20 and the next ten repeat 1 to 10, while arr is the reverse of target. The answer is true.',
  'req-identical-arrays': 'When the two arrays are already identical, no reversal is needed, which makes this the trivial answer. After both passes every balance is zero, so the check passes at once. The answer is true.',

  'int-reversal-reason': 'Reason first: a reversal of length two swaps two neighbours, and repeated neighbour swaps can carry any element to any position. So the order of arr is not something the operations have to keep. Therefore only the contents of the two arrays need to match.',
  'int-tally': 'Reason: to compare contents while ignoring order, each value needs one number that records its surplus or deficit. Add one for each occurrence in target and subtract one for each occurrence in arr. The balance of a value is zero exactly when both arrays hold it the same number of times.',
  'int-zero-check': 'Reason: a nonzero balance means one array holds more copies of that value than the other. No reversal creates or destroys a value, so such a balance can never reach zero. Therefore the solver reports false when any balance is nonzero after both passes, and true otherwise.',

  'alt-brute-force': 'The brute-force idea applies reversals to arr in every possible way, keeping each arrangement it reaches, and stops when it finds target. With n distinct values there can be up to n factorial arrangements, so the cost grows explosively. It is correct but far slower than the problem needs.',
  'alt-pairwise-count': 'Pairwise counting checks each value of target by counting its occurrences in both arrays with nested scans. Every position scans the whole array again, so the time is O(n squared). It is easy to explain, and at thirty positions the work is small, but it repeats counting that one tally does once.',
  'alt-sort-compare': 'Sorting both arrays and comparing them position by position also decides equality, because equal contents sort to the same list. Sorting costs O(n log n) time, a little more than a single pass. It is just as short to write, so it is a sound fallback, but it does more work than the tally needs.',

  'sel-tally': 'The solver uses the balance tally: one pass over each array in O(n) time, with a map that holds at most twenty keys. Compared with sorting it avoids the log factor, and compared with brute force it avoids any search. The balance idea is short to write and easy to check by hand.',
};

// Implementation scenes draw their beats from trace frames with the matching phase.
export const IMPLEMENTATION = {
  'impl-start': { phase: 'start', reason: 'Every value starts with no balance, so the map begins empty.' },
  'impl-count-target': { phase: 'count-target', reason: 'Each target value adds one to its balance.' },
  'impl-count-arr': { phase: 'count-arr', reason: 'Each arr value subtracts one from its balance.' },
  'impl-compare': { phase: 'compare', reason: 'A match requires every balance to be zero.' },
  'impl-done': { phase: 'done', reason: 'The answer is the result of the balance check.' },
};

export function getLearningSteps({ scene, run }) {
  const id = scene.id;
  if (EDGE_CASES[id]) return [{ title: scene.title, narration: SCENE_TEXT[id], edge: id }];
  if (IMPLEMENTATION[id]) {
    if (!run) return [];
    const { phase, reason } = IMPLEMENTATION[id];
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${reason} ${frame.message}`, step: frame }));
  }
  if (SCENE_TEXT[id]) return [{ title: scene.title, narration: SCENE_TEXT[id] }];
  return [];
}
