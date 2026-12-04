// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. Each is a JSON string of adjacent pairs, written for this
// visualizer rather than copied from any problem statement. At most six are kept.
export const edgeExamples = {
  single: '[[5,-2]]',
  reversed: '[[4,9],[4,1]]',
  negZero: '[[0,-7],[-7,3]]',
  outOfOrder: '[[0,28],[43,0],[43,-22],[3,-22]]',
  extreme: '[[-100,100],[100,0]]',
  twoEnds: '[[1,2],[2,3],[3,4]]',
}

// Implementation scenes take their ids from the trace phases in algorithm.js.
const PHASE_TEXT = {
  graph: 'Every value is a point, and each pair adds an edge between two values. Recording both directions means each value knows all of its neighbours.',
  start: 'A value with only one neighbour sits at an end of the array, because an interior value appears in two pairs. The walk begins at the first such end.',
  walk: 'From the current value, step to the neighbour that is not the value just left. Remembering the previous value stops the walk from turning back.',
  done: 'The walk has visited every value exactly once, so the visited list is the restored array. Reading it in reverse is also a valid answer.',
}

const TEXT = {
  'input-output': 'The input is a list of adjacent pairs, given as JSON, describing one chain of distinct values. The output is that array in one order; either direction is accepted.',
  'expected-answer': 'The answer is the chain the pairs describe, read from one end to the other. Only the adjacency matters, not the order in which the pairs were written.',
  'idea-path': 'Each adjacent pair is one link between two neighbouring values in the original array. Taken together the links form a single path. Nothing else in the input can connect the values.',
  'idea-ends': 'An interior value takes part in two pairs, one to its left and one to its right. An end of the array takes part in only one pair. So the values with a single neighbour are the two ends.',
  'idea-walk': 'Start at one end and leave by the neighbour you did not just come from. Each step adds the next array value in order. The walk stops after n values, so the whole array is restored.',
  'alt-permutations': 'One option tries every order of the values and keeps the one whose neighbours match every pair. It is correct, but the number of orders grows factorially. It is far too slow for all but tiny inputs.',
  'alt-grow-ends': 'Another option keeps a growing chain and scans the pairs, attaching any pair that touches one of its two ends. A scan can take linear time and up to n scans may be needed. The total work is about O(n squared).',
  'alt-neighbour-walk': 'The neighbour walk builds a map of neighbours once, then follows the path from one end. Each pair is read once and each value is visited once. The total work is O(n) time and O(n) space.',
  'chosen-walk': 'The neighbour walk is chosen because it reads each pair once and visits each value once. It needs only the neighbour map and the previous value during the walk.',
}

// Requirement scenes: one per edge case. Each has an authored example (or none) and its own explanation.
const EDGE = {
  'edge-single-pair': { example: 'single', text: 'A single pair is a chain of two values. Both values have one neighbour, so either one can start the walk. Either order of the two values is a correct restoration.' },
  'edge-reversed-pair': { example: 'reversed', text: 'A pair may be written against the direction of the path. The neighbour map ignores the written order, so the pair still links the same two values.' },
  'edge-negative-zero': { example: 'negZero', text: 'Zero and negative values are ordinary values with neighbours like any other. They are compared only for equality, so the walk treats them the same as positive values.' },
  'edge-out-of-order': { example: 'outOfOrder', text: 'The pairs may be listed starting from the far end of the array. The walk still finds the single-neighbour value and follows the chain. The answer may come out reversed, which is allowed.' },
  'edge-extreme-values': { example: 'extreme', text: 'The values can reach 100 in absolute value. The neighbour map stores them as ordinary keys, so the extreme values need no special case.' },
  'edge-two-ends': { example: 'twoEnds', text: 'Exactly two values have one neighbour each, and they are the two ends. The walk starts from the first one it finds, so either end can begin.' },
  'edge-interior-neighbours': { example: 'twoEnds', text: 'An interior value has exactly two neighbours, one on each side. The walk must leave by the other neighbour, so it never returns to the value it just left. In the chain 1, 2, 3, 4 the values 2 and 3 each have two neighbours.' },
  'edge-visual-cap': { example: null, text: 'The visualizer accepts at most 12 pairs, so the trace stays readable. A longer list is rejected by the input check before any step runs. This limit belongs to the visualization, not to the problem itself.' },
}

export function edgeRun(key) {
  return buildTrace(parseInput(edgeExamples[key]))
}

// One beat per trace frame for the implementation scenes, a single beat for every other scene.
export function getLearningSteps({ scene, run }) {
  if (PHASE_TEXT[scene.id]) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${step.message}`, step }))
  }
  if (EDGE[scene.id]) {
    const { example, text } = EDGE[scene.id]
    if (!example) return [{ title: scene.title, narration: text }]
    const result = edgeRun(example).result
    return [{ title: scene.title, narration: `${text} For this example the restored array is [${result.join(', ')}].` }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For the current input the restored array is [${run.result.join(', ')}].` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
