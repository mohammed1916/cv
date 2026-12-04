// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualization, not copied from any problem statement.
export const edgeExamples = {
  even: { queries: [1, 9, 10], intLength: 2 },
  odd: { queries: [1, 10, 45], intLength: 3 },
  oneDigit: { queries: [9, 10], intLength: 1 },
  fourDigit: { queries: [1, 10], intLength: 4 },
  overflow: { queries: [90, 91], intLength: 4 },
  maxLength: { queries: [900, 1000], intLength: 6 },
}

// Each trace phase drives one implementation scene.
const IMPLEMENTATION = {
  'impl-start': { phase: 'start', why: 'Before any query, the trace fixes how many leading digits are free, because the length decides the half width.' },
  'impl-query': { phase: 'query', why: 'Each query picks its own first half from its rank, then either mirrors that half or reports -1 when the half is too wide.' },
  'impl-done': { phase: 'done', why: 'Every query has been answered, so the answers are returned in the same order as the queries.' },
}

const TEXT = {
  'input-output': 'The input is an object with a queries array and an intLength, given as JSON. The output has one number per query: the palindrome of that length at that rank, or -1 when the rank does not exist. Both values stay small in this visualization.',
  'expected-answer': 'For the current input, each query gets one answer in the same order as the queries. Each answer has exactly intLength digits, or it is -1. The list below is the full result for this input.',
  'half-rule': 'A palindrome is fixed by its first half, including the middle digit when the length is odd. The second half is only a mirror of the first, so it adds no new choice. Counting palindromes therefore means counting first halves.',
  'edge-even-length': 'With an even length, the whole half is mirrored, so the two halves are equal. The example uses length two, where the half is one digit that repeats. A query beyond nine has no half of one digit, so it is -1.',
  'edge-odd-length': 'With an odd length, the middle digit belongs to the half but is not mirrored twice. The mirror copies only the digits before the middle. The example uses length three.',
  'edge-one-digit': 'A one-digit palindrome is a digit from 1 to 9, because the first half starts at 1 and zero is never an answer. The mirror is empty, so the half is the whole answer. The example shows nine as the last one-digit answer and ten as missing.',
  'edge-no-leading-zero': 'The first half is counted from 10 to the power of h minus one, so its first digit is never zero. Starting there keeps every answer exactly intLength digits long. The four-digit example shows the first half 10 becoming 1001.',
  'edge-first-query': 'Query one always selects the smallest first half, which is 10 to the power of h minus one. Mirroring that half gives the smallest palindrome of the length. The four-digit example shows query one as 1001.',
  'edge-last-of-length': 'The last palindrome of a length has a first half made of nines. A query past that half needs a wider half, so its rank does not exist and the answer is -1. The one-digit example shows nine as the last valid answer.',
  'edge-overflow': 'When the rank is larger than the number of first halves, the computed half gains a digit. That half is too wide for h digits, so the answer is -1. The four-digit example shows query 90 valid and query 91 overflowing.',
  'edge-max-length': 'At the longest length in this visualization, six digits, the half has three digits and every value stays exact. The answers are plain integers up to 999999. The example shows query 900 as 999999 and query 1000 as missing.',
  'intuition-half-count': 'The rank of a palindrome equals the rank of its first half, counted from the smallest half. So the half is 10 to the power of h minus one, plus the query minus one. That turns the question into one addition, with no list of palindromes.',
  'intuition-mirror-build': 'Once the half is known, the palindrome is the half followed by its reverse. For an odd length, the reverse drops the middle digit so it is not repeated. This copy step takes time proportional to the length.',
  'intuition-digit-width': 'A half with more digits than h means the rank is past the last palindrome of this length. Checking the digit count of the half is enough to choose between a palindrome and -1. No other check is needed.',
  'alternative-enumerate-all': 'List every palindrome of the length in increasing order, then index into that list. This is correct, but the list can be huge for a long length, even though each query needs only one entry. The cost grows with the number of palindromes.',
  'alternative-try-halves': 'Walk through halves one by one from the smallest and stop at the query rank. Each query costs as many steps as its rank, so a rank near one thousand costs about one thousand steps. The cost grows with the rank.',
  'alternative-direct-formula': 'Compute each half directly as an offset from the smallest half, then mirror it. Each query costs one addition and one copy, no matter how large its rank is. This is the method the visualization follows.',
  'selection-chosen-strategy': 'The chosen method computes each first half directly and mirrors it. Each query takes time proportional to the length, and no list of palindromes is built. The implementation scenes follow this method.',
  'walkthrough': 'This walkthrough replays the full trace for the current input. Each step highlights the pseudocode line that runs and the state it changes.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const implementation = IMPLEMENTATION[scene.id];
  if (implementation) {
    if (!run) return [];
    return run.frames
      .filter(frame => frame.phase === implementation.phase)
      .map(step => ({ title: scene.title, narration: `${implementation.why} ${step.message}`, step }));
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
