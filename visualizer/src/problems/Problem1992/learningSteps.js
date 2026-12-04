// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example grid below is authored for this visualizer, not copied from a problem statement.

// At most six authored grids. Several edge scenes reuse one grid to show different parts of its answer.
export const edgeExamples = {
  allZero: [[0, 0, 0], [0, 0, 0]],
  wholeField: [[1, 1], [1, 1]],
  single: [[0, 1], [0, 0]],
  diagonal: [[1, 0], [0, 1]],
  separated: [[1, 0, 1], [0, 0, 0], [1, 1, 0]],
  strips: [[1, 0, 1, 1, 1], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0]],
}

// The groups each grid must produce. The tests check these against the trace, so the narration cannot drift from the solver.
export const expectedGroups = {
  allZero: [],
  wholeField: [[0, 0, 1, 1]],
  single: [[0, 1, 0, 1]],
  diagonal: [[0, 0, 0, 0], [1, 1, 1, 1]],
  separated: [[0, 0, 0, 0], [0, 2, 0, 2], [2, 0, 2, 1]],
  strips: [[0, 0, 2, 0], [0, 2, 0, 4]],
}

// Requirement scenes: one scene per edge case, each tied to one authored grid.
const EDGE = {
  'edge-no-farmland': {
    grid: 'allZero',
    text: 'A field with no farmland has no groups, so the answer is an empty list. Every cell is 0, so the scan never finds a top-left corner. The algorithm still reads every cell once and returns nothing.',
  },
  'edge-whole-field': {
    grid: 'wholeField',
    text: 'When every cell is farmland, the whole field is one rectangle. The answer is a single group that runs from the first row and column to the last. Its bottom-right corner is the last cell.',
  },
  'edge-single-cell': {
    grid: 'single',
    text: 'A single farmland cell is a group of size one. Its top-left and bottom-right corners are the same cell. The walk right and down simply stops at once.',
  },
  'edge-diagonal-touch': {
    grid: 'diagonal',
    text: 'Two groups can touch only at a corner. Here the cells at (0, 0) and (1, 1) are separate groups, because the cells beside them are forest. Diagonal contact does not merge groups.',
  },
  'edge-separated-groups': {
    grid: 'separated',
    text: 'Groups are separated by forest, so the scan can report each one on its own. This grid has three groups, and the forest between them keeps each rectangle apart. Each top-left corner is reported with its own bottom-right corner.',
  },
  'edge-tall-strip': {
    grid: 'strips',
    text: 'A column of farmland is a tall group. In this grid the first column of ones runs from row 0 to row 2, so its bottom-right corner is at row 2. The walk down the left column finds that boundary.',
  },
  'edge-wide-strip': {
    grid: 'strips',
    text: 'A row of farmland is a wide group. In this grid the top row has a run of ones from column 2 to column 4, so the walk right along the top row finds its far corner. That group is only one row tall.',
  },
  'edge-first-cell-corner': {
    grid: 'separated',
    text: 'The first farmland cell met in row-major order is always the top-left corner of its group. In this grid the cell at (0, 0) is that corner, and the group it starts is a single cell. Nothing above or to its left can belong to an earlier group.',
  },
}

const IMPLEMENTATION = {
  start: {
    kinds: ['start'],
    extra: 'The list of groups begins empty. The scan will add one entry for each top-left corner it finds.',
  },
  corner: {
    kinds: ['corner'],
    extra: 'The cell has no farmland above or to its left, so no earlier group covers it. Its group is recorded as a new entry.',
  },
  extend: {
    kinds: ['extend'],
    extra: 'Walking the top row and the left column is enough, because a group is a rectangle. The bottom-right corner is the last cell of each walk.',
  },
  done: {
    kinds: ['done'],
    extra: 'Each group is returned as top, left, bottom and right. The list is in row-major order of the top-left corners.',
  },
}

const PHASE_OF_SCENE = { start: 'start', corner: 'corner', extend: 'extend', done: 'done' }

const SCENE_TEXT = {
  'input-output': 'The input is a grid of rows, each cell either 0 (forest) or 1 (farmland). The answer is a list of groups, each given as top, left, bottom and right indices.',
  'expected-answer': 'Each group is a rectangle of farmland that does not touch another group sideways. The answer lists every group once, using its top-left and bottom-right corners.',
  'intuition-corner': 'Scan the field row by row. The first farmland cell you meet in a group is always its top-left corner, because everything above and to its left is forest or outside the field. That single observation finds every group.',
  'intuition-extend': 'From a top-left corner, walk right along the top row until forest appears, and walk down the left column until forest appears. Those two walks give the bottom-right corner of the rectangle.',
  'intuition-no-visited': 'Groups are rectangles and never touch sideways, so no visited array is needed. A top-left corner is recognised by its neighbours alone.',
  'alt-flood-fill': 'A flood fill from each unvisited cell collects the whole group, then takes its minimum and maximum row and column. It is correct, but it stores a stack and a visited marker for every cell.',
  'alt-visited-marking': 'Marking every cell of a found rectangle as visited avoids re-reading it. This also works, but it needs a second grid and more writes than the corner rule.',
  'alt-bounding-box': 'Checking every pair of rows and columns for an all-farmland rectangle is correct but slow. It repeats work that the corner rule avoids entirely.',
  'chosen-corner-scan': 'Use the corner rule: one row-major scan, then two short walks per group. Each cell is looked at a constant number of times, so the work is linear in the field size.',
}

// Which authored grid each requirement scene describes.
export const edgeGrid = Object.fromEntries(Object.entries(EDGE).map(([id, { grid }]) => [id, grid]))

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION[PHASE_OF_SCENE[scene.id]] && scene.id in PHASE_OF_SCENE) {
    const { kinds, extra } = IMPLEMENTATION[PHASE_OF_SCENE[scene.id]]
    const frames = run ? run.frames.filter(frame => kinds.includes(frame.phase)) : []
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.message} ${extra}`, step }))
    return [{ title: scene.title, narration: `No ${scene.id} step runs on this field, because no farmland cell starts a group here. ${extra}` }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id].text }]
  return [{ title: scene.title, narration: SCENE_TEXT[scene.id] ?? scene.title }]
}
