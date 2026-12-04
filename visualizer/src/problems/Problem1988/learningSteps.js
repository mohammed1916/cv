// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not taken from any statement.
// Each expected answer is the smallest score whose cumulative count fits the capacity, or -1 when none fits.
export const edgeExamples = {
  boundary: { input: { schools: [[3, 25]], exam: [[95, 25], [60, 26]] }, expected: [[3, 95]] },
  ties: { input: { schools: [[1, 10]], exam: [[90, 10], [85, 10], [70, 30]] }, expected: [[1, 85]] },
  noFit: { input: { schools: [[7, 3]], exam: [[88, 4], [61, 9]] }, expected: [[7, -1]] },
  zeroCapacity: { input: { schools: [[4, 0]], exam: [[80, 0], [50, 6]] }, expected: [[4, 80]] },
  allFit: { input: { schools: [[2, 100]], exam: [[77, 10], [66, 40]] }, expected: [[2, 66]] },
  singleRow: { input: { schools: [[5, 5]], exam: [[91, 5]] }, expected: [[5, 91]] },
}

// Run the visualizer's own solver on an example so every scene reports the same answer the trace produces.
export function answerFor(input) {
  return buildTrace(parseInput(JSON.stringify(input))).result
}

const answerText = rows => rows.map(([id, score]) => `school ${id} gets ${score}`).join('; ')

const TEXT = {
  'input-output': 'The input is a JSON object with a list of schools, each a pair of school id and capacity, and a list of exam rows, each a pair of score and cumulative student count. The output has one row per school with its cutoff score, or -1 when no score fits.',
  'expected-answer': 'Each school gets the smallest score whose student count fits its capacity. The answer is one row per school, in the order the schools were given.',
  'edge-duplicate-score': 'Every score must appear only once in the exam rows. The parser rejects a repeated score before any step runs, because two rows with the same score would have no clear cumulative count.',
  'edge-empty': 'The exam table needs at least one row. With no rows there is no score to offer, so the parser rejects the input before the trace starts.',
  'monotone-counts': 'Higher scores have fewer or equal students at or above them, so the counts never fall as the score drops. This is why a school can admit everyone above a threshold once the threshold is low enough to fit.',
  'smallest-fit': 'Among the scores that fit a school, the smallest one is the cutoff. The smallest score is the lowest bar that still keeps the school within its capacity.',
  'minus-one': 'A school with no fitting score reports -1. The join keeps such a school in the answer, so it is never dropped from the result.',
  'per-school-scan': 'For each school, read every exam row and keep the smallest fitting score. This is simple and clear, and it does one pass over the exam rows per school.',
  'sorted-scan': 'If the scores are sorted from smallest to largest, the first fitting score is the answer, so the scan can stop early. This saves work on large tables but needs the sort first.',
  'join-group': 'Join every school to every fitting score, then group by school and take the minimum. This matches the SQL shape: a join on the capacity condition, then a grouping per school.',
  'chosen-strategy': 'Join each school to the scores that fit, then group by school and keep the minimum. The trace follows this join, group and result order.',
}

const EDGE = {
  'edge-boundary': `A count equal to the capacity still fits. With capacity 25, the row with count 25 fits, so ${answerText(answerFor(edgeExamples.boundary.input))}.`,
  'edge-ties': `Two scores can share one count. Both 90 and 85 have count 10, and the smaller one wins, so ${answerText(answerFor(edgeExamples.ties.input))}.`,
  'edge-no-fit': `Here no row fits capacity 3, because the smallest count is 4. The school keeps its row with the answer -1, so ${answerText(answerFor(edgeExamples.noFit.input))}.`,
  'edge-zero-capacity': `A zero capacity still admits rows with zero students. Score 80 has count 0, so ${answerText(answerFor(edgeExamples.zeroCapacity.input))}.`,
  'edge-all-fit': `When capacity is large enough for every row, the lowest score wins. Both rows fit a capacity of 100, so ${answerText(answerFor(edgeExamples.allFit.input))}.`,
  'edge-single-row': `With one exam row, the answer is that row's score when it fits, or -1 when it does not. Here it fits, so ${answerText(answerFor(edgeExamples.singleRow.input))}.`,
}

const FRAME_PHASES = ['start', 'join', 'group', 'done']

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (FRAME_PHASES.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: `${narrationFor(scene.id)} ${step.message}`.trim(), step }))
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}

function narrationFor(phase) {
  if (phase === 'start') return 'Each school starts with its capacity, the most students it can admit.'
  if (phase === 'join') return 'The join pairs each school with every exam score whose cumulative count fits its capacity.'
  if (phase === 'group') return 'Grouping by school keeps the smallest matching score, and a school with no match gets -1.'
  return 'The result holds one row per school with its minimum score requirement.'
}
