// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example here is authored for teaching; none is taken from a problem statement.

// Fixed inputs for the requirement scenes that each show one edge case.
export const edgeExamples = {
  'edge-single-entry': [6],
  'edge-all-zeros': [0, 0, 0, 0, 0],
  'edge-large-values': [1000, 1000, 1000],
  'edge-count-jumps': [0, 0, 5, 5, 5, 5, 5],
  'edge-no-answer': [2, 2, 0, 4],
}

// Same scan as the solver, written out for the scenes: one row per candidate x from 0 to n.
export function scan(nums) {
  const rows = []
  for (let x = 0; x <= nums.length; x++) {
    const count = nums.filter(v => v >= x).length
    rows.push({ x, count, match: count === x })
    if (count === x) return { rows, result: x }
  }
  return { rows, result: -1 }
}

const EDGE_LEAD = {
  'edge-single-entry': 'With one entry the candidates are only 0 and 1, so the bounded range is very short.',
  'edge-all-zeros': 'Every entry is 0, so no entry is at least any candidate above 0, and the counts drop to zero right away.',
  'edge-large-values': 'Every value is larger than the length, so the count stays at the length for every small candidate.',
  'edge-count-jumps': 'The count falls from 5 to 0 between candidates 5 and 6, so it does not change one step at a time.',
  'edge-no-answer': 'The count falls from 3 to 1 between candidates 2 and 3, so the count skips over the value 2 and never meets it.',
}

// Edge-case scenes state their own answer in the narration, so the test can check it against the solver.
export function edgeNarration(id) {
  const { result } = scan(edgeExamples[id])
  const outcome = result === -1
    ? `No candidate from 0 to ${edgeExamples[id].length} matches its count, so the answer is -1.`
    : `The first candidate whose count matches is ${result}, so the answer is ${result}.`
  return `${EDGE_LEAD[id]} ${outcome}`
}

const TEXT = {
  'input-output': 'The input is an array of non-negative integers. The output is one integer x such that exactly x entries are at least x, or -1 when no such x exists. The walkthrough below uses the array shown in the input panel.',
  'expected-answer': 'The answer is one number: the x whose count matches it, or -1. A count is the number of entries whose value is at least x. Check any candidate by counting those entries and comparing the total with x.',
  'candidate-range': 'The answer x must be between 0 and n, where n is the number of entries. A candidate above n can never work, because x entries that are at least x need x positions. So the search covers the n + 1 candidates from 0 to n.',
  'count-rule': 'For a candidate x, count the entries whose value is at least x. An entry equal to x counts, and an entry below x does not. The count is a plain number of entries, not a sum of their values.',
  'exact-match': 'A candidate works only when its count equals x exactly. A count one above or one below x is a miss, even when it is close. The problem asks for exactly x entries, so near misses do not count.',
  'one-answer': 'As x grows, the count never grows, so count minus x falls by at least one each step. A value that falls cannot hit zero twice. That means at most one candidate matches, and the first match is the answer.',
  'bounded-candidates': 'A valid x cannot be larger than the number of entries, since x entries need x places to be counted. So checking 0 to n covers every possible answer. Anything beyond n is wasted work.',
  'count-shrinks': 'As x rises, fewer entries can be at least x, so the count never goes up. Plotted against x, the count is a staircase that only steps down or stays flat. The question becomes where that staircase meets the line y = x.',
  'at-most-one-match': 'Because the count never rises while x rises by one each step, count minus x strictly falls. A strictly falling value crosses zero at most once. So the answer is unique, and the first match found is the only one.',
  'brute-count-each': 'Scan the whole array once for each candidate and count the entries at least x. That is O(n^2) time and O(1) extra space. It is simple to read, and the input limit is small enough for it.',
  'sort-then-scan': 'Sort the values in descending order. The count for x is then the length of the leading run of values at least x, which one moving position can track. Sorting costs O(n log n), and the scan after it costs O(n).',
  'binary-search-on-x': 'Since count minus x strictly falls, binary search can find the zero. Each probe counts the entries once and moves the search left or right. This is O(n log n) for the probes, and the gain only shows on larger inputs.',
  'chosen-approach': 'The chosen method is the bounded scan: try each candidate from 0 to n and count its entries directly. It matches the rule exactly and stops at the first match. It runs in O(n^2) time with O(1) extra space, which suits the small input limit.',
}

// Implementation scenes take one beat per trace frame with the matching phase.
const TRACE_PHASE = {
  'impl-start': 'start',
  'impl-candidate': 'candidate',
  'impl-count': 'count',
  'impl-match': 'match',
  'impl-miss': 'miss',
  'impl-done': 'done',
}

const FALLBACK = {
  'impl-match': 'No candidate matched in this input, so no match step runs and the scan moves on to the answer -1.',
}

// One beat per trace frame for the implementation scenes; a single narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] ?? scene.title }]
  }
  if (edgeExamples[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene.id) }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
