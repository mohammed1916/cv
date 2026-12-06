// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Fixed teaching inputs for the edge-case scenes. They are authored here for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  empty: '',
  blank: '   ',
  signOnly: '-',
  signThenLetter: '-x7',
  leadingZerosThenLetter: '  0042b',
  overflow: '2147483649',
}

// The input each edge-case scene demonstrates. The negative overflow case is the same authored value with a minus sign.
export const edgeInputs = {
  'edge-empty': edgeExamples.empty,
  'edge-only-spaces': edgeExamples.blank,
  'edge-sign-only': edgeExamples.signOnly,
  'edge-sign-then-letter': edgeExamples.signThenLetter,
  'edge-leading-zeros': edgeExamples.leadingZerosThenLetter,
  'edge-stop-at-letter': edgeExamples.leadingZerosThenLetter,
  'edge-positive-overflow': edgeExamples.overflow,
  'edge-negative-overflow': `-${edgeExamples.overflow}`,
}

// Each implementation scene shows the trace frames of one phase from buildTrace.
const TRACE_PHASE = {
  'skip-spaces': 'whitespace',
  'read-sign': 'sign',
  'read-digits': 'digit',
  'stop-scan': 'stop',
  'clamp-low': 'clamp-min',
  'clamp-high': 'clamp-max',
  'return-result': 'final',
}

const FALLBACK = {
  'clamp-low': 'The value stays inside the 32-bit range for this input, so the low clamp does not run.',
  'clamp-high': 'The value stays inside the 32-bit range for this input, so the high clamp does not run.',
  'skip-spaces': 'This input has no leading spaces, so there is nothing to skip.',
  'read-sign': 'This input has no sign character, so the result stays positive.',
  'read-digits': 'This input has no digits to accumulate, so the result stays 0.',
}

// Text beats: two to four sentences each.
const NARRATION = {
  'input-output': [
    'The input is a string of characters. The output is one 32-bit signed integer.',
    'The string is read from left to right, and the integer it describes is returned after clamping to the 32-bit range.',
  ],
  'expected-answer': [
    'For the string in this run, the answer is the integer it describes after the parsing rules are applied.',
    'Characters after the number, or a missing number, change the answer as the rules below explain.',
  ],
  'parse-rule': [
    'Read the string from left to right in three parts: leading spaces, an optional sign, then digits. Parsing stops at the first character that cannot extend the number.',
    'The digits form the number, and the sign is applied last. The final value is limited to the 32-bit range.',
  ],
  'edge-empty': [
    'An empty string has no spaces, no sign and no digits. There is nothing to read, so the result is 0.',
    'The example string here is empty, and the visualization returns 0 for it.',
  ],
  'edge-only-spaces': [
    'A string made only of spaces is skipped completely. Once the spaces are gone, no sign or digit follows, so the result is 0.',
    'The example here is three spaces, which gives 0.',
  ],
  'edge-sign-only': [
    'A sign with no digit after it does not form a number. The sign is read, but no digits follow, so the result is 0.',
    'The example here is a single minus sign, which gives 0.',
  ],
  'edge-sign-then-letter': [
    'If a letter follows the sign, the sign is read and the letter stops parsing right away. No digits are read, so the result is 0.',
    'The example here is a minus sign followed by x, which gives 0.',
  ],
  'edge-leading-zeros': [
    'Leading zeros add nothing to the value, because each one multiplies the running total by ten and adds zero.',
    'The example here starts with two spaces and then 0042, so the digits form 42.',
  ],
  'edge-stop-at-letter': [
    'Parsing stops at the first character that is not a digit, and the characters after it are ignored.',
    'In the example, the letter b after 0042 ends the number, so the result is 42.',
  ],
  'edge-positive-overflow': [
    'A value above the 32-bit maximum is not wrapped around. It is clamped to the maximum, which is 2147483647.',
    'The example is 2147483649, which is above the maximum, so the result is 2147483647.',
  ],
  'edge-negative-overflow': [
    'A negative value below the 32-bit minimum is clamped to the minimum, which is -2147483648.',
    'The example is the same digits with a minus sign, which is below the minimum, so the result is -2147483648.',
  ],
  'chosen-strategy': [
    'Scan once from left to right, keeping the sign and a running value, then clamp the final value once. Each character is read at most once, so the work grows with the length of the string.',
    'This keeps the extra space to a few variables, because the digits never need to be stored as text.',
  ],
  'read-in-order': [
    'The rules are applied in the order the string presents them: spaces first, then the sign, then digits. Each stage depends only on the characters after the previous one.',
    'Reading in this order means no character needs to be revisited.',
  ],
  'sign-first': [
    'The sign can only appear once, directly after the spaces and before any digit. Recording it before the digits means the running value can be built as a positive number.',
    'The sign is then applied once at the end, which keeps the digit loop simple.',
  ],
  'clamp-after-accumulate': [
    'A running value can grow past the range while digits are still being read. Checking the range against the final value is enough, because the result is only returned at the end.',
    'Clamping the final value gives the same answer as stopping early, and keeps the digit loop free of range tests.',
  ],
  'alt-regex-match': [
    'A regular expression can match the pattern of spaces, an optional sign and digits in one call. The match then gives the digit text to convert.',
    'This is concise, but the conversion and range check still need their own code after the match.',
  ],
  'alt-build-then-check': [
    'Another approach builds the whole number first, using arbitrary precision, and checks the range only at the end. This is correct, but it spends more space on a number that may never be needed.',
    'The visualizer uses the same idea for its trace, which is why the trace keeps the exact value.',
  ],
  'alt-stop-when-out': [
    'A parser can stop as soon as the next digit would leave the range. That avoids building a long value, but it needs a careful check before each digit is added.',
    'It is correct, and it does less work on very long digit strings, at the cost of a more involved test.',
  ],
}

// Trace beats: the frame's own reason, then what the operation did.
const CLAMP_NOTE = 'The clamp step only runs when the signed value is outside the 32-bit range.'

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] ?? CLAMP_NOTE }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${NARRATION['expected-answer'][0]} The result for this run is ${run.result}. ${NARRATION['expected-answer'][1]}` }]
  }
  const lines = NARRATION[scene.id]
  return [{ title: scene.title, narration: lines ? lines.join(' ') : scene.title }]
}
