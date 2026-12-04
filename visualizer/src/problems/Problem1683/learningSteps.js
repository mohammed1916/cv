// Pure scene logic for Problem 1683. No JSX: the React scenes live in LearningScenes.jsx.
import { examples } from './algorithm.js'

export const LIMIT = 15

// Each edge scene reuses one authored example from algorithm.js, so every input has a single label.
const EDGE_EXAMPLE_LABEL = {
  'boundary-fifteen': 'Boundary',
  'boundary-sixteen': 'Boundary',
  'empty-content': 'Empty content',
  'single-row': 'One tweet',
  'none-kept': 'Equal lengths',
  'all-kept': 'All long',
}

export const edgeInputs = Object.fromEntries(Object.entries(EDGE_EXAMPLE_LABEL).map(([sceneId, label]) => {
  const example = examples.find(item => item.label === label)
  if (!example) throw new Error(`Missing example ${label}`)
  return [sceneId, example.input]
}))

const PHASE_OF_SCENE = { 'impl-load': 'load', 'impl-measure': 'measure', 'impl-keep': 'keep', 'impl-skip': 'skip', 'impl-done': 'done' }

const PHASE_NOTE = {
  load: 'The filter only reads the content of each row, so the other columns do not affect the decision.',
  measure: 'CHAR_LENGTH counts characters, and the test is strictly greater than fifteen.',
  keep: 'Only the tweet_id of this row is written to the output list.',
  skip: 'The row contributes nothing to the output, and it is not revisited.',
  done: 'The kept ids are sorted, so the output order does not depend on the input order.',
}

// Shown when a trace has no frame for a phase, so the implementation scene still has something to say.
const EMPTY_PHASE_NOTE = {
  keep: 'No row in this input is longer than fifteen characters, so no row reaches the keep step. The output stays empty. Choose the All long example to see every row kept.',
  skip: 'Every row in this input is longer than fifteen characters, so no row reaches the skip step. Choose the Equal lengths example to see rows dropped.',
}

const ids = rows => rows.map(row => row.tweet_id).join(', ')
const plural = (rows, one, many) => (rows.length === 1 ? one : many)

const NARRATE = {
  'input-output': run => `The input is a Tweets table with ${run.input.length} rows, each with a tweet_id and content. The output is the list of tweet_id values whose content is longer than fifteen characters. The list is sorted by tweet_id.`,
  'expected-output': run => (run.result.length
    ? `For this input the output is ${run.result.join(', ')}. Each id belongs to a row whose content has more than fifteen characters.`
    : 'For this input no row qualifies, so the output is empty. An empty list is a valid answer.'),
  'filter-rule': run => `Each row is judged on one number: the length of its content. A row stays only when that length is greater than fifteen, and the tweet_id is the only column the output needs. ${run.result.length} of ${run.input.length} rows pass for this input.`,
  'boundary-fifteen': run => {
    const rows = run.input.filter(row => row.content.length === LIMIT)
    return rows.length
      ? `${plural(rows, 'Tweet', 'Tweets')} ${ids(rows)} ${plural(rows, 'has', 'have')} exactly fifteen characters. The rule is strictly greater than fifteen, so a row at exactly fifteen is dropped. This boundary alone decides it.`
      : 'This input has no row of exactly fifteen characters. The rule is still strictly greater than fifteen, so a fifteen-character row would be dropped. Choose the Boundary example to see one.'
  },
  'boundary-sixteen': run => {
    const rows = run.input.filter(row => row.content.length === LIMIT + 1)
    return rows.length
      ? `${plural(rows, 'Tweet', 'Tweets')} ${ids(rows)} ${plural(rows, 'has', 'have')} sixteen characters. That is one past the limit, so the row is kept. The id is then part of the output.`
      : 'This input has no row of exactly sixteen characters. Any row of sixteen characters would pass, because the rule accepts anything above fifteen. Choose the Boundary example to see one.'
  },
  'empty-content': run => {
    const rows = run.input.filter(row => row.content.length === 0)
    return rows.length
      ? `${plural(rows, 'Tweet', 'Tweets')} ${ids(rows)} ${plural(rows, 'has', 'have')} empty content, so the length is zero. Zero is not greater than fifteen, so the row is dropped. An empty string needs no special case in the rule.`
      : 'No row in this input has empty content. The same greater-than-fifteen test still applies to every row.'
  },
  'single-row': () => 'With one row, the loop runs once and the output has at most one id. That row\'s content length alone decides between an empty output and a single id.',
  'none-kept': run => (run.result.length
    ? 'This input keeps some rows, so it does not show an empty answer. Choose the Equal lengths example to see an empty result.'
    : 'No row passes the length test, so the output is empty. Every content here has fifteen or fewer characters.'),
  'all-kept': run => (run.result.length === run.input.length
    ? 'Every row is longer than fifteen characters, so every tweet_id is in the output. The ids still have to be sorted, even when the table lists them out of order.'
    : 'Some row is dropped in this input, so the output is shorter than the table. Choose the All long example to see every row kept.'),
  'sorted-output': run => `The scan visits rows in table order, but the output must be ascending by tweet_id. The solver sorts the kept ids after the scan, so the input order does not matter. Output for this input: ${run.result.join(', ') || 'none'}.`,
  'intuition-measure': () => 'Length is the only thing the query compares. CHAR_LENGTH counts characters in the content, not words or rows. Each row therefore needs exactly one measurement.',
  'intuition-decide': () => 'Once a row\'s length is known, one comparison settles it: keep when the length is greater than fifteen, otherwise drop. No row changes another row\'s decision. That independence is why a single pass is enough.',
  'intuition-project': () => 'The output needs only tweet_id, so the content is read for measurement and then left behind. Projecting the id early keeps the answer small. The content column is never copied into the output.',
  'alt-sort-first': () => 'One option sorts all rows by tweet_id before filtering. The output is correct, but the sort also orders rows that will be dropped anyway. It costs O(n log n) where a single scan costs O(n).',
  'alt-two-pass': () => 'Another option measures every row in a first pass, stores the lengths, then filters in a second pass. The answer is the same, but it keeps an extra list. The length is cheap to recompute, so the extra list adds nothing.',
  'alt-collect-then-sort': () => 'The chosen option scans once: keep the id of every row that passes, then sort only the kept ids. The scan costs O(n) and the sort touches only the survivors. No extra table is built.',
  'chosen-single-pass': () => 'Choose the single scan with a final sort. It is the simplest correct plan: one measurement per row, and a sort only over the ids that survive.',
}

// Highlight rule for the scene's table: which rows the scene is about.
export function isHighlighted(sceneId, row) {
  const length = row.content.length
  switch (sceneId) {
    case 'boundary-fifteen': return length === LIMIT
    case 'boundary-sixteen': return length === LIMIT + 1
    case 'empty-content': return length === 0
    case 'expected-output':
    case 'sorted-output':
    case 'all-kept': return length > LIMIT
    default: return false
  }
}

// Each frame's own message plus the reason it matters. One beat per frame of the matching phase.
function frameNarration(phase, step) {
  return `${step.message} ${PHASE_NOTE[phase]}`.trim()
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: frameNarration(phase, step), step }))
    return [{ title: scene.title, narration: EMPTY_PHASE_NOTE[phase] ?? PHASE_NOTE[phase] }]
  }
  const narrate = NARRATE[scene.id]
  if (!narrate) return []
  const narration = narrate(run)
  return narration ? [{ title: scene.title, narration }] : []
}
