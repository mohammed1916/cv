// Pure data and narration for the guided story. No JSX here, so the tests can run under plain node.
// Every beat is drawn from the same trace frames (phase, message) that drive the walkthrough.

// Six authored inputs, each distinct. Edge scenes reuse them; no input is taken from a problem statement.
export const EXAMPLE_INPUTS = [
  { label: 'Even low, odd high', input: { low: 10, high: 15 } },
  { label: 'Single even value', input: { low: 6, high: 6 } },
  { label: 'Single odd value', input: { low: 9, high: 9 } },
  { label: 'Starts at zero', input: { low: 0, high: 12 } },
  { label: 'Odd low, even high', input: { low: 25, high: 26 } },
  { label: 'Wide range', input: { low: 1000, high: 999999 } },
];

const byLabel = label => EXAMPLE_INPUTS.find(example => example.label === label).input;

// Edge scene id -> the input that exercises it.
export const EDGE_EXAMPLES = {
  'inclusive-ends': byLabel('Single odd value'),
  'single-odd': byLabel('Single odd value'),
  'single-even': byLabel('Single even value'),
  'even-low-odd-high': byLabel('Even low, odd high'),
  'odd-low-even-high': byLabel('Odd low, even high'),
  'starts-at-zero': byLabel('Starts at zero'),
  'count-not-list': byLabel('Even low, odd high'),
  'huge-bounds': byLabel('Wide range'),
};

// Implementation scene id is the trace phase it shows.
const PHASE_SCENES = {
  start: { title: 'Set the interval' },
  high: { title: 'Count odds up to high' },
  low: { title: 'Count odds below low' },
  difference: { title: 'Subtract' },
  done: { title: 'Report the answer' },
};

const TEXT = {
  'input-output': [
    'You receive two integers, low and high, with 0 <= low <= high <= 10^9.',
    'The answer is how many odd integers x satisfy low <= x <= high.',
    'Both bounds belong to the interval, so an odd bound is counted.',
  ],
  'expected-count': [
    'The output is one number: the count of odd values in the interval.',
    'Each odd value adds one, and each even value adds nothing.',
  ],
  'inclusive-ends': [
    'Both endpoints belong to the interval, so low and high are both candidates.',
    'When the interval is one odd point, the answer must be 1, which tests that both ends are kept.',
  ],
  'single-odd': [
    'When low equals high and that value is odd, exactly one odd integer lies in the interval.',
    'The formula must return 1 here, not 0. The example with low = high = 9 checks this.',
  ],
  'single-even': [
    'When low equals high and the value is even, no odd integer lies in the interval.',
    'The answer must be 0. The example with low = high = 6 checks this.',
  ],
  'even-low-odd-high': [
    'The interval can start on an even value and end on an odd value.',
    'The even low end is skipped and the odd high end is counted. The example from 10 to 15 covers this shape.',
  ],
  'odd-low-even-high': [
    'The interval can start on an odd value and end on an even value.',
    'The odd low end is counted and the even high end is skipped. The example from 25 to 26 covers this shape.',
  ],
  'starts-at-zero': [
    'Zero is even, so it is never counted, even though the interval starts there.',
    'The example from 0 to 12 has the odd values 1 through 11, six in total. A lower bound of zero must not shift the count.',
  ],
  'count-not-list': [
    'The output is a count, not the list of odd values.',
    'The solver never builds that list, so memory stays constant. Only the two bounds decide the answer.',
  ],
  'huge-bounds': [
    'The interval can hold up to 10^9 integers, far too many to scan one by one.',
    'The formula uses two divisions whatever the range. The example from 1000 to 999999 uses the same method at scale.',
  ],
  'prefix-count': [
    'Count the odds from 0 through n with (n + 1) // 2.',
    'Each pair 0-1, 2-3, 4-5 holds exactly one odd value, so the odd count is half of n + 1, rounded down.',
  ],
  'subtract-prefix': [
    'The odds in [low, high] are the odds up to high minus the odds up to low - 1.',
    'Those odds up to low - 1 come to low // 2, which removes exactly the part of the line before the interval.',
  ],
  'parity-pattern': [
    'Along the integers, parity alternates: even, odd, even, odd.',
    'In any run, the number of odds depends on its length and on whether it starts on an odd or even value. Getting that start right is the subtle part.',
  ],
  'scan-each-integer': [
    'Loop from low to high and test each x with x % 2 === 1.',
    'This is correct, but it takes time proportional to the interval length, which can reach 10^9 steps.',
  ],
  'first-last-odd': [
    'Move low up to the first odd value and high down to the last odd value.',
    'The count is (last - first) / 2 + 1, but it needs an empty check for an interval that holds no odd value.',
  ],
  'prefix-difference': [
    'Count odds up to high, then subtract the count up to low - 1.',
    'This is constant time, and an interval with no odd values gives 0 automatically, so no special case is needed.',
  ],
  'chosen-prefix-difference': [
    'Use the prefix difference: two floor divisions and one subtraction.',
    'It handles odd and even bounds the same way, needs no empty check, and stays constant time for every allowed input.',
  ],
};

// Walkthrough-friendly beats for each implementation phase, built from the trace frames of that phase.
const PHASE_WHY = {
  start: ({ input }) => `The job is to count the odd integers from ${input.low} to ${input.high}, both included.`,
  high: () => 'Odd numbers follow a fixed pattern, so the odds from 0 to high come from one division: (high + 1) // 2.',
  low: () => 'Removing the odds before low leaves exactly the odds in the interval, and low // 2 counts those.',
  difference: () => 'Subtracting the second count from the first keeps only the odds from low to high.',
  done: () => 'The answer is the number of odd integers in the interval, found without a loop over the range.',
};

export function getLearningSteps({ scene, run }) {
  const id = scene.id;
  if (Object.hasOwn(PHASE_SCENES, id)) {
    if (!run) return [{ title: PHASE_SCENES[id].title, narration: PHASE_WHY[id]({ input: { low: '?', high: '?' } }) }];
    const frames = run.frames.filter(frame => frame.phase === id);
    return frames.map(step => ({
      title: PHASE_SCENES[id].title,
      narration: `${PHASE_WHY[id](run)} ${step.message}`,
      step,
    }));
  }
  const sentences = TEXT[id];
  if (!sentences) return [];
  return [{ title: scene.title, narration: sentences.join(' ') }];
}

export { PHASE_SCENES };
