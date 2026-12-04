// Pure guided-story data for Problem 1667. No JSX here, so the node tests can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs. Each one passes parseInput, and none is copied from a statement.
export const examples = [
  { id: 'mixed-case', label: 'Mixed case', input: '[{"user_id":9,"name":"dAVE"},{"user_id":2,"name":"tom"},{"user_id":5,"name":"JOHN"}]' },
  { id: 'single-letter', label: 'Single letter', input: '[{"user_id":3,"name":"k"},{"user_id":8,"name":"zed"}]' },
  { id: 'already-normalized', label: 'Already normalized', input: '[{"user_id":1,"name":"Ann"},{"user_id":6,"name":"Brook"}]' },
  { id: 'repeated-names', label: 'Repeated names', input: '[{"user_id":2,"name":"lee"},{"user_id":5,"name":"LEE"}]' },
  { id: 'out-of-order-ids', label: 'Out-of-order ids', input: '[{"user_id":12,"name":"ivy"},{"user_id":3,"name":"OMAR"},{"user_id":7,"name":"nina"}]' },
  { id: 'single-row', label: 'Single row', input: '[{"user_id":42,"name":"sam"}]' },
]

const byId = Object.fromEntries(examples.map(example => [example.id, example]))

// Requirement scenes and the authored example each one explains.
export const edgeScenes = {
  'casing-rule': 'mixed-case',
  'single-letter': 'single-letter',
  'already-normalized': 'already-normalized',
  'all-caps': 'out-of-order-ids',
  'repeated-names': 'repeated-names',
  'out-of-order-ids': 'out-of-order-ids',
  'single-row': 'single-row',
  'unique-ids': 'out-of-order-ids',
  'letters-only': 'mixed-case',
}

// Trace frame phase for each implementation scene.
const PHASE_OF = {
  'phase-start': 'start',
  'phase-transform': 'transform',
  'phase-order': 'order',
  'phase-done': 'done',
}

const RULES = {
  'casing-rule': ['The rule is: uppercase the first letter, then lowercase every remaining letter.', 'A name with capitals in the middle loses those capitals, so the table ends with one casing style.'],
  'single-letter': ['A one-letter name has no remaining letters to lowercase.', 'Only the uppercase step changes it, so the name becomes one capital letter.'],
  'already-normalized': ['A name that already follows the rule passes through unchanged.', 'Rewriting clean data is therefore safe and produces identical names.'],
  'all-caps': ['An all-capital name keeps its first letter and loses the other capitals.', 'The rest of the word is lowercased, so the name matches the required form.'],
  'repeated-names': ['Two rows can share a name when their user_ids differ.', 'The rewrite handles each row on its own, so both names take the same form and both rows stay in the output.'],
  'out-of-order-ids': ['The input order of the rows does not affect the answer.', 'Rows are rewritten as they arrive, then the sort puts them in user_id order.'],
  'single-row': ['A table with one row has no ordering choice to make.', 'The row is rewritten, and the sort has nothing to reorder.'],
  'unique-ids': ['user_id identifies a row in the output, so it must be unique.', 'The parser rejects a second row with the same user_id before the trace starts, because two rows with one key have no clear order.'],
  'letters-only': ['Each name must be one to twenty English letters, with no digits, spaces, or punctuation.', 'The capital-and-lowercase rule is defined for letters, so the parser rejects anything else before the trace starts.'],
}

const TEXT = {
  'input-output': 'Each row holds a user_id and a name. The input is a list of one to thirty rows with unique user_ids, and the output is the same rows with each name rewritten. The output is listed in user_id order.',
  'expected-output': 'For every row, the first letter of the name becomes uppercase and every other letter becomes lowercase. The user_id is never changed. When all names are rewritten, the rows are sorted by user_id from smallest to largest.',
  'per-row-rewrite': 'Each row can be fixed on its own, because the casing of a name depends only on that name. The job is one pass over the rows, and the name is the only field that changes. No row needs to look at another row to be rewritten.',
  'sort-after-rewrite': 'The sort compares only user_id, so it does not matter whether it runs before or after the rewrite. Running it once at the end works on the finished rows. Each row carries its user_id through the sort unchanged.',
  'ids-are-keys': 'user_id identifies a row, and the input allows each id only once. Because ids are unique, the sort never has to break a tie between two rows. The output can therefore list each user exactly once, in a single order.',
  'sort-first': 'You could sort the input by user_id first, then rewrite each name in that order. The output is identical, because casing does not change the sort key. The cost is the same: one sort and one pass.',
  'map-by-id': 'Store each rewritten name in a map keyed by user_id, then read the keys in ascending order. This avoids sorting the rows directly, but the keys still need to be ordered. When ids are small whole numbers, an array indexed by id works the same way.',
  'regex-capitalise': 'A regular expression can uppercase the first letter of each word and lowercase the rest in one replace call. For a single word of letters, it does the same job as the slice-and-join rule. It is harder to read in a lesson, so the visualizer uses the direct rule.',
  'chosen-approach': 'Rewrite every name in one pass, then sort the rows once by user_id. The rewrite is the per-row rule, and the sort gives the order the task asks for. This matches a table transformation followed by an ORDER BY on user_id.',
}

export function exampleInput(sceneId) {
  const id = edgeScenes[sceneId]
  return id ? byId[id].input : null
}

export function edgeRun(sceneId) {
  const input = exampleInput(sceneId)
  return input ? buildTrace(parseInput(input)) : null
}

function exampleSentence(run) {
  return `In this example the output rows are ${run.result.map(row => `${row.user_id} ${row.name}`).join(', ')}.`
}

function phaseNarration(phase, step, run) {
  if (phase === 'start') return [step.message, 'Nothing has been written to the output yet.', 'The rows keep their stored order until the sort.'].join(' ')
  if (phase === 'transform') return [`Row ${step.snapshot.index + 1} of ${run.input.length}.`, step.message, 'The first letter is uppercased and the rest lowercased.', 'The user_id is copied unchanged into the output row.'].join(' ')
  if (phase === 'order') return [step.message, 'Only user_id is compared, so names are not part of the sort key.', 'Each row keeps the name it received during the rewrite.'].join(' ')
  return [step.message, 'Every name now has an uppercase first letter and lowercase rest.', 'The output has each input user_id exactly once.'].join(' ')
}

// Each scene yields at least one beat. Implementation scenes take their beats from the matching trace frames.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: phaseNarration(phase, step, run), step }))
  }
  if (edgeScenes[scene.id]) {
    const edge = edgeRun(scene.id)
    return [{ title: scene.title, narration: [...RULES[scene.id], exampleSentence(edge)].join(' ') }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
