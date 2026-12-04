// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example here is authored for teaching; none is taken from a problem statement.
import { buildTrace } from './algorithm.js'

// Fixed inputs for the requirement scenes that show one edge case each. Six in total.
export const edgeExamples = {
  'edge-one-point': { points: [[5, -3]] },
  'edge-two-points': { points: [[0, 0], [2, 7]] },
  'edge-collinear': { points: [[1, 4], [3, 4], [8, 4], [10, 4]] },
  'edge-negative-coordinates': { points: [[-6, -2], [-1, -9], [-4, 3]] },
  'edge-ties': { points: [[0, 0], [1, 1], [2, 0], [1, -1]] },
  'edge-hub-centre': { points: [[0, 0], [10, 0], [0, 10], [10, 10], [5, 5]] },
}

const EDGE_LEAD = {
  'edge-one-point': 'A single point has nothing to reach, so the tree needs no edges. Point 0 joins at distance 0 and the loop ends.',
  'edge-two-points': 'Two points need exactly one edge, so the answer is their Manhattan distance. Prim has only one outside point to consider.',
  'edge-collinear': 'On one horizontal line the Manhattan distance is the plain gap between x values. The cheapest tree joins neighbours along the line.',
  'edge-negative-coordinates': 'Negative coordinates work the same way, because each difference is taken as an absolute value. Mixed signs can hide which pair is closest, so the distances are compared directly.',
  'edge-ties': 'Several links share the same length, so the choice among them does not change the total. Prim takes the first point it finds at the smallest distance.',
  'edge-hub-centre': 'A centre point can be the cheapest way to reach every corner. Its four spokes beat the corner-to-corner links, which then become redundant.',
}

const TEXT = {
  'input-output': 'The input is a list of distinct integer points, between 1 and 15 of them, with coordinates from -100 to 100. The output is one number: the least total Manhattan length of links that connect every point.',
  'expected-answer': 'The answer is a single total, not the list of links. The walkthrough shows the running total as each point joins the tree.',
  'requirement-connected': 'Every point must be reachable from every other point through the chosen links. A set of links that reaches all points without a loop is a tree, and the cheapest such tree is the goal.',
  'requirement-manhattan': 'The cost of a link is |x1 - x2| + |y1 - y2|, not the straight-line distance. Only the cost formula changes, so the tree rules stay the same.',
  'intuition-grow-tree': 'Start from one point and grow a single tree outward. Each round adds the one outside point that is cheapest to reach from the tree.',
  'intuition-closest-outside': 'Every outside point remembers the shortest link it has to the tree so far. The smallest remembered link is safe to add, because no cheaper way into the tree exists.',
  'intuition-update-distances': 'When a point joins, it may offer shorter links to the points still outside. Only the remembered distances need checking, so each round is one pass over the points.',
  'alt-kruskal': 'Kruskal sorts every pair of points by distance and adds a pair whenever it joins two separate groups. It is correct, but it sorts about n squared pairs and needs a union-find structure.',
  'alt-prim-heap': 'Prim with a heap pops the cheapest outside link instead of scanning the points. Every new point pushes many links, and on a dense graph that costs O(n^2 log n), so it gains little here.',
  'alt-prim-array': 'Prim with a plain array scans the outside points each round and updates their distances. The work is O(n^2) time and O(n) space, and every step is easy to read.',
  'chosen-prim-array': 'The chosen method is Prim with an array of distances. Every pair of points is a possible link, so the graph is dense, and one scan per round is the simplest route to O(n^2) time.',
}

// Implementation scenes take one beat per trace frame with the matching phase.
const TRACE_PHASE = {
  'impl-start': 'start',
  'impl-pick': 'pick',
  'impl-attach': 'attach',
  'impl-relax': 'relax',
  'impl-done': 'done',
}

// The reason each phase happens, spoken before the frame's own message.
const PHASE_WHY = {
  start: 'Prim begins with point 0 as the only member of the tree.',
  pick: 'The smallest remembered distance outside the tree is the cheapest safe link, so the loop takes it.',
  attach: 'The chosen point joins through its link, so that link becomes part of the answer and its weight is added to the total.',
  relax: 'The new point may offer a shorter Manhattan link to each point still outside, so every remembered distance is checked against it.',
  done: 'Every point is now in the tree, so the running total is the answer.',
}

const FALLBACK = {
  'impl-relax': 'No remembered distance shrinks in this run, so the distances stay as they were. Every outside point keeps its earlier link.',
}

// Edge-case scenes state their own answer in the narration, so the test can check it against the trace.
export function edgeNarration(id) {
  return `${EDGE_LEAD[id]} The minimum total is ${buildTrace(edgeExamples[id]).result}.`
}

// One beat per trace frame for the implementation scenes; a single narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] ?? `${PHASE_WHY[phase]} This phase has no frame in the current run.` }]
  }
  if (edgeExamples[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene.id) }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
