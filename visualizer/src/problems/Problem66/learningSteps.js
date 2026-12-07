// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  zero: [0],
  singleNine: [9],
  noCarry: [3, 0, 7],
  innerNine: [9, 0, 9],
  chain: [1, 2, 9, 9],
  allNines: [9, 9, 9],
}

// Expected results for the examples above, checked by the node tests against an independent oracle.
export const edgeAnswers = {
  zero: [1],
  singleNine: [1, 0],
  noCarry: [3, 0, 8],
  innerNine: [9, 1, 0],
  chain: [1, 3, 0, 0],
  allNines: [1, 0, 0, 0],
}

// An input the parser rejects: a leading zero on a number with more than one digit.
export const rejectedExample = [0, 4]

// Which edge example each edge scene draws.
export const EDGE_SCENES = {
  'edge-zero': 'zero',
  'edge-single-nine': 'singleNine',
  'edge-no-carry': 'noCarry',
  'edge-front-nine-kept': 'innerNine',
  'edge-carry-chain': 'chain',
  'edge-all-nines': 'allNines',
  'edge-length-grows': 'allNines',
}

// Trace frames that feed each implementation scene (see storyGuide.json).
export const TRACE_SCENES = {
  'impl-start': frame => frame.phase === 'init',
  'impl-scan': frame => frame.phase === 'loop' && frame.activeLine === 3,
  'impl-compare': frame => frame.phase === 'loop' && frame.activeLine === 4,
  'impl-absorb': frame => frame.phase === 'append' && frame.i >= 0,
  'impl-carry': frame => frame.phase === 'carry',
  'impl-prepend': frame => frame.phase === 'append' && frame.i === -1,
  'impl-done': frame => frame.phase === 'done',
}

const TRACE_TEXT = {
  'impl-start': 'The digits are copied so the input stays unchanged.',
  'impl-scan': 'The loop reads the digit at index i, moving from the right.',
  'impl-compare': 'The digit is compared with 9.',
  'impl-absorb': 'This digit is below 9, so it takes the +1.',
  'impl-carry': 'This digit was 9, so it is written as 0.',
  'impl-prepend': 'The loop finished without a digit below 9.',
  'impl-done': 'The finished digits are returned.',
}

const MISSING_TEXT = {
  'impl-absorb': 'Every digit of the current input is 9, so no digit absorbs the carry. This step does not run, and the prepend step handles the result instead.',
  'impl-carry': 'The last digit of the current input is below 9, so nothing carries. This step does not run for this input.',
  'impl-prepend': 'The current input has a digit below 9, so the walk stops before it reaches the front. No new leading digit is needed for this input.',
}

export const TEXT = {
  'input-output': 'The input is an array of decimal digits, most significant digit first. It describes one non-negative whole number. The output is the digit array of that number plus one.',
  'expected-answer': 'The expected answer for the current input is shown below. Only trailing 9s and the digit just before them can change. Every other digit is copied as it is.',
  'rule-carry': 'Adding one starts at the last digit. A digit below 9 goes up by one and the addition ends. A 9 becomes 0 and passes a carry to the digit on its left.',
  'edge-zero': 'The number 0 is written as a single digit 0. Adding one gives the single digit 1. The walk stops at the first digit it reads.',
  'edge-single-nine': 'A single 9 becomes 10. The 9 turns into 0, and a new leading 1 is added in front. The answer has one more digit than the input.',
  'edge-no-carry': 'When the last digit is below 9, only that digit changes. The walk reads one digit and stops. The other digits are copied unchanged.',
  'edge-front-nine-kept': 'A 9 near the front is not touched if a smaller digit stops the carry first. Here the last 9 rolls over and the 0 before it becomes 1. The leading 9 stays as it is.',
  'edge-carry-chain': 'Two trailing 9s both roll over to 0. The carry then reaches a digit below 9, which goes up by one. The digits before it are unchanged.',
  'edge-all-nines': 'When every digit is 9, every digit rolls over to 0. The carry leaves the front of the array. A new leading 1 is needed.',
  'edge-length-grows': 'The answer is longer than the input only when every digit is 9. In that case it is 1 followed by zeros. For any other input the length stays the same.',
  'edge-leading-zero': 'An array such as [0, 4] has a leading zero, which is not a valid number here. The input check rejects it before the walk starts. Only the single digit 0 may start with zero.',
  'carry-starts-right': 'The +1 belongs to the last digit, the ones place. So the walk begins at the right end of the array. It moves left only when a carry is passed on.',
  'nines-roll-over': 'A 9 plus one is 10, which does not fit in one digit. The digit becomes 0 and a carry of one moves left. This repeats for every trailing 9.',
  'stop-early': 'The first digit below 9 absorbs the carry. After that nothing else can change, so the walk can return at once. Most inputs need only one or two reads.',
  'alt-biginteger': 'One approach joins the digits into one big number, adds one, and splits it into digits again. It is correct when big integers are available. It builds a whole number that the array already describes.',
  'alt-reverse': 'Another approach reverses the array, adds one from the front with a carry, and reverses back. It gives the same result. It needs two extra reversals over the whole array.',
  'alt-walk-right': 'The third approach walks from the right end and stops at the first digit below 9. It changes digits in place in a copy. It only reads the digits the carry actually reaches.',
  'chosen-strategy': 'The walk from the right is chosen. It reads each digit at most once, so the time is linear in the number of digits. The copy of the digits is the only extra space.',
}

// One beat per matching trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const filter = TRACE_SCENES[scene.id]
  if (filter) {
    if (!run) return []
    const frames = run.frames.filter(filter)
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${TRACE_TEXT[scene.id]} ${frame.message}`, frame }))
    return [{ title: scene.title, narration: MISSING_TEXT[scene.id] ?? `This step does not run for the current input.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
