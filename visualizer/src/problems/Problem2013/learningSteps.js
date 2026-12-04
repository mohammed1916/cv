// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
// Authored teaching inputs (operation lists). None is copied from a problem statement.
export const edgeExamples = {
  boundary: [['add', [0, 0]], ['add', [0, 20]], ['add', [20, 0]], ['count', [20, 20]]],
  collinear: [['add', [0, 0]], ['add', [3, 0]], ['add', [6, 0]], ['count', [3, 3]]],
  empty: [['count', [5, 5]]],
  duplicates: [['add', [2, 2]], ['add', [2, 2]], ['add', [5, 2]], ['add', [5, 5]], ['count', [2, 5]]],
  missingCorner: [['add', [2, 6]], ['add', [2, 2]], ['count', [6, 2]]],
  queryStored: [['add', [3, 3]], ['add', [0, 0]], ['add', [0, 3]], ['add', [3, 0]], ['count', [3, 3]]],
}

// Each requirement scene points at one authored input and the answer its narration states.
export const EDGE = {
  'edge-query-unstored': {
    example: 'boundary', answer: [1],
    text: 'The query corner (20, 20) is never added to the store. Its three partners (0, 0), (0, 20) and (20, 0) are stored, so they still complete one square. The answer is 1.',
  },
  'edge-boundary': {
    example: 'boundary', answer: [1],
    text: 'Coordinates 0 and 20 are allowed and behave like any other values. The square runs from the grid edge to the grid edge. The answer is 1.',
  },
  'edge-collinear': {
    example: 'collinear', answer: [0],
    text: 'Three stored points on one horizontal line cannot be three corners of a square with the query. Each partner would need a corner that was never stored. The answer is 0.',
  },
  'edge-empty': {
    example: 'empty', answer: [0],
    text: 'With nothing stored, no point can be a diagonal partner, so the count is zero. The store starts empty and the first query still returns a number. The answer is 0.',
  },
  'edge-duplicates': {
    example: 'duplicates', answer: [2],
    text: 'Adding (2, 2) twice keeps two copies, and each copy can complete a square. The count multiplies by the number of copies. The answer is 2.',
  },
  'edge-missing-corner': {
    example: 'missingCorner', answer: [0],
    text: 'The partner (2, 6) fixes both heights, but the corner (6, 6) was never stored. A missing corner multiplies the product by zero. The answer is 0.',
  },
  'edge-query-stored': {
    example: 'queryStored', answer: [1],
    text: 'The query (3, 3) is itself stored, but it cannot serve as a partner of itself. The square uses the other three stored corners. The answer is 1.',
  },
  'edge-same-line': {
    example: 'collinear', answer: [0],
    text: 'The stored point (3, 0) shares the query column x = 3. It is not a diagonal partner, because its horizontal distance to the query is zero. The answer is 0.',
  },
}

const WHY = {
  start: 'The store begins with no points, so every count starts at zero.',
  add: 'A repeated point is kept as another copy, so its count goes up instead of creating a new entry.',
  count: 'Each stored point on a diagonal of the query fixes the other two corners, which must be stored with their counts.',
  done: 'The answers come back in the order the queries were asked.',
}

const TEXT = {
  'input-output': 'The input is a list of add and count operations. Each count returns how many axis-aligned squares have the query point as a corner. Each answer is a whole number.',
  'expected-answer': 'For the current input, each count operation gives one answer, in query order. The expected output is that list of numbers.',
  'diagonal-partner': 'A square with the query as one corner has a diagonal corner that is a stored point. That single point fixes the other two corners. Only the two remaining corners need checking.',
  'three-corners': 'The other two corners must both be stored. A square needs three stored corners besides the query, so every candidate is judged by those three points.',
  'multiply-counts': 'If a corner was added several times, each copy forms a separate square. The number of squares is therefore the product of the three corner counts.',
  'all-triples': 'Trying every triple of stored points checks each square exactly. It is correct, but the work grows with the cube of the number of stored points.',
  'all-pairs': 'Pairing each stored point with another one still leaves the square to be found. It is simpler than triples, yet it still scans many combinations per query.',
  'map-lookup': 'Keeping counts in a map lets each stored point find its two other corners with a single lookup. Each query then takes one pass over the stored points.',
  'chosen-strategy': 'Keep a map from each point to its count. A count scans the stored points, and each diagonal partner multiplies its count by two map lookups.',
}

const KEYS = ['start', 'add', 'count', 'done']

// Text beat for requirement, intuition, alternative and selection scenes.
function textBeat(scene) {
  const edge = EDGE[scene.id]
  return { title: scene.title, narration: edge ? edge.text : (TEXT[scene.id] ?? scene.title) }
}

// One beat per trace frame of the matching phase. Walkthrough and unknown scenes get a plain beat.
export function getLearningSteps({ scene, run }) {
  if (KEYS.includes(scene.id)) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    if (frames.length) {
      return frames.map(step => ({ title: scene.title, narration: `${step.message} ${WHY[scene.id]}`, step }))
    }
    return [{ title: scene.title, narration: WHY[scene.id] }]
  }
  return [textBeat(scene)]
}

// Exposed for the scene component: the authored input behind an edge scene.
export function edgeInputFor(sceneId) {
  const edge = EDGE[sceneId]
  return edge ? edgeExamples[edge.example] : null
}

