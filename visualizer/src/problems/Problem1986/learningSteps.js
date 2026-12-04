// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. None of these is copied from a problem statement.
export const edgeExamples = {
  fullSessions: { tasks: [5, 5, 5], sessionTime: 5 },
  exactFit: { tasks: [4, 3, 2, 1], sessionTime: 10 },
  single: { tasks: [7], sessionTime: 9 },
  longestAlone: { tasks: [6, 2, 2], sessionTime: 6 },
  manySmall: { tasks: [1, 1, 1, 1, 1, 1], sessionTime: 4 },
  greedyTrap: { tasks: [1, 1, 2, 2], sessionTime: 3 },
}

// Each requirement edge case is its own scene. `answer` is the value the narration states.
const EDGE = {
  'edge-full-sessions': { example: 'fullSessions', answer: 3, text: 'Every task is 5 hours and a session is 5 hours, so each task fills a whole session by itself. Three full sessions are needed for three such tasks. The answer is 3.' },
  'edge-exact-fit': { example: 'exactFit', answer: 1, text: 'The tasks 4, 3, 2 and 1 add up to exactly 10 hours, the session length. One session holds all of them with no time left over. The answer is 1.' },
  'edge-single-task': { example: 'single', answer: 1, text: 'With one task, there is only one subset to consider, and it fits in one session with time to spare. One session is the minimum possible. The answer is 1.' },
  'edge-long-task-alone': { example: 'longestAlone', answer: 2, text: 'The 6 hour task fills a 6 hour session on its own, so it cannot share with anything. The two 2 hour tasks share the second session. The answer is 2.' },
  'edge-many-small-tasks': { example: 'manySmall', answer: 2, text: 'Six 1 hour tasks and a 4 hour session give four tasks in one session and two in another. Small tasks pack tightly, so only two sessions are needed. The answer is 2.' },
  'edge-greedy-order': { example: 'greedyTrap', answer: 2, text: 'Taking tasks in input order and opening a new session only when one is needed uses three sessions here. Pairing each 1 hour task with a 2 hour task uses two sessions, so placement matters. The answer is 2.' },
  'edge-order-free': { example: 'longestAlone', reversed: true, answer: 2, text: 'Reversing the tasks to 2, 2, 6 does not change the answer. A subset depends on which tasks it holds, not on the order they were listed. Both orders need 2 sessions. The answer is 2.' },
  'edge-invalid-task': { example: null, answer: null, text: 'A task longer than the session length, such as 7 hours in a 5 hour session, can never fit. The parser rejects that input before any trace is built. The visual shows no steps for it.' },
}

const TEXT = {
  'input-output': 'The input is a list of task durations in hours and one session length, given as JSON. The output is the fewest sessions that can hold every task. Each session may not exceed the session length.',
  'expected-answer': 'For the current input the answer is a single whole number. It is the count of sessions in the best packing that the trace finds.',
  'subsets-best': 'Every subset of tasks can be packed in some number of sessions. The method keeps the best packing for each subset, so larger subsets reuse smaller ones.',
  'remove-last-task': 'For a subset, pick one task to be the last one added. That task either fits in the open session or starts a new session.',
  'keep-pair': 'Each subset is scored by two numbers: the fewest sessions, then the least time in the last session. Fewer sessions always wins, and a tie goes to the lighter last session.',
  'try-all-assignments': 'A direct method tries every way to assign tasks to sessions. It is correct, but the number of assignments grows very quickly with the number of tasks.',
  'first-fit-greedy': 'A greedy method puts each task into the first session that has room. It is fast, but it can open more sessions than needed.',
  'subset-dp': 'Subset dynamic programming stores one best answer per subset. Each subset is built from one smaller subset plus one task, so no assignment is tried twice.',
  'chosen-strategy': 'Use subset dynamic programming. The trace fills one entry per subset of tasks, so every packing decision is recorded once.',
}

const SCENE_OF_PHASE = { start: 'start', mask: 'mask', done: 'done' }

// The members of a subset in list order, for narration.
const members = (tasks, mask) => tasks.filter((_, i) => (mask & (1 << i)) !== 0)

// Implementation beats come straight from trace frames whose phase matches the scene.
function traceBeats(scene, run) {
  const phase = SCENE_OF_PHASE[scene.id]
  return run.frames.filter(frame => frame.phase === phase).map(frame => {
    if (frame.phase === 'start') {
      return { title: scene.title, step: frame, narration: `The empty subset starts with one open session and no time used. ${frame.message} The loop below will fill in every other subset from smaller ones.` }
    }
    if (frame.phase === 'mask') {
      const mask = frame.snapshot.mask
      const set = members(run.input.tasks, mask).join(' + ')
      return { title: scene.title, step: frame, narration: `This step fills in subset ${set}. ${frame.message} The best packing keeps the fewest sessions, and then the least time in its last session.` }
    }
    return { title: scene.title, step: frame, narration: `The full subset holds every task. ${frame.message} That count is the answer returned by the method.` }
  })
}

// One beat per scene. Trace-backed scenes read run.frames; the others use authored text.
export function getLearningSteps({ scene, run }) {
  if (SCENE_OF_PHASE[scene.id]) {
    if (!run) return []
    const beats = traceBeats(scene, run)
    return beats.length ? beats : [{ title: scene.title, narration: `${scene.title} has no frames for this input.` }]
  }
  if (scene.id === 'input-output') {
    return [{ title: scene.title, narration: TEXT['input-output'] }]
  }
  if (scene.id === 'expected-answer') {
    const result = run ? ` For this input the answer is ${run.result}.` : ''
    return [{ title: scene.title, narration: `${TEXT['expected-answer']}${result}` }]
  }
  if (EDGE[scene.id]) {
    const edge = EDGE[scene.id]
    return [{ title: scene.title, narration: edge.text, answer: edge.answer }]
  }
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id] }]
  return [{ title: scene.title, narration: scene.title }]
}

export const edgeCaseIds = Object.keys(EDGE)
export { EDGE as edgeCases }
