// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching strings for the edge-case and rule scenes. None of them is copied from a statement.
export const edgeExamples = {
  alreadyBalanced: '[[]]',
  closersFirst: ']]]][[[[',
  reversedPair: '[]][',
  dip: ']][[',
}

// Answer for a string, computed by the same trace the visual uses.
export function answerFor(s) {
  return buildTrace({ s }).result
}

// Lowest prefix balance (most negative running difference); the unmatched closers equal its negation.
function lowestBalance(s) {
  let balance = 0, low = 0
  for (const ch of s) {
    balance += ch === '[' ? 1 : -1
    low = Math.min(low, balance)
  }
  return low
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

// Scenes whose narration is plain text. The example string lets the text quote a real answer.
const TEXT = {
  'input-output': () => [
    'The input is a string made only of [ and ] characters, with an even length and equal numbers of each.',
    'The output is the fewest swaps of two characters that leave the string balanced, meaning every prefix has at least as many [ as ].',
  ],
  'expected-answer': ({ run }) => [
    `For this input, the string has ${plural(run.input.s.length, 'character')}.`,
    `The expected answer is ${run.result} swap${run.result === 1 ? '' : 's'}.`,
  ],
  'equal-counts': () => [
    'A swap exchanges two characters, so the number of [ and the number of ] never change.',
    'Only the order can be repaired, which is why the question is about positions and not about adding or removing brackets.',
  ],
  'prefix-dip': () => [
    'Read the string from left to right and keep a running balance: +1 for [ and -1 for ].',
    'A balance that goes below zero marks a ] with no earlier [ to pair with, and those are the spots that need repair.',
  ],
  'swap-fixes-two': () => [
    'A single swap can move one misplaced [ to the left and one misplaced ] to the right.',
    'So each swap repairs two unmatched closers, and the answer is about half of their count.',
  ],
  'pairing-rule': () => [
    'Each [ waits for a later ] to pair with, and a ] pairs with the nearest waiting [ before it.',
    'A ] that finds nothing waiting is unmatched, and nothing can fix it without a swap.',
  ],
  'edge-already-balanced': () => [
    `Example ${edgeExamples.alreadyBalanced}: every ] has an earlier [, so no closer is unmatched.`,
    `The answer is ${answerFor(edgeExamples.alreadyBalanced)} swaps, and the algorithm returns zero without needing any swap.`,
  ],
  'edge-closers-first': () => [
    `Example ${edgeExamples.closersFirst}: all four ] come before any [, so each one is unmatched.`,
    `Four unmatched closers need ${answerFor(edgeExamples.closersFirst)} swaps, because each swap repairs two of them.`,
  ],
  'edge-reversed-pair': () => [
    `Example ${edgeExamples.reversedPair}: the middle ] is the only one with nothing waiting before it.`,
    `One unmatched closer needs ${answerFor(edgeExamples.reversedPair)} swap, since a single swap with the later [ fixes it.`,
  ],
  'answer-rule': () => [
    'The answer is the number of unmatched closers, plus one, divided by two and rounded down.',
    'Odd counts round up, because the last lone closer still needs one swap of its own.',
  ],
  'running-balance': ({ run }) => [
    `For this input the running balance ends at ${run.frames.at(-2)?.open ?? 0} open bracket${(run.frames.at(-2)?.open ?? 0) === 1 ? '' : 's'}.`,
    'Tracking one number is enough, because only the count of waiting [ matters for the next ].',
  ],
  'unmatched-closers': ({ run }) => [
    `The unmatched closers for this input number ${run.frames.at(-1).unmatched}.`,
    'Each one is a ] that arrived when the balance was already zero.',
  ],
  'pairing-swaps': ({ run }) => [
    `Those ${run.frames.at(-1).unmatched} unmatched closers pair up into swaps two at a time.`,
    `That gives ${run.result} swap${run.result === 1 ? '' : 's'}, with an odd leftover counted as one more.`,
  ],
  'brute-force': () => [
    'Try every arrangement with the same number of [ and ] that is balanced.',
    'For each one, count the positions where the original has [ but the target has ]; the smallest count is the answer.',
  ],
  'prefix-minimum': ({ run }) => [
    `The lowest running balance for this input is ${lowestBalance(run.input.s)}.`,
    'Its negation is the number of unmatched closers, so one pass over prefix sums gives the same answer without a counter for each step.',
  ],
  'closer-stack': () => [
    'Push each [ onto a stack. When a ] arrives, pop a [ if one is there, otherwise count the ] as unmatched.',
    'This is the same bookkeeping as the counter, written with a stack, so it has the same answer.',
  ],
  'chosen-strategy': () => [
    'Use one pass with a counter of open brackets and a count of unmatched closers.',
    'It runs in linear time and constant extra space, and the answer is half the unmatched count, rounded up.',
  ],
}

// Trace beats: each frame of the scan or the result becomes one narrated beat.
function traceBeat(frame, title) {
  if (frame.phase === 'done') {
    return {
      title,
      narration: `${frame.message}`,
      step: frame,
    }
  }
  const second = frame.status[frame.i] === 'open'
    ? 'It stays in the open count until a later ] pairs with it.'
    : frame.status[frame.i] === 'matched'
      ? 'Its partner was waiting, so the open count drops by one.'
      : 'Nothing is waiting, so this ] goes into the unmatched count.'
  return {
    title,
    narration: `${frame.message} ${second}`,
    step: frame,
  }
}

// One beat per scene. Implementation scenes take their beats from the trace frames of the matching phase.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'scan' || scene.id === 'done') {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    return frames.map(frame => traceBeat(frame, scene.title))
  }
  const text = TEXT[scene.id]
  if (!text) return [{ title: scene.title, narration: scene.title }]
  const sentences = text({ run: run ?? buildTrace({ s: edgeExamples.reversedPair }) })
  return [{ title: scene.title, narration: sentences.join(' ') }]
}

// The example string shown next to an edge or rule scene, or null when the scene has none.
export function exampleFor(sceneId) {
  return { 'edge-already-balanced': edgeExamples.alreadyBalanced, 'edge-closers-first': edgeExamples.closersFirst, 'edge-reversed-pair': edgeExamples.reversedPair, 'prefix-dip': edgeExamples.dip }[sceneId] ?? null
}
