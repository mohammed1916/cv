// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the requirement scenes. None is taken from a problem statement.
export const edgeExamples = {
  single: [[2, 5, 3]],
  equalSums: [[1, 4, 2], [1, 4, 3], [4, 7, 5]],
  sharedEnds: [[2, 6, 3], [2, 6, 5]],
  gap: [[1, 3, 2], [5, 8, 4]],
  touching: [[1, 4, 1], [4, 6, 2]],
  unitLength: [[3, 4, 1], [3, 5, 2]],
}

// The painting the sweep should return for each example above.
export const edgeAnswers = {
  single: [[2, 5, 3]],
  equalSums: [[1, 7, 5]],
  sharedEnds: [[2, 6, 8]],
  gap: [[1, 3, 2], [5, 8, 4]],
  touching: [[1, 4, 1], [4, 6, 2]],
  unitLength: [[3, 4, 3], [4, 5, 2]],
}

const TEXT = {
  'input-output': 'The input is a JSON array of segments, each written as [start, end, colour] with start below end. The visualizer accepts one to six segments on a line from 1 to 20. The output is a list of painted pieces, each with its start, its end and the mixed colour sum over it.',
  'expected-answer': 'Each piece in the answer is a half-open interval [start, end) whose colour is the sum of the colours covering it. Stretches that no segment covers are left out. The answer for the current input is shown in the scene.',
  'edge-equal-sums': 'Two different colour sets can have the same total. Colours 2 and 3 make 5 together, and colour 5 alone also makes 5, so the neighbouring stretches have equal sums. The sweep merges them into one piece, because the mixed colour does not change across the boundary.',
  'edge-single-segment': 'One segment paints one piece in its own colour. Nothing overlaps, so there is no boundary to merge across. The answer is that segment, unchanged.',
  'edge-shared-endpoints': 'Two segments can cover exactly the same interval. Their colours add over that whole interval, so the answer is one piece whose sum is the total of both colours.',
  'edge-gap': 'Where no segment covers the line, the running sum falls to zero. That stretch is empty and writes no piece, so the answer has two separate pieces with a gap between them.',
  'edge-touching': 'Segments that meet at a single point do not overlap, because each interval excludes its end. The shared point starts the next piece, and each piece keeps its own colour because the sums differ.',
  'edge-unit-length': 'A segment can be exactly one unit long. The sweep still writes a piece for the stretch it covers, and the unit-long stretch follows the same rules as any longer one.',
  'edge-distinct-colours': 'The input check rejects two segments that share a colour before any step runs. This follows the rule that each colour appears once, so every piece sum can be traced back to its segments.',
  'edge-limits': 'The visualizer accepts at most six segments, with coordinates from 1 to 20 and colours from 1 to 9. Larger inputs are rejected before the trace is built, so the sweep always fits the number line on screen.',
  'running-sum': 'Imagine each segment adding its colour where it starts and removing it where it ends. Walking left to right, the running total is the mixed colour of the stretch you are standing in.',
  'boundaries-only': 'The mixed colour can only change at a segment start or end. Checking those endpoints is enough, so you never need to look at every unit cell in between.',
  'merge-rule': 'When two neighbouring stretches touch and have the same running total, they form one piece. A stretch whose total is zero is empty and produces no piece at all.',
  'per-unit-cells': 'The simplest method checks every unit cell from the smallest coordinate to the largest and adds up the colours covering it. It is correct on small inputs. Its work grows with the width of the line, not with the number of segments.',
  'pairwise-merge': 'Another method compares every pair of segments, splits out their overlaps and then tidies the pieces. The bookkeeping becomes hard to follow as the number of overlaps grows, even though each step is simple.',
  'sorted-events': 'Sorting the endpoints and sweeping once gives the answer in time that depends on the number of endpoints rather than the width of the line. This is the method the visualizer runs.',
  'chosen-strategy': 'Record each colour at its start and remove it at its end, then sweep the sorted endpoints once. Each stretch between two neighbouring endpoints is a candidate piece, and equal neighbouring totals merge.',
}

const TITLES = {
  'input-output': 'Input and output',
  'expected-answer': 'Expected answer',
  'edge-equal-sums': 'Equal sums across a boundary',
  'edge-single-segment': 'One painted segment',
  'edge-shared-endpoints': 'Shared endpoints',
  'edge-gap': 'A gap with no painting',
  'edge-touching': 'Segments touching at a point',
  'edge-unit-length': 'A one-unit segment',
  'edge-distinct-colours': 'Repeated colours',
  'edge-limits': 'Visualizer limits',
  'running-sum': 'A running sum',
  'boundaries-only': 'Only endpoints change the sum',
  'merge-rule': 'Merge equal neighbours',
  'per-unit-cells': 'Check every unit cell',
  'pairwise-merge': 'Split overlaps pair by pair',
  'sorted-events': 'Sort the endpoints and sweep',
  'chosen-strategy': 'Chosen strategy',
}

// Frames from the trace that belong to each implementation scene. The scene id is the trace phase id.
const PHASE_SCENES = ['sweep', 'done']

function frameNarration(frame) {
  if (frame.phase === 'done') {
    return [frame.message, `The answer has ${frame.result.length} piece(s).`]
  }
  if (frame.gap) {
    return [frame.message, 'Nothing covers this stretch, so no piece is written.', `Pieces written so far: ${frame.painting.length}.`]
  }
  return [frame.message, `The running total over [${frame.left}, ${frame.right}) is ${frame.total}.`, `Pieces written so far: ${frame.painting.length}.`]
}

// One beat per trace frame for the implementation scenes; a single narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (PHASE_SCENES.includes(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: TITLES[scene.id] ?? scene.title, narration: frameNarration(step).join(' '), step }))
  }
  const narration = TEXT[scene.id]
  if (!narration) return [{ title: scene.title, narration: scene.title }]
  return [{ title: TITLES[scene.id] ?? scene.title, narration }]
}
