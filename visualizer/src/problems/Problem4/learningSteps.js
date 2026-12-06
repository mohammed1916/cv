// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js';

// Authored teaching inputs. None of them is copied from a problem statement.
export const edgeExamples = {
  emptyFirst: { nums1: [], nums2: [3, 7, 11, 15] },
  singles: { nums1: [5], nums2: [2] },
  oddTotal: { nums1: [1, 4, 9], nums2: [2, 6] },
  duplicates: { nums1: [2, 2, 7], nums2: [2, 2, 2, 9] },
  negatives: { nums1: [-9, -4], nums2: [-6, -1, 3] },
  disjointLong: { nums1: [10, 11, 12, 13, 14], nums2: [1, 2] },
}

// Each edge-case scene names the authored example it teaches.
export const EDGE_EXAMPLE = {
  'edge-one-empty': 'emptyFirst',
  'edge-single-values': 'singles',
  'edge-odd-total': 'oddTotal',
  'edge-even-total': 'singles',
  'edge-duplicates': 'duplicates',
  'edge-negative-values': 'negatives',
  'edge-disjoint-ranges': 'disjointLong',
  'edge-longer-first': 'disjointLong',
}

// Trace phases that each implementation scene shows, one scene per phase.
const PHASES_OF_SCENE = {
  'impl-init': ['init'],
  'impl-partition': ['partition'],
  'impl-evaluate': ['evaluate'],
  'impl-move-left': ['move_left'],
  'impl-move-right': ['move_right'],
  'impl-found': ['found'],
  'impl-done': ['done'],
}

const medianOf = key => buildTrace(edgeExamples[key]).result

const TEXT = {
  'median-rule': 'The median is the middle value of all values from both lists, taken as one sorted run. With an even count there are two middle values, and the median is their average. The answer must match that combined order even though the lists are never merged in full.',
  'sorted-halves': 'Each input list is already sorted, so its smallest value sits at the front. The combined order is a merge of two sorted runs, and the search can use that order without rearranging anything. This is the structure the binary search relies on.',
  'cut-not-value': 'Instead of searching for a value, the search places a cut in each list. A cut after k values in A and c values in B puts k + c values on the left side. Fixing the total left size means the cut in B follows once the cut in A is chosen.',
  'valid-cut-test': 'A cut is valid when every left value is at most every right value. That means leftA ≤ rightB and leftB ≤ rightA, where a missing side counts as minus or plus infinity. A valid cut exposes the two middle values of the combined order.',
  'merge-then-read': 'Merge the two lists into one sorted list, then read the middle value or the average of the two middle values. The method is simple and always correct. It takes O(m + n) time and O(m + n) space for the merged list.',
  'two-pointer-walk': 'Walk one pointer through each list, always taking the smaller current value, until the combined count reaches the middle. No extra list is built, so the space is O(1). The time is still O(m + n) because each step moves a pointer forward once.',
  'scan-every-cut': 'Try every cut of the shorter list in order and apply the validity test at each one. Each test reads four boundary values, so it takes constant time. The scan is correct, but its time grows with the shorter list rather than with its logarithm.',
  'chosen-strategy': 'Choose binary search over the cuts of the shorter list. Each test halves the window, so the time is O(log min(m, n)) and the space is O(1). The other approaches are correct but cost more work.',
  'input-output': 'The input is two lines, each a sorted list of whole numbers. One line may be empty, but both lines together must hold at least one value. The output is one number: the median of all values from both lists.',
  'edge-one-empty': `One list may be empty, and then the other list alone decides the answer. Here nums1 is empty and nums2 holds 3, 7, 11, and 15, so the two middle values are 7 and 11. The median is ${medianOf('emptyFirst')}.`,
  'edge-single-values': `Each list may hold just one value, and the two values still form a pair to average. Here nums1 holds 5 and nums2 holds 2, so the combined order is 2 then 5. The median is ${medianOf('singles')}.`,
  'edge-odd-total': `When the combined count is odd, the median is one value, not an average. Here the combined order is 1, 2, 4, 6, 9, and the middle value is 4. The median is ${medianOf('oddTotal')}.`,
  'edge-even-total': `When the combined count is even, the median is the average of the two middle values. Here the two values 2 and 5 are the middle pair, so their average is the answer. The median is ${medianOf('singles')}.`,
  'edge-duplicates': `Equal values can sit on both sides of a cut, and the rule still holds because the test uses ≤ rather than <. The combined order has five copies of 2 and the median position falls on one of them. The median is ${medianOf('duplicates')}.`,
  'edge-negative-values': `Negative values sort below zero like any other value, so the same cut test works. The combined order is -9, -6, -4, -1, 3, and the middle value is -4. The median is ${medianOf('negatives')}.`,
  'edge-disjoint-ranges': `Here every value in one list lies below every value in the other, so the cut must fall at the boundary between the two ranges. The combined order is 1, 2, 10, 11, 12, 13, 14, and the middle value is 11. The median is ${medianOf('disjointLong')}.`,
  'edge-longer-first': `When nums1 is the longer list, the search swaps the two lists so it runs on the shorter one. The median does not depend on which list is named first. Here the answer is ${medianOf('disjointLong')}, the same as when the lists are given in the other order.`,
}

function resultSentence(run) {
  return run ? ` For the current input, the median is ${run.result}.` : '';
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES_OF_SCENE[scene.id];
  if (phases) {
    if (!run) return [];
    const frames = run.frames.filter(frame => phases.includes(frame.phase));
    return frames.map(step => ({
      title: scene.title,
      narration: `${step.why ?? ''} ${step.message ?? ''}`.trim(),
      step,
    }));
  }
  if (scene.id === 'input-output') return [{ title: scene.title, narration: TEXT[scene.id] }];
  if (scene.id === 'expected-answer') {
    return [{ title: scene.title, narration: `The answer is one number, which can be a half-integer when the combined count is even.${resultSentence(run)}` }];
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
