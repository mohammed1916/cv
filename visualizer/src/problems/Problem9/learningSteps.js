// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  negative: -3443,
  trailingZero: 2050,
  evenLength: 3443,
  oddLength: 52125,
  nearMiss: 52135,
  largeValue: 1000000001,
}

// Trace phases that feed each implementation scene. Every scene draws its beats from these frames only.
const TRACE_PHASES = {
  'start-state': ['init'],
  'early-exit-negative': ['negative'],
  'early-exit-trailing-zero': ['trailing_zero'],
  'set-rev': ['state'],
  'loop-test': ['check'],
  'move-digit': ['build'],
  'drop-digit': ['advance'],
  'compare-halves': ['compare'],
  'result': ['done'],
}

const TEXT = {
  'input-output': 'The input is one 32-bit signed integer x. The output is true when x reads the same forwards and backwards, and false otherwise. Negative numbers and numbers ending in 0 are answered without any digit work.',
  'expected-answer': 'The answer is a single boolean for the current x. The visualizer shows the verdict as soon as the reasoning reaches it. Read the verdict together with the reason beside it.',
  'palindrome-rule': 'A palindrome number has the same decimal digits from the left and from the right. Comparing the whole number is one way to check that. The method in this visualizer compares only the digits that matter.',
  'number-not-text': 'The reversed half is built one digit at a time and never stored as text. Each step keeps only two numbers: the shrinking x and the growing rev. Their sizes stay about half the digit count.',
  'middle-digit': 'An odd-length palindrome has one middle digit that matches nothing else. The reversed half picks up one extra digit, so dividing rev by 10 removes that middle digit before the comparison. The even and odd cases then use the same loop.',
  'digit-halves': 'Reversing only the right half is enough, because a palindrome mirrors itself around its middle. Once rev is at least as large as the remaining x, the two halves have met. Any further digits would only repeat the mirror image.',
  'string-reversal': 'Turning x into a string and comparing it with its reverse is the simplest correct method. It is easy to read, but it spends memory on a text copy of every digit. This visualizer keeps the work within integer arithmetic.',
  'full-reversal': 'Reversing all of x into a new integer is another idea, but the reversed number can exceed the 32-bit range. Stopping at the middle avoids that overflow because rev never grows past x.',
  'pairwise-digits': 'Checking digit pairs from both ends is also correct, using division and modulo to read each end. It needs a fixed number of steps per digit pair. The halving method reaches the same verdict with one loop and no end-to-end indexing.',
  'chosen-strategy': 'Reverse the right half of the digits and compare it with the left half. Only the current x and rev are kept, so the space used is constant. The loop runs about half as many times as there are digits.',
}

const EDGE = {
  'edge-negative': `A negative number starts with a minus sign that has no matching sign at the end, so it cannot read the same both ways. The first check returns false straight away. For ${edgeExamples.negative}, the answer is false before any digit is moved.`,
  'edge-trailing-zero': `A non-zero number that ends in 0 would have to begin with 0 when reversed, and no number begins with 0. The second check returns false for ${edgeExamples.trailingZero}. Zero itself is the one exception, handled by the next scene.`,
  'edge-zero': 'Zero reads the same both ways, so the answer is true. It does not end in a non-zero digit, so the trailing-zero check skips it. The loop test sees x = 0 and rev = 0 and finds nothing to move.',
  'edge-single-digit': 'Any single digit from 1 to 9 is a palindrome because it has one digit to match against itself. The loop test is false straight away since rev is 0 and x is that digit, so the comparison alone decides the answer.',
  'edge-even-length': `In an even-length palindrome, the reversed right half equals the left half exactly, so x = rev at the end. For ${edgeExamples.evenLength}, the reversed half is 34 and the remaining x is also 34.`,
  'edge-odd-length': `In an odd-length palindrome, the middle digit sits in x alone, so rev has one digit more than x. The test x = rev div 10 drops that middle digit. For ${edgeExamples.oddLength}, rev ends as 521 and x ends as 52, and dropping the last digit of rev gives 52 again.`,
  'edge-near-miss': `A number can match almost everywhere and still fail at one interior pair. For ${edgeExamples.nearMiss}, the outer digits match, but the inner pair differs, so neither equality holds and the answer is false.`,
  'edge-large-value': `Large 32-bit inputs use the same loop, and rev stays about half the digit count. For ${edgeExamples.largeValue}, the loop stops after five moves and never builds a value near the 32-bit limit.`,
}

// The implementation beats come from the trace frames for each phase. The text beat is used when a phase does not occur.
function traceBeats(scene, run) {
  const phases = TRACE_PHASES[scene.id] ?? []
  const steps = (run?.frames ?? []).filter(frame => phases.includes(frame.phase))
  if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message ?? ''}`.trim(), step }))
  return [{ title: scene.title, narration: 'This input does not reach this phase, so the scene has nothing to step through.' }]
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (TRACE_PHASES[scene.id]) {
    if (!run) return []
    return traceBeats(scene, run)
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
