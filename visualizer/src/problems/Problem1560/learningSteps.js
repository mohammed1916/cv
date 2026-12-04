import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs. Each one backs a requirements scene and is also offered as an example in the input panel.
export const EDGE_EXAMPLES = [
  { id: 'edge-no-wrap', label: 'Short stretch', input: '{"n":7,"rounds":[3,5,4]}' },
  { id: 'edge-wrap-full-tie', label: 'Wrap ties every sector', input: '{"n":5,"rounds":[4,2,3]}' },
  { id: 'edge-wrap-gap', label: 'Wrap with a gap', input: '{"n":8,"rounds":[8,2,7,1,6]}' },
  { id: 'edge-start-equals-finish', label: 'Start equals finish', input: '{"n":4,"rounds":[2,4,1,2]}' },
  { id: 'edge-two-sectors', label: 'Two sectors', input: '{"n":2,"rounds":[2,1,2,1]}' },
  { id: 'edge-repeated-sector', label: 'Repeated sector', input: '{"n":6,"rounds":[6,3,6,3,5]}' },
]

const EDGE_BY_ID = Object.fromEntries(EDGE_EXAMPLES.map(example => [example.id, example]))

// Edge scenes always show their own fixed input, whatever input the learner has chosen.
export function edgeRun(sceneId) {
  const example = EDGE_BY_ID[sceneId]
  return example ? buildTrace(parseInput(example.input)) : null
}

const TRACE_SCENES = { 'trace-start': 'start', 'trace-walk': 'walk', 'trace-range': 'range', 'trace-done': 'done' }

const TRACE_LEAD = {
  start: 'Note where the run starts and where it finishes.',
  walk: 'Walk one segment clockwise and count every sector it enters.',
  range: 'Pick the busiest stretch, which runs from the first sector to the last.',
  done: 'Return the busiest sectors in increasing order.',
}

const TEXT = {
  'input-output': [
    'The input is a track of n sectors numbered 1 to n in a circle, plus a list of rounds. Each round is a sector where the run stops, and consecutive rounds always differ.',
    'The output is the most visited sectors, listed in increasing order.',
  ],
  'expected-output': run => [
    `The run starts in sector ${run.input.rounds[0]} and finishes in sector ${run.input.rounds.at(-1)}.`,
    'Those two sectors decide which stretch of the track is busiest.',
    `For this input the answer is [${run.result.join(', ')}].`,
  ],
  'clockwise-moves': [
    'Sectors are numbered 1 to n around the circle. Moving clockwise means going to the next number, and from n back to 1.',
    'Every segment of the run follows this direction, never backwards.',
  ],
  'segment-counts': [
    'Each segment starts at one round and walks clockwise to the next round. Every sector it enters gets one more visit.',
    'The sector where the whole run starts also gets one visit.',
  ],
  'start-counted-once': [
    'A round that ends one segment and starts the next belongs to both segments.',
    'Its sector is counted when a segment enters it, not again when the next segment starts there, so no visit is doubled.',
  ],
  'only-ends-matter': [
    'The middle rounds only mark stops on the way, and the laps repeat the same clockwise path.',
    'What decides the answer is where the run starts and where it finishes.',
  ],
  'busy-stretch': [
    'The run ends at its last round, so the stretch from the start to the finish is the part of the track it covers last.',
    'Sectors outside that stretch are passed fewer times.',
  ],
  'wrap-split': [
    'If the finish has a smaller number than the start, the clockwise stretch crosses from n back to 1.',
    'The stretch then splits into 1 through the finish and the start through n.',
  ],
  'simulate-every-step': [
    'Walk every sector of every segment one step at a time and keep a counter for each sector.',
    'This is always correct, but its work grows with the total distance walked.',
  ],
  'difference-array': [
    'Add one to a difference array at the start of each segment and subtract one after its end, then take prefix sums.',
    'This needs time proportional to the number of sectors plus the number of rounds, but it still builds a count for every sector.',
  ],
  'ends-formula': [
    'Compare only the start and the finish. Their order decides whether the answer is one stretch or two pieces.',
    'This takes constant time and never needs a count per sector.',
  ],
  'chosen-formula': [
    'Use the ends formula: return start through finish when start is at most finish, otherwise 1 through finish plus start through n.',
    'It matches the step-by-step simulation on every case, and it needs no per-sector counting.',
  ],
}

const EDGE_TEXT = {
  'edge-no-wrap': 'The start is not after the finish, so no wrap happens. Only the sectors from start to finish are busiest.',
  'edge-wrap-full-tie': 'The start comes after the finish, so the run passes sector n and returns to 1. Every sector ends with the same count, so all of them are returned.',
  'edge-wrap-gap': 'The start comes after the finish, so the run wraps past sector n. The answer is 1 through the finish plus the start through n, and sector 7 falls in the gap with fewer visits.',
  'edge-start-equals-finish': 'Start and finish are the same sector, so the stretch is that one sector. The loop returns to it, so that sector has the most visits.',
  'edge-two-sectors': 'With two sectors, every step moves to the other one. Both sectors get the same count, so both are returned.',
  'edge-repeated-sector': 'Sector 6 is visited again on each return to it. Every sector ends tied, so all six are returned.',
}

const sentence = (run, text) => [`The run starts in sector ${run.input.rounds[0]} and finishes in sector ${run.input.rounds.at(-1)}.`, text, `The answer is [${run.result.join(', ')}].`].join(' ')

// Beats for one scene. Trace scenes yield one beat per matching frame; other scenes yield a single beat.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (TRACE_SCENES[id]) {
    if (!run) return []
    const phase = TRACE_SCENES[id]
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${TRACE_LEAD[phase]} ${step.message}`, step, run }))
  }
  if (EDGE_BY_ID[id]) {
    const edge = edgeRun(id)
    return [{ title: scene.title, narration: sentence(edge, EDGE_TEXT[id]), run: edge }]
  }
  const text = TEXT[id]
  if (!text || !run) return []
  const lines = typeof text === 'function' ? text(run) : text
  if (!lines.length) return []
  return [{ title: scene.title, narration: lines.join(' '), run }]
}
