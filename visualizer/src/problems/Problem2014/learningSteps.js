// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs, written for this visualizer. None is copied from a problem statement. At most six.
export const edgeExamples = {
  none: { s: 'abcdef', k: 2 },
  short: { s: 'z', k: 2 },
  tieLargest: { s: 'abba', k: 2 },
  repeatedLetters: { s: 'aaaa', k: 2 },
  exactK: { s: 'aab', k: 2 },
  order: { s: 'abab', k: 2 },
}

const quote = text => (text ? `"${text}"` : 'the empty string')

export function answerOf(input) {
  return buildTrace(input).result
}

export function usableLetters({ s, k }) {
  return [...'abcdefghijklmnopqrstuvwxyz'].filter(ch => s.split(ch).length - 1 >= k)
}

// True when seq repeated k times is a subsequence of s, checked greedily (the same test the trace uses).
export function isRepeated(s, seq, k) {
  let index = 0
  for (let rep = 0; rep < k; rep++) {
    for (const ch of seq) {
      index = s.indexOf(ch, index)
      if (index === -1) return false
      index++
    }
  }
  return true
}

const EDGE = {
  'edge-none-usable': () => {
    const input = edgeExamples.none
    return `In "${input.s}" with k = ${input.k}, every letter appears only once, so no letter is usable. Nothing can repeat twice when no single letter can. The answer is ${quote(answerOf(input))}.`
  },
  'edge-short-string': () => {
    const input = edgeExamples.short
    return `Here s = "${input.s}" has length ${input.s.length}, which is shorter than k = ${input.k}. Two copies of any letter would need two letters in s. The answer is ${quote(answerOf(input))}.`
  },
  'edge-tie-largest': () => {
    const input = edgeExamples.tieLargest
    return `In "${input.s}", both a and b appear twice, so both are usable one-letter candidates. Two-letter candidates fail here: abab and baba are not subsequences of abba. Both one-letter answers tie on length, so the lexicographically largest, "${answerOf(input)}", wins.`
  },
  'edge-repeated-letters': () => {
    const input = edgeExamples.repeatedLetters
    return `In "${input.s}", the letter a repeats, and a candidate may use the same letter many times. "aa" repeated twice is "aaaa", which is exactly s, so it is valid. "aaa" repeated twice needs six a's, so it fails. The answer is ${quote(answerOf(input))}.`
  },
  'edge-exact-k': () => {
    const input = edgeExamples.exactK
    return `In "${input.s}", the letter a appears exactly k = ${input.k} times. That is enough, because one copy of a can be used in each repetition. The letter b appears once, so it is not usable. The answer is ${quote(answerOf(input))}.`
  },
  'edge-order': () => {
    const input = edgeExamples.order
    return `In "${input.s}", both letters appear twice, so both are usable. The candidate ab repeated twice is abab, which is s itself, so it is valid. The candidate ba repeated twice is baba, which needs an a after the last b, so it fails. The answer is ${quote(answerOf(input))}.`
  },
  'edge-k-limit': () => 'The visualizer accepts k from 2 to 6 only. A k of 1 makes the question trivial, since the answer would just be s. A k above 6 is outside the documented size limit, so the input check rejects it before any trace starts.',
  'edge-invalid-characters': () => 'The input check accepts s only as 1 to 24 lowercase letters from a to z. Uppercase letters, digits and spaces are rejected before any step runs. Every example in this story already uses lowercase letters only.',
}

const TEXT = {
  'input-output': () => 'The input is a JSON object with a string s and an integer k. The output is the longest subsequence that repeats k times in s, and when several have the same length, the lexicographically largest one. If none exists, the output is the empty string.',
  'expected-answer': ({ run }) => `For the current input the answer is ${quote(run?.result)}. The implementation stages below walk through the same trace that produces it.`,
  'repeat-rule': () => {
    const { s, k } = edgeExamples.order
    return `A subsequence seq is repeated k times in s when seq written k times in a row is still a subsequence of s. In "${s}" with k = ${k}, the candidate ab repeated twice is abab, and abab is a subsequence of abab, so ab qualifies.`
  },
  'prefix-closed': () => 'If a candidate repeats k times in s, every prefix of it repeats k times too. Each copy of the candidate contains a matching copy of its prefix. So a prefix that fails rules out every longer candidate that starts with it.',
  'grow-one-letter': () => 'Because every prefix of a valid answer is also valid, the answer can be built one letter at a time. The search keeps the whole level of valid candidates of one length. Each candidate in that level is then extended by each usable letter.',
  'stop-when-empty': () => 'When a whole level has no valid extension, no longer candidate can exist. The last non-empty level therefore holds the longest answers. The largest of those is the lexicographically largest answer.',
  'enumerate-subsequences': () => 'Try every subset of positions in s, build each subsequence, and test whether it repeats k times. With 24 letters there are about 16 million subsets, which is far too many for a visual trace. The method is correct but slow.',
  'permute-letters': () => 'Try every ordering of the usable letters as a candidate. This misses answers that use one letter several times, such as aa. So the method is not correct, even though it looks quick.',
  'greedy-longest': () => 'Build one candidate by always adding the first usable letter that keeps it valid, then stop. A single greedy path can miss the lexicographically largest answer. So it is not guaranteed to be correct.',
  'chosen-strategy': () => 'Use the level search. Start with the usable letters, then extend candidates level by level and keep only those that still repeat k times. A candidate whose prefix already failed is never tried, which keeps the search small for the limits here.',
}

const IMPLEMENTATION = {
  start: step => `Before any extension, the trace counts each letter in s and keeps those that appear at least k times. Only these usable letters can appear in the answer. ${step.message}`,
  extend: step => `Each candidate from the previous level gets one usable letter appended. A new candidate survives only if it still repeats k times in s, checked with a greedy match. ${step.message}`,
  keep: step => `No candidate of the next length survives, so the search has nothing left to extend. The last non-empty level holds the longest answers. ${step.message}`,
  done: step => `The answer is the last kept candidate, which is the largest among the longest valid candidates. ${step.message}`,
}

const TITLE = {
  start: 'Usable letters',
  extend: 'Extend candidates',
  keep: 'Keep valid level',
  done: 'Result',
}

// One beat per trace frame for the implementation scenes (matched by frame.phase); a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (IMPLEMENTATION[id]) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === id)
    if (steps.length) return steps.map(step => ({ title: TITLE[id], narration: IMPLEMENTATION[id](step), step }))
    return [{ title: TITLE[id], narration: 'No candidate reaches this stage for the current input, so the search goes straight to the next stage.' }]
  }
  const text = EDGE[id] ?? TEXT[id] ?? null
  const narration = text ? text({ run }) : (scene.title ?? id)
  return [{ title: scene.title ?? id, narration }]
}
