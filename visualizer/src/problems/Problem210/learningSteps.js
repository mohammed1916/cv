// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are our own small graphs, not taken from any statement.
export const edgeExamples = {
  single: { numCourses: 1, prerequisites: [] },
  isolated: { numCourses: 3, prerequisites: [] },
  chain: { numCourses: 3, prerequisites: [[1, 0], [2, 1]] },
  branches: { numCourses: 4, prerequisites: [[1, 0], [2, 0], [3, 1], [3, 2]] },
  cycle: { numCourses: 3, prerequisites: [[1, 0], [2, 1], [0, 2]] },
  partial: { numCourses: 4, prerequisites: [[1, 0], [2, 1], [1, 2]] },
}

// Implementation scenes draw from the trace frames whose phase is listed here.
const IMPLEMENTATION = {
  'init-state': ['init'],
  'add-edge': ['build'],
  'seed-queue': ['seed'],
  'take-course': ['pop'],
  'unlock-check': ['relax'],
  'enqueue-ready': ['enqueue'],
  'return-answer': ['done'],
}

const TEXT = {
  'input-output': 'The input is a number of courses and a list of [course, pre] pairs, with at most 14 courses. The output is one order that takes every course after its prerequisites, or an empty list when that is impossible.',
  'expected-answer': 'The answer is one valid order when every course can be taken, and an empty list otherwise. Several orders can be valid, so the visualizer shows the one its queue produces.',
  'prereq-rule': 'A pair [course, pre] means pre must be taken before course. A course can be taken only after every one of its prerequisites is finished.',
  'edge-single-course': 'With one course and no pairs, nothing blocks it. The order contains just that course.',
  'edge-no-prerequisites': 'When no pairs are given, every course is ready at the start. Any order of the courses is valid, and this visual takes them by index.',
  'edge-linear-chain': 'In a chain, each course unlocks only the next one. The queue holds one course at a time, so the order is forced.',
  'edge-several-orders': 'Courses 1 and 2 both wait only for course 0, and course 3 waits for both. Either of 1 or 2 can go first, so more than one order is valid.',
  'edge-cycle': 'Here each course waits for another in a loop. No course ever reaches zero unfinished prerequisites, so the queue stays empty and the answer is an empty list.',
  'edge-partial-cycle': 'Course 0 is free and is taken, but courses 1 and 2 wait for each other. Only some courses are taken, so the answer is still an empty list.',
  'edge-duplicate-pair': 'A pair given twice counts twice: the course waits for two unfinished prerequisites, and each is released separately. The answer is unchanged, but the counts must match the input exactly.',
  'edge-course-limit': 'The visual accepts at most 14 courses, and it rejects larger inputs before any step runs. Within that limit, the same rules apply.',
  'blocked-course': 'A course with unfinished prerequisites cannot be taken yet. Its count of waiting prerequisites tells how many must finish first.',
  'zero-means-ready': 'When a course has no unfinished prerequisites left, its count is zero and it is ready. Only ready courses join the queue.',
  'order-or-cycle': 'Every course taken is one step of the order. If fewer courses are taken than exist, some course was blocked by a cycle.',
  'repeated-scan': 'One idea scans all courses for a free one, takes it, and repeats. This is correct but rescans the same courses many times, so it costs about V times the courses per round.',
  'dfs-colouring': 'Depth-first search marks courses as unvisited, on the current path, or finished. Reaching a course on the current path means a cycle, and a valid order comes from finishing courses in reverse.',
  'kahn-queue': 'Kahn’s method keeps a queue of ready courses and a count per course. Each prerequisite edge is used once, so the whole run is linear in courses plus pairs.',
  'chosen-strategy': 'Use Kahn’s queue. Count prerequisites first, then take ready courses one by one and release their dependents. A cycle shows up as fewer taken courses than courses in total.',
  'init-state': 'Start with an empty list of dependents for each course and a count of zero for each one. The queue and the order are empty too.',
  'add-edge': 'Each pair adds an arrow from its prerequisite to the course that needs it. That course’s count of unfinished prerequisites goes up by one.',
  'seed-queue': 'Courses with a count of zero have nothing blocking them. They go into the queue in index order before any course is taken.',
  'take-course': 'The front course has no unfinished prerequisites, so it is safe to take. It is appended to the order.',
  'unlock-check': 'Taking a course satisfies one prerequisite of each course that depends on it. Each of those counts drops by one.',
  'enqueue-ready': 'A dependent whose count reached zero has every prerequisite finished, so it joins the queue.',
  'return-answer': 'If every course was taken, the order is the answer. Otherwise a cycle blocks some course and the answer is an empty list.',
}

const FALLBACK = {
  'init-state': 'Every course starts with a count of zero and an empty list of dependents.',
  'add-edge': 'This input has no prerequisite pairs, so no arrows are added.',
  'seed-queue': 'No course starts with a count of zero, so the queue starts empty.',
  'take-course': 'The queue is empty, so no course is taken.',
  'unlock-check': 'No course was taken with dependents, so no count changes.',
  'enqueue-ready': 'No dependent reached zero in this run, so nothing joins the queue.',
  'return-answer': 'The run has no final frame, so the answer is shown in the walkthrough.',
}

// Implementation scenes: one beat per matching trace frame; a text beat when no frame matches.
export function getLearningSteps({ scene, run }) {
  const phases = IMPLEMENTATION[scene.id]
  if (phases) {
    const frames = run?.frames ?? []
    const steps = frames.filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] ?? TEXT[scene.id] ?? scene.title }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
