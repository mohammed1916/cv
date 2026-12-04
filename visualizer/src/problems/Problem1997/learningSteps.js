// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are our own sample data, not statement examples.
export const edgeExamples = {
  twoRooms: [0, 1],
  allReturnZero: [0, 0, 0, 0],
  selfReturn: [0, 1, 2, 3, 4],
  chainBack: [0, 0, 1, 2, 3],
  lastRoomZero: [0, 1, 2, 3, 0],
  largest: Array(12).fill(0),
}

const answerOf = nextVisit => buildTrace(nextVisit).result

const rejection = text => {
  try { parseInput(text); return null } catch (error) { return error.message }
}

const TEXT = {
  'input-output': 'The input is a nextVisit array of 2 to 12 whole numbers, where nextVisit[i] is a room from 0 to i. The output is the first day on which every room has been visited.',
  'intuition-round-trip': 'Leaving a room for the first time is not a single move. The walk must come back to nextVisit[i] and climb forward again, so each first exit costs a round trip.',
  'intuition-prefix-sums': 'Each round trip replays the costs of the rooms in its range. A running total of those costs turns any range into one subtraction.',
  'intuition-first-arrival': 'The first arrival at each new room is the previous first arrival plus that room’s exit cost. The answer is therefore a running total of exit costs.',
  'alt-simulate': 'Simulating the walk day by day is correct but slow. The number of days grows exponentially with the number of rooms, so this is not practical even for the largest allowed input.',
  'alt-quadratic-sum': 'Summing the costs in each round trip directly is simpler to write. It repeats work across rooms, so the time grows with the square of the number of rooms.',
  'alt-prefix-sums': 'Keeping prefix sums of the exit costs makes each round trip one subtraction. The whole answer is then computed in one pass over the rooms.',
  'chosen-strategy': 'Compute each exit cost from prefix sums, then read the answer from the last prefix sum. That is one pass with constant work per room.',
  'expected-answer': 'The answer depends only on the exit costs of rooms 0 to n - 2. The last room’s own return never changes it.',
}

const PHASE_NOTE = {
  start: 'No cost is paid before the walk begins, so the prefix sum starts at zero.',
  room: 'Leaving room i for the first time costs 2 days plus the costs of the rooms from nextVisit[i] up to i - 1. Prefix sums give that range sum in one subtraction.',
  arrive: 'The first arrival at the next room comes dp[i] days after the current first arrival. That makes each arrival a running total.',
  done: 'The last room is first reached after the costs of rooms 0 to n - 2 have been paid, and that total is the answer.',
}

// Each edge case gets its own requirement scene. The answer quoted is computed from the trace, so it always matches the code.
function edgeBeat(title, nextVisit, claim, extra = '') {
  return [{ title, narration: `${claim} For nextVisit ${JSON.stringify(nextVisit)} the answer is ${answerOf(nextVisit)}. ${extra}`.trim() }]
}

const EDGE = {
  'edge-two-rooms': title => edgeBeat(title, edgeExamples.twoRooms,
    'With two rooms, the walk leaves room 0 once, pays one 2-day round trip, and reaches room 1 on that day.'),
  'edge-all-return-zero': title => edgeBeat(title, edgeExamples.allReturnZero,
    'Every odd visit sends the walk back to room 0, so each new room replays everything reached so far.'),
  'edge-self-return': title => edgeBeat(title, edgeExamples.selfReturn,
    'When nextVisit[i] equals i, leaving room i for the first time costs only the 2-day round trip to itself.'),
  'edge-chain-back': title => edgeBeat(title, edgeExamples.chainBack,
    'When each room returns to the room just before it, each exit cost builds on the previous one.'),
  'edge-last-room-zero': title => edgeBeat(title, edgeExamples.lastRoomZero,
    'The last room’s return is never used, because the answer depends only on the exit costs of rooms 0 to n - 2.',
    'Its answer equals the self-return case, which confirms the point.'),
  'edge-largest-input': title => {
    const answer = answerOf(edgeExamples.largest)
    return [{ title, narration: `With the largest allowed input of 12 rooms, the answer is ${answer}. That value is below 1000000007, so the modulus never changes the result at this size.` }]
  },
  'edge-one-room': title => [{ title, narration: `A single room is rejected before any trace starts: ${rejection('[0]')} The walk needs at least two rooms so that a first exit exists.` }],
  'edge-bad-return': title => [{ title, narration: `nextVisit[1] = 2 would point past room 1, so the input is rejected: ${rejection('[0,2]')} Each return must point to a room already on the walk.` }],
}

const IMPLEMENTATION = new Set(['start', 'room', 'arrive', 'done'])

// One beat per frame for the implementation scenes (trace phases); a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[scene.id]}`, step }))
  }
  if (EDGE[scene.id]) return EDGE[scene.id](scene.title)
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `For the current input the answer is ${run.result}. ${TEXT['expected-answer']}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
