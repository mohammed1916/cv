// Scene-to-beat mapping for the guided story. Pure JS so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored example inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: [-7],
  zeroWins: [4, 0, -3],
  onlyNegative: [-9, -4, -6],
  positiveTie: [-8, 8],
  onlyPositive: [12, 5, 9],
  extremes: [100, -99],
}

// Each edge-case scene names the example it teaches with.
export const edgeScenes = {
  'edge-single-value': 'single',
  'edge-zero-wins': 'zeroWins',
  'edge-only-negative': 'onlyNegative',
  'edge-positive-tie': 'positiveTie',
  'edge-only-positive': 'onlyPositive',
  'edge-large-magnitude': 'extremes',
  'edge-tie-order': 'positiveTie',
  'edge-zero-first': 'zeroWins',
}

// Implementation scenes map one-to-one onto the trace phases.
export const phaseScenes = {
  'setup-best': 'setup',
  'scan-compare': 'scan',
  'return-best': 'done',
}

const PHASE_HINT = {
  setup: 'Only this one value has been seen, so it is the only candidate. The best value is stored in a single variable before the scan begins.',
  scan: 'The comparison uses absolute distance from zero first. When two distances are equal, the larger value is kept.',
  done: 'Every value has been visited, so the best value is final. The function returns it without further comparisons.',
}

export const sceneText = {
  'input-output': 'The input is a list of 1 to 12 integers, each from -100 to 100. The output is one integer: the value closest to zero. Closeness means absolute distance from zero, and an equal distance goes to the larger value.',
  'expected-answer': 'The answer is one value taken from the input. For the current example, it is the value the scan finishes with.',
  'closest-rule': 'Distance from zero is the absolute value of each number. The smaller distance wins, and the value itself is returned, not its distance.',
  'edge-single-value': 'With one value, that value is the only candidate, so it is returned even when it is negative. Nothing needs to be compared.',
  'edge-zero-wins': 'Zero has distance zero, which no nonzero value can beat. Once zero is the best, no later value replaces it, so any input containing zero returns zero.',
  'edge-only-negative': 'When every value is negative, the closest one is the least negative. The absolute-value comparison still decides it, so the smallest magnitude wins.',
  'edge-positive-tie': 'The values -8 and 8 are both eight steps from zero. The tie rule keeps the larger value, which is 8, so the positive value wins.',
  'edge-only-positive': 'With only positive values, closeness means the smallest value. The same absolute-value comparison gives the answer, and no tie rule is needed here.',
  'edge-large-magnitude': 'Values can reach the ends of the input range. Here 99 is closer to zero than 100, so the answer is -99 even though 100 is larger.',
  'edge-tie-order': 'The tie rule does not depend on position. Here the positive value comes after the negative one, and it still replaces the earlier candidate.',
  'edge-zero-first': 'Zero can appear anywhere in the list. Here it sits between a positive and a negative value, and it wins the moment it is scanned.',
  'distance-first': 'The first comparison is always distance from zero. Only when distances match does the actual sign of the value matter.',
  'running-best': 'One variable holds the best value seen so far. Each new value either replaces it or leaves it unchanged, so memory stays constant.',
  'tie-keeps-larger': 'A tie is the only case where equal distance matters. Between -5 and 5, the larger value 5 is kept, which is why the rule compares values as well as distances.',
  'sort-by-distance': 'Sorting by distance, with larger values first among equal distances, puts the answer at the front. It is correct, but sorting costs more than a single pass.',
  'two-pass-minimum': 'The first pass finds the smallest distance. The second pass picks the largest value with that distance. Both passes are linear, so the work stays proportional to the input.',
  'pairwise-compare': 'Comparing every pair of values is not needed to find one best value. It is correct but slower, because the work grows with the square of the input length.',
  'chosen-strategy': 'The chosen approach is one linear scan that keeps the best value and applies the tie rule at each step. It uses constant extra space and reads each value once.',
}

// Per-edge-case narration for beats that have no trace behind them.
const edgeNarration = (id) => sceneText[id]

export function answerFor(nums) {
  return buildTrace({ nums }).result
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = phaseScenes[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_HINT[phase]}`, step }))
  }
  if (scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_HINT[step.phase] ?? ''}`.trim(), step }))
  }
  if (edgeScenes[scene.id]) {
    return [{ title: scene.title, narration: `${edgeNarration(scene.id)} For this example the answer is ${answerFor(edgeExamples[edgeScenes[scene.id]])}.` }]
  }
  return [{ title: scene.title, narration: sceneText[scene.id] ?? scene.title }]
}
