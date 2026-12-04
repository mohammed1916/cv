// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored teaching inputs. None is copied from a problem statement.
export const edgeExamples = {
  sameMoment: { times: [[1, 3], [3, 5], [2, 4]], targetFriend: 1 },
  firstArrival: { times: [[4, 8], [1, 3], [2, 6]], targetFriend: 1 },
  allOccupied: { times: [[1, 10], [2, 9], [3, 8], [4, 7]], targetFriend: 3 },
  lowestFree: { times: [[1, 3], [2, 4], [5, 6]], targetFriend: 2 },
  twoLeave: { times: [[1, 4], [2, 4], [5, 7], [6, 8]], targetFriend: 3 },
  twoFriends: { times: [[1, 2], [3, 4]], targetFriend: 0 },
}

// One requirement scene per edge case. Each names the example it uses, the expected answer and its narration.
export const EDGE_CASES = [
  { id: 'edge-same-moment', example: 'sameMoment', answer: 0, text: 'Friend 0 leaves at time 3 and friend 1 arrives at time 3. Departures at a moment are handled before arrivals, so chair 0 is free when friend 1 arrives. Friend 1 therefore sits on chair 0.' },
  { id: 'edge-target-first-index', example: 'firstArrival', answer: 0, text: 'Friend 1 is the first to arrive, at time 1, even though friend 0 is listed first. A friend\'s index does not set their place in line; only the arrival time does. With nobody seated yet, friend 1 takes chair 0.' },
  { id: 'edge-all-occupied', example: 'allOccupied', answer: 3, text: 'Every earlier friend is still seated when friend 3 arrives at time 4. No chair is free, so a new chair number is created. Friend 3 sits on chair 3, the fourth chair.' },
  { id: 'edge-lowest-free', example: 'lowestFree', answer: 0, text: 'By time 5 both earlier friends have left, so chairs 0 and 1 are both free. Friend 2 takes the lowest free number, chair 0, not chair 1. The choice is always the smallest free chair.' },
  { id: 'edge-two-leave-together', example: 'twoLeave', answer: 1, text: 'Friends 0 and 1 both leave at time 4, which frees chairs 0 and 1. Friend 2 takes chair 0 at time 5, so friend 3 arriving at time 6 takes the next lowest free chair, 1. Two releases at one moment both go back into the free pool.' },
  { id: 'edge-two-friends', example: 'twoFriends', answer: 0, text: 'Friend 0 sits on chair 0 from time 1 to time 2. Friend 1 arrives later at time 3 and reuses chair 0. The smallest input follows the same rule. Target friend 0 gets chair 0.' },
  { id: 'edge-target-last-index-zero', example: 'firstArrival', target: 0, answer: 0, text: 'Friend 0 has the first index but arrives last, at time 4. By then friend 1 has left at time 3, so chair 0 is free again. Friend 0 takes chair 0 even though it arrives last.' },
  { id: 'edge-second-chair', example: 'lowestFree', target: 1, answer: 1, text: 'Friend 0 is still seated on chair 0 when friend 1 arrives at time 2. Chair 0 is taken, so friend 1 gets the next free number, chair 1. A chair is only reused after its friend has left.' },
]

const TEXT = {
  'input-output': 'The input is 2 to 8 [arrival, leaving] pairs and a target friend index. The output is the chair number, counted from 0, that the target friend sits on.',
  'expected-answer': 'The answer is found at the target\'s own arrival. Later events cannot change that chair, so the replay can stop there.',
  'release-rule': 'A chair goes back into the free pool when its friend leaves. Departures at a moment are applied before arrivals at that moment. The free pool is always read from the smallest number up.',
  'arrival-order': 'Chairs depend only on the order of events in time. Sorting all arrivals and departures together reproduces who is seated at every moment.',
  'chair-pool': 'Keep the set of free chair numbers. A new arrival takes the smallest free number, or the next unused number when none is free.',
  'release-first': 'A departure at time t frees its chair before any arrival at t. Otherwise a chair that is already free at t would look occupied.',
  'minute-by-minute': 'Walk every moment in time and recompute who is seated. This matches the rules directly, but it repeats work at moments where nothing changes.',
  'two-heaps': 'Use a min-heap for free chairs and a heap of occupied chairs ordered by leave time. Each event costs one heap operation, so the total is O(n log n).',
  'sorted-free-list': 'Sort the events once and keep the free chairs in a small sorted list. The trace reads clearly this way, and it gives the same answer as a heap.',
  'chosen-approach': 'The visualization sorts the events once, keeps free chairs in a sorted list, and replays one event at a time. Each chair change becomes a frame, and the target\'s chair is read at its arrival.',
}

// Narration for a replay frame: the trace message, then the rule that applies to this event kind.
function replayNarration(step) {
  if (step.event.kind === 0) {
    return `${step.message} The chair goes back into the free pool. The pool stays in ascending order, so the next arrival takes its smallest number.`
  }
  return `${step.message} The smallest free chair is taken, or a new number is created when none is free. The arriving friend's entry is the only change to the seating record.`
}

const phaseFrames = (run, phase) => run.frames.filter(frame => frame.phase === phase)

// One beat per frame for the implementation scenes; a text beat for every other scene.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'replay') {
    if (!run) return []
    return phaseFrames(run, 'replay').map(step => ({ title: 'Replay an event', narration: replayNarration(step), step }))
  }
  if (scene.id === 'done') {
    if (!run) return []
    return phaseFrames(run, 'done').map(step => ({
      title: 'Return the chair',
      narration: `${step.message} This is the answer for the target friend. Later arrivals cannot change this chair, so the replay stops here.`,
      step,
    }))
  }
  const edge = EDGE_CASES.find(item => item.id === scene.id)
  if (edge) return [{ title: scene.title, narration: edge.text }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// The input an edge-case scene is about: its example, with the target overridden when the case names one.
export function edgeInput(edge) {
  const example = edgeExamples[edge.example]
  return { times: example.times, targetFriend: edge.target ?? example.targetFriend }
}

// The trace answer for an authored input, used by the tests.
export function answerFor(input) {
  return buildTrace(input).result
}
