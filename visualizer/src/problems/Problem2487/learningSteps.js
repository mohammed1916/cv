// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: [7],
  equal: [3, 3, 3],
  descending: [9, 6, 4, 2],
  increasing: [1, 4, 8],
  repeatedMaximum: [8, 3, 8, 5],
  mixed: [5, 2, 6, 1, 4],
}

// A node survives when no strictly larger value sits anywhere after it.
export function survivors(values) {
  return values.filter((value, i) => !values.slice(i + 1).some(later => later > value))
}

const EDGE_INPUT = {
  'edge-single-node': 'single',
  'edge-equal-values': 'equal',
  'edge-descending': 'descending',
  'edge-increasing': 'increasing',
  'edge-repeated-maximum': 'repeatedMaximum',
  'edge-tail-survives': 'mixed',
  'edge-larger-clears-prefix': 'mixed',
  'edge-equal-no-removal': 'repeatedMaximum',
}

const EDGE_NARRATION = {
  'edge-single-node': 'With one node there is nothing to its right, so no comparison can remove it. The single value is the whole answer.',
  'edge-equal-values': 'Three equal values never remove one another, because removal needs a strictly larger value to the right. Every node survives.',
  'edge-descending': 'Each value is larger than everything after it, so no node has a larger value to its right. Every node survives in the original order.',
  'edge-increasing': 'Each value has a larger value after it, so only the last node has nothing greater to its right. The list keeps only that final node.',
  'edge-repeated-maximum': 'The largest value 8 appears twice, and nothing is larger than it, so both copies survive. The 3 has an 8 to its right, so it is removed.',
  'edge-tail-survives': 'The last node never has a node to its right, so it always survives. Here the tail 4 stays, and the 1 is removed by the 4 after it.',
  'edge-larger-clears-prefix': 'The 6 is larger than the 5 and the 2 before it, so both are removed. A larger value clears every smaller node that sits before it.',
  'edge-equal-no-removal': 'The first 8 has another 8 to its right, but that is equal, not larger, so the first 8 stays. Equal values leave each other alone.',
}

const SCAN_FILTERS = {
  'push-survivor': step => step.phase === 'scan' && step.removed.length === 0,
  'pop-smaller': step => step.phase === 'scan' && step.removed.length > 0,
  'return-survivors': step => step.phase === 'done',
}

const SCAN_REASON = {
  'push-survivor': 'Nothing on top of the stack is strictly smaller than this value, so nothing is popped and the value is pushed.',
  'pop-smaller': 'This value is larger than the smaller survivors on top of the stack, so each of them now has a larger value to its right.',
  'return-survivors': 'The scan has finished, so the stack holds exactly the survivors in their original order.',
}

const SCAN_FALLBACK = {
  'push-survivor': 'Every value in this input removes something on arrival, so this scene has no plain push to show.',
  'pop-smaller': 'No value in this input removes a smaller survivor, so this scene does not run.',
  'return-survivors': 'The result is empty only for an empty list, which the input check rejects.',
}

const NARRATION = {
  'input-output': 'The input is a linked list of 1 to 12 nodes, given as JSON with a values array. Each value is an integer from 1 to 20. The output is the same list with some nodes removed, and the remaining nodes keep their order.',
  'expected-answer': 'For the current input, the survivors are the nodes that have no strictly larger value somewhere after them. Those are the nodes that stay in the answer.',
  'removal-rule': 'A node is removed when some node after it holds a strictly larger value. Only nodes to the right matter, and only a strictly larger value counts.',
  'survivor-stack': 'Keep the nodes that have survived so far on a stack, with the newest node on top. From bottom to top the values never increase, so the bottom holds the largest survivor.',
  'larger-arrives': 'When a new value arrives, any smaller value on top of the stack now has a larger value to its right. Those values can never survive, so they are popped before the new value is pushed.',
  'right-side-question': 'Each node asks a single question: is there anything strictly larger to my right? A node that gets no yes is a survivor, and one forward pass can answer the question for every node.',
  'pairwise': 'Compare each node with every node after it, and drop the node when a larger one is found. This is simple and correct, but for n nodes it makes about n times n divided by two comparisons.',
  'reverse-running-max': 'Walk from the tail toward the head and remember the largest value seen so far. A node survives when its value is at least that running maximum, and the kept nodes are then put back in their original order.',
  'monotonic-stack': 'Use one forward pass with a stack of survivors. Each node is pushed once and popped at most once, so the total work grows in step with the number of nodes.',
  'chosen-strategy': 'Use one forward pass with a stack. Equal values stay on the stack, because popping needs a strictly larger newcomer.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const filter = SCAN_FILTERS[scene.id]
  if (filter) {
    if (!run) return []
    const frames = run.frames.filter(filter)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${SCAN_REASON[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: SCAN_FALLBACK[scene.id] }]
  }
  if (EDGE_INPUT[scene.id]) {
    const values = edgeExamples[EDGE_INPUT[scene.id]]
    const result = buildTrace({ values }).result
    return [{ title: scene.title, narration: `${EDGE_NARRATION[scene.id]} Result for this example: [${result.join(', ')}].` }]
  }
  return [{ title: scene.title, narration: EDGE_NARRATION[scene.id] ?? NARRATION[scene.id] ?? scene.title }]
}
