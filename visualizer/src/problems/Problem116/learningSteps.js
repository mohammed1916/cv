// Scene-to-beat mapping for the guided story of Problem 116. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching trees in level order. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  empty: [],
  single: [42],
  three: [8, 3, 11],
  seven: [20, 9, 31, 4, 14, 26, 38],
  repeated: [5, 5, 5, 5, 5, 5, 5],
  negative: [-6, -20, 9, -33, -1, 2, 50],
  fifteen: [40, 22, 61, 10, 30, 50, 75, 4, 15, 26, 34, 45, 55, 70, 90],
}

// Expected next pointers for each example, as the index each node points to (-1 means null).
export const edgeAnswers = {
  empty: [],
  single: [-1],
  three: [-1, 2, -1],
  seven: [-1, 2, -1, 4, 5, 6, -1],
  repeated: [-1, 2, -1, 4, 5, 6, -1],
  negative: [-1, 2, -1, 4, 5, 6, -1],
  fifteen: [-1, 2, -1, 4, 5, 6, -1, 8, 9, 10, 11, 12, 13, 14, -1],
}

// Which example each edge-case scene draws.
export const EXAMPLE_FOR_SCENE = {
  'rule-same-level': 'seven',
  'edge-empty': 'empty',
  'edge-single': 'single',
  'edge-three': 'three',
  'edge-rightmost-null': 'seven',
  'edge-cross-parent': 'seven',
  'edge-repeated': 'repeated',
  'edge-negative': 'negative',
  'edge-four-levels': 'fifteen',
}

// Implementation scenes: each one keeps the real trace frames of one phase that run one code line.
export const TRACE_SCENES = {
  start: { phase: 'start', line: 2, text: 'No next pointers exist yet. The walk begins at the root, which is the only node on the top level.' },
  'level-check': { phase: 'level', line: 3, text: 'The outer loop asks whether the leftmost node has a left child. The child index must be inside the stored nodes for another level to exist.' },
  'level-start': { phase: 'level', line: 4, text: 'The inner walk starts at the leftmost node of the level and follows next pointers across that level.' },
  'link-siblings': { phase: 'link', line: 6, text: 'The two children of one parent are siblings, so the left child points directly to the right child.' },
  'link-across': { phase: 'link', line: 7, text: 'The right child points to the left child of the next parent. When the parent has no next node, the right child keeps a null pointer.' },
  advance: { phase: 'advance', line: 8, text: 'The inner loop moves to node.next. When that pointer is null, the level has been fully linked.' },
  'move-down': { phase: 'level', line: 9, text: 'The leftmost node moves to its left child, which is the first node of the level below.' },
  done: { phase: 'done', line: 10, text: 'The outer loop stops when the leftmost node has no left child. Every node now points to its right neighbour, and the last node on each level points to null.' },
}

const TEXT = {
  'input-output': 'The input is a perfect binary tree written in level order, so every level is full. The output is the same tree with one extra pointer per node, called next. Each node is drawn with the value its next pointer reaches.',
  'expected-answer': 'For the current input, every node points to the node on its right at the same depth. The last node of each level points to null. The picture shows those final pointers.',
  'rule-same-level': 'A next pointer always stays on one level and points one step to the right. It never points up, down or past a neighbour. The rightmost node of each level has nothing to its right, so it points to null.',
  'edge-empty': 'An empty tree has no nodes and no pointers to set. The outer loop never runs. The answer is the empty tree.',
  'edge-single': 'A tree with only a root has one level with one node. The root has no right neighbour, so its next pointer stays null. No level below exists, so the walk stops at once.',
  'edge-three': 'With a root and two children, only one link is made. The left child points to the right child, its sibling. Both the root and the right child keep null pointers.',
  'edge-rightmost-null': 'On every level, the last node has no neighbour to its right. Its next pointer stays null for the whole run. In this tree, the nodes on the right edge are 20, 31 and 38.',
  'edge-cross-parent': 'Some neighbours do not share a parent. Here 14 is a child of 9, and 26 is a child of 31, but they sit side by side on the same level. The link from 14 to 26 crosses between the two parents.',
  'edge-repeated': 'Repeated values do not change which node points where. Links depend only on position in the tree, not on the values. Every level still links left to right.',
  'edge-negative': 'Negative values are ordinary labels here. The links are the same as for any other tree with seven nodes. Only the shape decides the answer.',
  'edge-four-levels': 'This visualizer draws trees with up to four levels, which is fifteen nodes. The same two kinds of link repeat on every level. The bottom level of eight nodes is linked from the level above it.',
  'level-by-level': 'The pointers join nodes on the same level, so the work is naturally done one level at a time. Once a level is linked, it forms a chain from left to right. That chain can be walked like a list.',
  'use-links-above': 'When the level above is already linked, its chain visits every parent in order. Visiting each parent reaches its two children in order too. So the level above guides the linking of the level below.',
  'two-kinds-of-link': 'A left child always points to its sibling, the right child of the same parent. A right child points to the left child of the parent next door, if there is one. These two rules link every node on the level below.',
  'bfs-queue': 'A queue can visit nodes level by level and link each node to the next one taken from the same level. This is simple and correct. It needs extra memory for up to a whole level of nodes at once.',
  'recursive-pairs': 'A recursive method can link the two children of a node, and then link neighbouring subtrees along their touching edges. It is correct for a perfect tree. The call stack still grows with the height of the tree.',
  'next-pointer-walk': 'The method in this visualizer walks each level by following the next pointers it already built. It uses only a few pointer variables besides the tree. Each node is linked once.',
  'chosen-strategy': 'The level walk is chosen because it needs no queue and no recursion. It starts at the leftmost node of each level and links the level below. The rest of the story follows its code line by line.',
}

const sceneText = id => TRACE_SCENES[id]?.text ?? TEXT[id]

// Real frames of the run for one implementation scene: the phase must match, and so must the code line.
export function traceFrames(id, run) {
  const rule = TRACE_SCENES[id]
  if (!rule || !run) return []
  return run.frames.filter(frame => frame.phase === rule.phase && frame.activeLine === rule.line)
}

// One beat per real frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (TRACE_SCENES[scene.id]) {
    if (!run) return []
    const frames = traceFrames(scene.id, run)
    if (!frames.length) return [{ title: scene.title, narration: `${sceneText(scene.id)} This step does not run for the current input.` }]
    return frames.map(frame => ({ title: scene.title, narration: [frame.message, frame.why].filter(Boolean).join(' '), frame }))
  }
  return [{ title: scene.title, narration: sceneText(scene.id) ?? scene.title }]
}
