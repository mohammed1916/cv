// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  single: [7],
  equalPair: [2, 2],
  repeatedMinima: [3, 1, 3, 1],
  largeStrengths: [20, 19, 20, 18, 20],
  zigzag: [6, 1, 4, 4, 2],
  mixed: [5, 2, 9, 4, 7],
}

const answerFor = strength => buildTrace({ strength }).result

const TEXT = {
  'input-output': 'The input is a JSON object with a strength array of 1 to 12 wizards, each an integer from 1 to 20. The output is one number: the total over every contiguous group, taken modulo 1000000007.',
  'expected-answer': 'For the current input, the visualizer computes the total over all groups and reduces it modulo 1000000007. That final number is the answer to compare with your own work.',
  'subarray-rule': 'Every contiguous group of wizards contributes its weakest strength times its total strength. The answer adds those contributions for all groups. A group of one wizard contributes that wizard’s strength squared.',
  'edge-length-bound': 'The visualizer accepts at most 12 wizards so the trace stays inspectable. Longer inputs are rejected before any step runs, and the real problem allows far longer arrays.',
  'edge-value-bound': 'Each strength must be an integer from 1 to 20 in this visualizer. Values outside that range are rejected by the input check, so the trace never has to explain them.',
  'leftmost-owner': 'Several groups can share the same weakest value, so the same group could be counted twice. Giving each group to its leftmost weakest wizard counts it exactly once. The rule depends only on positions, not on values.',
  'boundaries': 'For a wizard, the groups it owns start somewhere after the previous smaller wizard and end before the next smaller one. Those two boundaries fix every group that wizard is responsible for. Multiplying its strength by the sums of those groups gives its contribution.',
  'sum-of-sums': 'Adding the sums of many nested ranges one by one is slow. Prefix sums of prefix sums let one subtraction return the total of a whole family of range sums. That turns each wizard’s contribution into a constant-time calculation.',
  'enumerate-groups': 'The direct method lists every group, finds its minimum and sums it. It is correct, but there are about n² groups, so it is slow for long arrays.',
  'running-minimum': 'Fixing the start and extending the end keeps a running minimum and sum. This avoids recomputing each group, but it still visits every start and end, so the work is about n² steps.',
  'monotonic-stack': 'A monotonic stack finds, for each wizard, the nearest smaller wizard on each side. Those two boundaries give every group that wizard owns. Prefix sums of prefix sums then add all of those group sums without listing them.',
  'chosen-strategy': 'The chosen method uses a monotonic stack for boundaries and prefix sums of prefix sums for totals. Each wizard is handled once, so the work is linear in the number of wizards.',
  'weakest-owners': null,
  'total-result': null,
  'walkthrough-trace': null,
}

const EDGE = {
  'edge-single-wizard': `One wizard gives one group, and that group is its own weakest member. For [7] the only group is [7], so the contribution is 7 × 7 = 49.`,
  'edge-equal-pair': `Two equal strengths make three groups: [2], [2] and [2, 2]. The pair group is owned by the left wizard, so it is counted once. The answer is 2·2 + 2·2 + 2·4 = 16 for [2, 2].`,
  'edge-repeated-minima': `The value 1 appears twice in [3, 1, 3, 1]. Both copies can be the weakest in some groups, so the leftmost-owner rule decides which copy counts each group. Each group is still counted exactly once.`,
  'edge-large-strength': `Large strengths make products and sums big, so the real problem needs exact arithmetic before the final modulo. The visualizer keeps values small, but the trace uses big integers so no product overflows.`,
  'edge-zigzag': `Alternating high and low strengths make many groups share a low minimum. The stack moves past the high values quickly, so each low wizard owns a wide range of groups.`,
  'edge-mixed-run': `A mixed run has no repeated pattern. Each wizard still owns the groups between its nearest smaller neighbours, so the same rule applies everywhere.`,
}

const FRAME = { weakest: 'weakest', done: 'done' }

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'weakest-owners' || scene.id === 'total-result') {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === FRAME[scene.id === 'weakest-owners' ? 'weakest' : 'done'])
    return steps.map(step => ({ title: scene.title, narration: narrate(step), step }))
  }
  if (scene.id === 'walkthrough-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: scene.title, narration: narrate(step), step }))
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id] }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

const REASON = {
  weakest: 'Each group has exactly one leftmost weakest wizard, so its contribution is added once.',
  done: 'The running total is reduced modulo 1000000007 only at the end, so no earlier step loses precision.',
}

function narrate(step) {
  return `${step.message} ${REASON[step.phase] ?? ''}`.trim()
}

export { answerFor }
