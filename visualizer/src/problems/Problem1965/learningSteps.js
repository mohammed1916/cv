// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are our own rows, not taken from any problem statement.
export const edgeExamples = {
  missingSalary: { employees: [[1, 'Ann'], [2, 'Bo']], salaries: [[1, 5000]] },
  nullName: { employees: [[3, null]], salaries: [[3, 900]] },
  orphanSalary: { employees: [[4, 'Cy']], salaries: [[4, 100], [7, 300]] },
  emptyName: { employees: [[5, ''], [1, 'Ann']], salaries: [[1, 10], [5, 20]] },
  noSalaryRows: { employees: [[6, 'Di'], [8, null]], salaries: [] },
  unsortedRows: { employees: [[9, 'Ivy'], [2, null], [5, 'Ed']], salaries: [[9, 1000]] },
}

// The flagged IDs for an input, ascending. Same rule as the trace, so narration and picture agree.
export function answerFor(input) {
  return buildTrace(input).result
}

// Sentences of narration per beat, kept to 2 to 4.
const EDGE = {
  'edge-missing-salary': { key: 'missingSalary', text: 'An employee with a name can still be incomplete. Its ID is flagged when no salary row carries the same ID.' },
  'edge-null-name': { key: 'nullName', text: 'A salary row alone is not enough. An employee whose name is NULL is flagged even though a salary exists.' },
  'edge-orphan-salary': { key: 'orphanSalary', text: 'A salary row with no employee row is also missing information. Its ID is flagged from the salary side.' },
  'edge-empty-name': { key: 'emptyName', text: 'An empty string is a name, not a NULL, so that employee is complete. Only a true NULL name causes a flag.' },
  'edge-no-salary-rows': { key: 'noSalaryRows', text: 'When the salary table is empty, every employee lacks a salary. Employees with a NULL name are flagged too.' },
  'edge-sorted-order': { key: 'unsortedRows', text: 'The employee rows are not in ID order, yet the flagged IDs are sorted ascending. The final sort is what the problem asks for.' },
}

// Edge cases the parser rejects before any step runs. The beat explains the rejection instead of an example answer.
const REJECTED = {
  'edge-empty-tables': 'Both tables empty has no employee row to inspect, so the input check rejects it. The employees table needs at least one row.',
  'edge-duplicate-salary': 'Two salary rows for one employee break the rule that each employee has at most one salary row. The input check rejects this input.',
}

const IMPLEMENTATION = {
  source: 'The two tables are read as stored, so NULL names and missing salary rows stay visible. Nothing is removed at this point.',
  join: 'Each employee row is checked for a NULL name or a missing salary row. Each salary row is checked for a matching employee row, and the failures are flagged.',
  group: 'The union keeps one copy of every flagged ID. A set gives this de-duplication directly, so each ID appears at most once.',
  order: 'The answer is sorted by employee_id in ascending order, as the problem requires. Sorting changes only the order, not which IDs are included.',
}

const TEXT = {
  'input-output': 'The input is two small tables, Employees and Salaries, written as JSON rows. The output is a list of flagged employee IDs in ascending order.',
  'expected-answer': 'The answer is a list of IDs, not the full rows. An empty list means every employee and every salary row is complete.',
  'two-tables': 'Each table answers part of the question on its own. The employee table reveals NULL names and missing salaries, and the salary table reveals orphan rows.',
  'id-sets': 'Think of each table as a set of IDs. Comparing the two sets shows which IDs are missing from one side, and a NULL name adds one more way to fail.',
  'one-pass-rule': 'An ID is flagged by one of three checks: its name is NULL, it has no salary row, or a salary row has no employee. Any one of these checks is enough to flag the ID.',
  'left-joins': 'Two LEFT JOIN passes cover the rules directly. One pass starts from employees and one starts from salaries, and their results are combined.',
  'full-outer-join': 'A single FULL OUTER JOIN also reaches every ID, then a filter keeps the incomplete rows. Some SQL engines do not support FULL OUTER JOIN, so this option is not always available.',
  'lookup-per-id': 'Collecting every ID and checking each one against both tables is simple to explain. Each lookup scans a list, so the work grows faster than the two-pass approach on long tables.',
  'chosen-approach': 'Use two passes with set lookups, then a union and a sort. Each row is checked once, and each lookup is a single set test.',
}

const IMPLEMENTATION_PHASES = new Set(['source', 'join', 'group', 'order'])

// Beats for a scene. Implementation scenes take one beat per trace frame whose phase matches the scene id.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASES.has(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: IMPLEMENTATION[scene.id], step }))
  }
  if (REJECTED[scene.id]) return [{ title: scene.title, narration: REJECTED[scene.id] }]
  if (EDGE[scene.id]) {
    const { key, text } = EDGE[scene.id]
    const answer = answerFor(edgeExamples[key])
    return [{ title: scene.title, narration: `${text} Answer for this example: ${JSON.stringify(answer)}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

export { parseInput }
