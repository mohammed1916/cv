// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from a problem statement.
export const edgeExamples = {
  membership: [[1, 5, 4], [3, 8, 4]],
  gap: [[1, 3, 5], [6, 9, 5]],
  single: [[1, 30, 30]],
  adjacent: [[2, 4, 10], [4, 7, 10]],
  touching: [[1, 3, 6], [3, 5, 2]],
  stacked: [[2, 6, 6], [2, 6, 3]],
}

// Each edge case is its own requirements scene: the rule it teaches, and the example that shows it.
const EDGE = {
  'edge-membership': { example: 'membership', text: 'A building can join or leave a stretch while the floored average stays the same. Neighbouring stretches with equal averages then merge into one segment.' },
  'edge-gap': { example: 'gap', text: 'An empty stretch between two buildings has no covering building, so it is not reported. Equal averages on either side of that gap stay separate segments.' },
  'edge-single-building': { example: 'single', text: 'One building supplies one segment with its own height as the average. Its start and end are the only two boundaries in the sweep.' },
  'edge-coordinate-limits': { example: 'single', text: 'Starts can be as small as 1 and ends as large as 30, with heights up to 30. The extreme building needs no special case, because it is handled like any other.' },
  'edge-adjacent-equal': { example: 'adjacent', text: 'Two buildings that touch at one boundary with equal averages become one segment. The merge only extends a segment whose end is exactly the current boundary.' },
  'edge-touching-different': { example: 'touching', text: 'Two buildings can touch at a boundary with different averages. The sweep then reports two segments that share that boundary.' },
  'edge-stacked-same-span': { example: 'stacked', text: 'Two buildings on the same span add their heights and their counts. The segment uses the sum divided by the count, not either height alone.' },
  'edge-floor-rounding': { example: 'stacked', text: 'The reported average is rounded down, so a total of 9 over 2 buildings is reported as 4. Rounding happens once, on the final ratio.' },
}

const TEXT = {
  'input-output': 'The input is a JSON array of 1 to 10 buildings, each written as [start, end, height]. The output is a list of segments [start, end, average] for every stretch covered by at least one building.',
  'expected-answer': 'Each segment reports the floored average height of the buildings covering it. Adjacent segments with the same average are merged into one.',
  'boundary-events': 'A building changes the covering set only at its start and at its end. Between those boundaries nothing changes, so the sweep never has to look inside a stretch. Each boundary is therefore a single event.',
  'running-totals': 'Keep one running sum of heights and one running count of buildings. Moving past a boundary adds or removes the events stored there, and the floored quotient gives that stretch its average.',
  'merge-equal-neighbours': 'Consecutive stretches with the same average and no gap between them describe one segment. Merging them keeps the answer as short as the street really is.',
  'unit-cells': 'One option checks every unit cell from the leftmost start to the rightmost end. It is simple and correct, but its work grows with the total length of the street.',
  'recompute-per-segment': 'Another option recomputes the covering buildings for each candidate stretch from scratch. Every stretch costs a scan of all buildings, which repeats work the sweep already did.',
  'event-sweep': 'Sorting the boundaries once and carrying a running sum and count visits each boundary a single time. The work is then dominated by the sort, over the number of buildings.',
  'chosen-strategy': 'The sweep is chosen: it sorts the boundaries, keeps a running sum and count, and merges equal neighbours. This needs only the buildings, not a cell for every unit of the street.',
}

const PHASE_TEXT = {
  start: 'Before the sweep, each building adds its height and a count at its start, and removes them at its end.',
  sweep: 'Between two boundaries the covering buildings are fixed, so their floored average is the height of that stretch.',
  merge: 'A stretch that touches the previous segment with the same average extends that segment instead of starting a new one.',
  done: 'Every collected segment is part of the answer.',
}

// Text form of a segment list, shared by the scenes and the tests so both describe the same answer.
export function describeSegments(segments) {
  return segments.length ? segments.map(([l, r, a]) => `[${l}, ${r}) average ${a}`).join('; ') : 'no segments'
}

// One beat per trace frame for the phase scenes; one beat per example for the edge and text scenes.
export function getLearningSteps({ scene, run }) {
  if (PHASE_TEXT[scene.id]) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `No frame in this run reaches the ${scene.id} phase. ${PHASE_TEXT[scene.id]}` }]
  }
  if (EDGE[scene.id]) {
    const { example, text } = EDGE[scene.id]
    const input = edgeExamples[example]
    const answer = describeSegments(buildTrace(input).result)
    return [{ title: scene.title, narration: `${text} The example ${JSON.stringify(input)} gives ${answer}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
