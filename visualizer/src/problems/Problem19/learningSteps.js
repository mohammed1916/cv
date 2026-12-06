// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  head: '[6,10,14]; 3',
  only: '[42]; 1',
  tail: '[2,4,6,8,10]; 1',
  twoNodes: '[8,2]; 2',
  duplicates: '[4,4,4,9]; 2',
  negative: '[-3,0,-7,12]; 3',
}

// Full trace for one input string in the format "[values]; n".
export function runFor(text) {
  return buildTrace(parseInput(text))
}

const TEXT = {
  'input-output': 'The input is a singly linked list written as JSON values, then a semicolon and n. The output is the same list with the node that is n places from the end removed. The list has 1 to 30 nodes, and n is a whole number from 1 up to the list length.',
  'expected-answer': 'For the current input, the answer is the list after the target node is unlinked. The final frame of the walkthrough shows that list. When the target is the head, the answer starts at the second node.',
  'rule-nth-from-end': 'Counting from the end means the last node is 1 place from the end, not 0. Removing the node n places from the end leaves one fewer node and keeps every other node in its original order. Only the link into the target changes, and the values stay as they are.',
  'edge-head-removal': 'When the target is the first node, there is no node in front of it to relink. A dummy node placed before the head gives every target a predecessor, so the same unlink step works. The example below removes the first value and keeps the rest in order.',
  'edge-only-node': 'A list with one node and n = 1 removes that only node, so the answer is an empty list. The dummy node is left pointing to nothing, and the function returns that empty result. The example below shows the unlink with nothing left behind.',
  'edge-tail-removal': 'When n = 1 the target is the last node. The gap of two pointers places slow on the node before the tail, and fast reaches the end just as slow stops there. The example below removes the final value.',
  'edge-two-nodes': 'With two nodes and n = 2 the target is the head again, even though the list is short. The dummy node still provides the predecessor, so no special case is needed. The example below removes the first of two values.',
  'edge-duplicate-values': 'Equal values can appear more than once, and the method never searches by value. It removes the node at a counted position, so only that copy goes. The example below keeps the other copies of the repeated value.',
  'edge-negative-values': 'Node values can be negative or zero, and they never affect the position arithmetic. The count depends only on how many nodes lie between the two pointers. The example below removes a zero from a list that also has negative values.',
  'edge-interior-node': 'An interior target has nodes on both sides, so slow must stop one node before it and the unlink joins the two sides. The walkthrough of the current input shows that relinking. Every node that is not the target keeps its original order.',
  'edge-invalid-n': 'If n is larger than the list length, no node sits that far from the end, so the input is rejected before any step runs. The visualizer checks that 1 <= n <= length. A valid n is needed so that the two pointers keep a gap that fits the list.',
  'intuition-dummy': 'Removing a node needs its predecessor, and the head has none. A dummy node in front of the head gives every node a predecessor, so the head is handled like any other node. The function finally returns dummy.next, which is the new head.',
  'intuition-gap': 'The position from the end is hard to know in one pass, because the length is unknown until the end is reached. Keeping two pointers a fixed distance apart measures that position as they move. When the lead pointer reaches the end, the trailing pointer is already in place.',
  'intuition-predecessor': 'The trailing pointer must stop on the node before the target so that its next link can skip the target. With a gap of n+1, the trailing pointer ends exactly one node before the target. That is why the gap is n+1 and not n.',
  'alt-count-then-walk': 'A simpler first idea is to count the nodes, then walk to the node that is L - n steps from the front. It is correct and easy to check by hand. It needs two passes over the list.',
  'alt-stack': 'Another idea pushes every node onto a stack, then pops n nodes so the top of the stack is the predecessor of the target. It also works in one pass, but it uses extra memory that grows with the list length.',
  'alt-one-pass-gap': 'The two-pointer gap method reaches the same predecessor in one pass with constant extra space. It is the approach this visualizer follows, and the scenes that follow show each of its operations.',
  'chosen-strategy': 'The chosen approach is one pass with a dummy node and two pointers kept n+1 apart. It uses O(L) time and O(1) extra space. Each implementation scene shows one operation from the code.',
}

// Trace-phase scenes replay the matching frames of the full trace.
export function getLearningSteps({ scene, run }) {
  if (scene.tracePhase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.tracePhase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: 'This phase does not run for the current input, so the step is skipped.' }]
  }
  const narration = TEXT[scene.id]
  return [{ title: scene.title, narration: narration ?? scene.title }]
}
