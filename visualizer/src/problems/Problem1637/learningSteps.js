// Pure guided-learning content for 1637. No JSX here: the scene component lives in LearningScenes.jsx.
// Implementation beats are built from the same trace frames the walkthrough uses (frame.phase selects them).

// Authored edge inputs. None of them is copied from a problem statement, and none repeats an algorithm.js example.
export const edgeExamples = {
  'edge-all-same-x': '{"points":[[-4,1],[-4,6],[-4,-9]]}',
  'edge-repeated-x': '{"points":[[1,4],[7,4],[7,9],[1,0],[4,2]]}',
  'edge-two-points': '{"points":[[-3,8],[2,-1]]}',
  'edge-large-coordinates': '{"points":[[-1000000000,7],[1000000000,-7],[999999999,0]]}',
}

// Each implementation scene maps to one trace phase from algorithm.js.
export const IMPLEMENTATION_PHASES = {
  'impl-sort': 'sort',
  'impl-gap': 'gap',
  'impl-done': 'done',
}

const STATIC = {
  'input-output': 'You receive a list of points, each given as an [x, y] pair. The task is to find the widest vertical strip that contains no point strictly inside it. The answer is a single number, the width of that strip.',
  'expected-result': 'A vertical strip runs between two x values and stretches over every height. Its width is the difference between those two x values. The answer is the largest width whose inside is empty.',
  'req-only-x': 'Only the x coordinate of each point can set the edge of a vertical strip. Two points that share an x value cannot be separated by any strip. So the method works with the x values alone.',
  'req-y-ignored': 'A vertical strip covers every height, so a point is inside it or outside it based only on its x. Changing any y while keeping x fixed leaves the answer unchanged. That is why the y values can be ignored.',
  'req-two-points': 'The input always contains at least two points, so there is at least one gap to measure. This visualiser accepts two to forty points so that every step fits on screen.',
  'req-boundary': 'A point lying exactly on the x value of a strip edge is not strictly inside that strip. Only points with an x strictly between the two edges block a strip. This is why neighbouring x values always give a valid strip.',
  'req-width': 'The width of a strip is its right x minus its left x. Once the x values are sorted from left to right, every width is zero or positive. The answer is the largest of these widths.',
  'edge-all-same-x': 'Every point shares one x value, so all the points sit on one vertical line. There are no two different x values to make a strip between, so no width appears. The answer is 0.',
  'edge-repeated-x': 'Several points share the same x value. Once sorted, repeated values sit next to each other and their gap is 0. A zero gap never beats a real gap, so duplicates do no harm.',
  'edge-two-points': 'With exactly two points there is exactly one gap, between their two x values. The answer is that difference, whatever the y values are. Nothing else needs checking.',
  'edge-large-coordinates': 'Coordinates can be as large as one billion in size, with either sign. A gap can therefore be close to two billion, and that still fits safely in a JavaScript number. No special big-number arithmetic is needed.',
  'intuition-number-line': 'Imagine laying every point down on a number line by its x value alone. The y values are only labels on the dots, so the plane problem becomes a line problem. Each empty strip is then a stretch of the line with no dot inside it.',
  'intuition-neighbours': 'Once the x values are sorted from left to right, an empty strip must sit between two neighbours. A strip that reached past a middle value would contain that point. So the only candidates are the pairs of neighbouring x values.',
  'intuition-gap-empty': 'Two neighbouring x values have no other x value between them. So the strip between them holds no point strictly inside. Its width is the simple difference of the two neighbours.',
  'alt-all-pairs': 'Try every pair of x values as the left and right edge of a strip. For each pair, check whether any point lies strictly between them. This is correct, but checking every pair against every point costs about O(n cubed) work.',
  'alt-sort-neighbours': 'Sort the x values once, then measure only the gaps between neighbours. Each neighbour pair takes constant time, so one pass after sorting is enough. The total cost is O(n log n), and the sort dominates it.',
  'alt-keep-duplicates': 'Sorting can keep duplicate x values in the list. Their gaps are zero, so they never change the maximum. Removing them first would be harmless, but the simpler code keeps them.',
  'chosen-sort-neighbours': 'The chosen approach sorts the x values and measures each neighbour gap. It is correct, needs one sort and one pass, and is easy to check by hand. The implementation scenes follow exactly this plan.',
}

// Narration for one implementation frame. Each beat is built from the frame's own numbers.
function frameNarration(frame, run) {
  if (frame.phase === 'sort') {
    const xs = frame.snapshot.xs
    return `Copy each point's x value and sort the list from left to right; the y values are never read. The sorted x values are [${xs.join(', ')}]. Every later gap is measured on this order.`
  }
  if (frame.phase === 'gap') {
    const i = frame.index
    const xs = run.xs
    return `Look at the neighbours ${xs[i - 1]} and ${xs[i]}, which are next to each other in the sorted list. Their gap is ${frame.gap}, and no x value lies between them, so the strip is empty. The widest gap so far is ${frame.snapshot.widest}.`
  }
  return `Every neighbour gap has been compared. The widest vertical area is ${frame.result}. Return that value as the answer.`
}

// Returns the beats for one scene. A beat is { title, narration, step } with step set for trace-driven beats.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: frameNarration(frame, run), step: frame }))
  }
  const text = STATIC[scene.id]
  if (!text) return []
  return [{ title: scene.title, narration: text }]
}
