// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example here is authored for teaching; none is taken from a problem statement.
import { buildTrace, phases } from './algorithm.js'

// Fixed inputs for the requirement scenes that each show one edge case.
export const edgeExamples = {
  'edge-no-roads': { n: 3, roads: [] },
  'edge-single-road': { n: 2, roads: [[0, 1]] },
  'edge-shared-road': { n: 3, roads: [[0, 1], [1, 2], [0, 2]] },
  'edge-disjoint-hubs': { n: 6, roads: [[0, 1], [2, 3], [4, 5]] },
  'edge-two-hubs': { n: 6, roads: [[0, 1], [0, 2], [3, 4], [3, 5]] },
  'edge-isolated-city': { n: 4, roads: [[0, 1], [0, 2]] },
}

export const edgeLabels = {
  'edge-no-roads': 'No roads',
  'edge-single-road': 'Two cities, one road',
  'edge-shared-road': 'Triangle: shared road',
  'edge-disjoint-hubs': 'Disjoint roads',
  'edge-two-hubs': 'Two separate hubs',
  'edge-isolated-city': 'City with no roads',
}

// Same arithmetic as the solver, written out for the scenes: degrees, best pair, its rank and whether it shares a road.
export function summarize({ n, roads }) {
  const degree = Array(n).fill(0)
  const linked = new Set()
  for (const [a, b] of roads) {
    degree[a] += 1
    degree[b] += 1
    linked.add(`${Math.min(a, b)}-${Math.max(a, b)}`)
  }
  let best = -1
  let pair = null
  let shared = false
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      const isShared = linked.has(`${a}-${b}`)
      const rank = degree[a] + degree[b] - (isShared ? 1 : 0)
      if (rank > best) { best = rank; pair = [a, b]; shared = isShared }
    }
  }
  return { degree, best, pair, shared }
}

const splitSentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

const EDGE_LEAD = {
  'edge-no-roads': 'With no roads, every city has degree zero, so no pair touches any road.',
  'edge-single-road': 'The one road joins the only two cities, so the pair is linked and its shared road is subtracted.',
  'edge-shared-road': 'A triangle gives every city degree two, so a pair that shares a road would add four and lose one.',
  'edge-disjoint-hubs': 'Each city has only one road, and the two cities of a pair come from different roads, so nothing is shared.',
  'edge-two-hubs': 'Cities 0 and 3 are hubs with two roads each, and they are not linked, so their degrees add with no subtraction.',
  'edge-isolated-city': 'City 3 has no roads, so a pair that includes it gets its rank from the other city alone.',
}

const REQUIREMENT_TEXT = {
  'req-one-road-per-pair': 'Two cities can have at most one road between them, and the parser rejects a duplicate. That keeps the shared-road subtraction at most one for every pair. The check is on the unordered pair, so 0-1 and 1-0 are the same road.',
  'req-pair-of-cities': 'The pair must be two different cities, so a road from a city to itself is rejected. The loop visits each pair once with a less than b. Because the rank of a pair does not depend on order, that is enough.',
}

const FIXED_TEXT = {
  'problem-goal': 'You are given n cities and a list of roads between them. The goal is the largest number of distinct roads touching two chosen cities. A road that touches both chosen cities is counted once.',
  'problem-input-output': 'The input is a number n and a list of roads, where each road joins two different cities. The output is one number, the best rank over all pairs of cities. The answer is zero when there are no roads.',
  'intuition-degree': 'A city\'s degree is the number of roads attached to it. Each road adds one to the degree of each of its two cities, so one pass over the road list gives every degree. This costs time proportional to the number of roads.',
  'intuition-pair-sum': 'The roads touching either city of a pair are the roads at the first city plus the roads at the second. Adding the two degrees therefore counts every such road. The only error is a road that joins the pair, which is counted twice.',
  'intuition-shared-once': 'A direct road between the pair appears in both degrees, and it should count only once. So the sum drops by one exactly when the two cities are linked. Checking that link is a single set lookup on the pair.',
  'alt-recount-touching': 'For each pair, scan the whole road list and count the roads that touch either city. This needs no degrees and is easy to trust. It repeats the scan for every pair, so it is slower when there are many roads.',
  'alt-top-two-degrees': 'Sort the cities by degree and try only the largest few pairs. This can be fast, but a shared road between two top cities changes the answer. The subtraction must still be checked carefully, so the reasoning is harder to get right.',
  'alt-adjacency-matrix': 'Store the roads in a matrix so the link check for a pair is one lookup. The degree part stays the same. The matrix uses memory proportional to n squared, while the set uses memory proportional to the number of roads.',
  'chosen-pair-check': 'Count the degrees once, then check every pair with its degree sum and a set lookup for a shared road. This is the simplest correct method for these sizes. Its cost is one pass over the roads plus one pass over all pairs.',
}

const IMPL_PHASE = {
  'impl-start': 'start', 'impl-count': 'count', 'impl-pair': 'pair',
  'impl-direct': 'direct', 'impl-best': 'best', 'impl-done': 'done',
}

const describePhase = id => phases.find(p => p.id === id)?.description ?? ''

// The step's own explanation: phase description, the frame message, then the value the frame holds.
function frameNarration(frame, run) {
  const snap = frame.snapshot
  const mechanic = {
    start: 'Every city starts at degree zero.',
    count: `The degree list is now ${snap.degree.join(', ')}.`,
    pair: `The pair sum is ${snap.rank} before any shared road is removed.`,
    direct: `The rank becomes ${snap.rank} once the shared road is removed.`,
    best: `The best rank stored so far is ${snap.best}.`,
    done: `The answer returned is ${run.result}.`,
  }[frame.phase]
  return [describePhase(frame.phase), ...splitSentences(frame.message), mechanic].join(' ');
}

// Narration for one scene. Edge scenes use their fixed example; implementation scenes replay the matching trace frames.
export function getLearningSteps({ scene, run }) {
  const title = scene.title;
  if (edgeExamples[scene.id]) {
    const input = edgeExamples[scene.id];
    const { degree, best, pair, shared } = summarize(input);
    const verdict = `The best pair is ${pair[0]} and ${pair[1]}, with rank ${best}${shared ? ', after one shared road is subtracted' : ''}.`;
    return [{ title, narration: [EDGE_LEAD[scene.id], `Degrees are ${degree.join(', ')}.`, verdict].join(' ') }];
  }
  if (REQUIREMENT_TEXT[scene.id]) return [{ title, narration: REQUIREMENT_TEXT[scene.id] }];
  if (FIXED_TEXT[scene.id]) return [{ title, narration: FIXED_TEXT[scene.id] }];
  const phase = IMPL_PHASE[scene.id];
  if (phase) {
    if (!run) return [];
    const frames = run.frames.filter(f => f.phase === phase);
    if (!frames.length) {
      return [{ title, narration: 'No pair in this input shares a road, so no subtraction step runs. The rank is the plain degree sum for every pair.' }];
    }
    return frames.map(frame => ({ title, narration: frameNarration(frame, run), step: frame }));
  }
  return [{ title, narration: scene.title }];
}

// Trace for a scene's fixed edge input, for the scene view.
export function edgeRun(sceneId) {
  return buildTrace(edgeExamples[sceneId]);
}
