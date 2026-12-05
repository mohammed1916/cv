// Pure scene data for the guided story. No JSX here, so the node tests can import it directly.

// Fixed edge-case inputs. Each requirement scene states the answer the solver gives for its input.
export const EDGE_CASES = [
  { id: 'no-ants', title: 'No ants at all', input: { length: 5, left: [], right: [] }, answer: 0,
    narration: 'A plank with no ants never has a last moment to report. The solver starts its answer at zero and no loop raises it. The answer is 0 for this plank of length 5.' },
  { id: 'left-only', title: 'Only leftward ants', input: { length: 6, left: [1, 4], right: [] }, answer: 4,
    narration: 'When every ant walks left, only the left positions matter. Each ant at position p needs p time units to reach the left end. The ants at 1 and 4 need 1 and 4 units, so the answer is 4.' },
  { id: 'right-only', title: 'Only rightward ants', input: { length: 6, left: [], right: [1, 4] }, answer: 5,
    narration: 'When every ant walks right, the distance to the right end matters. An ant at position p needs length minus p time units. With length 6, the ant at 1 needs 5 units and the ant at 4 needs 2, so the answer is 5.' },
  { id: 'ant-on-exit-edge', title: 'Ant already on an exit', input: { length: 7, left: [0], right: [7] }, answer: 0,
    narration: 'An ant already standing on the edge it walks toward falls off at time zero. The ant at 0 walking left and the ant at 7 walking right both leave immediately. The answer is 0.' },
  { id: 'tie-between-sides', title: 'Left and right tie', input: { length: 8, left: [3], right: [5] }, answer: 3,
    narration: 'A left ant and a right ant can need the same time. The ant at 3 walking left needs 3 units, and the ant at 5 walking right needs 8 minus 5, which is also 3. The answer is 3, and it does not matter which side produced it.' },
  { id: 'ants-meet', title: 'Ants meet in the middle', input: { length: 8, left: [4], right: [3] }, answer: 5,
    narration: 'Two ants walking toward each other meet at 3.5, turn around, and keep moving. Treating them as passing through gives the same set of exit times. The ant at 4 walking left needs 4 units and the ant at 3 walking right needs 8 minus 3, which is 5, so the answer is 5.' },
  { id: 'right-decides', title: 'Right side decides', input: { length: 10, left: [1], right: [2] }, answer: 8,
    narration: 'Here the left side is short but the right side is long. The ant at 1 walking left needs 1 unit, while the ant at 2 walking right needs 10 minus 2, which is 8. The answer is 8.' },
  { id: 'many-ants', title: 'Crowded plank', input: { length: 20, left: [2, 9, 15], right: [6, 12, 19] }, answer: 15,
    narration: 'A longer plank with several ants still reduces to one maximum. Each left ant gives its position, and each right ant gives length minus its position. With length 20 the largest of these values is 15, so the answer is 15.' },
]

const TEXT = {
  'plank-and-ants': { title: 'The plank and the ants', narration: 'A plank has integer positions from 0 to its length. Ants sit at distinct positions, and each walks left or right at the same speed. When an ant reaches an end of the plank, it falls off.' },
  'what-to-return': { title: 'The moment to return', narration: 'You return the moment when the last ant falls off. If there are no ants, the answer is zero. The output is one number, not the path of any ant.' },
  'pass-through': { title: 'Collisions can pass through', narration: 'Two ants that meet and turn around swap their labels, so the set of times at which ants fall off is the same as if they had passed through each other. Reason first: the question asks only for a time, not for which ant is which. So we can let every ant keep its own direction and ignore the turns.' },
  'distance-decides': { title: 'Each ant has one exit time', narration: 'Once ants pass through each other, each ant walks straight to one end and falls off. Its exit time is the distance it must cover in its own direction. The last falling ant is the one with the largest distance, so the answer is a maximum.' },
  'mirror-right': { title: 'Right ants measured from the far end', narration: 'A right-moving ant at position p has length minus p to go, which is its distance to the far end. Reason first: measuring from the far end turns a right ant into the same kind of quantity as a left ant. So the solver can compare both directions with the same idea.' },
  'alt-brute-force': { title: 'Step the clock', narration: 'Step the clock forward in half units, move every ant, and reverse any two ants that share a spot. Record the last tick at which an ant leaves the plank. The cost is about length times the number of ants, which is slower than needed and easy to get wrong with half-step bookkeeping.' },
  'alt-collision-events': { title: 'Track every collision', narration: 'Predict every meeting between a left-moving ant and a right-moving ant, process the meetings in time order, and update the directions. The number of meetings can grow with the square of the ant count. It is correct, but the bookkeeping is far more code than this problem needs.' },
  'alt-sort-times': { title: 'Sort the exit times', narration: 'Compute each ant exit time directly, sort those times, and read the largest one. The sort costs time proportional to the ant count times its logarithm, which is more than one scan of the ants. It is easy to explain, but the sort is unnecessary because only the maximum matters.' },
  'chosen-formula': { title: 'Take the largest exit time', narration: 'The chosen method takes the maximum of the direct exit times in one pass over the ants. It needs time proportional to the number of ants and constant extra space, and it skips collision bookkeeping entirely. We choose it because the intuition shows the answer is only a maximum.' },
}

const IMPL = {
  'impl-start': { phase: 'start', title: 'Start the answer at zero', sentence: 'The answer begins at zero, which is correct when no ant is left to fall.' },
  'impl-left': { phase: 'left', title: 'Scan leftward ants', sentence: 'Each leftward ant contributes its own position, because that is the time it needs to reach the left end.' },
  'impl-right': { phase: 'right', title: 'Scan rightward ants', sentence: 'Each rightward ant contributes length minus its position, because that is the time it needs to reach the right end.' },
  'impl-done': { phase: 'done', title: 'Return the answer', sentence: 'The largest exit time is the moment the last ant leaves, so the function returns it.' },
}

// Each ant with the direction it walks and the time it needs to fall off.
export function exitTimes({ length, left, right }) {
  return [
    ...left.map(position => ({ position, side: 'left', time: position })),
    ...right.map(position => ({ position, side: 'right', time: length - position })),
  ];
}

export const edgeCase = id => EDGE_CASES.find(edge => edge.id === id) ?? null;

export const STAGE_OF_SCENE = {
  'plank-and-ants': 'problem', 'what-to-return': 'problem',
  'pass-through': 'intuition', 'distance-decides': 'intuition', 'mirror-right': 'intuition',
  'alt-brute-force': 'alternatives', 'alt-collision-events': 'alternatives', 'alt-sort-times': 'alternatives',
  'chosen-formula': 'selection',
  'impl-start': 'implementation', 'impl-left': 'implementation', 'impl-right': 'implementation', 'impl-done': 'implementation',
  ...Object.fromEntries(EDGE_CASES.map(edge => [edge.id, 'requirements'])),
};

// One beat per trace frame of the matching phase. An implementation scene with no such frame still yields a beat.
function implementationBeats(scene, run) {
  const spec = IMPL[scene.id];
  const frames = run ? run.frames.filter(frame => frame.phase === spec.phase) : [];
  if (!frames.length) {
    return [{ title: spec.title, narration: `This input has no frame for this step, so the code does not reach it. ${spec.sentence}`, step: null }];
  }
  return frames.map(frame => ({ title: spec.title, narration: `${frame.message} ${spec.sentence}`, step: frame }));
}

// Beats for one scene. Requirement scenes use their fixed input, so they never depend on the user's input.
export function getLearningSteps({ scene, run }) {
  if (edgeCase(scene.id)) {
    const edge = edgeCase(scene.id);
    return [{ title: edge.title, narration: edge.narration, edge: edge.input }];
  }
  if (IMPL[scene.id]) return implementationBeats(scene, run);
  const text = TEXT[scene.id];
  if (text) return [{ title: text.title, narration: text.narration }];
  return [{ title: scene.title, narration: scene.description || `${scene.title}.` }];
}

