// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Fixed teaching examples for the edge-case scenes. They are authored here, not copied from any problem statement.
export const edgeExamples = {
  single: 'R',
  stationaryOnly: 'SSS',
  outward: 'LLRR',
  sameDirection: 'RRR',
  barrier: 'RSL',
  meeting: 'RLLR',
}

// Same rules as the trace: leading L cars and trailing R cars escape; the middle collides.
export function summarize(road) {
  let left = 0
  while (left < road.length && road[left] === 'L') left++
  let right = road.length - 1
  while (right >= left && road[right] === 'R') right--
  const moving = [...road.slice(left, right + 1)].filter(c => c !== 'S').length
  return { left, right, collisions: moving }
}

// Each implementation scene shows the trace frames for one phase of the algorithm.
const PHASE_OF_SCENE = {
  'leave-left': 'left',
  'leave-right': 'right',
  'collide': 'count',
  'result': 'done',
}

const PHASE_WHY = {
  left: 'Leading L cars face an empty stretch on their left, so they drive off and never meet another car.',
  right: 'Trailing R cars face an empty stretch on their right, so the same escape applies.',
  count: 'Every moving car in the middle meets another car, so it adds one collision. Stationary cars add nothing.',
  done: 'The running total is the answer.',
}

const TEXT = {
  'rule-collisions': 'Leading L cars and trailing R cars drive away and never collide. Every other moving car in the middle collides exactly once. Stationary S cars add no collision of their own.',
  'intuition-ends': 'The two ends of the road are the easy part. A left-moving car at the start has nothing to its left, so it leaves.',
  'intuition-middle': 'Inside the remaining stretch, a moving car always runs into something. Each such car counts once, so the middle can be read in a single pass.',
  'intuition-stationary': 'A stationary car never moves, so it cannot be the car that starts a collision. It still stops the moving cars that reach it, but it adds no count itself.',
  'alt-simulate': 'One option is to simulate every tick and watch which cars meet. That is correct, but it takes many ticks on a long road.',
  'alt-count-cars': 'Another option is to count collisions per car directly after finding the two ends. This needs only one pass over the middle.',
  'alt-two-ends': 'Trim the escaping cars from both ends first. Then the middle is the only part that can collide.',
  'chosen-approach': 'Trim the leading L run and the trailing R run, then count the moving cars in the middle. Each car is read once.',
  'edge-single-car': 'A single car has nothing to meet. It drives off, so the answer is 0 whichever way it faces.',
  'edge-stationary-only': 'Stationary cars never move, so no collision is ever counted. The answer is 0.',
  'edge-leading-left': 'Cars moving left at the start drive off to the left and never meet a car. Only the cars after them matter.',
  'edge-trailing-right': 'Cars moving right at the end drive off to the right. If every car moves right, all of them escape.',
  'edge-stationary-barrier': 'A stationary car between two moving cars stops both of them. Each moving car collides once, so the answer is 2.',
  'edge-meeting-cars': 'Cars on both sides of a stretch meet inside it. Each moving car in the middle counts once, so the answer is 3.',
  'edge-empty': 'The input needs at least one car. The input check rejects an empty road before any step runs.',
  'edge-cap': 'The visualization caps the road at 16 cars so every collision can be drawn. The formula itself has no such limit.',
}

const EDGE = {
  'edge-single-car': edgeExamples.single,
  'edge-stationary-only': edgeExamples.stationaryOnly,
  'edge-leading-left': edgeExamples.outward,
  'edge-trailing-right': edgeExamples.sameDirection,
  'edge-stationary-barrier': edgeExamples.barrier,
  'edge-meeting-cars': edgeExamples.meeting,
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `This road has no car in this part of the trace, so this step does not run. ${PHASE_WHY[phase]}` }]
  }
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id] }]
  if (EDGE[scene.id]) {
    const { collisions, left, right } = summarize(EDGE[scene.id])
    const result = `For the road ${EDGE[scene.id]}, the answer is ${collisions}.`
    return [{ title: scene.title, narration: `${TEXT[scene.id] ?? ''} ${result}`.trim(), road: EDGE[scene.id], left, right }]
  }
  return [{ title: scene.title, narration: scene.title }]
}
