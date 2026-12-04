// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored inputs for the edge-case scenes. Each is an original pattern, not taken from any problem statement.
// Scenes may share an input when one input shows more than one rule.
export const edgeExamples = {
  allHidden: '??:??',
  twentyPrefix: '2?:??',
  unitsForceTens: '?5:??',
  zeroHour: '0?:??',
  minuteUnitsFree: '??:?7',
  complete: '23:59',
}

// Each edge-case scene: which authored input it uses and the narration it speaks.
const EDGE = {
  'edge-all-hidden': { example: 'allHidden', text: 'Every digit is hidden, so nothing in the input fixes the hour. The hour is still capped at 23 and the minutes at 59.' },
  'edge-twenty-prefix': { example: 'twentyPrefix', text: 'The first hour digit is fixed at 2, so the hour can only be 20 to 23. The hidden hour units digit is then capped at 3, not 9.' },
  'edge-hour-units-cap': { example: 'twentyPrefix', text: 'Once the hour tens digit is 2, the hour units digit cannot exceed 3. Choosing 9 there would give 29, which is not a valid hour.' },
  'edge-units-force-tens': { example: 'unitsForceTens', text: 'The hour units digit is fixed at 5, and 25 is not a valid hour. So the hidden tens digit must be 1, not 2.' },
  'edge-zero-hour': { example: 'zeroHour', text: 'A leading 0 means the hour is between 00 and 09. The hidden units digit can therefore take the largest value, 9.' },
  'edge-minute-tens-forced': { example: 'minuteUnitsFree', text: 'Minutes stop at 59, so a hidden minute tens digit is always 5. The minute units digit is handled separately.' },
  'edge-fixed-units-kept': { example: 'minuteUnitsFree', text: 'A digit that is already given is never changed. The fixed minute units digit 7 stays as it is, and only hidden digits take new values.' },
  'edge-complete-time': { example: 'complete', text: 'When no digit is hidden, the answer is the input itself. The check still confirms that the given time is a valid clock time.' },
}

// Plain-language meaning of each trace phase, used as the first sentences of an implementation beat.
const PHASE_TEXT = {
  'hour-tens': 'The first digit is the hour tens digit. It can be 2 only when the hour units digit allows 20 to 23, so this rule looks ahead at the second digit.',
  'hour-units': 'The second digit is the hour units digit. Its largest value is 3 when the tens digit is 2, otherwise 9.',
  'minute-tens': 'The fourth digit is the minute tens digit. Minutes run from 00 to 59, so the largest tens digit is 5.',
  'minute-units': 'The fifth digit is the minute units digit. With minute tens at 5, the largest units digit is 9.',
  done: 'Every hidden digit is now filled in, so the result is the latest valid time.',
}

const FALLBACK = 'This digit is already given, so this step does not change anything for the current input. The remaining steps still run.'

const TEXT = {
  'input-output': 'The input is a five-character HH:MM pattern, such as "1?:2?", where each digit is 0 to 9 or ?. The output is the latest valid 24-hour time that matches every given digit, in the same HH:MM form.',
  'expected-answer': 'Valid times run from 00:00 to 23:59. The answer is the largest valid time that agrees with every given digit.',
  'intuition-greedy': 'Each hidden digit is chosen from left to right, always as large as possible. Only the first hour digit needs to look at the next digit, because 2 is valid only when the hour units digit is at most 3.',
  'intuition-hour-limit': 'The hour runs from 00 to 23, so its first digit can be 2 only with a units digit of 0 to 3. That single limit is why the first digit cannot be chosen without looking at the second.',
  'intuition-minutes':'Minutes only have to stay at most 59, so the two minute digits do not affect each other. Each hidden minute digit can be set on its own: the tens digit to 5 and the units digit to 9.',
  'alt-search-all-times': 'Try every time from 00:00 to 23:59, keep the ones that match the pattern, and take the last one. This is correct and simple, but it checks 1440 times when five digits decide the answer.',
  'alt-hour-then-minutes': 'Choose the largest hour that fits the two hour digits, then the largest minute that fits the two minute digits. It is also correct, and it is the same idea as the left-to-right rule.',
  'alt-greedy-no-lookahead': 'Setting every hidden digit to 9 and then repairing the result looks tempting. It fails for the hour tens digit, because a hidden tens digit with a 4 after it would become 94, which is not a time.',
  'chosen-strategy': 'Fill the digits from left to right with the greedy rule. Only the hour tens digit looks ahead, and the minute digits take fixed maximums.',
}

const IMPLEMENTATION = ['hour-tens', 'hour-units', 'minute-tens', 'minute-units', 'done']

// One beat list per scene. Implementation scenes draw from the trace frames of the same phase.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: FALLBACK }]
  }
  if (EDGE[scene.id]) {
    const input = edgeExamples[EDGE[scene.id].example]
    const { result } = buildTrace(input)
    return [{ title: scene.title, narration: `${EDGE[scene.id].text} Example ${input} becomes ${result}.`, example: { input, result } }]
  }
  if (scene.id === 'input-output' || scene.id === 'expected-answer') {
    const extra = run ? ` For the current input ${run.input}, the answer is ${run.result}.` : ''
    return [{ title: scene.title, narration: `${TEXT[scene.id]}${extra}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
