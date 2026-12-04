// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the requirement scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: [5],
  alternating: [9, 1, 9, 1, 9],
  allEqual: [4, 4, 4, 4],
  twoValues: [6, 6],
  tie: [2, 2, 7, 7, 5],
  fullLength: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
}

// Implementation scenes draw their beats from the trace frames whose phase matches.
const FRAME_PHASES = {
  'split-parity': ['start'],
  'count-classes': ['count'],
  'pick-modes': ['pick'],
  'return-result': ['done'],
}

const answerFor = nums => buildTrace({ nums }).result

const EDGE = {
  'edge-singleton': { nums: edgeExamples.single, text: 'One position has no partner, so its even group holds the only value. The odd group is empty and needs nothing. The answer is zero changes.' },
  'edge-alternating': { nums: edgeExamples.alternating, text: 'Every even position holds 9 and every odd position holds 1, so both rules already hold. The two groups differ, so no value has to change.' },
  'edge-all-equal': { nums: edgeExamples.allEqual, text: 'Every position holds 4, so both groups want the same target. One group must switch to another value, and the cheapest switch changes two positions.' },
  'edge-two-values': { nums: edgeExamples.twoValues, text: 'Two equal values sit in two different groups, one each. The groups need different targets, so one of the two values must change.' },
  'edge-tie-breaks': { nums: edgeExamples.tie, text: 'Inside the even group, the values 2, 5 and 7 each occur once, so the tie is broken by the smaller value. The most common value is then chosen by that rule, not by position.' },
  'edge-shared-mode': { nums: edgeExamples.tie, text: 'Both groups have 2 as their first choice, so keeping it for both is not allowed. The second-best candidate of one group must be used instead.' },
  'edge-boundary-values': { nums: edgeExamples.alternating, text: 'The values 1 and 9 sit at the bottom and top of the allowed range. They are ordinary keys in the count, with no special handling.' },
  'edge-max-length': { nums: edgeExamples.fullLength, text: 'Twelve positions all holding 2 is the longest visualized input. Each group has six positions, so changing one group gives six changes.' },
}

const TEXT = {
  'input-output': 'The input is a list of positive integers, one for each position, with at most 12 values in this visualizer. The output is the fewest values that must change so that every even position shares one value, every odd position shares another, and the two values differ.',
  'expected-answer': 'The answer is a count of changes, not a list of values. It depends on how many positions in each group already hold the chosen target.',
  'alternating-rule': 'Positions split into two groups by parity, and each group must end up with one value. The two group values must differ, otherwise the array is not alternating.',
  'two-classes': 'Even and odd positions never interact except through the requirement that their values differ. Handling each group on its own makes the counting simple.',
  'class-mode': 'Keeping the most common value in a group changes the fewest positions in that group. The runner-up is the fallback if the top value is needed by the other group.',
  'distinct-pair': 'If the best values of the two groups are different, both can be kept. If they match, one group must switch to its runner-up, and the better of the two swaps is chosen.',
  'try-all-pairs': 'Trying every pair of distinct target values is correct because it checks every option. The cost grows with the square of the value range, so it is slow for large ranges.',
  'sort-each-class': 'Sorting each group by frequency finds the most common values directly. It works, but it spends time on values that never matter beyond the top two.',
  'ignore-clash': 'Taking only the top value of each group is fast, but it breaks when both groups share that value. Then the answer would wrongly allow equal targets.',
  'chosen-strategy': 'Count the values in each parity group with a map, then keep the top two candidates per group. Compare the two candidates from each side to find the best distinct pair in one pass.',
  'split-parity': 'Positions are split into even and odd groups by their index. Each group will be counted on its own.',
  'count-classes': 'Each value is read once and added to the count of its own group. Its position decides the group, and the counts are final once every value has been read.',
  'pick-modes': 'Each group now has its top two candidates. The top values are compared, and a clash is resolved with the runner-up.',
  'return-result': 'The result is the length minus the positions that keep their chosen values. This is the fewest changes for the best distinct pair.',
}

// Requirement scenes show the authored example's answer in the narration; the answer comes from the trace.
export function getLearningSteps({ scene, run }) {
  if (EDGE[scene.id]) {
    const { nums, text } = EDGE[scene.id]
    return [{ title: scene.title, narration: `${text} For [${nums.join(', ')}] the answer is ${answerFor(nums)}.` }]
  }
  const kinds = FRAME_PHASES[scene.id]
  if (kinds) {
    if (!run) return []
    const steps = run.frames.filter(frame => kinds.includes(frame.kind) || kinds.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
