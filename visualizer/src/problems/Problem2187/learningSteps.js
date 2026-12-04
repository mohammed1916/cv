// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs (not taken from any problem statement). Six distinct inputs cover every edge scene.
export const edgeExamples = {
  single: { time: [3], totalTrips: 4 },
  fastest: { time: [1, 8], totalTrips: 5 },
  equal: { time: [2, 2, 2], totalTrips: 6 },
  slow: { time: [2, 9], totalTrips: 5 },
  spread: { time: [6, 8], totalTrips: 5 },
  largest: { time: [9, 9, 9, 9, 9, 9], totalTrips: 30 },
}

// Which authored example each edge-case scene explains.
export const edgeScenes = {
  'edge-single-bus': 'single',
  'edge-fastest-first': 'fastest',
  'edge-equal-buses': 'equal',
  'edge-slow-bus': 'slow',
  'edge-first-feasible': 'slow',
  'edge-upper-bound': 'spread',
  'edge-largest-input': 'largest',
  'edge-unit-time': 'fastest',
}

// Trips each bus has completed by time T.
export function tripsBy(time, T) {
  return time.map(t => Math.floor(T / t))
}

const answerFor = key => buildTrace(edgeExamples[key]).result

const EDGE_TEXT = {
  'edge-single-bus': () => [
    'With one bus, no other bus can finish a trip, so that bus must complete all 4 trips itself.',
    'Its trips at time 9 are 3, which is one short, and at time 12 they reach 4.',
    `The answer is ${answerFor('single')}, which equals the upper bound of 3 times 4.`,
  ],
  'edge-fastest-first': () => [
    'The bus with time 1 finishes a trip at every unit of time, so the first completed trip comes from it at time 1.',
    'The bus with time 8 adds nothing before time 8.',
    `The answer is ${answerFor('fastest')}, because the fast bus alone completes 5 trips by then.`,
  ],
  'edge-equal-buses': () => [
    'Three buses with the same trip time finish their trips in lockstep.',
    'At time 2 each bus has completed one trip, giving 3 in total; at time 4 each has completed two, giving 6.',
    `The answer is ${answerFor('equal')}, the first time the total reaches 6.`,
  ],
  'edge-slow-bus': () => [
    'The bus with time 9 completes no trip before time 9.',
    'By time 8 the fast bus alone has 4 trips, one short of the 5 needed.',
    `At time ${answerFor('slow')} the slow bus adds its first trip, so that is the answer.`,
  ],
  'edge-first-feasible': () => [
    'Time 8 is not enough, because the buses finish only 4 trips.',
    `Time ${answerFor('slow')} is the first time with 5 trips, so it is the answer.`,
    'Later times also reach 5 trips, but the question asks for the smallest one, so the search must stop at the first.',
  ],
  'edge-upper-bound': () => [
    'The fastest bus alone would finish 5 trips in 6 times 5, which is 30 time units, so 30 is always feasible.',
    `The true answer is ${answerFor('spread')}, because the second bus also contributes trips.`,
    'The upper bound is a safe starting limit for the search, not necessarily the answer.',
  ],
  'edge-largest-input': () => [
    'Six buses that each take 9 units per trip is the largest allowed case.',
    'Each bus completes floor(T / 9) trips, so the six together complete 6 times floor(T / 9) trips.',
    `Reaching 30 trips needs floor(T / 9) equal to 5, so the answer is ${answerFor('largest')}.`,
  ],
  'edge-unit-time': () => [
    'A bus that takes 1 unit per trip completes exactly T trips by time T, so its count equals the time.',
    `Here the answer is ${answerFor('fastest')}, equal to the trip count, because the slower bus adds nothing before time 8.`,
    'In general the fastest bus sets the upper bound, so a time-1 bus makes that bound tight.',
  ],
}

const TEXT = {
  'input-output': () => [
    'The input is a list of trip times, one per bus, and a required number of trips, given as JSON.',
    'The output is the smallest time in which the buses together complete at least that many trips.',
    'The visualizer accepts up to 6 buses, times up to 9 and up to 30 trips.',
  ],
  'expected-answer': ({ run }) => [
    run?.result !== undefined ? `For the current input, the answer is ${run.result}.` : 'For the current input, the answer is the smallest time that reaches the trip target.',
    'The same trace that drives the implementation scenes computes it.',
    'Check your own reasoning against it before reading the steps.',
  ],
  'trip-rule': () => [
    'For a proposed time T, bus i completes floor(T / time[i]) trips.',
    'The buses add these counts together, so the total is the sum over every bus.',
    'That total never shrinks as T grows, which is what makes a search possible.',
  ],
  'monotone-feasibility': () => [
    'If time T completes enough trips, any later time does too, because buses only add completed trips as time passes.',
    'So the feasible times form one block that starts at a threshold and runs upward.',
    'Finding that threshold is the whole problem.',
  ],
  'probe-counts': () => [
    'Pick a candidate time and count each bus’s completed trips with integer division.',
    'If the total is at least the target, the threshold is at or below this time.',
    'Otherwise the threshold is above it.',
  ],
  'answer-range': () => [
    'The answer is at least 1, and at most the fastest bus time times the trip count, since that bus alone reaches the target by then.',
    'A range this size can be cut in half with every probe.',
  ],
  'linear-scan-times': () => [
    'Start at time 1 and test each time until the trip total reaches the target.',
    'This is correct, because the first success is the smallest answer.',
    'Its cost grows with the answer itself, which can be large when the trip count is large.',
  ],
  'simulate-trips-heap': () => [
    'Keep a min-heap of each bus’s next finishing time, and repeatedly take the earliest finish as one completed trip.',
    'After the target number of pops, the last finishing time is the answer.',
    'This is correct, but its work grows with the number of trips, which can be large.',
  ],
  'binary-search-time': () => [
    'Because feasibility is monotone, a binary search finds the first feasible time in about log of the range steps.',
    'Each probe counts trips with one pass over the buses.',
    'This needs far fewer probes than scanning every time.',
  ],
  'chosen-strategy': () => [
    'Binary search on the time is the chosen approach.',
    'Each probe costs one pass over the buses, and the range halves with every probe.',
    'The implementation scenes show the range, the probes and the return.',
  ],
}

// Implementation scenes: each one draws its beats from the trace frames of one phase.
const PHASE_FOR_SCENE = {
  'set-range': 'start',
  'probe-time': 'probe',
  'return-answer': 'done',
}

const PHASE_WHY = {
  start: 'The search starts with every candidate time in one range.',
  probe: 'A probe is the middle of the range, and counting each bus’s trips tells us whether that time is enough.',
  done: 'When the range closes, lo is the first time that completes enough trips.',
}

const textBeat = (scene, lines) => [{ title: scene.title ?? scene.id, narration: lines.join(' ') }]

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    const steps = run?.frames?.filter(frame => frame.phase === phase) ?? []
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title ?? scene.id,
        narration: `${PHASE_WHY[phase]} ${step.message}`,
        step,
      }))
    }
    return textBeat(scene, ['This step does not run for the current input, because the search range already had one candidate.'])
  }
  const edge = EDGE_TEXT[scene.id]
  if (edge) return textBeat(scene, edge())
  const text = TEXT[scene.id]
  if (text) return textBeat(scene, text({ run }))
  return textBeat(scene, [scene.title ?? scene.id])
}
