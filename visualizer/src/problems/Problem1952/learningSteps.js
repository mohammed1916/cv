// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. None of them is an example from the problem statement.
export const edgeExamples = {
  one: 1,
  prime: 7,
  nearSquare: 8,
  primeSquare: 9,
  compositeSquare: 36,
  largestPrimeSquare: 49,
}

// The largest value the visualization accepts (a limit of the visualizer, not of the problem).
export const UPPER_BOUND = 100

const yes = result => (result ? 'true' : 'false')

// Divisors and answer for n, taken from the same trace the visual uses.
export function answerFor(n) {
  const trace = buildTrace({ n })
  const last = trace.frames[trace.frames.length - 1]
  return { divisors: last.found, result: trace.result }
}

// Edge-case scenes: each one has a fixed example and narration built from that example's trace.
const EDGE = [
  { id: 'edge-one', n: edgeExamples.one, say: (n, a) => [
    `Take n = ${n}. Its only positive divisor is ${a.divisors.join(', ')}.`,
    `One divisor is not three, so the answer is ${yes(a.result)}.`,
  ] },
  { id: 'edge-prime', n: edgeExamples.prime, say: (n, a) => [
    `Take n = ${n}, a prime. Its divisors are ${a.divisors.join(' and ')}, which is ${a.divisors.length} in total.`,
    `A prime always has exactly two divisors, so the answer is ${yes(a.result)}.`,
  ] },
  { id: 'edge-prime-square', n: edgeExamples.primeSquare, say: (n, a) => [
    `Take n = ${n}, which is 3 squared.`,
    `Its divisors are ${a.divisors.join(', ')}: the 1, the prime 3 and the square 9.`,
    `Exactly three divisors, so the answer is ${yes(a.result)}.`,
  ] },
  { id: 'edge-near-square', n: edgeExamples.nearSquare, say: (n, a) => [
    `Take n = ${n}. It lies between the squares 4 and 9, so it is not a square.`,
    `Its divisors are ${a.divisors.join(', ')}, which is ${a.divisors.length} in total.`,
    `The answer is ${yes(a.result)}.`,
  ] },
  { id: 'edge-composite-square', n: edgeExamples.compositeSquare, say: (n, a) => [
    `Take n = ${n}, which is 6 squared, and 6 is not prime.`,
    `Its ${a.divisors.length} divisors are ${a.divisors.join(', ')}, so the extra divisors break the count of three.`,
    `The answer is ${yes(a.result)}.`,
  ] },
  { id: 'edge-largest-prime-square', n: edgeExamples.largestPrimeSquare, say: (n, a) => [
    `Take n = ${n}, which is 7 squared, the largest prime square up to 100.`,
    `Its divisors are ${a.divisors.join(', ')}, exactly three.`,
    `The answer is ${yes(a.result)}.`,
  ] },
  { id: 'edge-upper-bound', n: UPPER_BOUND, say: (n, a) => [
    `The largest value the visualizer accepts is ${n}, which is 10 squared.`,
    `Its root 10 is not prime, so ${n} has ${a.divisors.length} divisors rather than three.`,
    `The answer is ${yes(a.result)}.`,
  ] },
]

const TEXT = {
  'input-output': 'The input is one integer n. The output is true when n has exactly three positive divisors, and false otherwise. The visualizer accepts n from 1 to 100.',
  'expected-answer': 'A number has exactly three positive divisors only when it is the square of a prime. Every other input gives false.',
  'edge-out-of-range': 'Values outside 1 to 100 are rejected before any scan starts, so the visualizer never shows an answer for them. The parser message names the allowed range.',
  'divisor-pairs': 'Divisors come in pairs: if d divides n, then n divided by d also divides n. Listing the pairs shows how divisors mirror around the square root.',
  'square-root-bound': 'Because of that pairing, one of every pair is at most the square root of n. Checking candidates up to the square root finds every divisor pair.',
  'prime-square-shape': 'Three divisors can only be 1, p and p squared for some prime p. Any other shape gives a different count, so n must be the square of a prime.',
  'full-scan': 'Testing every candidate from 1 to n is simple and correct. It takes about n steps, which is fine for a small visualization.',
  'square-root-scan': 'Stopping at the square root counts the same divisors in about the square root of n steps. This is the version the visual plays.',
  'prime-square-check': 'Another route is to check that n is a perfect square, then check that its root is prime. It gives the same answer with the same rule.',
  'chosen-approach': 'The visual uses the square-root scan. It counts divisors up to the square root, then compares the total with three.',
}

// Implementation beats: one per frame of the matching trace phase.
function narrateScan(step) {
  const hit = step.found.includes(step.d)
  return [
    `Candidate d = ${step.d} is tested against n = ${step.n}.`,
    hit ? `${step.d} divides ${step.n} with no remainder, so it joins the divisor list.` : `${step.n} leaves a remainder when divided by ${step.d}, so ${step.d} is not a divisor.`,
    `Divisors found so far: ${step.found.join(', ')}.`,
  ].join(' ')
}

function narrateDone(step) {
  const count = step.found.length
  return [
    `The scan for n = ${step.n} has finished.`,
    `The divisors are ${step.found.join(', ')}, which is ${count} in total.`,
    step.result ? 'Exactly three divisors means the answer is true.' : 'Any count other than three means the answer is false.',
  ].join(' ')
}

export function getLearningSteps({ scene, run }) {
  if (scene.id === 'scan' || scene.id === 'done') {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: scene.id === 'scan' ? narrateScan(step) : narrateDone(step), step }))
  }
  const edge = EDGE.find(item => item.id === scene.id)
  if (edge) return [{ title: scene.title, narration: edge.say(edge.n, answerFor(edge.n)).join(' ') }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
