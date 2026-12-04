// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
// Every example below is authored for this visualizer; none is copied from a problem statement.
import { buildTrace } from './algorithm.js'

// Operation lists, each ["add", name, score] or ["get"]. At most six authored inputs.
export const edgeExamples = {
  single: [['add', 'solo', 4], ['get']],
  tieByName: [['add', 'bob', 5], ['add', 'ann', 5], ['get'], ['get']],
  answerShifts: [['add', 'zed', 3], ['get'], ['add', 'amy', 9], ['get']],
  maxScore: [['add', 'max', 100000], ['add', 'min', 1], ['get'], ['get']],
  minScore: [['add', 'low', 1], ['add', 'hi', 2], ['get'], ['get']],
  addsThenQueries: [['add', 'b', 2], ['add', 'a', 9], ['add', 'c', 5], ['get'], ['get'], ['get']],
}

const answers = ops => buildTrace({ ops }).result.join(', ')

// Map a scene to the trace phase(s) it draws from. Implementation scenes are one per trace phase.
const IMPLEMENTATION_PHASES = {
  'impl-start': ['start'],
  'impl-search': ['search'],
  'impl-insert': ['insert'],
  'impl-get': ['get'],
  'impl-done': ['done'],
}

const TEXT = {
  'input-output': 'The input is a list of operations. An add gives a location name and a score, and a get asks for the next location in ranking order. The output is the names returned by the gets, in order.',
  'ranking-rule': 'Locations rank by score from highest to lowest. Two locations with the same score rank by name in alphabetical order. The first get returns rank one, the second returns rank two, and so on.',
  'edge-unique-names': 'Each name may be added only once, so a second add with the same name is rejected. Without this rule one location could sit in the ranking twice, and the rank would be ambiguous.',
  'edge-query-without-location': 'A get needs a location at its rank already. A get that comes before enough adds is rejected, because there is no entry to return yet.',
  'keep-sorted': 'Think of the ranking as a list that stays in order at all times. A get then reads a fixed position instead of searching. The work of ordering happens when a location arrives.',
  'binary-slot': 'A new location belongs at the first position where it ranks ahead of the current entry. Binary search compares the middle entry and halves the range each time. About log n comparisons find that slot.',
  'query-index': 'The number of gets so far gives the rank wanted. The i-th get returns the entry at index i minus one. A later add that ranks above it moves it down, and the next get sees the shifted entry.',
  'sort-per-query': 'One approach sorts every location again at each get, then returns the rank wanted. It is correct, but each query repeats a full sort. The cost grows with the number of locations on every query.',
  'heap-pop-restore': 'A heap yields the best location first. To answer the i-th query, pop i entries and keep the earlier ones for later. Each pop is logarithmic, but popped entries must be restored, which makes the bookkeeping harder to follow.',
  'sorted-insertion': 'Keep the list sorted as locations arrive. Each add costs a binary search and one shift, and each get is one index read. Queries only move forward, so a counter is enough.',
  'chosen-strategy': 'Use sorted insertion with a read counter. Each add finds its slot by binary search and inserts there. Each get returns the entry at the counter and then advances the counter.',
}

const EDGE = {
  'edge-single-location': `One location, solo, is added and queried once. The only entry is rank one, so the single get returns it. Expected answer: ${answers(edgeExamples.single)}.`,
  'edge-equal-scores': `Two locations share score 5. The name ann is alphabetically before bob, so ann takes rank one. Expected answers: ${answers(edgeExamples.tieByName)}.`,
  'edge-answer-shifts': `zed is returned at rank one. Then amy arrives with a higher score and takes rank one, which pushes zed to rank two, so the second get returns zed again. Expected answers: ${answers(edgeExamples.answerShifts)}.`,
  'edge-max-score': `Scores go up to 100000. The largest score simply ranks first, with no special handling. Expected answers: ${answers(edgeExamples.maxScore)}.`,
  'edge-min-score': `Scores as small as 1 rank last among these locations. A low score does not block a later higher score from ranking ahead. Expected answers: ${answers(edgeExamples.minScore)}.`,
  'edge-adds-then-queries': `All three locations arrive before the first get. The gets then walk down the finished ranking in order. Expected answers: ${answers(edgeExamples.addsThenQueries)}.`,
}

// One beat per trace frame for the implementation scenes; text beats otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = IMPLEMENTATION_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `No ${phases[0]} step occurs for this input, so this scene has nothing to draw.` }]
  }
  if (scene.id === 'expected-answer') {
    if (!run) return [{ title: scene.title, narration: 'The expected answer is the list of names returned by the gets, in order.' }]
    return [{ title: scene.title, narration: `For this input the gets return ${run.result.join(', ')}. Each entry is the location at that rank when the get runs.` }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
