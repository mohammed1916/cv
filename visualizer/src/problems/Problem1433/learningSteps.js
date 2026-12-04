// Pure data and narration for the guided story. No JSX here.
// Every text scene is narrated in 2 to 4 original sentences. Edge scenes always use their fixed input.
import { buildTrace } from './algorithm.js'

export const EDGE_CASES = [
  { id: 'edge-single-letter', title: 'One letter each', input: { first: 'c', second: 'a' }, answer: true,
    narration: 'With one letter in each word there is only one position to compare. The letter c is at least a, so the first word breaks the second. The answer is true.' },
  { id: 'edge-identical', title: 'Identical words', input: { first: 'kkk', second: 'kkk' }, answer: true,
    narration: 'When both words are the same, every position matches and equality is allowed. The first direction already passes everywhere. The answer is true.' },
  { id: 'edge-anagram', title: 'Rearranged words', input: { first: 'dcba', second: 'abdc' }, answer: true,
    narration: 'These words are rearrangements of the same letters, so their sorted forms are identical. Both directions pass at every position. The answer is true.' },
  { id: 'edge-crossing', title: 'Crossing letters', input: { first: 'adz', second: 'bcx' }, answer: false,
    narration: 'Sorted, adz and bcx trade the lead: a is below b at the first position, and c is below d at the second. Neither direction survives every position. The answer is false.' },
  { id: 'edge-repeated-top', title: 'Repeats hide a crossing', input: { first: 'aaz', second: 'abb' }, answer: false,
    narration: 'The repeated letters look harmless at first. The first word fails at its second position, and the second word fails at its last position where z is above b. Both directions fail. The answer is false.' },
  { id: 'edge-tie-then-win', title: 'Tie, then one winner', input: { first: 'aabb', second: 'aabc' }, answer: true,
    narration: 'The two words agree at the first three sorted positions. At the last position the second word holds c where the first holds b, so only the second direction can hold. The answer is true.' },
  { id: 'edge-all-minimum', title: 'All smallest letters', input: { first: 'aaaa', second: 'abzz' }, answer: true,
    narration: 'A word made only of the smallest letter can be broken by any word with larger letters at each position. Sorted abzz is at least as large as aaaa everywhere. The answer is true.' },
  { id: 'edge-longest', title: 'Longest allowed input', input: { first: 'zyxwvutsrqpo', second: 'aaaaaaaaaaaa' }, answer: true,
    narration: 'Twelve letters is the longest input the visualization accepts. Sorted, the first word runs from o to z, and every letter is at least a. The answer is true.' },
]

export const edgeExamples = Object.fromEntries(EDGE_CASES.map(edge => [edge.id, edge.input]))

const TEXT = {
  'input-output': 'The input is two lowercase words of the same length, given as one JSON object. The question asks whether the letters of one word can be rearranged so that every position is at least as large as the letter at that position in the other word. The output is true or false.',
  'expected-answer': 'A true answer means one word can break the other in at least one direction. A false answer means neither direction works for any rearrangement. Both words always have the same length, so every position has a partner letter.',
  'dominance-rule': 'A break has a direction: one word, rearranged, must be at least as large at every position as the other word, rearranged. Equal letters count as large enough. One successful direction is enough for the answer to be true.',
  'sorted-pairing': 'Sorting each word lines its letters up from smallest to largest. Pairing the smallest letter of one word with the smallest of the other is the most forgiving match, so a failure in this pairing cannot be rescued by any other arrangement. That is why the solver sorts before it compares.',
  'position-test': 'Once both words are sorted, a break in one direction means every position must hold a letter at least as large as its partner. One position that fails is enough to rule that direction out. The check therefore stops at the first failing position.',
  'either-direction': 'Breaking is allowed in either direction, so the solver tries the first word over the second and then the second over the first. Only one direction has to succeed for the answer to be true. If both fail, no rearrangement of either word can break the other.',
  'brute-force': 'The most direct method tries every rearrangement of one word and checks each against the other word. A word of length n has n factorial rearrangements, and each check costs O(n) time. This is correct, but it becomes impractical well before the longest allowed length.',
  'counting-letters': 'Count how many times each letter appears in each word, then compare the running totals from a to z. This costs O(n + 26) time and O(26) space, and it gives the same answers as sorting. It needs more bookkeeping than sorting, and the boundaries are easier to get wrong.',
  'sort-and-compare': 'Sort both words and compare position by position in both directions. Sorting costs O(n log n) time, and each comparison pass costs O(n), with O(n) space for the sorted copies. The code stays short, and each step matches the dominance rule directly.',
  'choose-sort': 'Sort and compare is the chosen approach. It is a little slower than counting in theory, but it uses only a few lines, and each step follows the rule in the statement. With at most twelve letters, the sort cost is negligible.',
  'trace': 'This walkthrough runs the chosen method on your input, one recorded step at a time. Each step shows the sorted words, the position being compared, and the result.',
}

const IMPL = {
  'impl-start': 'start',
  'impl-sort': 'sort',
  'impl-compare': 'compare',
  'impl-fail': 'fail',
  'impl-done': 'done',
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  const title = scene.title ?? id
  const edge = EDGE_CASES.find(item => item.id === id)
  if (edge) return [{ title, narration: edge.narration }]
  if (id in IMPL) {
    if (!run) return []
    const kind = IMPL[id]
    const steps = run.frames.filter(frame => frame.phase === kind)
    if (steps.length) return steps.map(step => ({ title, narration: step.message, step }))
    return [{ title, narration: 'This step does not run for this input. The first direction already decided the answer, or no direction failed.' }]
  }
  if (TEXT[id]) return [{ title, narration: TEXT[id] }]
  return [{ title, narration: scene.description ?? title }]
}

// Used by tests: the trace answer for a fixed edge input.
export const edgeAnswer = id => buildTrace(edgeExamples[id]).result
export { TEXT }
