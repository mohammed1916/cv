// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { INT_MIN, INT_MAX } from './algorithm.js'

// Six authored inputs for the edge-case scenes. They are written for this page, not copied from any problem statement.
export const edgeExamples = {
  zero: 0,
  single: 7,
  negative: -907,
  trailingZero: 4050,
  fitsExactly: 1463847412,
  overflow: 1000000009,
}

// Each edge-case scene and the input it teaches. The lower-overflow scene reuses the overflow example with its sign flipped.
export const edgeSceneInputs = {
  'edge-zero': edgeExamples.zero,
  'edge-single-digit': edgeExamples.single,
  'edge-negative-sign': edgeExamples.negative,
  'edge-trailing-zero': edgeExamples.trailingZero,
  'edge-exact-fit': edgeExamples.fitsExactly,
  'edge-upper-overflow': edgeExamples.overflow,
  'edge-lower-overflow': -edgeExamples.overflow,
  'edge-min-input': INT_MIN,
}

// Implementation scenes: each one shows the trace frames of one phase of the algorithm.
const PHASE_SCENES = {
  'impl-start': 'init',
  'impl-loop': 'loop',
  'impl-pop': 'pop',
  'impl-check-max': 'check_max',
  'impl-check-min': 'check_min',
  'impl-push': 'push',
  'impl-done': 'done',
}

const TEXT = {
  'input-output': 'The input is one signed integer x that fits in 32 bits. The output is the integer made by reversing the decimal digits of x, keeping its sign. If that reversed value does not fit in the same 32-bit range, the output is 0.',
  'expected-answer': 'For the current input, the answer is the reversed value when it stays in range, and 0 otherwise. The steps that follow show how the digits are popped and pushed to reach that value.',
  'rule-reverse-digits': 'Reversing moves the last digit of x to the front of the answer, and the next-to-last digit to the second place, and so on. A minus sign stays in front, so -907 becomes -709. The reversed value must still fit in the signed 32-bit range.',
  'intuition-last-digit': 'The last digit of x is the remainder when x is divided by 10. Removing that digit is the same as dividing by 10 and dropping the fraction. Repeating those two moves visits every digit, from right to left.',
  'intuition-check-before-push': 'Appending a digit multiplies the partial result by 10 and adds the digit. The check therefore looks at the partial result before that multiplication, against the largest value that can still be multiplied safely. Checking first means the final value is never built out of range.',
  'intuition-sign-bounds': 'The 32-bit range is not symmetric: it runs from -2147483648 to 2147483647. The upper and lower checks therefore use different limits, and the lower check treats the last digit of a negative number separately. Carrying the sign through the digits keeps both checks simple.',
  'alt-text-reverse': 'One approach turns x into text, reverses the characters, and parses the result back into a number. It is easy to read, but the sign, the length, and the range check all need extra handling. The parsed number can also be too large to represent before the range check runs.',
  'alt-wide-integer': 'Another approach computes the reversal in arbitrary-precision integers, so nothing can overflow while it is built. At the end the result is compared with the 32-bit range and replaced by 0 when it is outside. This is correct, but it uses more memory than the digit loop needs.',
  'alt-checked-pop-push': 'The pop-and-push approach keeps a small integer and checks it before each append. It needs one loop, constant extra space, and a check that happens before any value can overflow. This is the strategy the visualizer runs.',
  'chosen-strategy': 'Pop one digit at a time, check the partial result against the bounds, and push the digit only when the check passes. The loop stops when x reaches zero, and the answer is the partial result. The work is one step per decimal digit.',
}

const EDGE = {
  'edge-zero': 'Zero has one digit, and reversing it gives zero again. The loop never runs because x is already zero. The answer is 0.',
  'edge-single-digit': 'A single digit reverses to itself. The loop runs once, pushes that digit, and stops. The answer is 7 in this example.',
  'edge-negative-sign': 'The sign is not a digit, so it stays in front of the reversed digits. The digits of -907 are 9, 0 and 7, which become 7, 0 and 9. The answer is -709.',
  'edge-trailing-zero': 'A trailing zero in x becomes a leading zero in the reversed value, and a leading zero adds no value. In 4050 the last digit is 0, so the answer is 504 with no extra digit.',
  'edge-exact-fit': 'The reversed value can sit exactly at the largest 32-bit number and still be valid. Every check passes here, including the check on the final digit. The answer is 2147483641.',
  'edge-upper-overflow': 'The reversed value of 1000000009 is 9000000001, which is larger than 2147483647. The upper check fires before the last push, so the answer is 0 and not a wrapped number.',
  'edge-lower-overflow': 'Here the input is negative, so the reversed value must stay at or above -2147483648. The reversed value of -1000000009 is -9000000001, which is below that limit. The lower check fires, so the answer is 0.',
  'edge-min-input': 'The smallest 32-bit input is -2147483648, and its reversal is -8463847412. That value is below the lower limit, so reversing it overflows. The answer is 0, even though the input itself is valid.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `This phase does not run for this input. Either x is already zero, or an earlier bound check returned 0 before this step.` }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
