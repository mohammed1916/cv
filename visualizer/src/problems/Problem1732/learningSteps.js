// Scene-to-frame mapping for the guided story. Pure JS, no JSX, so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the requirement and edge-case scenes. They are not taken from any problem statement.
export const edgeExamples = {
  startHighest: [-2, -3, 1],
  alwaysClimbing: [1, 2, 3],
  noChange: [0, 0],
}

// Altitude after each point, starting from the initial 0.
export function altitudesOf(gain) {
  const out = [0]
  let altitude = 0
  for (const g of gain) {
    altitude += g
    out.push(altitude)
  }
  return out
}

const peakOf = gain => Math.max(...altitudesOf(gain))

// One sentence that shows the altitudes and the answer for a concrete gain list.
export function describeRoute(gain) {
  return `Gains [${gain.join(', ')}] give altitudes [${altitudesOf(gain).join(', ')}], so the highest is ${peakOf(gain)}.`
}

const STATIC_TEXT = {
  'gain-meaning': () => 'Each gain[i] is the net change in altitude between point i and point i + 1, so a gain can be negative. The altitude at each point is never given directly, so it has to be rebuilt by adding the gains in order.',
  'start-counts': () => `The biker begins at point 0 with altitude 0, and that starting point is a real point on the route. ${describeRoute(edgeExamples.startHighest)}`,
  'answer-maximum': () => `The answer is the largest altitude over all points, not the final altitude. ${describeRoute(edgeExamples.alwaysClimbing)}`,
  'edge-start-highest': () => `When every later altitude is below zero, the starting point is the highest. The answer is 0, and it is only found if the start is counted. ${describeRoute(edgeExamples.startHighest)}`,
  'edge-always-climbing': () => `When every gain is positive, the altitude only rises, so the last point is the highest. The answer then equals the sum of all gains. ${describeRoute(edgeExamples.alwaysClimbing)}`,
  'edge-no-change': () => `When every gain is zero, every point stays at altitude 0. The answer is 0 and the route never leaves the start. ${describeRoute(edgeExamples.noChange)}`,
  'input-limits': () => 'This visualizer accepts 1 to 40 gains, each an integer from -100 to 100. These limits keep every frame readable, while the method itself does not depend on them.',
  'one-pass': () => 'The running altitude and the peak can both be updated in one loop over the gains. No later step needs to revisit an earlier gain.',
  'running-total': () => 'The altitude after point i is the sum of the first i gains. Each new point is the previous altitude plus one more gain.',
  'record-peak': () => 'The peak is the largest altitude seen so far. After each gain, compare the new altitude with the peak and keep the larger of the two.',
  'why-start': () => 'Zero is always one of the altitudes, so the peak can never be below zero. Starting the peak at 0 covers a route that never rises above the start.',
  'brute-force': () => 'For each point, add up every gain before it and record the largest total. This is correct, but it repeats the same additions many times, so it takes O(n²) time.',
  'store-all': () => 'Build the full altitude list first, then take its maximum. Each altitude is computed once in O(n) time, but the list needs O(n) extra space.',
  'running-max': () => 'Keep one running altitude and one peak while scanning the gains. This takes O(n) time and O(1) extra space and gives the same answer as storing every altitude.',
  'chosen-strategy': () => 'Use the running-max approach: one pass, one running altitude, and one peak. It returns the same answer as storing every altitude while keeping only two numbers.',
  'input-output': () => 'The input is a JSON array of 1 to 40 gains, each from -100 to 100. The output is one integer, the highest altitude reached on the route.',
  'expected-answer': (run) => `For the current input, the answer is ${run ? run.result : 'not yet known'}. The answer is the peak of the altitude list, which includes the starting 0.`,
}

// Frame phases that feed each implementation scene. The narration is built from the frame's own message.
const FRAME_PHASES = {
  'start-altitude': ['start'],
  'apply-gain': ['climb'],
  'record-highest': ['record'],
  'return-result': ['done'],
}

const FRAME_NOTES = {
  start: 'The peak starts at the same 0, so the starting point is already counted.',
  climb: 'The altitude moves by the gain: up for a positive value, down for a negative one.',
  record: 'Only a larger altitude changes the peak.',
  done: 'This is the answer after every gain has been applied.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    return run.frames
      .filter(frame => phases.includes(frame.phase))
      .map(frame => ({
        title: scene.title,
        narration: `${frame.message} ${FRAME_NOTES[frame.phase]}`,
        step: frame,
      }))
  }
  const text = STATIC_TEXT[scene.id]
  return [{ title: scene.title, narration: text ? text(run) : scene.title }]
}

// Used by tests and by the trace: the answer for a gain list, computed by the real trace.
export function answerFor(gain) {
  return buildTrace(gain).result
}
