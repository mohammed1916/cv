// Narration for the guided story. Pure JS: no JSX. Every beat is written from the same trace the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Edge inputs are authored for this lesson. Each edge scene replays its own input through the real trace.
export const EDGE_INPUTS = {
  'edge-all-eat': '{"students":[0,1,1,0],"sandwiches":[1,0,0,1]}',
  'edge-top-blocks': '{"students":[1,1,1,1],"sandwiches":[0,1,1,1]}',
  'edge-one-match': '{"students":[1,0,0],"sandwiches":[1,1,0]}',
  'edge-single-mismatch': '{"students":[0],"sandwiches":[1]}',
}

const edgeRun = id => buildTrace(parseInput(EDGE_INPUTS[id]))

const TEXT = {
  'input-output': 'The input is two equal-length lists: the students in queue order and the sandwich stack from the top. Each entry is 0 for circular or 1 for square. The output is how many students are still waiting when the process ends.',
  'expected-count': 'The answer is a single number, the count of students who never eat. If every student eats, the answer is zero.',
  'req-two-types': 'Every student and every sandwich is one of two types, circular (0) or square (1). A student is fully described by the single number they want. So the whole problem is about how many of each type remain.',
  'req-queue-order': 'Students keep their queue order, but a student who cannot take the top sandwich moves to the back. That rotation changes who stands in front, but never changes what anyone wants. So the exact queue order does not change the answer.',
  'req-leave-on-match': 'Only the student at the front can take the top sandwich. If that student wants this type they eat and leave the queue, and the next sandwich comes up. If not, they go to the back and the next student is checked.',
  'req-stop-when-no-taker': 'When no remaining student wants the top sandwich, nobody can take it and it never leaves the stack. Every student still waiting is stuck, so the process ends there.',
  'edge-all-eat': 'Every student can eat when each sandwich, in order, has a remaining student who wants it. Each served sandwich removes exactly one matching student. Here the trace ends with nobody waiting.',
  'edge-top-blocks': 'The top sandwich is a type that no student wants, so it is never taken and nobody eats. The whole queue stays waiting from the first step.',
  'edge-one-match': 'Only one student wants the top type, so only one sandwich of that type can be served. The next top sandwich has no taker left, and the rest of the queue is stuck.',
  'edge-single-mismatch': 'With one student and one sandwich of a different type, the student moves to the back of a queue that only holds that one person. The sandwich is never taken, so the single student stays waiting.',
  'intuition-count': 'Replace the queue with two counters: how many students want circular and how many want square. Rotating the queue does not change these counters. So a sandwich can be served exactly when its counter is above zero.',
  'intuition-match-front': 'Each time a sandwich of a type is served, that type\'s counter drops by one and the waiting total drops by one. The counters always describe the students who are still in the queue.',
  'intuition-stop-early': 'If the top sandwich\'s counter is zero, nobody left wants it, and the stack only moves forward. Nothing can change afterwards, so the loop stops and the waiting total is the answer.',
  'alt-rotate-queue': 'Simulate the queue literally: rotate the front student to the back until the front wants the top sandwich, then serve it. This is correct, but one sandwich can force many rotations, so the work can grow with the square of the queue length.',
  'alt-scan-for-taker': 'For each sandwich, scan the queue for the first student who wants it and remove that student. This is also correct, but each scan can look at every student, so the total work is also quadratic.',
  'alt-pair-by-position': 'Pair the i-th student with the i-th sandwich and count the mismatches. It looks quick, but it ignores the rotation, because students who wait move to the back and meet later sandwiches instead.',
  'chosen-counts': 'Count each type once, then walk the sandwiches in order. This uses O(n) time and O(1) extra space and gives the same result as the literal rotation, because only counts matter.',
  'impl-count': 'The first pass adds one to the counter of each student\'s type. The queue order is not needed after this point.',
  'impl-serve': 'For each sandwich in order, the loop checks its counter. If it is above zero, one student of that type eats and both the counter and the waiting total drop by one.',
  'impl-stuck': 'When the top sandwich\'s counter is zero, the loop breaks. Nobody can take this sandwich or any later one, so the waiting total at this moment is final.',
  'impl-done': 'The function returns the waiting total as the answer. This is the last frame of every trace, so the count shown here is the final result.',
}

const STEP_PHASE = { 'impl-count': 'count', 'impl-serve': 'serve', 'impl-stuck': 'stuck', 'impl-done': 'done' }
const IMPL_LEAD = { count: 'Counting', serve: 'Serving', stuck: 'Stopping', done: 'Reporting' }

const EDGE_NOTE = {
  'edge-all-eat': run => `On this edge input, ${run.result === 0 ? 'every student eats' : `${run.result} students wait`}.`,
  'edge-top-blocks': run => `On this edge input, ${run.result} students wait because the top sandwich is never wanted.`,
  'edge-one-match': run => `On this edge input, ${run.result} students stay in the queue after the single match.`,
  'edge-single-mismatch': run => `On this edge input, the single student stays waiting, so the answer is ${run.result}.`,
}

function plainScene(scene) {
  const narration = TEXT[scene.id] ?? scene.title;
  return [{ title: scene.title, narration, step: null }];
}

// Implementation beats: one beat per trace frame of the matching phase. The beats are filtered by frame.phase.
function implementationBeats(scene, run) {
  const phase = STEP_PHASE[scene.id];
  const frames = run.frames.filter(frame => frame.phase === phase);
  if (!frames.length) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} This input never reaches this phase, so there is no frame to show.`, step: null }];
  }
  return frames.map(frame => ({
    title: scene.title,
    narration: `${IMPL_LEAD[phase]}: ${TEXT[scene.id]} The trace says: ${frame.message}`,
    step: frame,
  }));
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return [];
  if (scene.id in EDGE_INPUTS) {
    const trace = edgeRun(scene.id);
    return [{ title: scene.title, narration: `${TEXT[scene.id]} ${EDGE_NOTE[scene.id](trace)}`, step: null }];
  }
  if (scene.id in STEP_PHASE) {
    if (!run) return [];
    return implementationBeats(scene, run);
  }
  return plainScene(scene);
}
