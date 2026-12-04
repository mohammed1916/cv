// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs. None of them is copied from a problem statement.
export const edgeExamples = {
  single: [[4, 9, 1]],
  leftChain: [[6, 2, 1], [2, 5, 1]],
  rightChain: [[3, 7, 0], [7, 1, 0]],
  bothChildren: [[9, 4, 1], [9, 11, 0]],
  rootLate: [[5, 8, 0], [14, 5, 1]],
  mixed: [[10, 6, 1], [10, 3, 0], [6, 15, 0]],
}

// The root is the one parent that no description names as a child.
export function rootOf(rows) {
  const children = new Set(rows.map(([, child]) => child))
  return rows.map(([parent]) => parent).find(parent => !children.has(parent))
}

// Edge-case scenes that show one of the authored examples above.
export const edgeSceneExample = {
  'edge-one-description': 'single',
  'edge-left-chain': 'leftChain',
  'edge-right-chain': 'rightChain',
  'edge-both-children': 'bothChildren',
  'edge-root-not-first': 'rootLate',
  'edge-root-not-smallest': 'mixed',
  'edge-value-bounds': 'mixed',
}

// Implementation scenes map one-to-one onto the trace phases.
const PHASE_OF_SCENE = { 'attach-links': 'attach', 'find-root': 'root', 'return-tree': 'done' }

const REASON = {
  attach: 'Each description hangs one child on its parent, on the side named by the flag. Both nodes are created the first time they are seen, so the link only adds a pointer.',
  root: 'The root is the only value that is never a child. Every other value has been attached below some parent by now.',
  done: 'The answer is the root node, and its left and right links already hold the whole tree. Reading level by level only confirms that every node is reachable from it.',
}

// Narration for scenes that are not drawn from the trace.
export const TEXT = {
  'input-output': 'The input is a list of descriptions, each [parent, child, isLeft], with isLeft equal to 0 or 1. The output is the root node of the binary tree those descriptions build. The visualizer accepts one to nine descriptions with distinct values from 1 to 15.',
  'expected-answer': 'For the current input, the answer is the root node, which is the one value that is never a child. The tree is built from every description, so the answer is a node rather than a yes or no. The rest of the tree hangs below that root.',
  'parent-rule': 'Each description says that a child hangs on a parent, on the left when isLeft is 1 and on the right when it is 0. A parent has at most one left child and one right child. Every child appears in exactly one description.',
  'edge-one-description': 'One description makes the smallest tree: a parent with a single child. The parent is never a child, so it is the root. No other value needs to be checked.',
  'edge-left-chain': 'Every link goes to the left, so each node has a left child and an empty right side. The root is the first parent, and reading down the chain follows left links only. The empty right sides are part of the correct tree.',
  'edge-right-chain': 'Every link goes to the right, so every left position stays null. The chain still has one root, and every child is attached below its parent. The null left positions are expected, not an error.',
  'edge-both-children': 'One parent can own a left child and a right child at the same time. Each side is its own slot, so the two descriptions for the same parent do not overwrite each other.',
  'edge-root-not-first': 'The root need not be the first parent in the list. Here the first row names parent 5, but 5 is a child of 14, so the root is 14.',
  'edge-root-not-smallest': 'The root need not be the smallest value. Here 3 and 6 are both smaller than the root 10, yet 10 is the only value that is never a child.',
  'edge-value-bounds': 'Values are distinct and run from 1 to 15, so the largest value can sit at the bottom as a leaf. A leaf is attached as a child and never appears as a parent. It needs no entry of its own.',
  'edge-empty': 'An empty list of descriptions is rejected by the input check. A tree needs at least one link, because the root is found from the links. Nothing is built for an empty list.',
  'side-slots': 'The flag picks the slot: 1 means left and 0 means right. Attaching a child writes one pointer on the parent, so the two slots fill independently. A slot that was never named stays null.',
  'root-by-absence': 'A value is the root when no description names it as a child. Every other value sits below some parent, so the root is the one value left over. Checking for absence needs only the set of children.',
  'read-back-levels': 'Once the links exist, the tree is already built, and the root is the entry point. Reading level by level from the root only confirms that every node is reachable. The answer is that root node.',
  'scan-for-root': 'Check each parent by scanning the whole list of children for it. If no child matches, that parent is the root. The answer is correct, but every check reads the whole list, so the work grows with the square of the descriptions.',
  'indegree-count': 'Count how many times each value appears as a child, then pick the value whose count is zero. One pass fills the counts and one pass finds the zero. The work is linear, but it keeps a count for every value.',
  'node-map-child-set': 'Create each node once in a map, and record each child in a set as it is attached. The root is the parent whose value is missing from the set. Each description is handled in constant time, so the whole build is linear.',
  'chosen-strategy': 'Use one node map and one child set. The map holds the links, and the set answers the root question with one lookup per parent. Each description is read once, so the root falls out of the same pass.',
}

// One beat per trace frame for the implementation scenes; a single text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${REASON[phase]} ${step.message}`, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
