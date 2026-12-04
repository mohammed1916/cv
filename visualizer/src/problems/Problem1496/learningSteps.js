// Pure data and narration for the guided story. No JSX here, so the test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Example inputs authored for this page (JSON in the format parseInput already reads).
export const EXAMPLES = [
  { label: 'Square loop', input: '{"path":"NNEESSWW"}' },
  { label: 'Open staircase', input: '{"path":"NENENE"}' },
  { label: 'Back over the trail', input: '{"path":"EEWNNSS"}' },
  { label: 'Single move', input: '{"path":"S"}' },
  { label: 'Long zigzag, 60 steps', input: '{"path":"NESE' + 'NESE'.repeat(14) + '"}' },
]

// Edge cases: each one is its own scene, with a fixed walk and the answer the solver must return.
export const EDGE_CASES = [
  { id: 'edge-single-move', title: 'One move is the trivial answer', path: 'N', answer: false,
    paragraphs: ['A one-letter path makes a single move onto a new point next to the origin.', 'The only earlier point is the origin, and one move cannot land back on it.'] },
  { id: 'edge-immediate-reversal', title: 'Reversing at once', path: 'NS', answer: true,
    paragraphs: ['The shortest possible crossing needs two moves: go one way, then straight back.', 'The second move lands on the origin, which is already in the set.'] },
  { id: 'edge-return-to-origin', title: 'Closing a loop at the origin', path: 'NESW', answer: true,
    paragraphs: ['Four moves around a unit square bring the walker back to the origin on the last step.', 'The origin was recorded at the start, so the final move is the repeat.'] },
  { id: 'edge-revisit-away-from-origin', title: 'Repeat away from the origin', path: 'NEWS', answer: true,
    paragraphs: ['The walk leaves the origin, goes east, then steps back west onto a point it already visited.', 'The repeat is not at the origin, so the check must cover every recorded point.'] },
  { id: 'edge-straight-run', title: 'One direction only', path: 'EEEE', answer: false,
    paragraphs: ['Every move goes east, so each point is new and the walk never folds back.', 'A straight run cannot cross itself.'] },
  { id: 'edge-repeated-letters-no-cross', title: 'Repeated letters, new points', path: 'NNEE', answer: false,
    paragraphs: ['Two north moves and two east moves reuse letters but not points.', 'A repeated letter is not a repeated position, so the check compares coordinates.'] },
  { id: 'edge-max-length-no-revisit', title: 'Longest path, no repeat', path: 'EN'.repeat(30), answer: false,
    paragraphs: ['At the 60-step limit, alternating east and north moves keep producing new points.', 'Even at the longest allowed length, no point repeats, so the set never reports a hit.'] },
  { id: 'edge-max-length-late-revisit', title: 'Longest path, repeat on the last step', path: 'E'.repeat(29) + 'N' + 'W'.repeat(29) + 'S', answer: true,
    paragraphs: ['At the 60-step limit the walk goes east 29 times, turns north once, returns west 29 times, and steps south.', 'The last move lands on the origin, so the crossing is found only on the final step.'] },
]

const TEXT = {
  'problem-question': { title: 'The question', paragraphs: [
    'A walk starts at the origin and makes one unit move per letter: N, S, E or W.',
    'The question is whether any point on the walk is reached a second time.',
    'If so, the answer is true; if the walk never reuses a point, the answer is false.'] },
  'problem-input-output': { title: 'Input and output', paragraphs: [
    'The input is a JSON object whose path string holds 1 to 60 letters.',
    'Each letter moves the walker one unit, and the output is a single true or false.'] },
  'intuition-position-key': { title: 'Positions, not letters', paragraphs: [
    'Two different letter sequences can end on the same point, and that point is what counts as a crossing.',
    'Reason first: a question about returning only needs the coordinates, so each letter is turned into a pair (x, y).'] },
  'intuition-membership': { title: 'Remember what was seen', paragraphs: [
    'Reason first: asking whether a point was seen before needs a fast yes-or-no lookup, and a set provides one.',
    'So each new point is checked against the set before it is added.'] },
  'intuition-first-repeat': { title: 'The first repeat decides', paragraphs: [
    'Reason first: once a point repeats, the answer is already true, and later moves cannot undo it.',
    'So the walk can stop at the first repeat instead of reading the rest of the path.'] },
  'intuition-check-after-move': { title: 'Check right after each move', paragraphs: [
    'Reason first: a crossing is created by the move that lands on an old point, so the check belongs immediately after each move.',
    'Then the walk either records the new point or reports the repeat.'] },
  'alt-pairwise': { title: 'Brute force: compare with every earlier point', paragraphs: [
    'Brute force compares the newest point with each earlier point, one at a time.',
    'Each step scans up to n points, so the total is O(n^2) time and O(n) space.',
    'It is the simplest version to write, but it slows down quickly on a long path.'] },
  'alt-sorted-list': { title: 'Sorted list with binary search', paragraphs: [
    'Keep the visited points in a sorted list and use binary search to test membership.',
    'Each lookup is O(log n), but inserting a point shifts later entries, so the total is O(n^2) in the worst case.',
    'It searches faster than a plain list, yet it is still slower than a set.'] },
  'alt-marked-grid': { title: 'Marked grid', paragraphs: [
    'Every coordinate stays between minus n and n, so a square grid of size (2n+1) by (2n+1) can mark visited cells.',
    'Each step is O(1), giving O(n) time, but the grid takes O(n^2) space even when the path visits few points.',
    'It is fast and needs no hashing, but it wastes memory on a sparse path.'] },
  'selection-set': { title: 'The chosen method: a set of positions', paragraphs: [
    'The set approach is chosen: expected O(n) time, O(n) space, and one short check per step.',
    'It gives the same answer as the marked grid while storing only the points the walk actually visits.'] },
}

// Implementation scenes: one per trace phase. Each beat is drawn from a frame with that phase.
const IMPL = {
  'impl-start': { phase: 'start', title: 'Start at the origin', lead: 'Set up the walk: the origin is recorded before any move.' },
  'impl-step': { phase: 'step', title: 'Take a step', lead: 'Read the next letter and update the coordinates.' },
  'impl-revisit': { phase: 'revisit', title: 'Report a repeat', lead: 'The new point is already in the set, so the walk stops with true.' },
  'impl-fresh': { phase: 'fresh', title: 'Record a new point', lead: 'The new point is not in the set yet, so add it and keep walking.' },
  'impl-done': { phase: 'done', title: 'Return the answer', lead: 'When the walk ends, the answer is whatever the check has found.' },
}

export function traceFor(path) {
  return buildTrace(parseInput(JSON.stringify({ path })))
}

const edgeById = new Map(EDGE_CASES.map(e => [e.id, e]))

// Narration for one scene. Text scenes give one beat; implementation scenes give one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  const edge = edgeById.get(scene.id)
  if (edge) {
    const trace = traceFor(edge.path)
    return [{ title: edge.title, narration: [...edge.paragraphs, `The answer is ${trace.result}.`].join(' '), run: trace }]
  }
  if (TEXT[scene.id]) return [{ title: TEXT[scene.id].title, narration: TEXT[scene.id].paragraphs.join(' ') }]
  const impl = IMPL[scene.id]
  if (impl) {
    const frames = (run?.frames ?? []).filter(f => f.phase === impl.phase)
    if (!frames.length) return [{ title: impl.title, narration: `${impl.lead} This operation does not happen for the current input.` }]
    return frames.map(step => ({ title: impl.title, narration: `${impl.lead} ${step.message}`, step }))
  }
  return []
}
