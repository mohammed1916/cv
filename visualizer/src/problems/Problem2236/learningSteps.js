// Scene-to-frame mapping for the guided story. Pure JS so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  near: { root: 7, left: 3, right: 3 },
  signedCancel: { root: 0, left: 5, right: -5 },
  negative: { root: -8, left: -3, right: -5 },
  zeros: { root: 0, left: 0, right: 0 },
  bounds: { root: 100, left: 100, right: 0 },
  oneMatch: { root: 4, left: 4, right: 1 },
}

// The rule itself: the sum of the two children, and whether it equals the root.
export function checkTree({ root, left, right }) {
  const sum = left + right
  return { sum, result: root === sum }
}

// Which trace phase feeds each implementation scene.
const PHASE_SCENES = { 'read-children': 'setup', 'compare-sum': 'compare' }

const PHASE_LEAD = {
  setup: 'The tree has three nodes: a root and two children. Only these three stored values matter for the answer.',
  compare: 'Now the children are added and the total is set against the root. The comparison is exact, with no tolerance.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with three integers: root, left and right. Each value is between -100 and 100. The output is true when the root equals the sum of its two children, and false otherwise.',
  'expected-answer': 'For the current input, the answer is shown below. It is decided by one addition and one equality check. Nothing else in the tree is needed.',
  'exact-sum-rule': 'The root must equal left plus right exactly. Being close to the sum is not enough, and being equal to one child on its own is not enough either. Both children are always added together.',
  'edge-near-match': 'Here the root is 7 and the children add to 6. The gap is only one, but equality is exact, so the answer is false. A near match is still a mismatch.',
  'edge-signed-cancel': 'A positive and a negative child can cancel: 5 plus minus 5 is 0. A root of 0 then matches the sum, so the answer is true. Signs are added like any other numbers.',
  'edge-negative-children': 'Negative values work the same way. Here the children sum to -8, and the root is -8, so the answer is true. A negative root can equal two negative children.',
  'edge-all-zeros': 'When all three values are 0, the sum is 0 and the root is 0. That is an equal match, so the answer is true.',
  'edge-bounds': 'The values may reach the limits of the range. Here the root is 100 and the children add to 100, so the answer is true. The check does not change at the edges of the range.',
  'edge-one-child-matches': 'The root is 4 and the left child is also 4, but the right child is 1. The sum is 5, not 4, so the answer is false. Matching one child is not enough.',
  'edge-child-order': 'Swapping left and right does not change the sum, because addition does not depend on order. The answer for a swapped tree is the same as for the original tree. Here the signed pair is 5 and -5 again.',
  'edge-domain-limits': 'A value outside the range from -100 to 100 is rejected by the input check before any trace runs. The visualizer shows an error instead of a result. No example is needed for a rejected input.',
  'read-three-values': 'The tree has exactly three values to read: the root, the left child and the right child. Each one is one number, so the whole question is about these three numbers.',
  'sum-children-first': 'Only the children are added first, because the rule is about their sum. The left and right values are combined into one total before anything is compared.',
  'compare-once': 'After the sum is known, a single equality test decides the answer. One comparison is enough, so there is no loop and no second pass.',
  'compare-each-child': 'One idea is to test the root against each child separately. That checks the wrong thing, since the rule is about the sum of both children, so it can give the wrong answer.',
  'walk-the-tree': 'A general tree walk would visit every node and sum each node\'s children. That is correct for larger trees, but this tree has only three nodes, so the walk does more work than needed.',
  'direct-sum': 'Read the two children, add them, and compare with the root. This uses the exact rule with three reads and one comparison, so it is the simplest correct route here.',
  'chosen-strategy': 'Use the direct sum: read the two children, add them, and compare the total with the root. The work is constant because the tree always has three nodes.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    return steps.map(step => ({ title: scene.title, narration: `${PHASE_LEAD[phase]} ${step.why ? `${step.why} ` : ''}${step.message}`.trim(), step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
