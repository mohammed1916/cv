// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed teaching decks, one per requirement edge case. They are authored for this explanation.
export const edgeExamples = {
  'edge-one-card': { cards: [7], k: 1 },
  'edge-one-end': { cards: [2, 9, 4, 6], k: 1 },
  'edge-take-all': { cards: [2, 6, 3], k: 3 },
  'edge-leave-one': { cards: [5, -2, 8, 1], k: 3 },
  'edge-all-left': { cards: [9, 8, 1, 1], k: 2 },
  'edge-all-right': { cards: [1, 1, 8, 9], k: 2 },
  'edge-negative': { cards: [-4, -1, -7, -2], k: 2 },
  'edge-ties': { cards: [4, 4, 4, 4, 4, 4], k: 4 },
}

// Expected answers for the fixed decks; the scenes quote these numbers.
export const edgeAnswers = {
  'edge-one-card': 7,
  'edge-one-end': 6,
  'edge-take-all': 11,
  'edge-leave-one': 14,
  'edge-all-left': 17,
  'edge-all-right': 17,
  'edge-negative': -5,
  'edge-ties': 16,
}

// An input the parser must reject: k is larger than the number of cards.
export const edgeInvalid = { cards: [1, 2], k: 3 }

export function edgeRun(id) {
  return buildTrace(edgeExamples[id])
}

// Totals after each swap, read from the trace. Used to show the real structure of an edge deck.
export function swapTotals(run) {
  return run.frames.filter(frame => frame.phase === 'swap').map(frame => frame.snapshot.total)
}

const IMPLEMENTATION = {
  'impl-take': { phase: 'take', why: 'Start with a complete candidate: the first k cards, all taken from the left.' },
  'impl-swap': { phase: 'swap', why: 'A swap gives back one left card and takes one right card, so the total changes by their difference.' },
  'impl-record': { phase: 'record', why: 'Each candidate total is compared with the best seen so far, and the larger one is kept.' },
  'impl-result': { phase: 'result', why: 'Every split has now been checked, so the best total is the answer.' },
}

const TEXT = {
  'input-output': 'The input is a JSON object with a row of card values and a number k. The output is one number: the largest total you can collect by taking exactly k cards, each from the left end or the right end. Cards you do not take are simply left behind.',
  goal: 'Each turn you take the card at one end of the row, and you must take exactly k cards in total. The real choice is how many of those cards come from the left and how many from the right. The rest of the story shows why that choice can be checked quickly.',
  'why-window': 'Taking cards from the two ends always leaves one block of cards in the middle. Reason first: the cards taken from the left form a prefix and the cards taken from the right form a suffix, so what remains is contiguous. That block has n minus k cards, so a single window describes every choice.',
  'why-swap': 'Moving one card from the left side to the right side changes the total by only two values. Reason first: a swap gives back one card and takes another, so the change is the new card minus the returned card. This is why each candidate can be reached without adding up all k cards again.',
  'why-best': 'There are k plus one ways to split the k cards between the two ends, and the answer is the best of them. Reason first: the running total is always one candidate, so keeping the larger of the two values loses nothing. After the last swap, the kept value is the best split.',
  'alt-brute-force': 'Try every split: take l cards from the left and k minus l from the right, then add them directly. There are k plus one splits, and each sum takes up to k additions, so the time is O(k squared) with O(1) extra space. It is the easiest to check by hand, but it becomes slow when k is large.',
  'alt-prefix-sums': 'Build prefix sums from the left and from the right, so any run of cards from either end is a single subtraction. Each split then costs one lookup, for O(n) time and O(n) extra space for the two arrays. It is easy to explain, but it uses memory the swap approach does not need.',
  'alt-window': 'Find the window of n minus k adjacent cards with the smallest sum, then subtract it from the row total. A sliding window finds that minimum in O(n) time with O(1) extra space. It gives the same answer, but the idea of the complement takes longer to see than the swap.',
  'chosen-approach': 'The approach in the walkthrough starts with the first k cards and then swaps one card at a time from the left to the right, recording the best total as it goes. It takes O(k) time and O(1) extra space. It is the simplest to verify, because every step is one addition and one subtraction.',
}

const EDGE_TEXT = {
  'edge-one-card': run => `With one card, the left end and the right end are the same card, so the only choice is to take it. The answer is ${run.result}. The loop still runs once, but its swap gives back and takes the same card, so the total does not move.`,
  'edge-one-end': run => `With k equal to one, you take exactly one end card. The answer is the larger end value, here ${run.result}. The solver starts with the left end and then swaps once to test the right end.`,
  'edge-take-all': run => `When k equals the number of cards, every card is taken and nothing is left in the middle. Each swap gives back a card and takes the same card back, so the total never changes. The answer is the sum of the whole row, ${run.result}.`,
  'edge-leave-one': run => `When k is one less than the number of cards, exactly one card is left on the table. The answer is the row total minus that card, so leaving out the smallest card is best. Here that smallest card is ${Math.min(...run.input.cards)}, and the best total is ${run.result}.`,
  'edge-all-left': run => `Here every later swap lowers the total, so the first k cards from the left are already the best split. The answer is ${run.result}, which is the first two cards added together. No swap can beat the starting total.`,
  'edge-all-right': run => `Here the best split takes both cards from the right end. The starting total is only the two left cards, and the swaps raise it step by step to ${run.result}. The record step keeps the largest total, which is the last one.`,
  'edge-negative': run => `Every card here is negative, so a larger total means a total closer to zero. The solver still compares every split and keeps the largest total. The answer is ${run.result}, which comes from taking the first two cards.`,
  'edge-ties': run => `Many cards share the same value, so many different splits give the same total. Ties do not change the answer, and the record step simply keeps one of the equal values. Every split here totals ${run.result}.`,
  'edge-size-limits': () => 'The solver accepts between one and 1000 cards, and k must be from one to the number of cards. A row of two cards with k equal to three has no valid split, so the parser rejects it before any trace is built. The message names the valid range.',
}

// Text and edge scenes give one narrated beat. Implementation scenes give one beat per trace frame of their kind.
export function getLearningSteps({ scene, run }) {
  const impl = IMPLEMENTATION[scene.id]
  if (impl) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === impl.phase)
    return steps.map(step => ({ title: scene.title, narration: `${impl.why} ${step.message}`, step }))
  }
  if (EDGE_TEXT[scene.id]) {
    const edge = scene.id === 'edge-size-limits' ? null : edgeRun(scene.id)
    return [{ title: scene.title, narration: EDGE_TEXT[scene.id](edge) }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
