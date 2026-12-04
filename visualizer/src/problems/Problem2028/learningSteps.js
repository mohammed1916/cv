// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { phases } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are invented here, not copied from any problem statement.
export const edgeExamples = {
  ones: { rolls: [5, 5], mean: 3, n: 2 },
  sixes: { rolls: [2, 2], mean: 4, n: 2 },
  tooHigh: { rolls: [1, 1, 1], mean: 6, n: 1 },
  tooLow: { rolls: [4, 4, 4], mean: 2, n: 4 },
  remainder: { rolls: [2, 5], mean: 4, n: 3 },
  single: { rolls: [3], mean: 3, n: 1 },
}

// Implementation scenes draw their beats from the trace frame whose phase matches.
export const IMPLEMENTATION_PHASES = {
  'compute-missing-sum': 'start',
  'check-range': 'range',
  'split-evenly': 'split',
  'result': 'done',
}

const FALLBACK = {
  start: 'Every input starts by computing the missing sum, so this step always has a frame to show.',
  range: 'Every input passes the range check, so this step always has a frame to show.',
  split: 'This input has no feasible split. The split step does not run, and the answer is an empty array.',
  done: 'The result step always runs and returns the missing rolls, or an empty array when none is possible.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with the observed rolls, the mean over all rolls, and n, the count of missing rolls. Each observed roll is a die face from 1 to 6. The output is the n missing rolls, or an empty array when no valid answer exists.',
  'missing-sum-rule': 'The mean is the total divided by the number of rolls, so the total of all rolls is the mean times the count. Subtract the observed sum from that total, and the remainder is the sum the missing rolls must make. Every valid answer has to hit exactly that sum.',
  'edge-all-ones': 'When the missing sum equals n, the smallest total n dice can make, every missing roll must be a one. For the example rolls [5, 5], mean 3, n 2, the missing sum is 2, so the answer is [1, 1].',
  'edge-all-sixes': 'When the missing sum equals 6 times n, the largest total n dice can make, every missing roll must be a six. For the example rolls [2, 2], mean 4, n 2, the missing sum is 12, so the answer is [6, 6].',
  'edge-mean-too-high': 'A missing sum above 6 times n cannot be reached by any n faces, so the answer is empty. For the example rolls [1, 1, 1], mean 6, n 1, one die would need to show 21, which is impossible.',
  'edge-mean-too-low': 'A missing sum below n would need some die to show less than one, so the answer is empty. For the example rolls [4, 4, 4], mean 2, n 4, four dice would need to total 2, which is impossible.',
  'edge-remainder': 'When the missing sum does not divide evenly by n, the leftover is spread as one extra on the first dice. For the example rolls [2, 5], mean 4, n 3, the missing sum is 13, which splits as 5, 4, 4.',
  'edge-single-die': 'With n equal to one, the only missing roll must equal the whole missing sum. For the example rolls [3], mean 3, n 1, the missing sum is 3, so the answer is [3].',
  'edge-equal-to-mean': 'The missing rolls can match the mean exactly when the observed rolls are already balanced. For the example rolls [3], mean 3, n 1, the missing roll must be 3, the same as the mean.',
  'edge-single-observed': 'With a single observed roll, the observed sum is just that face, and the rest of the total falls to the missing dice. For the example rolls [3], mean 3, n 1, the total is 6, so the missing sum is 3.',
  'expected-answer': 'For the input on screen, the answer is the list of missing rolls found from the mean. An empty array means no set of n faces can reach the required sum.',
  'mean-fixes-total': 'The mean of all rolls is the total divided by the count of all rolls, so the total is fixed by the mean alone. Once the observed sum is known, the missing sum is a single subtraction. The unknown faces only have to fill that gap.',
  'capacity-window': 'Any n dice can total anywhere from n up to 6n, and every value in between is reachable. A missing sum outside that window cannot be produced by any choice of faces. Checking the window first decides between an answer and an empty result.',
  'even-split-idea': 'Once the sum is fixed and reachable, the most balanced choice gives every die nearly the same face. Dividing the sum by n gives the base face, and the remainder says how many dice need one extra. Balance keeps every face inside the one-to-six range.',
  'enumerate-faces': 'One option tries every combination of n faces and keeps one whose sum matches. It is correct, but there are 6 to the power n combinations, which grows too fast for large n.',
  'greedy-fill': 'Another option fills each die with the highest face the remaining sum allows, then moves on. It finds a valid answer whenever one exists. The result is lopsided, with sixes followed by a small die.',
  'start-from-ones': 'A third option starts with n ones and adds the spare amount one unit at a time, never going above six on any die. It is correct, but a large spare takes many single-unit steps.',
  'chosen-strategy': 'Use the base-and-remainder split: check that the sum fits the window, divide by n, and spread the remainder over the first dice. Each die gets constant work, so the whole answer takes time linear in n.',
}

const phaseText = id => phases.find(phase => phase.id === id)?.description ?? ''

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => frame.kind === phase || frame.phase === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${phaseText(phase)} ${step.message}`, step }))
    return [{ title: scene.title, narration: FALLBACK[phase] }]
  }
  if (scene.id === 'expected-answer' && run) {
    const answer = run.result.length ? `[${run.result.join(', ')}]` : 'an empty array'
    return [{ title: scene.title, narration: `For the input on screen, the answer is ${answer}. ${TEXT[scene.id]}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
