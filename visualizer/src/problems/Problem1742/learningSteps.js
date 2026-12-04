// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. None of them is taken from a problem statement.
export const edgeExamples = {
  one: { lowLimit: 7, highLimit: 7 },
  singleDigits: { lowLimit: 1, highLimit: 9 },
  shared: { lowLimit: 11, highLimit: 20 },
  hundred: { lowLimit: 90, highLimit: 110 },
  ties: { lowLimit: 18, highLimit: 29 },
  cap: { lowLimit: 200, highLimit: 200 },
}

// Final box counts and the answer for an input, computed by the same trace the visual uses.
export function outcome(input) {
  const run = buildTrace(input)
  return { counts: run.frames.at(-1).snapshot.counts, result: run.result }
}

// Frame kinds for each implementation scene: the trace phase names are the scene ids.
const IMPLEMENTATION = new Set(['box', 'count', 'done'])

const TEXT = {
  'box-rule': [
    'Every ball number lands in exactly one box.',
    'The box is the sum of the decimal digits of that number, so 25 goes to box 7.',
    'Two balls with the same digit sum land in the same box.',
  ],
  'edge-one-ball': [
    'A range with one ball has one box with one ball in it.',
    `For the input 7 to 7, the ball 7 goes to box 7 and the answer is ${outcome(edgeExamples.one).result}.`,
  ],
  'edge-single-digits': [
    'Single-digit balls have digit sums equal to themselves, so 1 to 9 use nine different boxes.',
    `Each box holds one ball here, so the answer for 1 to 9 is ${outcome(edgeExamples.singleDigits).result}.`,
  ],
  'edge-shared-box': [
    'Balls 11 and 20 have different digits but the same digit sum of 2.',
    `They share box 2, so the input 11 to 20 gives an answer of ${outcome(edgeExamples.shared).result}.`,
  ],
  'edge-hundred': [
    'Crossing 100 does not reset anything: the digit sum of 100 is 1, the same as the digit sum of 10.',
    `Within 90 to 110, box 2 holds 101 and 110, so the answer is ${outcome(edgeExamples.hundred).result}.`,
  ],
  'edge-two-digit-box': [
    'A box number can have two digits, because a digit sum can reach 10 or more.',
    'For 18 to 29, box 10 holds 19 and 28, so a two-digit box is an ordinary box.',
  ],
  'edge-ties': [
    'Two boxes can hold the same largest count, and the answer is that count, not the number of tied boxes.',
    `For 18 to 29, boxes 9 and 10 each hold two balls, so the answer is ${outcome(edgeExamples.ties).result}.`,
  ],
  'edge-cap': [
    'The visualizer caps the upper limit at 200, which keeps every trace short enough to inspect.',
    `For 200 to 200 the digit sum is 2, a single box with one ball, so the answer is ${outcome(edgeExamples.cap).result}.`,
  ],
  'edge-reversed': [
    'A range needs lowLimit less than or equal to highLimit, so a reversed range has no balls to count.',
    'The input parser rejects lowLimit greater than highLimit before any step runs.',
  ],
  'input-output': [
    'The input is an object with lowLimit and highLimit, both integers, and every ball from lowLimit to highLimit is counted.',
    'The output is one number: the largest count of balls that share a box.',
  ],
  'expected-answer': [
    'The answer depends only on how many balls each digit-sum box receives.',
    'The largest of those counts is the answer for the current input.',
  ],
  'digit-sum-box': [
    'A ball is placed in the box named by the sum of its digits.',
    'Adding the digits of 12 gives 3, so ball 12 goes to box 3.',
  ],
  'count-then-max': [
    'Count the balls per box while walking through the range, then take the largest count.',
    'No box needs to be compared with another until every ball has been placed.',
  ],
  'few-boxes': [
    'Digit sums of numbers up to 200 are at most 19, the digit sum of 199.',
    'So there are few boxes, and a map or a short array can hold every count.',
  ],
  'map-counts': [
    'Use a map from box number to count, creating an entry the first time a box appears.',
    'Each ball costs one digit-sum calculation and one map update.',
  ],
  'array-counts': [
    'Digit sums are small, so an array of counters indexed by the digit sum works too.',
    'It avoids hashing, at the cost of sizing the array for the largest possible digit sum.',
  ],
  'sort-sums': [
    'Sort the digit sums of all balls, so equal boxes become adjacent runs.',
    'The longest run is the largest box, but the sort costs more than counting directly.',
  ],
  'chosen-strategy': [
    'The chosen approach counts each ball into its digit-sum box and keeps a running maximum.',
    'It reads each ball once and keeps only one counter per box, so the work is linear in the number of balls.',
  ],
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: implementationNarration(step), step }))
  }
  const lines = TEXT[scene.id] ?? [scene.title]
  return [{ title: scene.title, narration: lines.join(' ') }]
}

// Two to four sentences for one trace frame, drawn from the frame's own box, ball and count.
function implementationNarration(step) {
  const { phase, ball, box, result, snapshot } = step
  if (phase === 'box') return `Take ball ${ball} and add its digits. The digit sum is ${box}, so the ball belongs in box ${box}.`
  if (phase === 'count') return `Box ${box} gains one ball. It now holds ${snapshot.counts[box]} balls. The running count for this box is updated.`
  return `Every ball has been placed. The largest count across all boxes is ${result}. So the answer is ${result}.`
}
