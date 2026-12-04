// Scene-to-frame mapping for the guided story. Pure JS so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. None are copied from a problem statement.
export const edgeExamples = {
  single: [7],
  pair: [5, 2],
  duplicates: [6, 6, 6, 6],
  ordered: [1, 4, 3, 2],
  reversed: [9, 8, 7, 6, 5],
  extremes: [100, 1, 100, 1],
}

// Which authored example each edge-case scene shows.
export const sceneExamples = {
  'edge-single-value': 'single',
  'edge-two-values': 'pair',
  'edge-duplicates': 'duplicates',
  'edge-ordered-groups': 'ordered',
  'edge-reversed-groups': 'reversed',
  'edge-odd-length': 'reversed',
  'edge-extremes': 'extremes',
}

// Implementation scenes map to trace frame phases. The sort phase has no frame of its own.
const PHASE_OF = {
  'phase-collect': 'collect',
  'phase-sort': 'sort',
  'phase-place': 'place',
  'phase-done': 'done',
}

const TEXT = {
  'input-output': 'The input is a JSON array of 1 to 30 integers, each from 1 to 100. The output is an array of the same length with the values rearranged. Only positions change; the set of values stays the same.',
  'expected-answer': 'For the current input, the expected answer is the array shown below. Check that each even index holds a value from the ascending even group and each odd index holds a value from the descending odd group.',
  'parity-rule': 'Index 0, 2, 4 and so on are even indices; 1, 3, 5 and so on are odd indices. Even-index values must end up ascending, and odd-index values must end up descending. A value never moves to an index of the other parity.',
  'edge-length-limit': 'The parser accepts at most 30 values, so each parity group holds at most 15 values. The visual stays readable at that size, and the same steps apply at every length.',
  'split-by-parity': 'The two index classes never exchange values, so they can be handled as two separate lists. Collect the even-index values into one list and the odd-index values into another.',
  'sort-each-group': 'Each list is sorted on its own. Sorting one list does not depend on the other, so the two sorts are independent of each other.',
  'descending-odd': 'The odd-index list is sorted in the opposite direction, from largest to smallest. Reading it from the front gives the largest odd-index value first.',
  'merge-back': 'Walk the indices from left to right. Each even index takes the next value from the sorted even list, and each odd index takes the next value from the sorted odd list.',
  'bubble-within-parity': 'Adjacent same-parity values could be swapped until each group is ordered. This is correct, but in the worst case it takes about n squared comparisons.',
  'counting-buckets': 'Values are at most 100, so counting how often each value appears could rebuild each group in order. It works, but it needs a bucket scan and is harder to follow than a sort.',
  'sort-two-lists': 'Sort the two parity lists with the built-in sort and place them back by index. Each sort takes n log n steps, and the code stays short.',
  'chosen-strategy': 'Split by parity, sort each list in its chosen direction, then place the values back in index order. The time is O(n log n) and the extra space is O(n).',
  'phase-sort': 'Sort step: the even-index list is sorted ascending and the odd-index list is sorted descending. The collect step shows the two lists this sort produces.',
  'phase-done': 'The placement is finished, so the rearranged array is the result. Every index now holds the next value from its own parity group.',
}

const EDGE = {
  'edge-single-value': 'A one-value array has no odd-index group. The only value is an even-index value, so it stays where it is.',
  'edge-two-values': 'Each parity group holds exactly one value, so sorting changes nothing. The pair keeps its original order.',
  'edge-duplicates': 'Equal values are interchangeable, so sorting a group of equal values leaves it unchanged. The answer matches the input.',
  'edge-ordered-groups': 'The even-index values already ascend and the odd-index values already descend. Sorting finds nothing to move, so the array is unchanged.',
  'edge-reversed-groups': 'Both groups start in the wrong direction and must be reordered. The even group becomes ascending and the odd group becomes descending.',
  'edge-odd-length': 'With five values the even group has three values and the odd group has two. The groups can differ in size, and placement stops taking from a group once it is used up.',
  'edge-extremes': 'The smallest and largest allowed values follow the same rule. Here the even group is all 100s and the odd group is all 1s, so the answer equals the input.',
}

export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF[scene.id]
  if (phase) {
    const steps = (run?.frames ?? []).filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: TEXT[scene.id] }]
  }
  if (EDGE[scene.id]) {
    const nums = edgeExamples[sceneExamples[scene.id]]
    const answer = buildTrace({ nums }).result
    return [{ title: scene.title, narration: `${EDGE[scene.id]} For ${nums.join(', ')} the answer is ${answer.join(', ')}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
