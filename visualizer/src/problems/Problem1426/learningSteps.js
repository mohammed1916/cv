// Pure data and narration for the guided story. No JSX here, so the node tests can import it directly.
import { buildTrace } from './algorithm.js'

// Each requirement scene is one rule or boundary the solver handles differently. The input is our own example.
export const EDGE_SCENES = [
  { id: 'single-value', title: 'One value, no successor', input: [0], answer: 0,
    rule: 'With one value there is no other value that can be its successor, so the answer is the trivial zero.' },
  { id: 'gap-of-two', title: 'Two apart does not count', input: [2, 4, 6], answer: 0,
    rule: 'The rule asks for exactly one more, so a value whose partner is two away does not qualify.' },
  { id: 'full-chain', title: 'A run of consecutive values', input: [10, 11, 12], answer: 2,
    rule: 'In a run of consecutive values every value except the largest has a successor, so only the largest is skipped.' },
  { id: 'repeated-value', title: 'Repeated value with a successor', input: [4, 4, 5], answer: 2,
    rule: 'Each occurrence is judged on its own, so both copies of a value that has a successor are counted.' },
  { id: 'duplicate-maximum', title: 'Duplicate maximum', input: [3, 4, 9, 9], answer: 1,
    rule: 'Copies of the largest value have no successor in the list, so every copy is skipped while smaller values still count.' },
  { id: 'zero-boundary', title: 'Zero as the smallest value', input: [0, 1], answer: 1,
    rule: 'Zero is a valid value, and its successor one is found by the same lookup as any other value.' },
  { id: 'ninety-nine-boundary', title: 'Largest allowed value', input: [98, 99, 99], answer: 1,
    rule: 'The largest allowed value is 99, and its successor 100 can never be present, so 99 never counts.' },
  { id: 'unordered-input', title: 'Order does not matter', input: [7, 5, 6], answer: 2,
    rule: 'A successor can appear before or after its value, so the position of the partner in the list is irrelevant.' },
  { id: 'longest-input', title: 'Longest allowed input', input: Array.from({ length: 30 }, (_, i) => i), answer: 29,
    rule: 'The longest allowed input has thirty elements, and in this run of consecutive values only the largest, 29, is skipped.' },
]

const EDGE_BY_ID = new Map(EDGE_SCENES.map(scene => [scene.id, scene]))

// Static narration for the text scenes. Each entry is 2 to 4 full sentences of original wording.
const TEXT = {
  'input-output': ['The input is a list of 1 to 30 integers, each from 0 to 99.', 'The answer is how many positions hold a value x for which x plus one also appears somewhere in the list.'],
  'expected-count': ['Positions are counted, not distinct values.', 'So a value that appears twice and has a successor contributes two to the answer.'],
  'set-first': ['Scanning the whole list for every value would repeat the same search many times.', 'Building one set first makes each membership test a fast lookup, so the checks stay cheap.'],
  'successor-lookup': ['The successor may sit before or after the current position, so the check must consider the whole list.', 'Asking the set whether x plus one is present answers that question in one step.'],
  'occurrence-count': ['The question counts occurrences, so the same value can add to the total more than once.', 'The loop therefore adds one for each position whose check passes.'],
  'alt-brute-force': ['For each position, scan every other position to see whether x plus one appears.', 'That costs about n times n comparisons, which is slow when the list is long.', 'It is the simplest code to write and a good first check on small inputs.'],
  'alt-sort-binary': ['Sort a copy of the list, then binary search the sorted copy for x plus one at each position.', 'Sorting costs n log n and each search costs log n, so the total is n log n.', 'This beats brute force but needs more code than a set.'],
  'alt-set-lookup': ['Build one set, then test each position with a constant-time membership check.', 'The total work is linear on average, and the extra memory is one set of the values.', 'This is the fastest of the three and the approach the solver uses.'],
  'choose-set': ['The set approach makes one pass to build and one pass to check, so every position is handled once.', 'It is short, fast, and exact, because each occurrence is judged separately.'],
}

// Notes for the implementation beats, keyed by trace phase.
const IMPLEMENTATION = {
  'impl-start': { phase: 'start', note: 'Building the set happens once, before any check.' },
  'impl-check': { phase: 'check', note: 'The check reads the set, so it never rescans the list.' },
  'impl-count': { phase: 'count', note: 'Adding one here is the only place the answer grows.' },
  'impl-skip': { phase: 'skip', note: 'Skipping leaves the answer unchanged, exactly as the rule requires.' },
  'impl-done': { phase: 'done', note: 'The final count is the answer.' },
}
const SKIP_FALLBACK = 'No position in this input takes the skip branch. Open a requirement scene to see an input where it does.'

export const ALTERNATIVES = [
  { id: 'alt-brute-force', name: 'Brute force', time: 'O(n squared)', space: 'O(1)' },
  { id: 'alt-sort-binary', name: 'Sort and binary search', time: 'O(n log n)', space: 'O(n)' },
  { id: 'alt-set-lookup', name: 'Set lookup (chosen)', time: 'O(n) on average', space: 'O(n)' },
]

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE_BY_ID.has(id)) {
    const edge = EDGE_BY_ID.get(id)
    const example = { input: edge.input, answer: edge.answer, result: buildTrace(edge.input).result }
    return [{ title: scene.title, narration: `${edge.rule} The example ${JSON.stringify(edge.input)} gives ${edge.answer}.`, example }]
  }
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id].join(' ') }]
  if (IMPLEMENTATION[id]) {
    const { phase, note } = IMPLEMENTATION[id]
    const steps = (run?.frames ?? []).filter(frame => frame.phase === phase)
    if (!steps.length) return [{ title: scene.title, narration: SKIP_FALLBACK }]
    return steps.map(step => ({ title: scene.title, narration: `${step.message} ${note}`, step }))
  }
  return [{ title: scene.title, narration: scene.title }]
}
