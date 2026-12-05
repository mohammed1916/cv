// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed teaching examples for the edge-case scenes. They are the author's own inputs, written for this page.
export const edgeExamples = {
  oneRow: 1,
  oneRowAnswer: 12,
  oneTransition: 2,
  oneTransitionAnswer: 54,
  // The row count (1-based) at which a transition first reaches the modulus, found from the trace itself.
  wrapRow: firstWrapRow(),
  maxRows: 60,
}

function firstWrapRow() {
  const frame = buildTrace(60).frames.find(f => f.kind === 'transition' && f.snapshot.wrapped)
  return frame ? frame.snapshot.row : null
}

// Which trace frame kinds each implementation scene draws from.
export const FRAME_KINDS = {
  'seed-first-row': ['first-row'],
  'count-transitions': ['transition'],
  'carry-totals': ['carry'],
  'result': ['done'],
}

export const TEXT = {
  'input-output': 'The input is a single integer n, the number of rows in a grid that has three columns. The answer is how many ways the grid can be coloured, reported modulo 1,000,000,007. Anything outside the accepted range is refused before any trace is built.',
  'expected-answer': 'The count covers all n rows together, because a row is only valid when it also fits the row above it. The final value is taken modulo 1,000,000,007, so the number printed is always small enough to store. A trace for a small n shows every intermediate total, which makes the count easy to check by hand.',
  'adjacent-rule': 'Two cells that touch must have different colours. Touching means side by side in one row, or directly above and below in neighbouring rows. A grid is valid only when every touching pair differs.',
  'row-patterns': 'Each valid row has three cells, and its colours follow one of two shapes. In an ABA row the first and third cells match while the middle cell differs, so it uses two colours. In an ABC row all three cells are different, so it uses three colours. Only the shape of a row limits what can sit below it.',
  'edge-one-row': `When n is 1 there is no row below to check, so the answer is just the number of valid single rows. That is 6 ABA rows plus 6 ABC rows, a total of ${edgeExamples.oneRowAnswer}. The loop that adds transitions never runs, so the trace has only its first frame.`,
  'edge-one-transition': `When n is 2 there is exactly one step from the first row to the second. The six ABA rows give 3 ABA and 2 ABC continuations each, and the six ABC rows give 2 of each kind, so the new totals are 30 and 24. The answer for two rows is ${edgeExamples.oneTransitionAnswer}.`,
  'edge-first-wrap': `The totals grow by roughly 4.6 times for each extra row, so they soon pass the modulus. The first transition that reaches 1,000,000,007 is row ${edgeExamples.wrapRow}, and from that row on the remainder actually lowers the value. Without this step the numbers would keep growing far beyond what ordinary arithmetic stores exactly.`,
  'edge-max-rows': `The largest accepted input is ${edgeExamples.maxRows} rows. The loop runs 59 transitions, and the remainder after each one keeps every total below the modulus. The trace for ${edgeExamples.maxRows} is long but follows the same pattern as every other row count.`,
  'edge-zero-rows': 'An input of 0 describes no rows, so there is no grid to colour and the input is rejected. The parser throws an error before the trace starts. Negative values are rejected for the same reason.',
  'edge-non-integer': 'Values such as 2.5 or words are not whole numbers of rows, so the parser rejects them. Rejecting them at the start means the loop never tries to count a row that does not exist.',
  'pattern-carries': 'The next row depends only on the shape of the row above, not on which exact colours it uses. Swapping the three colours in a valid row gives another valid row with the same shape and the same number of followers. So two shape categories describe every row the count can reach.',
  'transition-counts': 'Before adding anything up, it helps to ask which next rows each shape allows. An ABA row can be followed by 3 ABA rows and 2 ABC rows. An ABC row can be followed by 2 rows of each kind, because each colour must move away from the cell above it.',
  'two-totals': 'Each new row total is a fixed combination of the two previous totals, using the counts from the last scene. Nothing about older rows changes what can come next, so two numbers are enough. Carrying just those two numbers forward gives the count for any n.',
  'brute-force-grid': 'The direct approach tries every colouring of the whole grid, which is 3 choices for each of the 3n cells. That gives 3 to the power 3n candidates, and each one must be checked for touching equal colours. It is easy to write and correct, but the number of candidates grows exponentially with n.',
  'row-state-dp': 'A better method treats each complete row as one state. There are 12 valid rows, and a 12 by 12 table records which pairs can sit one above the other. Counting walks of length n through that table costs about 12 times 12 times n, which is linear but has a larger constant.',
  'category-totals': 'Rows with the same shape have the same number of compatible next rows, so the 12 states can be merged into two categories. Each step then does a fixed amount of work whatever n is. This takes O(n) time and O(1) space, and it is the approach this visualisation follows.',
  'chosen-strategy': 'Seed two totals with the 6 ABA and 6 ABC rows, then apply the same two transitions for each extra row. Reduce modulo 1,000,000,007 as the totals grow. The method is linear in n and keeps only two numbers in memory.',
}

// The twelve valid rows as colour indices 0-2, found by enumeration rather than typed by hand.
// A row is valid when its neighbouring cells differ; its shape is ABA when the first and third cells match.
export const validRows = (() => {
  const rows = []
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) {
    if (a !== b && b !== c) rows.push([a, b, c])
  }
  return rows
})()

export const rowShape = row => (row[0] === row[2] ? 'ABA' : 'ABC')

// Two rows can sit one above the other when every column differs.
export const compatible = (above, below) => above.every((v, i) => v !== below[i])

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const kinds = FRAME_KINDS[scene.id]
  if (kinds) {
    if (!run) return []
    const steps = run.frames.filter(frame => kinds.includes(frame.kind))
    return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

