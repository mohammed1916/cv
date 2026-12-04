// Pure guided-learning content for 1492. No JSX here: the React scenes live in LearningScenes.jsx.
import { buildTrace } from './algorithm.js'

// Fixed inputs for the requirement edge scenes. Each scene states the answer its input gives.
export const edgeExamples = {
  'edge-unit-one': { n: 1, k: 1 },
  'edge-unit-past': { n: 1, k: 2 },
  'edge-first': { n: 7, k: 1 },
  'edge-prime': { n: 13, k: 2 },
  'edge-too-few': { n: 7, k: 3 },
  'edge-square-root': { n: 16, k: 3 },
  'edge-last-factor': { n: 720, k: 30 },
  'edge-max-k': { n: 1000, k: 1000 },
  'edge-large-n-mid': { n: 1000, k: 10 },
}

export const edgeAnswers = {
  'edge-unit-one': 1,
  'edge-unit-past': -1,
  'edge-first': 1,
  'edge-prime': 13,
  'edge-too-few': -1,
  'edge-square-root': 4,
  'edge-last-factor': 720,
  'edge-max-k': -1,
  'edge-large-n-mid': 50,
}

// Scenes that show their own trace, so each one is narrated from its fixed input rather than the user's run.
export function edgeRun(sceneId) {
  const input = edgeExamples[sceneId]
  return input ? buildTrace(input) : null
}

const TEXT = {
  'problem-input': [
    'The input is an object with two integers, n and k.',
    'Both must be between 1 and 1000, and the parser rejects anything else.',
    'The output is the kth smallest positive divisor of n, or -1 when n has fewer than k divisors.',
  ],
  'problem-goal': [
    'A divisor of n is a number that divides n with no remainder.',
    'The list of divisors always starts with 1 and ends with n itself.',
    'We want the entry in position k of that sorted list.',
  ],
  'edge-unit-one': [
    'Take n = 1 and k = 1.',
    'The only candidate is 1, and it divides 1, so it is factor number 1.',
    'The answer is 1, the trivial case where n is its own only factor.',
  ],
  'edge-unit-past': [
    'Take n = 1 and k = 2.',
    'There is only one factor, so a second factor does not exist.',
    'The scan reaches the end without a second match and returns -1.',
  ],
  'edge-first': [
    'Take n = 7 and k = 1.',
    'The first candidate is 1, and 1 divides every number, so the first factor is always 1.',
    'The answer is 1 for any n.',
  ],
  'edge-prime': [
    'Take n = 13 and k = 2.',
    'A prime has exactly two factors, 1 and itself, so the scan finds 1 and then 13.',
    'The second factor is therefore 13, which is the answer.',
  ],
  'edge-too-few': [
    'Take n = 7 and k = 3.',
    'The factors of 7 are 1 and 7, so there is no third one.',
    'The scan finishes with only two matches and returns -1.',
  ],
  'edge-square-root': [
    'Take n = 16 and k = 3.',
    'The factors in order are 1, 2, 4, 8 and 16, so the third one is 4.',
    'The square root of 16 is also 4, and the scan counts that value once, not twice.',
  ],
  'edge-last-factor': [
    'Take n = 720 and k = 30.',
    'The number 720 has 30 factors, so k asks for the largest one.',
    'The scan keeps going until candidate 720 is counted, and then it returns 720.',
  ],
  'edge-max-k': [
    'Take n = 1000 and k = 1000, the largest values the input allows.',
    '1000 has only 16 factors, so a thousandth factor does not exist.',
    'The scan checks every candidate up to 1000 and returns -1.',
  ],
  'edge-large-n-mid': [
    'Take n = 1000 and k = 10.',
    'Its factors in order begin 1, 2, 4, 5, 8, 10, 20, 25, 40 and 50, so the tenth is 50.',
    'The scan stops as soon as the tenth factor appears, even though 1000 is far larger.',
  ],
  'why-ascending': [
    'Testing candidates from 1 upward finds the divisors in increasing order.',
    'So the first divisor found is the smallest, and the count of divisors found is the rank of the latest one.',
    'The moment that count reaches k, the candidate just found is the answer.',
  ],
  'why-divisibility': [
    'A candidate d is a factor exactly when n leaves no remainder after division by d.',
    'In code that is the test n % d equals zero, and every candidate is decided by this one check.',
    'Because of that, the scan never needs a stored list of divisors.',
  ],
  'why-stop-early': [
    'Once the count reaches k, the answer is fixed.',
    'Every later candidate is larger, so none of them can change which factor has rank k.',
    'Stopping at that point is therefore safe and saves the rest of the scan.',
  ],
  'alt-brute-force': [
    'Test every candidate from 1 to n and append each divisor to a list.',
    'Then return the entry at position k, or -1 when the list is shorter than k.',
    'Cost: O(n) time and O(d) space, where d is the number of divisors, which stores more than the answer needs.',
  ],
  'alt-collect-sort': [
    'Gather all divisors in any order, then sort the list and index it at position k.',
    'The sort does work that the ascending scan already gets for free.',
    'Cost: O(n + d log d) time and O(d) space, so it is slower and uses more memory.',
  ],
  'alt-paired-sqrt': [
    'Walk candidates only up to the square root of n.',
    'Each small divisor d pairs with the large divisor n divided by d, and the two sides must be merged in order.',
    'Cost: O(sqrt n) time, which is faster for large n, but the pairing and ordering take more care to get right.',
  ],
  'chosen-scan': [
    'Pick the ascending scan with an early stop.',
    'It costs O(n) time with n at most 1000, uses O(1) extra space, and needs no sort or pairing.',
    'Its order comes for free, which makes it the simplest correct choice here.',
  ],
}

const IMPLEMENTATION = {
  'impl-start': 'start',
  'impl-scan': 'scan',
  'impl-count': 'count',
  'impl-done': 'done',
}

export const textFor = sceneId => TEXT[sceneId] ?? []

// Beats for one scene. Implementation scenes draw one beat per trace frame of their phase.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: step.message, step }))
  }
  if (edgeExamples[scene.id]) {
    const trace = edgeRun(scene.id)
    const lines = textFor(scene.id)
    return [{ title: scene.title, narration: lines.join(' '), step: trace.frames.at(-1), example: edgeExamples[scene.id] }]
  }
  const lines = textFor(scene.id)
  if (!lines.length) return [{ title: scene.title, narration: scene.title + '.' }]
  return [{ title: scene.title, narration: lines.join(' ') }]
}
