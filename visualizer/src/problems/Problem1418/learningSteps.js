// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Fixed teaching inputs for the edge-case scenes. They are original and written for this lesson.
// Raw orders go through the same parser the page uses, so the leading-zero example is normalised too.
export const edgeExamples = {
  single: [['Ana', '1', 'Soup']],
  oneFood: [['Ana', '4', 'Tea'], ['Ben', '9', 'Tea'], ['Cy', '4', 'Tea']],
  repeatedFood: [['Ana', '2', 'Soup'], ['Ben', '2', 'Soup'], ['Cy', '2', 'Soup']],
  sameCustomer: [['Ana', '3', 'Pie'], ['Ana', '3', 'Pie'], ['Ana', '3', 'Tea']],
  numericOrder: [['Ana', '10', 'Tea'], ['Ben', '9', 'Tea'], ['Cy', '2', 'Tea']],
  leadingZeros: [['Ana', '007', 'Soup'], ['Ben', '7', 'Bread']],
  missingCell: [['Ana', '1', 'Soup'], ['Ben', '2', 'Bread']],
}

// The order-count limits the parser enforces, shown as numbers the scene can state.
export const orderLimits = { min: 1, max: 500 }

export function normalised(orders) {
  return parseInput(JSON.stringify(orders))
}

export function edgeRun(name) {
  const orders = normalised(edgeExamples[name])
  return { input: orders, ...buildTrace(orders) }
}

// Frames are tagged by phase in the solver (read, foods, tables, fill, result).
const FRAME_KINDS = {
  'count-orders': ['read'],
  'sort-foods': ['foods'],
  'sort-tables': ['tables'],
  'fill-rows': ['fill'],
  'result': ['result'],
  'walkthrough': ['read', 'foods', 'tables', 'fill', 'result'],
}

const TEXT = {
  'input-output': 'Each order is a customer name, a table number and a food name. The output is a header row with Table and the foods in alphabetical order. Each later row is one table, in numeric order, with the count of each food that table ordered.',
  'expected-answer': 'For the current input, the answer is the table shown below. Read a row across to see how many of each food that table ordered. A zero means that table never ordered that food.',
  'order-rule': 'Each order adds one to exactly one cell: the cell at its table row and its food column. The customer name never changes which cell is counted. The same food at the same table therefore stacks up in one place.',
  'grid-rule': 'Foods become columns and tables become rows. The header lists the food names in sorted order, and every table row uses the same column order. This keeps each count under the food it belongs to.',
  'edge-single-order': 'With one order there is one table row and one food column. The count in that cell is one. The header still lists the food, so the table is never empty.',
  'edge-one-food': 'When every order is the same food, the table has only one food column. Each table row holds the count for that single column. Tables still appear in numeric order even though the food never changes.',
  'edge-repeated-food': 'Several customers can order the same food at one table, and each order adds one to the same cell. The customers do not appear in the output at all. Here three orders make that cell read 3.',
  'edge-same-customer': 'One customer can place more than one order, and each order counts separately. Two orders from Ana for Pie at table 3 give a count of 2 in that cell. The name is ignored, so the count comes from the number of orders alone.',
  'edge-numeric-table-order': 'Table numbers compare as numbers, so table 2 comes before table 9, and table 9 comes before table 10. Comparing them as text would put 10 before 2. The example has tables 10, 9 and 2, and the output lists 2, 9, then 10.',
  'edge-leading-zeros': 'The parser reads a table written as 007 as the number 7, so it shares a row with table 7. Two orders that differ only in leading zeros add to the same row. Without this step the output would show two rows that look the same.',
  'edge-missing-cell': 'A table that never ordered a food has no stored count for that cell. The output fills that cell with zero, so every row has the full set of columns. Here table 1 has no Bread and table 2 has no Soup.',
  'edge-order-limits': 'The input must hold between 1 and 500 orders, and the parser rejects anything outside that range. A single order is the smallest valid input, and 500 orders is the largest. The limit keeps the visual trace readable.',
  'intuition-count-first': 'A table row cannot be printed until every order for that table is known, because a later order could still change its count. So the reason to count first is that the printed values must be final. Counting every order before printing is what makes each printed number correct.',
  'intuition-sorted-axes': 'The output needs a fixed column order and a fixed row order, and the counts do not decide either one. Sorting the food names and the table numbers gives those two orders once, before any row is printed. Every row then reads its counts in the same column sequence.',
  'intuition-sparse-zeros': 'Most table and food pairs never occur, so storing every pair would waste space. Storing only the pairs that occurred keeps the counts small. When a row is printed, a missing pair is simply read as zero.',
  'scan-per-cell': 'For each table and each food, scan the whole order list and count the matches. This is simple to write and obviously correct. Its cost is about tables times foods times orders, because the same orders are read again for every cell.',
  'sort-the-orders': 'Sort the orders by table and then by food, so equal pairs sit next to each other. A single pass then counts each run of equal pairs. The cost is one sort of about n log n, which is faster than rescanning but needs the orders reorganised first.',
  'preallocated-grid': 'Create a grid with one cell for every table number up to the largest one, and one column for every food. Each order then increments a fixed index. Reading it is fast, but the grid can be huge when a table number such as 999 appears, even with only a few orders.',
  'chosen-strategy': 'Count into a map of maps in one pass over the orders, which stores only the pairs that occurred. Then sort the food names and the table numbers, the two small lists that set the layout. Printing each row reads every food in that order and uses zero for a missing count.',
}

// One beat per frame for the implementation and walkthrough scenes; a single text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const kinds = FRAME_KINDS[scene.id]
  if (kinds) {
    if (!run) return []
    const steps = run.frames.filter(frame => kinds.includes(frame.phase))
    return steps.map(step => ({ title: scene.title, narration: step.message, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
