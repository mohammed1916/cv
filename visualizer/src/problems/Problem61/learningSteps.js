// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  empty: { label: 'An empty list', list: [], k: 4 },
  single: { label: 'One node', list: [9], k: 3 },
  twoNodes: { label: 'Two nodes, k = 1', list: [8, 3], k: 1 },
  kZero: { label: 'Rotation by zero', list: [1, 2, 3, 4], k: 0 },
  kMultiple: { label: 'k is a multiple of n', list: [5, 6, 7], k: 6 },
  kLarge: { label: 'k larger than n', list: [1, 2, 3, 4, 5], k: 7 },
  kOneLess: { label: 'k is one less than n', list: [2, 4, 6, 8], k: 3 },
}

// Expected rotated lists for the examples above, checked by the node tests against an independent oracle.
export const edgeAnswers = {
  empty: [],
  single: [9],
  twoNodes: [3, 8],
  kZero: [1, 2, 3, 4],
  kMultiple: [5, 6, 7],
  kLarge: [4, 5, 1, 2, 3],
  kOneLess: [4, 6, 8, 2],
}

// Which authored example each edge scene shows.
export const EDGE_FOR_SCENE = {
  'edge-empty': 'empty',
  'edge-short': 'single',
  'edge-two-nodes': 'twoNodes',
  'edge-k-zero': 'kZero',
  'edge-k-multiple': 'kMultiple',
  'edge-k-large': 'kLarge',
  'edge-k-one-less': 'kOneLess',
}

// A fixed teaching input for the intuition and alternative scenes, used when the current input is too short to show a ring.
export const DEMO_INPUT = { list: [10, 20, 30, 40, 50], k: 2 }

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASE_BY_SCENE = {
  'impl-start': 'init',
  'impl-measure': 'measure',
  'impl-close': 'form_ring',
  'impl-locate': 'locate',
  'impl-cut': 'break_ring',
  'impl-done': 'done',
}

const TEXT = {
  'input-output': 'The input is a linked list of integers and a non-negative number k. The output is the same nodes, moved so that the last k values come first. Only the links change; the values are not altered.',
  'expected-answer': 'For a list of n values, rotating right by k moves the final k values to the front. Rotating by n leaves the list as it was, so the answer depends only on k mod n.',
  'req-rotate-right': 'A right rotation by one moves the last value to the front. Repeating it k times gives the answer, but k can be huge, so the code never repeats the step k times.',
  'req-length-first': 'The length must be known before k can be reduced. A list has no index access, so one walk counts the nodes and also finds the last node.',
  'edge-empty': 'An empty list has no node to move. The code returns it at once, and the answer is still an empty list.',
  'edge-short': 'With one node there is nothing to reorder. The code returns the list at once, which avoids linking a node to itself.',
  'edge-two-nodes': 'With two nodes and k = 1, the second node moves to the front. This is the smallest list where links really change.',
  'edge-k-zero': 'When k is zero, k mod n is zero, so the new tail is the old last node. The list comes back unchanged without a special branch.',
  'edge-k-multiple': 'Here k = 6 and n = 3, so k mod n is zero. Two full cycles change nothing, and the code arrives at the original order.',
  'edge-k-large': 'Here k = 7 and n = 5, so k mod n = 2. Only the last two values move to the front.',
  'edge-k-one-less': 'Here k = 3 and n = 4, so the new tail is the head itself after zero steps. Every value except the first moves ahead of it.',
  'intuition-reduce-k': 'Rotating by n puts every node back where it started. So only the remainder k mod n changes the list, and it is always smaller than n.',
  'intuition-ring': 'Closing the list into a ring makes every rotation a choice of starting point. The values stay where they are, and only the place where the ring opens changes.',
  'intuition-cut': 'The new tail is the node just before the new head. Cutting the link after that node splits the ring into the rotated list.',
  'alt-rotate-one-step': 'One method moves the last node to the front, k times over. Each move walks the whole list, so the work grows with k times n. With a huge k this is far too slow.',
  'alt-shift-copy': 'Another method copies the values into an array and rebuilds the list in the new order. It is easy to check, but it uses O(n) extra space.',
  'alt-ring-cut': 'The ring method measures the list, links the tail to the head, and opens the ring at the right place. It changes only two links and uses O(1) extra space.',
  'chosen-strategy': 'The chosen method measures the list, closes the ring, reduces k, walks to the new tail, and cuts the ring. It makes at most two passes, so it takes O(n) time and O(1) space.',
}

// The scene text, kept for any caller that wants it directly.
export const SCENE_TEXT = TEXT

// One beat per trace frame for the implementation scenes. Narration is the frame's own reason, then its message.
function traceBeats(scene, run) {
  const phase = PHASE_BY_SCENE[scene.id]
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${frame.why} ${frame.message}`.trim(), frame }))
  return [{ title: scene.title, narration: `The current list has ${run.input.list.length} node${run.input.list.length === 1 ? '' : 's'}, so this step does not run. The code returned the list at the first check.` }]
}

export function getLearningSteps({ scene, run }) {
  if (PHASE_BY_SCENE[scene.id]) return run ? traceBeats(scene, run) : []
  const edge = EDGE_FOR_SCENE[scene.id]
  if (edge) return [{ title: scene.title, narration: TEXT[scene.id], example: edgeExamples[edge], answer: edgeAnswers[edge] }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
