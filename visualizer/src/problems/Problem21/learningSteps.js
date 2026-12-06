// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  oneEmpty: { list1: [], list2: [0, 3] },
  bothEmpty: { list1: [], list2: [] },
  singleNodes: { list1: [-4], list2: [-4] },
  ties: { list1: [2, 5, 5], list2: [5, 6] },
  negatives: { list1: [-30, -10], list2: [-20, 0, 9] },
  disjoint: { list1: [2, 5, 8], list2: [11, 14, 17, 20] },
}

// Implementation scenes: each one shows the trace frames for one phase of the merge.
const PHASE_SCENES = {
  'phase-init': ['init'],
  'phase-while-check': ['while_check'],
  'phase-compare': ['compare'],
  'phase-append-l1': ['append_l1'],
  'phase-advance-l1': ['advance_l1'],
  'phase-append-l2': ['append_l2'],
  'phase-advance-l2': ['advance_l2'],
  'phase-advance-tail': ['advance_tail'],
  'phase-while-end': ['while_end'],
  'phase-attach-l1': ['attach_l1'],
  'phase-attach-l2': ['attach_l2'],
  'phase-done': ['done'],
}

// Text beats for every scene that is not driven by a trace frame. Each entry is two to four sentences.
const TEXT = {
  'input-output': 'The input is two sorted linked lists, each given as a sorted array of integers. The output is one sorted list made from the nodes of both inputs. The answer is the head of that merged list.',
  'expected-answer': 'For the current input, every value from both lists appears once in the merged chain, in non-decreasing order. The answer is that chain read from its head. The dummy node is never part of the answer.',
  'sorted-rule': 'Each input list is already sorted in non-decreasing order, and the merge depends on that order. The merged chain must keep every node’s place relative to the other nodes from its own list. The method relinks the existing nodes, so the answer reuses them rather than copying values.',
  'edge-one-list-empty': 'One list has no nodes, so there is nothing to compare against. The answer is the other list, attached whole. The comparison loop never runs for this input.',
  'edge-both-empty': 'Both lists are empty, so the merged list is empty as well. The answer is the null head, which the dummy node’s next pointer provides. The code must reach this case without reading any head value.',
  'edge-single-nodes': 'Each list holds one node, and their values are equal. The tie rule takes the list2 node first, and the list1 node is then attached as the remainder. The answer keeps both nodes, so it has two entries.',
  'edge-ties-across-lists': 'Equal values can come from different lists. On a tie the code takes the list2 node first, and the next comparison takes the list1 copy. Both copies remain in the output, in order.',
  'edge-ties-within-list': 'A list can repeat a value by itself. Repeats inside one list are adjacent, and they keep their order when relinked. The comparison only ever looks at the two current heads.',
  'edge-negative-values': 'Negative values are compared with the same rule as positive ones. Smaller numbers, including the most negative ones, come first in the merged chain. The method needs no special case for signs.',
  'edge-unequal-lengths': 'The lists may have different lengths. When the shorter list runs out, the longer list’s remaining nodes are already sorted and attach as one block. No further comparisons are needed after that block.',
  'edge-disjoint-ranges': 'Every value in one list is below every value in the other. The merge takes all of the lower list first, then attaches the rest of the upper list with no extra checks. The merged order is simply the first list followed by the second.',
  'smaller-head': 'The smallest value not yet placed must be one of the two current heads. Each list is sorted, so nothing later in either list can be smaller than its own head. Taking the smaller head therefore keeps the merged order correct.',
  'tail-pointer': 'A tail pointer marks the end of the merged chain built so far. Attaching a node changes only tail.next, so the chain grows at one place. A dummy node gives the first attach the same rule as every later attach.',
  'stop-early': 'When one list is empty, every remaining value comes from the other list. That remainder is already sorted, so it can be attached in one step. Continuing to compare would only repeat the same order.',
  'collect-and-sort': 'Copy every value into one array, sort the array, and build a new chain from it. This is easy to state and always correct. It costs O((m + n) log(m + n)) time and O(m + n) extra space, and it ignores the order the inputs already have.',
  'recursive-merge': 'Take the smaller head as the first node, then merge the rest of both lists the same way. The recursion repeats the same comparison as the loop. It is short, but each level uses stack space, so the depth can reach m + n.',
  'copy-into-new-nodes': 'Walk both lists with the same comparisons, but create a new node for each value instead of relinking. The result is correct and the inputs stay untouched. It needs O(m + n) extra space for the new nodes.',
  'chosen-strategy': 'The chosen method compares the two heads and relinks the smaller node onto a tail. Each node is touched once, so the time is O(m + n). It reuses the existing nodes, so the extra space is O(1), which fits inputs that are already sorted.',
  'walkthrough': 'This walkthrough follows the complete trace of the current input from start to finish. Each step shows which head was compared, which node was attached, and where the tail now sits. The final answer is the merged chain.',
}

const PHASE_NOTE = {
  init: 'The dummy node and tail pointer are set up before any comparison.',
  while_check: 'The loop body runs only while both lists still have a head.',
  compare: 'The two heads are compared, and the smaller one is chosen.',
  append_l1: 'The list1 node is attached to the tail.',
  advance_l1: 'The list1 head moves to its next node.',
  append_l2: 'The list2 node is attached to the tail.',
  advance_l2: 'The list2 head moves to its next node.',
  advance_tail: 'The tail moves onto the node just attached.',
  while_end: 'The loop stops as soon as one list has no head.',
  attach_l1: 'The remaining list1 nodes are attached as one sorted block.',
  attach_l2: 'The remaining list2 nodes are attached as one sorted block.',
  done: 'The answer is the node after the dummy.',
}

// Returns the narrated beats for one guided scene. Implementation scenes draw one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const phases = PHASE_SCENES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `${PHASE_NOTE[phases[0]]} This step does not run for the current input, so the scene only describes it.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
