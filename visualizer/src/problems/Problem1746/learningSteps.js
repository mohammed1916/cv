// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
// Every example input here is authored for teaching; none is copied from a problem statement.
import { buildTrace } from './algorithm.js'

// At most six authored inputs. Some edge scenes share an input and examine different features of it.
export const edgeExamples = {
  single: [-3],
  oneNegative: [2, -3, 1],
  zerosOnly: [0, 0, 0],
  allPositive: [1, 2, 3],
  allNegative: [-2, -5, -1],
  bigNegative: [5, -6, 5],
}

// Each requirement edge scene: which example it shows and the explanation it speaks.
const EDGE = {
  'edge-single-element': { key: 'single', text: 'With one element, the only subarray is that element. Squaring it is the only choice.' },
  'edge-one-negative': { key: 'oneNegative', text: 'Only the -3 is negative, and it drags the run down. Squaring it turns the dip into a peak of 9, so the whole run is kept.' },
  'edge-alternating-signs': { key: 'oneNegative', text: 'The signs alternate plus, minus, plus. The square removes the minus sign at the dip, so the three values add up.' },
  'edge-only-zeros': { key: 'zerosOnly', text: 'Every value is zero, and zero squared is still zero. Any subarray has sum zero, so the answer is zero.' },
  'edge-all-positive': { key: 'allPositive', text: 'All values are positive, so the whole array is the best run. The square goes on the largest value, which gives the biggest gain.' },
  'edge-all-negative': { key: 'allNegative', text: 'Every value is negative, so the best plain run is a single value. Squaring the -5 gives 25, which beats every plain sum.' },
  'edge-big-negative-between': { key: 'bigNegative', text: 'A large negative value sits between two positives and would cancel them. Squaring it turns -6 into 36, which lifts the whole run.' },
  'edge-largest-magnitude': { key: 'allNegative', text: 'The square helps most where the magnitude is largest, not where the value is largest. Here the -5 has the biggest magnitude, so it is the one to square.' },
}

const TEXT = {
  'input-output': 'The input is a JSON array of one to twenty integers, each from -100 to 100. The output is one number: the largest sum of a nonempty contiguous subarray after squaring exactly one element.',
  'expected-answer': 'The answer is a single number, not a list of positions. For the example [2,-3,1], squaring the -3 gives 12, which is the best sum.',
  'exactly-one-square': 'Exactly one element is replaced by its square, and the chosen subarray must be nonempty. For any integer, the square is at least the integer itself, so using the square never lowers that element.',
  'ending-here': 'For each position, track the best subarray that ends there. A subarray can start fresh at this value or continue the run before it.',
  'two-values': 'Each position needs two running values: the best run ending here without the square, and the best run ending here that already used the square. Keeping both lets the square be applied at any earlier point.',
  'keep-best': 'The answer is the largest with-square value seen at any position. Each position can only add to the best candidate, so one pass is enough.',
  'try-each-square': 'Try squaring each position in turn, then run the plain maximum subarray scan. This is correct, but it repeats the scan once per position.',
  'all-subarrays': 'Check every subarray for every choice of squared element using prefix sums. This is also correct, but it does far more work than needed for the input sizes.',
  'one-pass': 'Keep the two running values in one left-to-right pass and record the best with-square sum. Each value is read once, so the work is linear.',
  'chosen-strategy': 'Use one pass with two running values and keep the best sum that used the square. This is linear time with constant extra space.',
}

// Implementation scenes take their beats from the trace frames whose phase matches the scene id.
const PHASE_TEXT = {
  start: 'The first value starts both running sums. Without the square it is the value itself, and with the square it is that value squared.',
  extend: 'Each new value either extends the running sums or starts over. The with-square sum may also come from the square added to the run without it.',
  record: 'The best sum that used the square is compared with the best so far. The larger one is kept as the answer candidate.',
  done: 'Every position has been considered, so the best sum that used the square is the answer.',
}

const edgeBeat = (scene, { key, text }) => {
  const example = edgeExamples[key]
  const answer = buildTrace(example).result
  return { title: scene.title, narration: `${text} Example ${JSON.stringify(example)} gives ${answer}.`, example, answer }
}

// One beat per frame for the implementation scenes; an authored beat for each other scene.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') return []
  if (PHASE_TEXT[scene.id]) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${step.message}`, step }))
  }
  if (EDGE[scene.id]) return [edgeBeat(scene, EDGE[scene.id])]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
