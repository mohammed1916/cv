// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Fixed teaching examples for the edge-case scenes. They are authored here, not copied from any problem statement.
export const edgeExamples = {
  single: [5],
  zeroNegative: [0, 0, -1, -1, -1, 2],
  clash: [4, 4, 7, 7, 7, 9, 9],
}

// Count each distinct value, then find the first two values that share a count (if any).
export function tally(arr) {
  const counts = new Map()
  arr.forEach(v => counts.set(v, (counts.get(v) ?? 0) + 1))
  const owner = new Map()
  for (const [value, count] of counts) {
    if (owner.has(count)) return { counts: [...counts], clash: { count, first: owner.get(count), second: value }, unique: false }
    owner.set(count, value)
  }
  return { counts: [...counts], clash: null, unique: true }
}

const FRAME_KINDS = {
  'build-counts': ['init-map', 'select', 'read', 'write'],
  'check-claims': ['init-set', 'select-count', 'check-free', 'claim'],
  'clash-return': ['clash'],
  'result': ['done'],
}

const TEXT = {
  'input-output': 'The input is an array of integers, from 1 to 40 values. The answer is true when every distinct value occurs a different number of times, and false otherwise.',
  'expected-answer': 'Each distinct value contributes one occurrence count. The answer depends only on those counts, not on the values themselves.',
  'occurrence-rule': 'An occurrence count is how many times one value appears. Two equal values are the same value, so they add to one count.',
  'clash-rule': 'If two different values both occur the same number of times, the answer is false. One clash is enough.',
  'two-passes': 'Each value’s count must be final before it is compared. The first pass reads every value; only then does the second pass compare counts.',
  'claim-set': 'A set records which counts have been claimed. A count that is already in the set belongs to another value, so it is a clash.',
  'pairwise': 'Comparing every pair of distinct values checks each count against each other count. It is correct, but the work grows with the square of the number of distinct values.',
  'count-set': 'Recording each claimed count in a set makes each check a single lookup. The work is then about one step per distinct value.',
  'chosen-strategy': 'Count with a map, then check counts with a set. Each value is read once in each pass.',
  'edge-empty': 'The problem needs at least one value. The visualizer rejects an empty array before any step runs, so there is no count to compare.',
}

const EDGE = {
  'edge-single-value': 'One distinct value has one count. Nothing else can claim that count, so the answer is true.',
  'edge-zero-negative': 'Zero and negative values are ordinary keys in the map. Their counts are positive numbers like any others.',
  'edge-clash': 'Two different values share a count, so one of them must report false. The second value finds the first value’s claim.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const kinds = FRAME_KINDS[scene.id]
  if (kinds) {
    if (!run) return []
    const steps = run.frames.filter(frame => kinds.includes(frame.kind))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: scene.id === 'clash-return' ? 'No two values share a count in this input, so this step does not run.' : scene.title }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
