// Scene-to-beat mapping for the guided story. Pure JS so the node test can import it without JSX.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs (not taken from any problem statement). Each has an s and a locked string.
export const edgeExamples = {
  oddLength: { s: '(()', locked: '000' },
  freeStart: { s: ')(', locked: '00' },
  fixedClose: { s: ')(', locked: '11' },
  freeSuffix: { s: '()((', locked: '1100' },
  fixedOpenSuffix: { s: '()((', locked: '1111' },
  lockedValid: { s: '(())', locked: '1111' },
}

// Requirement edge scenes, each pointing at one of the examples above.
const EDGE = {
  'edge-odd-length': {
    example: 'oddLength',
    narration: 'An odd-length string has a bracket left without a partner, so no fill-in can balance it. The answer is false before any scan starts. Every example of this kind is rejected by the length check alone.',
  },
  'edge-free-start': {
    example: 'freeStart',
    narration: 'Both positions are unlocked, so each one may be either bracket. Choosing an open first and a close second makes the string valid. The answer is true even though the fixed characters alone would look wrong.',
  },
  'edge-fixed-close-first': {
    example: 'fixedClose',
    narration: 'The first character is a fixed close, so the balance drops below zero immediately. No later unlocked position can add an open before that point. The answer is false.',
  },
  'edge-free-suffix': {
    example: 'freeSuffix',
    narration: 'The first two fixed brackets form a valid pair. The two unlocked brackets at the end can be chosen as a close and then an open, which completes the string. The answer is true.',
  },
  'edge-fixed-open-suffix': {
    example: 'fixedOpenSuffix',
    narration: 'The final two opens are both locked, so nothing can close them. The balance ends at two, not zero. The answer is false.',
  },
  'edge-locked-valid': {
    example: 'lockedValid',
    narration: 'Every position is locked, so there is no choice to make. The string is already valid, and the answer is true. This shows the scan reduces to the plain balance check when nothing is unlocked.',
  },
  'edge-all-free': {
    example: 'freeStart',
    narration: 'When every position is unlocked, the choice alone decides the answer. The same two-character example reappears here to show that free positions can take either side. The answer is true.',
  },
  'edge-free-cannot-fix-prefix': {
    example: 'fixedClose',
    narration: 'A later unlocked position cannot undo a fixed close at the start. The early prefix already has more closes than opens. The answer is false no matter how the rest is filled.',
  },
}

const RULE = 'A locked position keeps the bracket it already has. An unlocked position may be either bracket, so it can raise or lower the balance by one. The string is valid only when some choice of unlocked brackets keeps every prefix balance non-negative and ends at zero.'

const TEXT = {
  'input-output': 'The input is a JSON object with two strings of equal length, s and locked. s holds only round brackets, and locked holds 0 for an unlocked position or 1 for a locked one. The output is true when the unlocked brackets can be chosen to make s valid, and false otherwise.',
  'length-and-balance-rule': RULE,
  'balance-range': 'Each character moves a running balance: an open raises it by one and a close lowers it by one. An unlocked position allows either move, so the reachable balances after each character form a range from a lowest value to a highest value. Tracking those two ends is enough for the whole scan.',
  'clamp-low': 'The lowest balance can never really go below zero, because an earlier open could have been used instead. So after each step the low end is clamped to zero. A zero in the final range means some fill-in ends with every bracket matched.',
  'forward-reject': 'If even the highest reachable balance drops below zero, every fill-in has more closes than opens within some prefix. That prefix can never be repaired by later characters. The scan can stop and return false at that point.',
  'try-every-fill': 'One direct method tries every way to fill the unlocked positions and checks each full string. It is correct because it examines every possibility. Its cost doubles with each unlocked position, so it is too slow for long inputs.',
  'two-pass-prefix-suffix': 'A forward pass treats unlocked positions as opens, to test whether each prefix can avoid too many closes. A backward pass treats them as closes, to test whether each suffix can avoid too many opens. Both passes are linear, but combining their results takes careful reasoning.',
  'balance-table': 'A table can record, for each index, which balances are reachable as a set of booleans. Each character extends that set by one step. The method is correct and easy to reason about, but its memory and time grow with the square of the length.',
  'chosen-strategy': 'Keep only the lowest and highest reachable balance, and update both at each character. This runs in one pass with constant extra space. It is chosen because the two ends carry everything the final check needs.',
}

const IMPL = {
  'impl-start': 'Before the scan, the range is the single balance zero. An odd length returns false immediately, before any character is read.',
  'impl-step': 'Each character updates both ends: a fixed open raises them, a fixed close lowers them, and an unlocked position widens the range. The low end is then clamped at zero.',
  'impl-reject': 'When the high end drops below zero, the function returns false at this index. Later characters cannot restore the balance.',
  'impl-done': 'After the last character, the answer is true only when the low end is zero. That means some fill-in ends with every bracket matched.',
}

const IMPL_FALLBACK = {
  'impl-start': 'The start always runs, because the range begins at zero for every input.',
  'impl-step': 'This input never needs a per-character step, so no step frame is drawn.',
  'impl-reject': 'This input never drops below zero, so the early return does not run.',
  'impl-done': 'The scan ended before a final frame was recorded, so there is no answer to show.',
}

const IMPL_PHASE = {
  'impl-start': ['start'],
  'impl-step': ['step'],
  'impl-reject': ['reject'],
  'impl-done': ['done'],
}

// One beat per scene. Requirement edge beats carry their example and buildTrace answer;
// implementation beats draw one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (id === 'expected-answer') {
    const answer = run ? (run.result ? 'true' : 'false') : 'not yet known'
    return [{ title: scene.title, narration: `The expected answer for this input is ${answer}. It depends only on the lowest and highest balance after the full scan. A value of true means some fill-in of the unlocked brackets forms a valid string.` }]
  }
  if (IMPL_PHASE[id]) {
    const phases = IMPL_PHASE[id]
    const frames = (run?.frames ?? []).filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${IMPL[id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: IMPL_FALLBACK[id] }]
  }
  if (EDGE[id]) {
    const example = edgeExamples[EDGE[id].example]
    return [{ title: scene.title, narration: EDGE[id].narration, example, result: buildTrace(example).result }]
  }
  return [{ title: scene.title, narration: TEXT[id] ?? scene.title }]
}
