// Pure guided-learning data for 1465. No JSX here: the scene component lives in LearningScenes.jsx.
import { buildTrace } from './algorithm.js'

// Each requirement scene is one edge case, with its own fixed input and the answer its narration states.
export const EDGE_CASES = {
  'no-cuts': {
    title: 'No cuts at all',
    input: { h: 8, w: 8, horizontalCuts: [], verticalCuts: [] },
    answer: 64,
    narration: 'With no cuts, each axis is one piece as long as the whole side. The widest gap on each axis is therefore the full length, 8. The solver multiplies the two full lengths and returns 64.',
  },
  'minimal-board': {
    title: 'Smallest board with a cut',
    input: { h: 2, w: 2, horizontalCuts: [1], verticalCuts: [] },
    answer: 2,
    narration: 'The smallest legal cake is 2 by 2, and one cut at 1 splits its height into two pieces of height 1. The width has no cuts, so its gap is the full 2. The solver returns 2.',
  },
  'edge-gap-wins': {
    title: 'Widest gap at the edge',
    input: { h: 10, w: 6, horizontalCuts: [1], verticalCuts: [] },
    answer: 54,
    narration: 'A cut next to the start leaves a thin strip of 1 and a wide piece of 9, so the widest gap is the one at the far edge. The uncut width gives a gap of 6. The solver returns 54.',
  },
  'interior-gap-wins': {
    title: 'Widest gap in the middle',
    input: { h: 12, w: 5, horizontalCuts: [3, 10], verticalCuts: [] },
    answer: 35,
    narration: 'The horizontal gaps are 3, 7 and 2, so the widest one sits between the cuts at 3 and 10 rather than at either edge. Interior gaps count exactly like edge gaps. The solver returns 35.',
  },
  'one-axis-uncut': {
    title: 'One direction has no cuts',
    input: { h: 10, w: 6, horizontalCuts: [], verticalCuts: [2] },
    answer: 40,
    narration: 'When one direction has no cuts, that direction contributes its whole length, here 10. The other direction still needs its widest gap, which is 4 from the pieces 2 and 4. The solver returns 40.',
  },
  'unsorted-cuts': {
    title: 'Cuts given out of order',
    input: { h: 10, w: 6, horizontalCuts: [7, 3], verticalCuts: [4, 2] },
    answer: 8,
    narration: 'The cut lists come in no particular order, and the solver sorts them before measuring. Sorted, the horizontal boundaries 0, 3, 7, 10 leave gaps of 3, 4 and 3. The solver returns 4 times 2, which is 8.',
  },
  'unit-pieces': {
    title: 'Every line cut',
    input: { h: 4, w: 3, horizontalCuts: [1, 2, 3], verticalCuts: [1, 2] },
    answer: 1,
    narration: 'When every interior line is cut, each piece is a single unit square, so every gap on each axis is 1. This is the trivial answer, and nothing bigger can exist. The solver returns 1.',
  },
  'far-edge-cut': {
    title: 'Cut at the far end',
    input: { h: 9, w: 7, horizontalCuts: [8], verticalCuts: [6] },
    answer: 48,
    narration: 'A cut at the last interior line leaves a wide first piece and a thin strip at the end. The first gap is the widest, even though the scan reaches it before the final strip. The solver returns 8 times 6, which is 48.',
  },
  'modular-product': {
    title: 'Product needs the modulus',
    input: { h: 1000000000, w: 1000000000, horizontalCuts: [], verticalCuts: [] },
    answer: Number(10n ** 18n % 1000000007n),
    narration: 'The uncut cake is one billion by one billion, so the largest piece has area 10 to the 18th power. That is too large for the answer, so the solver multiplies exactly and reduces modulo 1000000007. The solver returns 49.',
  },
}

export const EDGE_ORDER = Object.keys(EDGE_CASES)

// Teaching sentence for each trace phase. Implementation beats pair it with the frame's own message.
const PHASE_TEACHING = {
  start: 'The solver reads both sizes and both cut lists, then handles each axis on its own.',
  sort: 'Adding both edges and sorting puts every boundary in position order, so neighbours become pieces.',
  gap: 'The gap between two neighbouring boundaries is the width of one piece on that axis, and the scan keeps the largest.',
  combine: 'The best piece uses the largest horizontal gap and the largest vertical gap.',
  done: 'The product is reduced modulo 1000000007, and that value is returned.',
}

const TEXT = {
  'input-output': 'The input is the cake height h and width w, plus two lists of cut positions. Each cut is a distinct whole number strictly inside the cake. The output is the area of the largest piece, modulo 1000000007.',
  'expected-result': 'The answer is one number, the largest piece area. Every cut runs fully across the cake, so each piece is one horizontal strip crossed with one vertical strip.',
  'axes-separate': 'Every cut runs all the way across the cake, so a horizontal cut never moves a vertical line. The two directions therefore do not interact. The best piece is the widest horizontal gap times the widest vertical gap.',
  'edges-are-cuts': 'The cake\'s own sides are the outer boundaries of the first and last pieces. Adding 0 and the full length to each list turns those strips into gaps. Without them the outer strips would never be measured.',
  'sort-before-gap': 'A gap is defined between neighbours in position order, not in the order the input lists the cuts. So the boundaries must be sorted before any subtraction. Sorting first makes each difference a true neighbour gap.',
  'gap-is-piece': 'A piece between two neighbouring lines is exactly as wide as the distance between them. So measuring every gap measures every candidate piece on that axis. Keeping the largest gap keeps the largest piece.',
  'brute-pairs': 'Try every pair of boundaries on each axis and check whether a piece between them has no cut inside. With up to about 1000 cuts per side there are roughly a million pairs per axis, so the combined search reaches about 10 to the 12th checks. It is correct but far too slow.',
  'unit-marking': 'Mark every unit line on each axis as cut or uncut, then find the longest uncut run. This is simple and clearly correct. It needs memory proportional to the cake size, and the cake can be a billion units long, so it is not feasible here.',
  'sorted-gap-scan': 'Sort the boundaries with the two edges, then read the differences between neighbours. Sorting costs O(H log H + W log W), and the scan needs only O(1) extra space. This method depends on the number of cuts, not on the size of the cake.',
  'chosen-approach': 'The solver uses the sorted gap scan. It follows from the reasons above: the axes are independent, the edges count as lines, and each gap is a piece width. Its cost depends on the number of cuts rather than the size of the cake.',
}

const PHASE_OF = { 'read-input': 'start', 'sort-points': 'sort', 'measure-gaps': 'gap', multiply: 'combine', 'return-answer': 'done' }

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE_CASES[id]) {
    const edge = EDGE_CASES[id]
    return [{ title: edge.title, narration: edge.narration, edge: { id, input: edge.input, run: buildTrace(edge.input) } }]
  }
  if (PHASE_OF[id]) {
    if (!run) return []
    const phase = PHASE_OF[id]
    return run.frames.filter(frame => frame.phase === phase).map(frame => ({
      title: scene.title,
      narration: `${PHASE_TEACHING[phase]} ${frame.message}`,
      step: frame,
    }))
  }
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id] }]
  return []
}

// Authored example inputs for the page. Each is a distinct, legal input the solver parses.
export const EXAMPLES = [
  { label: 'Mixed cuts', input: { h: 12, w: 9, horizontalCuts: [4, 9], verticalCuts: [3, 6] } },
  { label: 'Uncut board', input: { h: 7, w: 5, horizontalCuts: [], verticalCuts: [] } },
  { label: 'Unsorted cuts', input: { h: 20, w: 14, horizontalCuts: [15, 5, 10], verticalCuts: [11, 2] } },
  { label: 'Every line cut', input: { h: 3, w: 3, horizontalCuts: [1, 2], verticalCuts: [1, 2] } },
  { label: 'Far-end cut', input: { h: 9, w: 7, horizontalCuts: [8], verticalCuts: [6] } },
  { label: 'Long run: eight cuts', input: { h: 40, w: 30, horizontalCuts: [5, 9, 14, 20, 27, 33, 38], verticalCuts: [4, 11, 17, 22, 26] } },
]
