// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: { inorder: [6], postorder: [6] },
  leftChain: { inorder: [3, 2, 1], postorder: [3, 2, 1] },
  rightChain: { inorder: [1, 2, 3], postorder: [3, 2, 1] },
  full: { inorder: [1, 2, 3, 4, 5, 6, 7], postorder: [1, 3, 2, 5, 7, 6, 4] },
  negative: { inorder: [-8, -2, 5], postorder: [-8, 5, -2] },
  zigzag: { inorder: [4, 5, 7, 10], postorder: [5, 7, 4, 10] },
}

// Expected trees for the examples above, in level order with null for a missing child. Checked by the node tests.
export const edgeAnswers = {
  single: [6],
  leftChain: [1, 2, null, 3],
  rightChain: [1, null, 2, null, 3],
  full: [4, 2, 6, 1, 3, 5, 7],
  negative: [-2, -8, 5],
  zigzag: [10, 4, null, null, 7, 5],
}

// Which authored example each edge-case scene draws.
export const EDGE_FOR_SCENE = {
  'edge-single-value': 'single',
  'edge-left-chain': 'leftChain',
  'edge-right-chain': 'rightChain',
  'edge-full-tree': 'full',
  'edge-negative-values': 'negative',
  'edge-zigzag': 'zigzag',
}

// Level order of a tree whose nodes hold `value`, with trailing nulls removed.
export function levelOrderOf(root) {
  const out = []
  const queue = [root]
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i]
    if (!node) { out.push(null); continue }
    out.push(node.value)
    queue.push(node.left, node.right)
  }
  while (out.length && out[out.length - 1] === null) out.pop()
  return out
}

// Implementation scenes: each one keeps only the real trace frames that run one line of the code.
export const FRAME_FILTERS = {
  'impl-start': f => f.phase === 'start',
  'impl-empty': f => f.activeLine === 2 || f.activeLine === 3,
  'impl-visit': f => f.activeLine === 4,
  'impl-locate': f => f.activeLine === 5,
  'impl-create': f => f.activeLine === 6,
  'impl-right': f => f.activeLine === 7,
  'impl-left': f => f.activeLine === 8,
  'impl-return': f => f.activeLine === 9 && f.phase === 'return',
  'impl-done': f => f.phase === 'done',
}

export const TEXT = {
  'input-output': 'The input is an object with two arrays, inorder and postorder, that describe the same binary tree. The output is that tree, rebuilt with a root and left and right children. Both arrays must hold the same distinct values.',
  'expected-answer': 'A correct tree gives back both input arrays when it is read in inorder and in postorder. Those two reads are the check for the answer. The picture shows the rebuilt tree and both reads.',
  'rule-distinct-values': 'Every value appears once in each array. That is what makes the root position in inorder unique. With repeated values, one pair of arrays could describe more than one tree.',
  'edge-single-value': 'With one value, both arrays hold only that value. It becomes the root, and both child slices are empty. This is the smallest tree that still has a node.',
  'edge-left-chain': 'Here every node has only a left child. Each root sits at the right end of its inorder slice, so the right slice is always empty. The recursion goes one level deeper for each value.',
  'edge-right-chain': 'Here every node has only a right child. Each root sits at the left end of its inorder slice, so the left slice is always empty. The same rule builds a tree that leans the other way.',
  'edge-full-tree': 'In a full tree, each root sits in the middle of its inorder slice. Both sides get the same number of values at every level. The recursion stays shallow.',
  'edge-negative-values': 'Negative values need no special handling. The split uses positions in the arrays, not the size of the values. Only equality with the root value matters.',
  'edge-zigzag': 'The tree can turn left, then right, then left again. Each call still takes the last postorder value and splits inorder around it. The counts on each side decide where every value goes.',
  'last-root': 'In postorder, the left subtree comes first, then the right subtree, then the root. So the last value of a postorder slice is the root of that slice. Once the root is known, the rest of the problem is smaller.',
  'split-inorder': 'In inorder, the left subtree comes before the root and the right subtree comes after it. Finding the root in the inorder slice splits the other values into a left group and a right group. The size of the left group is what the recursion needs.',
  'slice-split': 'The postorder slice is split with the same count. Its first group belongs to the left subtree, and the group just before the root belongs to the right subtree. Each piece is a smaller problem of the same kind.',
  'alt-slicing': 'The simplest version copies the inorder and postorder slices in every call. It is correct, but each level of recursion copies values again. On a chain, the copies add up to about n squared.',
  'alt-index-map': 'An index map stores the inorder position of every value once. Each root lookup then takes one step, and the calls pass only index ranges. Time and extra space both become linear.',
  'alt-stack': 'A stack can also rebuild the tree by reading postorder from the end. It avoids recursion, but the rules for when to pop are harder to follow. It gives the same tree with linear time.',
  'chosen-strategy': 'This lesson follows the recursive split, because each call shows one clear rule. Each value becomes the root of exactly one call. The walkthrough draws those calls with index ranges into both arrays.',
  'impl-start': 'The function starts with the whole inorder and postorder arrays, so the first slices cover every value.',
  'impl-empty': 'If the inorder slice is empty, there is no subtree here and the function returns None.',
  'impl-visit': 'The last postorder value of the current slice becomes this subtree root.',
  'impl-locate': 'The root is found in the inorder slice, and its position splits the values into left and right.',
  'impl-create': 'A node holding the root value is created so both subtrees can be attached to it.',
  'impl-right': 'The right subtree is built from the values after the root, and then it is attached to the node.',
  'impl-left': 'The left subtree is built from the values before the root, and then it is attached to the node.',
  'impl-return': 'Both children are attached, so the finished node is returned to its caller.',
  'impl-done': 'The top call returns the root, and the whole tree has been built.',
}

// One beat per matching trace frame for the implementation scenes; one text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const text = TEXT[scene.id] ?? scene.title
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    if (!run) return []
    const frames = run.frames.filter(filter)
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
    return [{ title: scene.title, narration: `${text} This step does not run for the current input.` }]
  }
  return [{ title: scene.title, narration: text }]
}
