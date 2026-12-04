// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. None is copied from a problem statement.
export const edgeExamples = {
  single: { nums: ['42'], k: 1 },
  zero: { nums: ['0', '7', '0'], k: 2 },
  large: { nums: ['10000000000000000000', '99999999999999999998', '9999999999999999999'], k: 2 },
  lengthBeatsDigits: { nums: ['812', '95', '1000', '813'], k: 2 },
  smallest: { nums: ['305', '41', '290', '18'], k: 4 },
  duplicates: { nums: ['64', '8', '64', '15'], k: 2 },
}

// Which example each edge-case scene shows.
export const edgeExampleFor = {
  'edge-single-value': 'single',
  'edge-zero': 'zero',
  'edge-large': 'large',
  'edge-length-beats-digits': 'lengthBeatsDigits',
  'edge-same-length': 'duplicates',
  'edge-k-smallest': 'smallest',
  'edge-duplicates': 'duplicates',
}

// The ascending order, the index of the answer, and the answer for one input.
export function solveExample(example) {
  const trace = buildTrace(example)
  const { ordered, position } = trace.frames[trace.frames.length - 1].snapshot
  return { ordered, target: position, answer: trace.result, k: example.k }
}

const PHASE_TEXT = {
  start: [
    'Each number is a string, so a plain character comparison would rank "9" above "10".',
    'Comparing length first and characters second fixes that.',
  ],
  sort: [
    'Equal lengths fall back to character order, which matches numeric order when there are no leading zeros.',
    'Equal values stay as separate entries so that each one keeps its own rank.',
  ],
  pick: [
    'Counting k places down from the largest end is the same as indexing from the start of the ascending order.',
    'With n strings that index is n minus k.',
  ],
  done: [
    'The answer is the string at that index, so no further comparison is needed.',
    'Duplicates were kept as separate entries, so they already count toward the rank.',
  ],
}

const TEXT = {
  'input-output': [
    'The input is a JSON object with an array nums of decimal strings and an integer k.',
    'The output is the k-th largest value, returned as the original string.',
  ],
  'expected-answer': [
    'The answer is always one of the input strings, returned exactly as written.',
    'Counting down k places from the largest value picks that string.',
  ],
  'strings-compare': [
    'Plain string order puts "9" above "10", which is wrong for numbers.',
    'Comparing length first and characters second gives the numeric order for these strings.',
  ],
  'count-from-end': [
    'Once the strings are sorted ascending, the k-th largest sits k positions from the end.',
    'With n strings that is index n minus k.',
  ],
  'keep-duplicates': [
    'Equal strings are kept as separate entries because each copy has its own rank.',
    'Removing duplicates would shift the ranks and give a wrong answer.',
  ],
  'min-heap-k': [
    'Keep a min-heap that holds the k largest values seen so far.',
    'Its top is the k-th largest at the end, at O(n log k) time and O(k) space.',
  ],
  'full-sort': [
    'Sort every string, then read the answer from the correct end.',
    'It is simple and exact, at O(n log n) time.',
  ],
  'bigint-sort': [
    'Convert each string to a BigInt and sort the numbers.',
    'The order is the same and exact, but it hides the length-then-characters comparison this visual teaches.',
  ],
  'chosen-strategy': [
    'Sort by length, then characters, and read the answer at index n minus k.',
    'It is short, exact for up to 20 digits, and easy to check against the examples.',
  ],
  'edge-leading-zero': [
    'A string such as "07" is not a canonical decimal integer, so the input check rejects it before any step runs.',
    'Only "0" and strings that start with 1 to 9 are accepted.',
  ],
}

const EDGE = {
  'edge-single-value': a => [
    'With a single string there is nothing to compare, and k must be 1.',
    `For this example the answer is ${a}.`,
  ],
  'edge-zero': a => [
    'Zero is one character long, so it sorts below every positive value.',
    'Two zeros are two separate entries that each take a rank.',
    `For this example the answer is ${a}.`,
  ],
  'edge-large': a => [
    'A 19-digit string sorts below every 20-digit string, even one that starts with 1.',
    'Comparing whole strings keeps every digit exact, with no rounding.',
    `For this example the answer is ${a}.`,
  ],
  'edge-length-beats-digits': a => [
    'Length is compared before characters, so "95" sorts below "812" even though it starts with a larger digit.',
    `For this example the answer is ${a}.`,
  ],
  'edge-same-length': a => [
    'Strings of equal length are compared character by character.',
    'Here "15" sorts before "64" because 1 is smaller than 6 at the first character.',
    `For this example the answer is ${a}.`,
  ],
  'edge-k-smallest': a => [
    'When k equals the number of strings, the index is 0, so the answer is the smallest value.',
    `For this example the answer is ${a}.`,
  ],
  'edge-duplicates': a => [
    'Equal strings are separate entries, so each copy takes its own rank.',
    `For this example the answer is ${a}.`,
  ],
}

// One beat per scene. Implementation scenes take one beat per trace frame with the matching phase.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (['start', 'sort', 'pick', 'done'].includes(id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === id)
      .map(step => ({ title: scene.title, narration: [...PHASE_TEXT[id], step.message].join(' '), step }))
  }
  if (EDGE[id]) {
    const { answer } = solveExample(edgeExamples[edgeExampleFor[id]])
    return [{ title: scene.title, narration: EDGE[id](answer).join(' ') }]
  }
  return [{ title: scene.title, narration: (TEXT[id] ?? [scene.title]).join(' ') }]
}
