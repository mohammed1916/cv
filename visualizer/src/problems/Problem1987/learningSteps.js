// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from a statement.
export const edgeExamples = {
  allZeros: '0000',
  allOnes: '111',
  oneLeading: '0001',
  leadingZero: '0110',
  oneThenZero: '10',
  repeats: '1001',
}

// Why each trace phase exists; the frame message says what happened at this step.
const PHASE_WHY = {
  start: 'Before any bit is read there is no good string, so both running counts are zero.',
  one: 'A 1 starts a new good string on its own, and it also extends every good string already counted.',
  zero: 'A 0 may only extend strings that begin with 1, because a good string cannot begin with 0 unless it is the lone "0".',
  done: 'The answer adds the lone "0" once when a zero was read, then adds the two running counts.',
}

// Phase ids in the trace; each implementation scene shows the frames with the same phase.
const IMPLEMENTATION = ['start', 'one', 'zero', 'done']

const EDGE = {
  'edge-all-zeroes': {
    text: 'When every bit is 0, no string can start with 1, so the only good string is the single "0".',
    input: edgeExamples.allZeros,
  },
  'edge-all-ones': {
    text: 'When every bit is 1, each length gives one distinct string of ones, and no two lengths repeat.',
    input: edgeExamples.allOnes,
  },
  'edge-one-leading': {
    text: 'Leading zeros are not good, so only the 1 that appears after them starts a good string.',
    input: edgeExamples.oneLeading,
  },
  'edge-leading-zero': {
    text: 'A subsequence such as "01" starts with 0 and is not the lone "0", so it does not count.',
    input: edgeExamples.leadingZero,
  },
  'edge-zero-after-one': {
    text: 'A 0 after a 1 creates a new good string, because the string now starts with 1.',
    input: edgeExamples.oneThenZero,
  },
  'edge-repeats': {
    text: 'Two positions can spell the same subsequence, and the method must count that shape only once.',
    input: edgeExamples.repeats,
  },
  'edge-longest': {
    text: 'The longest accepted input has 60 characters, which keeps every frame of the trace readable. The same two running counts handle it, so the work grows only with the length.',
    input: null,
  },
  'edge-empty': {
    text: 'The input must contain at least one character, so an empty string is rejected before any step runs. With no bits there is no subsequence to count, so the answer is never computed.',
    input: null,
  },
}

const TEXT = {
  'input-output': [
    'The input is a binary string of 1 to 60 characters, entered as JSON.',
    'The output is the number of distinct non-empty subsequences that are good, reduced modulo 1000000007.',
  ],
  'expected-answer': [
    'For the current input, the visualizer computes the answer with the same running counts used by the code.',
    'The number is shown in the final frame of the trace.',
  ],
  'good-rule': [
    'A subsequence is good when it is not empty and does not start with 0, except for the single string "0".',
    'Two subsequences with the same characters count once, however many index choices produce them.',
  ],
  'running-counts': [
    'Keep one count for good strings that end in 1 and one for good strings that end in 0.',
    'Each new bit combines those counts, so the total stays linear in the length of the string.',
  ],
  'append-rule': [
    'Appending a 1 to every good string gives new good strings that end in 1, and the lone "1" adds one more.',
    'Appending a 0 gives good strings that end in 0, but only for strings that already start with 1.',
  ],
  'lone-zero': [
    'The single "0" is kept apart from the running counts, because it is the only good string that starts with 0.',
    'It is added once at the end when at least one zero was read.',
  ],
  'enumerate-subsets': [
    'Enumerate every subsequence, keep the good ones, and store them in a set to remove duplicates.',
    'This is correct for short strings but its work doubles with each extra character.',
  ],
  'memo-positions': [
    'Count the distinct good strings that can follow the last chosen index, and cache each answer.',
    'It avoids enumeration, but the table has one state per position, so it is slower than the running counts.',
  ],
  'start-at-each-one': [
    'For each 1 in the string, count the distinct strings that begin with that 1 and continue after it.',
    'The per-position work repeats, so the total time is quadratic instead of linear.',
  ],
  'chosen-strategy': [
    'Use the two running counts and add the lone zero at the end.',
    'Each bit is read once, which gives linear time and constant extra space.',
  ],
}

function edgeBeat(scene) {
  const { text, input } = EDGE[scene.id]
  const answer = input === null ? '' : ` For the authored input "${input}", the answer is ${buildTrace(input).result}.`
  return { title: scene.title, narration: `${text}${answer}` }
}

// One beat per trace frame for the implementation scenes; a short narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_WHY[step.phase]}`, step }))
  }
  if (EDGE[scene.id]) return [edgeBeat(scene)]
  const lines = TEXT[scene.id] ?? [scene.title]
  return [{ title: scene.title, narration: lines.join(' ') }]
}
