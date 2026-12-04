import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-self-complement', label: 'Self-complement', input: '{"nums":[4,4,4,4,4],"k":8}' },
  { sceneId: 'edge-no-partner', label: 'No partners', input: '{"nums":[2,2,9],"k":5}' },
  { sceneId: 'edge-single-number', label: 'One number', input: '{"nums":[5],"k":2}' },
  { sceneId: 'edge-repeated-values', label: 'Repeated pairs', input: '{"nums":[3,1,3,1,3,1],"k":4}' },
  { sceneId: 'edge-leftovers', label: 'Mixed with leftovers', input: '{"nums":[1,1,2,4,5,7],"k":8}' },
  { sceneId: 'edge-long-run', label: 'Long run: 20 numbers', input: '{"nums":[8,28,22,78,70,53,51,24,82,5,20,34,82,74,43,56,81,82,76,91],"k":50}' },
]

// Implementation scenes map to one trace phase each.
export const IMPLEMENTATION_PHASES = {
  'impl-start': 'start',
  'impl-check': 'check',
  'impl-pair': 'pair',
  'impl-store': 'store',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  start: 'Start with an empty set of waiting counts and zero operations.',
  check: 'For each number, compute the partner it needs and check whether that partner is waiting.',
  pair: 'A waiting partner exists, so the two numbers form one operation and one partner is removed from the counts.',
  store: 'No partner is waiting, so the current number is added to the waiting counts for a later partner.',
  done: 'The scan is finished, and the operation count is the answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with a list nums of whole numbers and a target k. The answer is how many operations you can make, where each operation removes two numbers that add up to k. The output is a single integer.',
  'expected-answer': 'The answer counts the pairs that were formed, not the numbers that were used. An input with no valid pair returns 0. Numbers left over do not change the count.',
  'req-pair-sum': 'A pair is two numbers from nums whose values add up to exactly k. Two numbers with any other sum never form an operation. So every counted pair must satisfy a + b = k.',
  'req-use-once': 'Each number can be part of at most one pair, because a used number is removed from the list. Two positions that hold the same value are two separate numbers. So each partner found must be consumed.',
  'req-maximize': 'The goal is the largest number of pairs, not just any valid set of pairs. Pairing a number as soon as a partner is waiting is safe, because all waiting copies of one value are identical. The method therefore never needs to undo a pair.',
  'edge-self-complement': 'When k is even and a value equals k divided by two, the value is its own partner. Such a value needs two separate copies in nums to form a pair. The example has five copies of 4 with k = 8, so two pairs form and one 4 is left over.',
  'edge-no-partner': 'Some values have no complement in the list, so they can never pair. Those values wait and stay unused. In the example [2, 2, 9] with k = 5, the 2s need a 3 and the 9 needs a negative value, so the answer is 0.',
  'edge-single-number': 'A list with one number cannot form any pair, because a pair needs two different positions. The scan stores that single value and finishes with zero operations. The example is [5] with k = 2.',
  'edge-repeated-values': 'Repeated values are counted rather than stored one at a time. When k = 4, every 1 pairs with a 3, so the three 1s and three 3s give three pairs. The waiting count for each value rises and falls as pairs form.',
  'edge-leftovers': 'After the scan, some numbers may still be waiting, and those numbers stay unused. A leftover does not reduce the pairs already formed. In the example [1, 1, 2, 4, 5, 7] with k = 8, only one 1 and the 7 pair, and the rest are left.',
  'edge-long-run': 'A long list is still one pass, because each number is looked at once. The waiting counts can hold several values at the same time. The 20-number example at k = 50 shows many waits and pairs inside that single run.',
  'intuition-partner-lookup': 'For each number a, the only partner that can finish a pair is k minus a. So the question for each number is whether that partner is already waiting. A lookup answers that without comparing against every earlier number.',
  'intuition-waiting-counts': 'Keep a count of numbers that are still waiting, keyed by value. A count of 3 for the value 1 means three 1s are unpaired right now. One entry can represent many equal numbers.',
  'intuition-pair-on-arrival': 'When a new number arrives and its partner is waiting, pair them right away and remove one waiting partner. Otherwise the new number waits for a later partner. Which waiting copy is used does not matter, because the copies are identical.',
  'alt-brute-force': 'Try every pair of positions and keep the pairs that sum to k, then choose a largest set of disjoint pairs. Checking every pair costs O(n squared) time, which is slow for long lists. It is a useful check of the rule, but this visualizer does not use it.',
  'alt-sort-two-pointers': 'Sort the numbers, then put one pointer at the smallest and one at the largest. If the sum is too big, move the right pointer left; if it is too small, move the left pointer right. On a match, count a pair and move both pointers, which runs in O(n log n) time.',
  'alt-hash-set-only': 'Store unmatched numbers in a set and pair a number when k minus it is in the set. This fails with repeated values, because one set entry cannot represent three copies of 3. Counts are needed to keep every copy.',
  'chosen-strategy': 'The waiting-count scan makes one pass, with O(n) expected time and O(n) space. It handles repeated values through counts and needs no sort. The sort-and-pointers method is also valid, but it is not the approach used here.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[phase]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}
