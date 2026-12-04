// Pure JS for the guided story: fixed edge-case inputs, narration, and beats drawn from trace frames.
// No JSX here, so the test can import it directly.

// Each requirement scene owns one fixed input. The narration states the answer, and the test checks it.
export const EDGE_CASES = [
  {
    id: 'minimal-pair', title: 'Smallest array',
    input: { arr: [1, 2], k: 3 }, answer: true,
    narration: 'The shortest legal array has two values. Here 1 has remainder 1 and 2 has remainder 2 modulo 3, and 1 + 2 = 3 is divisible by 3. So the answer is true.',
  },
  {
    id: 'minimal-odd-self', title: 'Two classes with one value each',
    input: { arr: [1, 2], k: 2 }, answer: false,
    narration: 'With k = 2, the value 1 has remainder 1 and the value 2 has remainder 0. Each class partners with itself, and each holds a single value with nothing to pair with. So the answer is false.',
  },
  {
    id: 'k-equals-one', title: 'k equals one',
    input: { arr: [5, -3, 8, 2], k: 1 }, answer: true,
    narration: 'When k = 1, every integer has remainder 0, so all values share one class that partners with itself. That class holds four values, an even count, so they split into two pairs. So the answer is true.',
  },
  {
    id: 'zero-class-odd', title: 'Odd count in the zero class',
    input: { arr: [4, 3, 8, -6], k: 6 }, answer: false,
    narration: 'The values 4, 3, 8 and -6 have remainders 4, 3, 2 and 0 modulo 6. Class 0 holds only -6, and it can pair only with itself because 0 + 0 is divisible by 6. A single value has no partner, so the answer is false.',
  },
  {
    id: 'half-k-self', title: 'Remainder k / 2 pairs with itself',
    input: { arr: [2, 6, 4, 8], k: 4 }, answer: true,
    narration: 'When k is even, remainder k / 2 also partners with itself, because two halves sum to k. Here 2 and 6 both have remainder 2, and 4 and 8 both have remainder 0. Each of those two classes holds two values, so the answer is true.',
  },
  {
    id: 'partner-counts-differ', title: 'Partner classes with unequal counts',
    input: { arr: [1, 1, 1, 2], k: 3 }, answer: false,
    narration: 'Remainder 1 appears three times, and remainder 2 appears once. The two classes are partners because 1 + 2 = 3, but three values cannot all pair with one value. So the answer is false.',
  },
  {
    id: 'partner-counts-match', title: 'Partner classes with equal counts',
    input: { arr: [1, 1, 2, 2], k: 3 }, answer: true,
    narration: 'Remainder 1 appears twice and remainder 2 appears twice. Each 1 can pair with a 2, which gives two pairs with sums divisible by 3. The counts match, so the answer is true.',
  },
  {
    id: 'negative-values', title: 'Negative values',
    input: { arr: [-7, 2, -5, 10], k: 5 }, answer: true,
    narration: 'Negative numbers use the same rule once the remainder is taken in the range 0 to k - 1. The value -7 has remainder 3, while -5 and 10 both have remainder 0 and 2 has remainder 2. Classes 2 and 3 pair with each other, and the zero class holds two values, so the answer is true.',
  },
  {
    id: 'repeated-values', title: 'Repeated values',
    input: { arr: [5, 5, 5, 5, 5, 5], k: 10 }, answer: true,
    narration: 'Six copies of 5 all have remainder 5 modulo 10, which is half of k. That class partners with itself and holds six values, an even count, so the copies split into three pairs. So the answer is true.',
  },
  {
    id: 'value-extremes', title: 'Largest magnitudes',
    input: { arr: [1000, -1000, 999, -999], k: 10 }, answer: true,
    narration: 'The largest allowed magnitudes still reduce to small remainders. The values 1000 and -1000 both have remainder 0, while 999 has remainder 9 and -999 has remainder 1. Classes 1 and 9 each hold one value and pair with each other, so the answer is true.',
  },
  {
    id: 'empty-classes', title: 'Most classes are empty',
    input: { arr: [1, 9], k: 10 }, answer: true,
    narration: 'With k = 10 there are ten classes, and only two of them hold values. An empty class has count zero, which equals its partner count, so it needs no pairs. Classes 1 and 9 hold one value each, so the answer is true.',
  },
];

export const EDGE_EXAMPLES = Object.fromEntries(EDGE_CASES.map(c => [c.id, c.input]));

// Narration for the scenes that do not replay a trace. Each entry is two to four full sentences.
export const TEXT_SCENES = {
  'input-output': 'The input is an object with an even-length array arr and an integer k. The output is true when arr can be split into pairs whose sums are divisible by k, and false otherwise. The parser keeps the array small enough to inspect every step.',
  'expected-result': 'The answer is one boolean for the whole array. A single value without a partner makes the answer false, even when most values pair up well. So the answer is true only when every remainder class can be matched completely.',
  'remainder-idea': 'A sum is divisible by k exactly when the two remainders add to a multiple of k. So the only thing that matters about a value is its remainder modulo k. Two values with remainders r and s form a valid pair when (r + s) mod k is 0.',
  'partner-idea': 'For a remainder r, the partner remainder is (k - r) mod k, because r plus that partner is always a multiple of k. Every class therefore has exactly one partner class to look for. Classes r and k - r are linked as a pair of classes.',
  'only-counts-matter': 'Swapping one value for another with the same remainder changes no pair sum modulo k. That means the particular values do not matter, only how many share each remainder. The counts therefore decide the answer.',
  'self-partner-idea': 'A class whose remainder is its own partner, either 0 or k / 2 when k is even, can pair its values only among themselves. This works only with an even count. An odd count leaves one value without a partner.',
  'brute-force-pairings': 'The direct method tries every way to pair up the positions and checks each pair sum. With n values there are (n - 1)!! pairings, which is 10395 when n is 12. It is the simplest to state, but it is far slower than the counting method.',
  'bitmask-search': 'A memoized search over subsets records which positions are already used, then pairs the lowest unused position with a valid partner. It has up to 2^n subsets, which is 4096 when n is 12. It is correct, but it repeats work that the remainder counts already summarize.',
  'greedy-matching': 'Walk through the values and pair each one with an unmatched value whose remainder is its partner, keeping unmatched values in a map. This takes O(n) time with a map and is correct, because only counts matter. It still needs bookkeeping that the counting array avoids.',
  'chosen-counts': 'Counting remainders is the simplest method that uses this structure. It needs O(n + k) time and O(k) space, and k is at most 10 here. The code is one counting loop and one check loop, while the alternatives add search or map bookkeeping for the same answer.',
};

// Implementation scenes: each one draws its beats from the trace frames of one kind.
export const OPERATIONS = {
  'make-classes': { kind: 'make-classes', lead: 'The first operation prepares one empty class for each remainder from 0 to k - 1.' },
  'count-values': { kind: 'count-value', lead: 'Each value is placed into the class of its remainder, so the class count grows by one.' },
  'self-classes': { kind: 'self-class', lead: 'A class that partners with itself must hold an even count to split into pairs.' },
  'pair-classes': { kind: 'pair-classes', lead: 'A class must have the same count as its partner class, because every value in one needs a value in the other.' },
  'report': { kind: 'finish', lead: 'The last operation reports the answer from the checks that ran before it.' },
};

export function mod(value, k) {
  return ((value % k) + k) % k;
}

// Returns the beats for one scene. Edge scenes and text scenes do not depend on the current input.
export function getLearningSteps({ scene, run }) {
  const edge = EDGE_CASES.find(c => c.id === scene.id);
  if (edge) return [{ title: scene.title, narration: edge.narration }];
  if (TEXT_SCENES[scene.id]) return [{ title: scene.title, narration: TEXT_SCENES[scene.id] }];
  const operation = OPERATIONS[scene.id];
  if (!operation || !run) return [];
  const frames = run.frames.filter(frame => frame.kind === operation.kind);
  if (!frames.length) return [{ title: scene.title, narration: 'This operation is not needed for the current input. No step of this kind runs, so the answer is decided earlier.' }];
  return frames.map(step => ({ title: scene.title, narration: `${operation.lead} ${step.message}`, step }));
}
