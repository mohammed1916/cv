// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: [4],
  descending: [7, 5, 2],
  ascending: [1, 4, 7],
  repeated: [2, 3, 3, 1],
  allEqual: [6, 6, 6],
  longTail: [1, 9, 7, 4, 2],
}

// Expected arrays after the call, checked against an arrangement-listing oracle in the node tests.
export const edgeAnswers = {
  single: [4],
  descending: [2, 5, 7],
  ascending: [1, 7, 4],
  repeated: [3, 1, 2, 3],
  allEqual: [6, 6, 6],
  longTail: [2, 1, 4, 7, 9],
}

// Which authored example each edge-case scene draws.
export const EDGE_FOR_SCENE = {
  'rule-next-in-order': 'ascending',
  'edge-single-value': 'single',
  'edge-fully-descending': 'descending',
  'edge-ascending': 'ascending',
  'edge-repeated-values': 'repeated',
  'edge-all-equal': 'allEqual',
  'edge-long-suffix': 'longTail',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const TRACE_SCENE_PHASES = {
  'scan-pivot': ['find-pivot'],
  'pivot-found': ['found-pivot'],
  'find-successor': ['found-swap'],
  'swap-values': ['swapped'],
  'reverse-suffix': ['reverse'],
  'return-array': ['done'],
}

const TEXT = {
  'input-output': 'The input is an array of whole numbers. The function changes that same array into the arrangement that comes next in dictionary order. Nothing new is returned besides the changed array.',
  'expected-answer': 'For the current input, the array after the call is shown below. It is the smallest arrangement that is still larger than the input. When no larger arrangement exists, it is the smallest arrangement of all.',
  'rule-next-in-order': 'List every arrangement of the values in dictionary order. The answer is the one right after the input in that list. If the input is last in the list, the answer wraps to the first.',
  'edge-single-value': 'One value has only one arrangement. The scan finds no pivot, and reversing one value changes nothing. The array stays the same.',
  'edge-fully-descending': 'A fully descending array is the largest arrangement. No pivot exists, so the whole array is reversed. The result is the smallest arrangement, in ascending order.',
  'edge-ascending': 'An ascending array is the smallest arrangement. The pivot is the second-to-last position, and swapping the last two values gives the next one. Only the end of the array changes.',
  'edge-repeated-values': 'Equal neighbours are not a rise, so the pivot scan steps past them. The successor must be strictly larger than the pivot. This stops two equal values from being swapped for no change.',
  'edge-all-equal': 'When every value is equal, there is only one arrangement. No pivot is found, and reversing equal values changes nothing. The array stays the same.',
  'edge-long-suffix': 'Here the pivot is the first position and the rest of the array descends. The smallest larger value sits at the far end of the tail. After the swap, the whole tail is reversed into ascending order.',
  'descending-tail': 'Read the array from the right. While the values keep rising toward the left, that tail is already in its largest order and cannot grow by itself. The first value that breaks this pattern is the pivot.',
  'smallest-larger': 'The pivot must grow, but by as little as possible. The tail holds the values that can replace it, and the smallest one that is still larger is the right choice. Scanning the descending tail from the right finds it first.',
  'reset-tail': 'After the swap, the tail is still in descending order. Reversing it puts it into ascending order, its smallest arrangement. That makes the whole array the very next one.',
  'list-all-arrangements': 'One approach lists every arrangement, sorts the list, and picks the entry after the input. It is easy to trust. The list grows with the factorial of the length, so it is far too slow for long arrays.',
  'sort-the-tail': 'Another approach finds the pivot and swap the same way, then sorts the tail. It gives the right answer. Sorting costs more than needed, because the tail is already in reverse order.',
  'pivot-swap-reverse': 'The chosen approach finds the pivot, swaps it with the smallest larger value, and reverses the tail. Each part is one pass over at most the whole array. It also works in place, with no extra list.',
  'chosen-strategy': 'Scan right to left for the pivot, then right to left for its successor. Swap them and reverse the tail. The time is linear and the extra memory is a few indices.',
}

// One beat per trace frame for the implementation scenes; an authored beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = TRACE_SCENE_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: 'The current input has no pivot, so this operation does not run. The whole array is reversed instead.' }]
  }
  const example = EDGE_FOR_SCENE[scene.id]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title, ...(example ? { example } : {}) }]
}
