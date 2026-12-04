// Pure guided-story logic for Problem 1684. No JSX here.
// Every beat is built from the same trace frames that drive the walkthrough,
// or from a fixed edge input that is run through the same solver.
import { buildTrace } from './algorithm.js'

// Edge inputs are authored for this teaching story. Each one is run through buildTrace.
export const EDGE_EXAMPLES = {
  'edge-one-bad-letter': { allowed: 'xyz', words: ['xyzq'] },
  'edge-repeated-letters': { allowed: 'ab', words: ['aaaa', 'bbb', 'abab'] },
  'edge-one-allowed-letter': { allowed: 'm', words: ['m', 'mm', 'mma'] },
  'edge-all-violate': { allowed: 'k', words: ['lock', 'kiln'] },
  'edge-every-qualifies': { allowed: 'stop', words: ['spot', 'pots', 'stoop'] },
  'edge-early-stop': { allowed: 'a', words: ['bcdaaa'] },
  'edge-duplicate-words': { allowed: 'ab', words: ['ab', 'ab'] },
}

// Indices of words that reached an accept frame.
export function countedWords(run) {
  return new Set(run.frames.filter(f => f.phase === 'accept').map(f => f.snapshot.wordIndex))
}

const EDGE_TEXT = {
  'edge-one-bad-letter': [
    'One letter outside the set is enough to disqualify a word, even when every other letter is allowed.',
    'The check for xyzq stops at the final q, so the whole word is not counted.',
  ],
  'edge-repeated-letters': [
    'Repeated letters do not change the answer, because the check only asks whether each letter is in the set.',
    'The words aaaa, bbb, and abab all pass, since every letter they use is a or b.',
  ],
  'edge-one-allowed-letter': [
    'With a single allowed letter, a word counts only when it is made of that letter alone.',
    'The word mma has an a outside the set, so it is rejected while m and mm are counted.',
  ],
  'edge-all-violate': [
    'Every word contains at least one letter outside the set, so no word can count.',
    'The word lock fails on l, and kiln fails on i, so both are rejected.',
  ],
  'edge-every-qualifies': [
    'Every letter of every word is in the set, so each word is counted.',
    'The words spot, pots, and stoop use only s, t, o, and p, all of which are allowed.',
  ],
  'edge-early-stop': [
    'The first letter b is outside the set, so the check stops immediately.',
    'The remaining five letters are skipped, and they cannot change the verdict.',
  ],
  'edge-duplicate-words': [
    'Each word is checked on its own, so an identical word is counted again.',
    'Both copies of ab use only allowed letters, so each one adds to the count.',
  ],
}

const TEXT = {
  'problem-input-output': [
    'You receive an allowed string of distinct lowercase letters and a list of words.',
    'The answer is how many words use only letters from the allowed string.',
  ],
  'problem-verdicts': [
    'Each word gets its own verdict: consistent or not consistent.',
    'The table in the visual shows the verdict for each word of the current example.',
  ],
  'req-allowed-set': [
    'The allowed string is treated as a set, so only which letters appear matters, not their order.',
    'A word is consistent when every one of its letters appears in that set.',
  ],
  'req-input-limits': [
    'The allowed string holds 1 to 26 distinct lowercase letters, and there are 1 to 12 words.',
    'Each word is 1 to 10 lowercase letters long, so every check is short and simple.',
  ],
  'intuition-set-lookup': [
    'Putting the allowed letters in a set turns each letter check into one lookup.',
    'Without the set, every letter would need a scan of the whole allowed string.',
  ],
  'intuition-stop-early': [
    'One disallowed letter settles a word, so the rest of that word cannot change the answer.',
    'Stopping at that letter saves reads without losing correctness.',
  ],
  'intuition-independent-words': [
    'Each word gets its own yes or no, and no word affects another.',
    'So the answer is simply the number of words that get a yes.',
  ],
  'alt-scan-allowed': [
    'Scan the allowed string with includes for each letter instead of building a set.',
    'This is correct, but each check can cost up to 26 comparisons instead of one lookup.',
  ],
  'alt-bitmask': [
    'Store the allowed letters as a 26-bit mask, with one bit per letter.',
    'A word passes when its letter mask has no bits outside the allowed mask, which is one AND per letter.',
  ],
  'alt-regex': [
    'Build a pattern that matches any character outside the allowed set, then count the words that do not match it.',
    'It is short to write, but it hides the per-letter steps that the visual is meant to show.',
  ],
  'selection-set-early-exit': [
    'Use the set lookup with an early exit: one pass over the letters, and each letter is read at most once.',
    'The bitmask is also linear, but the set version maps directly onto the code the visual follows.',
  ],
}

// Implementation scenes filter the trace frames of one phase.
const TRACE = {
  'trace-start': { phase: 'start', why: 'The set is built once, so every later letter check is one lookup.', fallback: 'This input never starts a trace. Pick another example to see the setup.' },
  'trace-letter': { phase: 'letter', why: 'The letter is in the set, so the scan of this word continues.', fallback: 'No letter is checked for this input. Pick another example to see a letter check.' },
  'trace-reject': { phase: 'reject', why: 'The rest of this word is skipped, because one bad letter decides it.', fallback: 'No word is rejected for this input. Pick another example to see a rejected word.' },
  'trace-accept': { phase: 'accept', why: 'The word passed every letter, so the counter moves up by one.', fallback: 'No word is counted for this input. Pick another example to see a counted word.' },
  'trace-done': { phase: 'done', why: 'The counter now holds the answer, so the result is ready.', fallback: 'The result is shown after the last word. Pick another example to see it.' },
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE_EXAMPLES[id]) {
    const edge = buildTrace(EDGE_EXAMPLES[id])
    return [{ title: scene.title, narration: [...EDGE_TEXT[id], `The answer is ${edge.result}.`].join(' '), step: edge.frames.at(-1) }]
  }
  if (TRACE[id]) {
    if (!run) return []
    const { phase, why, fallback } = TRACE[id]
    const frames = run.frames.filter(f => f.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: fallback, step: null }]
    return frames.map(step => ({ title: scene.title, narration: `${step.message} ${why}`, step }))
  }
  const text = TEXT[id]
  return [{ title: scene.title, narration: (text ?? [scene.title]).join(' '), step: null }]
}
