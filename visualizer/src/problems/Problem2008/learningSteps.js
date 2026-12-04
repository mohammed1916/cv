// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching examples. Each is written for this visualizer; none is taken from a problem statement.
export const edgeExamples = {
  meet: { n: 6, rides: [[1, 3, 1], [3, 6, 2]] },
  long: { n: 10, rides: [[1, 10, 20], [2, 4, 1], [5, 7, 1]] },
  lateStart: { n: 8, rides: [[4, 7, 2], [7, 8, 1]] },
  overlap: { n: 8, rides: [[1, 5, 1], [3, 8, 2]] },
  zeroTip: { n: 5, rides: [[2, 5, 0]] },
  adjacent: { n: 2, rides: [[1, 2, 3]] },
}

const answerOf = key => buildTrace(edgeExamples[key]).result

// Requirement and edge scenes. Each edge scene names its example and states the answer it produces.
const EDGE = {
  'edge-meet-at-point': ['meet', 'A ride that ends at point 3 and a ride that starts at point 3 only touch there, so both can be taken. The first earns 3 and the second earns 5.'],
  'edge-long-ride': ['long', 'One long ride from point 1 to point 10 with tip 20 earns 29, while the two short rides inside it earn 3 each.'],
  'edge-start-not-one': ['lateStart', 'No ride is needed to reach point 4, because the earnings before it are zero. The rides earn 5 and 2 and share point 7, so both count.'],
  'edge-overlap': ['overlap', 'The rides 1 to 5 and 3 to 8 overlap between points 3 and 5, so at most one can be used. Taking only the ride from 3 to 8 earns 7, more than the 5 from the first ride.'],
  'edge-zero-tip': ['zeroTip', 'A tip of zero adds nothing, so a ride earns only its distance. The ride from 2 to 5 covers 3 units and earns 3.'],
  'edge-adjacent': ['adjacent', 'The shortest possible ride starts and ends next to each other, so its distance is 1. Its tip of 3 is added to that distance, giving 4.'],
}

const TEXT = {
  'input-output': 'The input is a road length n and a list of rides, each written as [start, end, tip]. The output is the largest total you can earn from rides that do not overlap.',
  'pay-rule': 'A ride earns its distance, which is end minus start, plus its tip. The ride from 1 to 10 with tip 20 earns 9 plus 20, which is 29.',
  'no-overlap-rule': 'Two rides can both be taken only when one ends at or before the other starts. A shared point where one ride ends and the next begins is allowed.',
  'edge-invalid-ride': 'A ride whose start is not before its end is invalid, and so is a negative tip. The input check rejects these rides before any step runs.',
  'running-best': 'The value best[x] is the most money that can be earned on the road up to point x. It is never smaller than best[x - 1], because point x - 1 is still reachable.',
  'carry-or-finish': 'At each point there are two choices: keep the total from the previous point, or finish a ride that ends here. Taking the larger of the two keeps the best total at every point.',
  'start-lookup': 'A ride is finished at its end point and depends only on the total at its start. That start total is already final, because the start is smaller than the end.',
  'try-every-subset': 'Try every subset of rides, keep the ones that do not overlap, and remember the largest total. This is correct, but the number of subsets doubles with each ride.',
  'sort-and-search': 'Sort the rides by end point, then binary search for the last earlier ride that finishes before each ride starts. This gives O(n log n) work, but needs a sorted list and a search for every ride.',
  'ride-by-ride': 'For each ride, scan every other ride that ends before it starts and take the best total found. This is simple to reason about, but it repeats the same comparisons for many pairs of rides.',
  'chosen-strategy': 'Sweep the points from left to right, filling the best total at each point and trying only the rides that end there. Each point is visited once and each ride is considered once, so the work is O(n + r).',
}

// Why each trace phase happens, spoken before the frame's own message.
const PHASE_WHY = {
  start: 'Before any point is reached, nothing has been earned, so the total at point 0 is zero.',
  point: 'Carrying the previous total forward is always allowed, because skipping the step into this point is a valid choice.',
  ride: 'A ride that ends here may replace the carried total, but only with the best total at its start plus its own earnings.',
  done: 'Every ride ends at or before the last point, so the total there is the answer.',
}

// Implementation scenes draw their beats from the trace frames of the matching phase.
const IMPLEMENTATION = {
  'start-road': 'start',
  'reach-point': 'point',
  'take-ride': 'ride',
  'report-result': 'done',
}

export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) {
      return steps.map(step => {
        const { x, best } = step.snapshot
        return {
          title: scene.title,
          narration: `${PHASE_WHY[phase]} ${step.message} Totals up to point ${x}: ${best.slice(0, x + 1).join(', ')}.`,
          step,
        }
      })
    }
    return [{ title: scene.title, narration: 'No ride beats carrying the total forward for this input, so this step does not run. The total simply passes along the road.' }]
  }
  if (EDGE[scene.id]) {
    const [key, text] = EDGE[scene.id]
    return [{ title: scene.title, narration: `${text} The answer is ${answerOf(key)}.` }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `For the current input, the answer is the total at point ${run.input.n}, which is ${run.result}. That total is the best earnings for the whole road.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
