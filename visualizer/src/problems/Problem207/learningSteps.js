// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this page, not copied from any problem statement.
// Each value is the { numCourses, prerequisites } shape accepted by buildTrace; a pair [a, b] means b comes before a.
export const edgeExamples = {
  noPairs: { numCourses: 1, prerequisites: [] },
  selfLoop: { numCourses: 1, prerequisites: [[0, 0]] },
  apartCycle: { numCourses: 4, prerequisites: [[1, 0], [3, 2], [2, 3]] },
  chain: { numCourses: 3, prerequisites: [[1, 0], [2, 1]] },
  diamond: { numCourses: 4, prerequisites: [[1, 0], [2, 0], [3, 1], [3, 2]] },
  longCycle: { numCourses: 4, prerequisites: [[1, 0], [2, 1], [3, 2], [0, 3]] },
}

// Implementation scenes: each one shows the trace frames of one phase.
const FRAME_PHASES = {
  'init-question': ['init'],
  'add-prerequisite': ['build'],
  'start-search': ['start'],
  'visit-course': ['visit'],
  'follow-prerequisite': ['explore'],
  'finish-course': ['finish'],
  'report-cycle': ['cycle'],
  'report-answer': ['done'],
}

const TEXT = {
  'input-output': 'The input is numCourses and a list of prerequisite pairs [course, prerequisite]. The output is true when every course can be finished, and false otherwise. Each pair means the course needs the prerequisite first.',
  'expected-answer': 'For the current input, the answer is the boolean shown below. It depends only on whether the prerequisite arrows contain a loop. The steps that follow explain how the search finds that loop.',
  'rule-prerequisites-first': 'A pair [a, b] means course b must be finished before course a can start. Read each pair as an arrow from the course to the course it needs. A loop of arrows means some course would have to wait for itself.',
  'visit-once': 'Searching again from every course would repeat work when courses share prerequisites. Marking each course once means later searches can stop at it. Each course is then expanded a single time.',
  'in-progress-loop': 'A course in progress is on the current path of the search. Reaching that same course again means the path returned to itself. That single signal is enough to answer false.',
  'finish-after-prereqs': 'A course can only finish after every prerequisite finishes. It is recorded as finished only when its search ends without a loop. That order is what makes the finished marks trustworthy.',
  'brute-force-paths': 'One option checks every chain of prerequisites from every course. It finds loops, but it repeats the same work on shared courses. The cost grows quickly as the number of chains grows.',
  'kahn-peel': 'Another option repeatedly removes courses that have no unfinished prerequisites. If every course is removed, there was no loop. This works in linear time too, but it tracks counts of waiting prerequisites instead of a search path.',
  'dfs-three-states': 'The chosen option searches depth first and gives each course one of three states: unvisited, in progress, or finished. Each course and each pair is handled once. The answer is false only when an in-progress course is reached again.',
  'chosen-strategy': 'Use depth-first search with three states. Its work is linear in the number of courses plus pairs. Its trace shows exactly where a loop closes, which is the point of this visual.',
}

const EDGE = {
  'edge-no-pairs': 'With no prerequisite pairs, nothing blocks any course. The single course can be finished, so the answer is true. This case checks that an empty pair list is handled without an error.',
  'edge-self-loop': 'The pair [0, 0] says course 0 must be finished before course 0 itself. No course can go first, so the answer is false. The search reaches course 0 while it is still in progress.',
  'edge-two-course-loop': 'Courses 2 and 3 each need the other, so neither can start. Courses 0 and 1 form a chain that could be finished on its own. One blocked pair is enough to make the answer false.',
  'edge-chain': 'Here each course needs only the one before it: course 1 after course 0, and course 2 after course 1. The arrows point one way and never return. The courses can be finished in order, so the answer is true.',
  'edge-shared-prerequisite': 'Courses 1 and 2 both need course 0, and course 3 needs both 1 and 2. Several paths meet at course 3 without returning to an earlier course. The answer is true, and a finished course is reused without repeating its search.',
  'edge-long-cycle': 'Four courses form one loop: 0 needs 3, 3 needs 2, 2 needs 1, and 1 needs 0. The search travels around the loop and reaches a course that is still in progress. The answer is false.',
  'edge-cycle-elsewhere': 'Course 0 has nothing before it and is not part of the loop, so it can always be finished. The loop between courses 2 and 3 still blocks the schedule. The answer is false because every course must be finished.',
  'edge-empty': 'The problem needs at least one course, so a course count of zero is outside the input rules. The visualizer rejects numCourses below 1 before any step runs. No answer is produced for that input.',
}

const EDGE_EXAMPLE = {
  'edge-no-pairs': edgeExamples.noPairs,
  'edge-self-loop': edgeExamples.selfLoop,
  'edge-two-course-loop': edgeExamples.apartCycle,
  'edge-chain': edgeExamples.chain,
  'edge-shared-prerequisite': edgeExamples.diamond,
  'edge-long-cycle': edgeExamples.longCycle,
  'edge-cycle-elsewhere': edgeExamples.apartCycle,
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: scene.id === 'report-cycle' ? 'The search found no loop for this input, so this step does not run.' : scene.title }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title, example: EDGE_EXAMPLE[scene.id] }]
}
