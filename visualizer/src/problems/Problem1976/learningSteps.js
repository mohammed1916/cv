// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. None of them is copied from a problem statement.
export const edgeExamples = {
  direct: { n: 2, roads: [[0, 1, 5]] },
  triangleTie: { n: 3, roads: [[0, 1, 1], [1, 2, 1], [0, 2, 2]] },
  diamond: { n: 4, roads: [[0, 1, 2], [1, 3, 2], [0, 2, 3], [2, 3, 1]] },
  reset: { n: 6, roads: [[0, 1, 1], [1, 5, 5], [0, 2, 1], [2, 5, 5], [0, 3, 2], [3, 4, 1], [4, 5, 2]] },
  isolated: { n: 4, roads: [[0, 1, 1], [1, 3, 1]] },
}

// Each requirement edge scene names the example it teaches (null when it is a rule without an input).
export const EDGE_SCENES = {
  'edge-direct-only': 'direct',
  'edge-direct-ties': 'triangleTie',
  'edge-equal-routes': 'diamond',
  'edge-shorter-resets': 'reset',
  'edge-positive-times': 'diamond',
  'edge-unreached': 'isolated',
  'edge-modulo': 'diamond',
  'edge-limits': null,
}

const answerOf = key => buildTrace(edgeExamples[key]).result

const TEXT = {
  'input-output': 'The input is a number n of intersections, numbered 0 to n minus 1, and a list of two-way roads. Each road is [u, v, time]. The output is how many different routes reach intersection n minus 1 in the shortest total time.',
  'expected-answer': 'Routes are compared by total time, not by how many roads they use. The answer is one count, and it is the count shown at the last intersection when the search finishes.',
  'settle-order': 'Dijkstra always settles the unsettled intersection with the smallest time next. Once settled, its time can no longer improve, because every road is non-negative. So the routes into it are already complete and can be counted safely.',
  'replace-or-add': 'A road that gives a strictly shorter time to a neighbour makes the old routes obsolete, so the count is replaced. A road that gives an equal time adds the settled intersection\'s routes to the count. A longer time is ignored.',
  'why-positive': 'Every road takes at least 1 unit of time, so a route cannot loop back to a point with the same total time. That keeps each count final at the moment its intersection settles. A zero-time road would break this guarantee, which is why the limits start at 1.',
  'enumerate-routes': 'Listing every simple route from intersection 0 finds the shortest ones directly. It is correct on small graphs, but the number of routes can grow very fast with the number of roads. The tests use this idea to check tiny cases.',
  'repeated-relaxation': 'Bellman-Ford style code repeats every road up to n minus 1 times. Each later pass that sees an equal time adds the same routes again, so the counts overcount unless the passes are tracked carefully. Settling each intersection once avoids this.',
  'heap-dijkstra': 'A min-heap of (time, intersection) pairs finds the next intersection to settle in logarithmic time instead of scanning all n. The same replace and add rules apply to the counts. The visualization uses the simple scan so each step is easy to follow.',
  'chosen-strategy': 'The visual uses Dijkstra with a linear scan to pick the next intersection. Each road is checked from its settled end, and the count rules run in the same step as the distance rules. The heap version gives the same counts on larger inputs.',
}

const EDGE_TEXT = {
  'edge-direct-only': () => `Only one road joins 0 and 1, so there is exactly one route and nothing to tie with. The answer for this example is ${answerOf('direct')}.`,
  'edge-direct-ties': () => `The road from 0 to 2 takes 2. The detour 0 to 1 to 2 also takes 1 plus 1, which is 2, so a direct road can tie a longer route and both count. The answer for this example is ${answerOf('triangleTie')}.`,
  'edge-equal-routes': () => `Two different two-road routes from 0 reach intersection 3 in the same time, so their counts add. They are separate routes even though they share the start and the end. The answer for this example is ${answerOf('diamond')}.`,
  'edge-shorter-resets': () => `Two equal routes reach intersection 5 first, so the count there is 2. A later route through 3 and 4 is strictly shorter, so it replaces the time and resets the count to 1. The answer for this example is ${answerOf('reset')}.`,
  'edge-positive-times': () => `Every time is at least 1, so a settled count cannot change later. Settling in time order makes this safe for every intersection. The answer for this example is ${answerOf('diamond')}.`,
  'edge-unreached': () => `Intersection 2 has no road, so the search never reaches it and its count stays 0. Unreachable intersections do not change the answer for the destination. The answer for this example is ${answerOf('isolated')}.`,
  'edge-modulo': () => `Counts can grow large on big graphs, so each addition is reduced modulo 1000000007. The small examples here never reach that size, so the modulo changes nothing and the answer is ${answerOf('diamond')}.`,
  'edge-limits': () => 'The visualization accepts 2 to 8 intersections, up to 14 roads, and times from 1 to 10, with at most one road per pair. These limits keep the trace readable, while the solver logic is the same for larger inputs.',
}

const PHASES = ['settle', 'relax', 'done']

// Beats for the requirement and implementation scenes. The walkthrough scene is drawn from the algorithm trace.
export function getLearningSteps({ scene, run }) {
  if (PHASES.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
  }
  if (EDGE_TEXT[scene.id]) return [{ title: scene.title, narration: EDGE_TEXT[scene.id]() }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
