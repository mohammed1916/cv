import { phases } from './algorithm.js'

// Fixed edge-case inputs. Each requirement scene states the answer its input gives; the test checks it.
export const EDGE_CASES = {
  'single-value': { input: [9], answer: 0 },
  'minimal-pair': { input: [5, 5], answer: 1 },
  'two-distinct': { input: [5, 6], answer: 0 },
  'all-equal': { input: [7, 7, 7, 7, 7], answer: 10 },
  'all-distinct': { input: [1, 2, 3, 4], answer: 0 },
  'value-extremes': { input: [100, 1, 100, 1, 100], answer: 4 },
  'far-apart-repeat': { input: [2, 9, 8, 2], answer: 1 },
  'mixed-groups': { input: [5, 3, 5, 8, 3, 5], answer: 4 },
  'longest-input': { input: Array.from({ length: 60 }, (_, i) => (i % 2) + 1), answer: 870 },
}

// Implementation scenes map to the trace phases they draw from.
export const PHASE_SCENES = {
  'impl-setup': 'setup',
  'impl-read': 'read',
  'impl-pair': 'pair',
  'impl-store': 'store',
  'impl-done': 'done',
}

// Narration for every text scene: two to four full sentences, written for this page.
export const SCENE_TEXT = {
  'input-output': [
    'The input is an array of integers, and the answer is one count.',
    'Only index pairs with the first index smaller than the second are counted, so each pair is counted once.',
    'The output is that count as a single number.',
  ],
  'expected-count': [
    'Two positions that hold equal values form one pair.',
    'The answer adds up every such pair in the array.',
    'Equal values far apart still count, because only equality matters.',
  ],
  'single-value': [
    'A single value has no partner, so no pair can form.',
    'The count stays at zero from start to finish.',
    'The answer is 0.',
  ],
  'minimal-pair': [
    'Two equal values at indices 0 and 1 form exactly one pair.',
    'This is the smallest input that produces any pair.',
    'The answer is 1.',
  ],
  'two-distinct': [
    'Two different values never pair, even though there are two elements.',
    'The equality check decides the result, not how many elements there are.',
    'The answer is 0.',
  ],
  'all-equal': [
    'Five equal values give every pair of indices.',
    'Each new copy pairs with all earlier copies, so the total is 0 + 1 + 2 + 3 + 4.',
    'The answer is 10.',
  ],
  'all-distinct': [
    'No value repeats, so every count read is zero.',
    'The loop still visits every index, but no pair is ever added.',
    'The answer is 0.',
  ],
  'value-extremes': [
    'The smallest and largest allowed values are both ordinary keys.',
    'Value 100 at indices 0, 2 and 4 gives 3 pairs, and value 1 at indices 1 and 3 gives 1 pair.',
    'The answer is 4.',
  ],
  'far-apart-repeat': [
    'A repeat need not sit next to its partner.',
    'The second 2 still pairs with the first 2 three positions earlier, because the count remembers it.',
    'The answer is 1.',
  ],
  'mixed-groups': [
    'Several values repeat at once, and each keeps its own count.',
    'Value 5 gives 3 pairs, value 3 gives 1 pair, and the lone 8 gives none.',
    'The answer is 4.',
  ],
  'longest-input': [
    'The input allows up to 60 values, so this is the largest size.',
    'Here the values alternate between 1 and 2, so each value appears 30 times.',
    'Each value contributes 435 pairs.',
    'The answer is 870.',
  ],
  'count-before-store': [
    'The method needs one fact before deciding anything: how many earlier copies of this value exist.',
    'Reading that count before storing the current value stops an index from pairing with itself.',
    'Each earlier copy then contributes exactly one pair.',
  ],
  'running-count': [
    'Every pair with first index i and second index j, where i is smaller, is counted once, when j is read.',
    'Looking back at every earlier index would be slow, so the method keeps one count per value instead.',
    'One pass over the array is then enough.',
  ],
  'sum-of-counts': [
    'The total is a sum of the counts read at each index.',
    'Adding a count of k is the same as adding k pairs at once.',
    'The sum therefore equals the number of matching index pairs.',
  ],
  'brute-force-pairs': [
    'Compare every pair of indices directly, which takes O(n squared) time and O(1) extra space.',
    'It is simple and hard to get wrong, but it inspects every pair even when the values differ.',
    'For the largest inputs that is far slower than a single pass.',
  ],
  'sort-and-count-runs': [
    'Sort a copy of the array so that equal values sit in one run.',
    'A run of k equal values contributes k times (k minus 1) over 2 pairs, so the scan is linear after sorting.',
    'The method takes O(n log n) time and O(n) extra space for the copy.',
  ],
  'counting-array': [
    'Each value is between 1 and 100, so an array of 101 counters can replace the map.',
    'It takes O(n) time and a fixed O(100) space that does not grow with n.',
    'It is simple and fast, but it depends on the value bound being small.',
  ],
  'chosen-count-map': [
    'The count map is the choice: one pass, O(n) expected time and O(n) space.',
    'It needs no sorting and does not depend on the value range, unlike the counting array.',
    'Brute force stays useful only as a check on small inputs.',
  ],
}

// Requirement and implementation scenes read the same trace, so their beats stay consistent with each other.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (PHASE_SCENES[id]) {
    const phase = PHASE_SCENES[id]
    const description = phases.find(p => p.id === phase)?.description ?? ''
    return (run?.frames ?? [])
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${description} ${step.message}`, step }))
  }
  const sentences = SCENE_TEXT[id]
  if (sentences) return [{ title: scene.title, narration: sentences.join(' ') }]
  return []
}
