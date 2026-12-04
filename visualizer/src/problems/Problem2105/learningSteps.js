// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this explanation, not copied from any problem statement.
export const edgeExamples = {
  single: { plants: [4], capacityA: 4, capacityB: 4 },
  exact: { plants: [2, 2, 2, 2], capacityA: 4, capacityB: 4 },
  middleFuller: { plants: [2, 3, 2], capacityA: 5, capacityB: 3 },
  oddFinal: { plants: [2, 5, 2], capacityA: 5, capacityB: 5 },
  tie: { plants: [1, 2, 1], capacityA: 3, capacityB: 3 },
  bothEnds: { plants: [3, 3, 3, 3], capacityA: 3, capacityB: 3 },
}

// Each implementation scene shows the trace frames of one phase.
const PHASE_SCENES = {
  'start-cans': { phase: 'start', reason: 'Before any step, both cans are full and the two gardeners stand at opposite ends.' },
  'walk-inward': { phase: 'walk', reason: 'Each gardener waters the plant under their pointer, then moves one plant inward.' },
  'refill-short-can': { phase: 'refill', reason: 'A refill happens only when a can cannot cover the plant it is about to water.' },
  'meet-middle': { phase: 'meet', reason: 'When both pointers land on one plant, the fuller can waters it.' },
  'return-count': { phase: 'done', reason: 'Every plant is watered, so the refill count is the answer.' },
}

const TEXT = {
  'input-output': 'The input is a row of 1 to 40 plants, each needing 1 to 50 units, plus two can capacities. The output is the number of refills needed while Alice and Bob water from opposite ends.',
  'expected-answer': 'The answer is one number: how many times a gardener refills. Each refill is counted once, even when both gardeners refill on the same step.',
  'refill-rule': 'A gardener refills only when the water in hand is less than the next plant. A refill resets that can to its full capacity and adds one to the count. Alice and Bob follow this same rule from their own ends.',
  'two-ends-idea': 'Alice starts at the left end and Bob at the right end, so they work toward each other. Each of them only ever needs to look at the plant in front of them. Together they cover every plant exactly once.',
  'refill-when-short': 'A can is refilled only when it cannot cover its next plant. Refilling early would waste a refill that might never be needed. Waiting until the moment it is short gives the fewest refills for that side.',
  'middle-fuller': 'If the two pointers land on the same plant, one gardener must water it alone. The gardener holding more water is the better choice, so the fuller can covers it. Only if even that can is short does a refill count.',
  'one-gardener': 'One gardener walking the whole row would ignore Bob, who starts at the other end with his own can. That does not match the problem, because both sides are watered at the same time. The approach is rejected for that reason.',
  'prefix-splits': 'Prefix sums could find where each gardener first runs short, then count the refills between those points. It gives the same answer, but it adds a second pass and more bookkeeping. The steps are harder to follow than a direct walk.',
  'two-pointers': 'Two pointers walk inward, one from each end, and each plant is visited once. Each step either waters a plant or refills a can first. This is the approach that is simplest to trace and to check.',
  'chosen-strategy': 'Use two pointers with one can per gardener. Refill only when the plant under the pointer is larger than the water in hand, and handle the middle plant with the fuller can.',
  'walkthrough': 'The walkthrough replays the full trace of one input. Each step shows the pointers, the water in each can and the refill count.',
}

const EDGE = {
  'edge-single-plant': { example: 'single', text: 'With one plant, both gardeners point at the same plant from the start. The fuller can covers it when it holds at least the plant amount.' },
  'edge-exact-empty': { example: 'exact', text: 'A plant can use up a can exactly, leaving zero water. Because the pointers then move past that plant, the empty can is never asked for another plant. Here both cans empty exactly and no refill is needed.' },
  'edge-middle-fuller': { example: 'middleFuller', text: 'When one plant is left in the middle, the gardener with more water takes it. Here Alice still holds 3 units, which covers the middle plant of 3 units. No refill is needed.' },
  'edge-odd-final-refill': { example: 'oddFinal', text: 'With an odd count of plants, a single middle plant can be too large for both remaining cans. The fuller can still is short, so one final refill is needed.' },
  'edge-tie-middle': { example: 'tie', text: 'When both cans hold the same amount for the middle plant, either can is the fuller one, so the rule gives Alice the plant. Both cans have enough water here, so no refill is needed.' },
  'edge-capacity-equals-max': { example: 'oddFinal', text: 'A capacity exactly equal to the largest plant is allowed. A can that has already watered anything is then short for that largest plant, so refills are decided by the largest plant.' },
  'edge-both-refill': { example: 'bothEnds', text: 'Alice and Bob can each need a refill on the same step. Each refill is counted separately, so the total goes up by two for that step. Here both sides refill once before they meet.' },
  'edge-even-length': { example: 'exact', text: 'With an even number of plants, the two pointers cross between two plants and never land on one plant together. So there is no middle step, and the last plant is watered from the side it belongs to.' },
}

// The answer for an edge example, computed by the same trace the visualizer uses.
export function answerFor(exampleKey) {
  return buildTrace(edgeExamples[exampleKey]).result
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phaseScene = PHASE_SCENES[scene.id]
  if (phaseScene) {
    const steps = (run?.frames ?? []).filter(frame => (frame.kind ?? frame.phase) === phaseScene.phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${phaseScene.reason} ${step.message}`, step }))
    const none = scene.id === 'meet-middle'
      ? 'The pointers cross between two plants for this input, so no single plant is shared. There is no middle step to run.'
      : `This input has no ${phaseScene.phase} step, so this scene has nothing to show.`
    return [{ title: scene.title, narration: none }]
  }
  if (EDGE[scene.id]) {
    const { example, text } = EDGE[scene.id]
    return [{ title: scene.title, narration: `${text} For this example the answer is ${answerFor(example)}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
