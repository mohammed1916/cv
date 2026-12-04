// Scene-to-beat mapping for the guided story. Pure JS so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching examples for the edge-case scenes. They are written for this visualizer, not copied from any statement.
// Each fruit entry is [position, amount]; positions are strictly increasing.
export const edgeExamples = {
  zeroSteps: { fruits: [[3, 6]], startPos: 3, k: 0 },
  oneSide: { fruits: [[10, 2], [12, 5], [15, 4]], startPos: 4, k: 8 },
  outOfReach: { fruits: [[20, 3], [30, 4]], startPos: 0, k: 5 },
  turnOnce: { fruits: [[1, 2], [3, 5], [8, 1]], startPos: 4, k: 4 },
  sameDistance: { fruits: [[3, 5], [7, 5]], startPos: 5, k: 2 },
  wholeLine: { fruits: [[0, 1], [2, 2], [5, 3]], startPos: 2, k: 7 },
}

// Edge-case scene id -> the authored example it illustrates.
const EDGE_EXAMPLE = {
  'edge-zero-steps': 'zeroSteps',
  'edge-single-location': 'zeroSteps',
  'edge-one-side': 'oneSide',
  'edge-out-of-reach': 'outOfReach',
  'edge-turn-once': 'turnOnce',
  'edge-start-without-fruit': 'turnOnce',
  'edge-same-distance': 'sameDistance',
  'edge-whole-line': 'wholeLine',
}

// Implementation scene id -> the trace phase whose frames it narrates.
export const PHASE_SCENES = {
  'prefix-sums': 'start',
  'extend-right': 'expand',
  'record-total': 'record',
  'drop-left': 'shift',
  'return-best': 'done',
}

// The cost of reaching a stretch from the start: walk to one end, then to the other, without returning.
export function reachCost(startPos, fruits, i, j) {
  const left = Math.max(0, startPos - fruits[i][0])
  const right = Math.max(0, fruits[j][0] - startPos)
  return Math.min(2 * left + right, left + 2 * right)
}

export function exampleFor(sceneId) {
  const key = EDGE_EXAMPLE[sceneId]
  return key ? edgeExamples[key] : null
}

const EDGE_TEXT = {
  'edge-zero-steps': 'With zero steps you cannot leave the start, so only fruit on the start position can be collected. The example has its only fruit on the start.',
  'edge-single-location': 'A single fruit location is either reachable or not. Here it is the start itself, so it is reached at no cost and its whole amount counts.',
  'edge-one-side': 'When all fruit lies on one side of the start, the cost is just the distance to the far end, with no return trip. The stretch grows outward until the budget runs out.',
  'edge-out-of-reach': 'If even the nearest fruit is further than k steps away, nothing can be harvested. No stretch is ever recorded, so the answer stays at zero.',
  'edge-turn-once': 'A stretch on both sides of the start is covered with one turn. Walk to the nearer side first, then cross to the far side, so the cost is the width plus the nearer distance.',
  'edge-start-without-fruit': 'The start position may hold no fruit at all. Fruit on both sides can still be reached, because the start is only the point where the walk begins.',
  'edge-same-distance': 'When both sides are equally far, taking both costs more than the budget here. The budget reaches one side only, and the other side is left out.',
  'edge-whole-line': 'When the budget covers the whole span, every fruit can be collected. The answer then equals the sum of all the amounts, which is a useful check on the trace.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with fruits as sorted [position, amount] pairs, a start position, and a budget k. The output is the largest total amount of fruit that can be collected within k steps.',
  'expected-answer': 'Walk from the start, collect fruit on the way, and stop after at most k steps. The answer shown here is the best total any such walk can collect for this input.',
  'fruit-rule': 'Collecting a stretch of positions means reaching both of its ends. Going to one end and then to the other costs the width plus the shorter end distance, so the cost is min(2 × left + right, left + 2 × right).',
  'visited-stretch': 'The fruit collected is always a contiguous run of positions that contains the start, or lies wholly on one side of it. Any such run is described by its left end and its right end.',
  'cheapest-route': 'Covering a stretch with one turn costs its width plus the smaller distance from the start to an end. Turning back more than once never helps, so this single formula decides whether a stretch is affordable.',
  'moving-right-end': 'For a fixed left end, the furthest affordable right end is found by extending while the cost stays within k. When the left end moves right, the affordable right end never moves back.',
  'check-every-stretch': 'Try every pair of left and right ends and compute the cost for each pair. This is simple and correct, but with many fruit positions it examines a very large number of pairs.',
  'binary-search-right-end': 'For each left end, binary search for the furthest right end whose cost fits the budget. This works because the cost grows with the right end, but it repeats work that a moving window already knows.',
  'split-at-start': 'Split a stretch into a left part and a right part around the start. For each left reach, spend the remaining budget on the right side. The turn must be priced carefully, so this is easy to get wrong.',
  'chosen-strategy': 'Use prefix sums for stretch totals and a window of two ends with the cost formula. Both ends only move forward, so the whole scan takes time linear in the number of fruit positions.',
  'prefix-sums': 'Prefix sums are built first, so the total of any stretch becomes a single subtraction. The start position and budget stay fixed for the whole run.',
  'extend-right': 'While extending the right end keeps the cost within k, the right pointer moves forward. Each extension is checked with the same cost formula, using the current left end.',
  'record-total': 'When the window is affordable, its fruit total is compared with the best total so far. The best value only grows, and it is updated only when the new total is larger.',
  'drop-left': 'The left end moves right to drop its position from the window. The affordable right end stays where it is, because dropping a position never makes a stretch more expensive.',
  'return-best': 'After every left end has been tried, the best total is the answer. It is returned unchanged.',
}

const PHASE_TEXT = {
  'prefix-sums': 'Build the running totals of fruit amounts once, so each stretch sums in one subtraction.',
  'extend-right': 'Move the right end forward while the reach cost stays within the budget.',
  'record-total': 'The window is affordable, so its total is a candidate for the answer.',
  'drop-left': 'Drop the leftmost position and move the left end right.',
  'return-best': 'Every left end has been tried, so the best total is returned.',
}

// Beats for one scene. Implementation scenes take their beats from the matching trace frames.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (PHASE_SCENES[id]) {
    const phase = PHASE_SCENES[id]
    const frames = (run?.frames ?? []).filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: PHASE_TEXT[id] }]
  }
  const example = exampleFor(id)
  if (example) {
    const answer = buildTrace(example).result
    return [{ title: scene.title, narration: `${EDGE_TEXT[id]} For this example the answer is ${answer}.` }]
  }
  return [{ title: scene.title, narration: TEXT[id] ?? EDGE_TEXT[id] ?? scene.title }]
}
