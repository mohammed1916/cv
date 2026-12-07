// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { reasons } from './tutorial.js';
import { definition } from './definition.js';
import { caseLearningSteps } from '../../components/shared/caseLessons.js';

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
// Each input is an object of server weights and task durations; task i arrives at time i.
export const edgeExamples = {
  tie: { servers: [2, 2, 2], tasks: [3, 1, 1] },
  serial: { servers: [8], tasks: [4, 2, 7] },
  idle: { servers: [7, 2], tasks: [1, 1, 1] },
  single: { servers: [1], tasks: [1] },
  simultaneous: { servers: [3, 1], tasks: [4, 3, 1, 2] },
  long: { servers: [2, 5], tasks: [6, 1, 1] },
};

// One entry per edge-case scene. `answer` is the solver result the narration describes; the test checks both.
export const edgeScenes = {
  'edge-tie': {
    example: 'tie', answer: [0, 1, 1],
    narration: 'Servers 0, 1 and 2 all have weight 2, so weight cannot separate them. Task 0 takes server 0 because the smaller index wins a tie. Task 1 takes server 1 while server 2 is also idle, and task 2 takes server 1 again when it frees at time 2. The answer is [0,1,1].',
  },
  'edge-serial': {
    example: 'serial', answer: [0, 0, 0],
    narration: 'Only one server exists, so every task must use it. Task 1 arrives at time 1 and waits until time 4, when task 0 finishes. Task 2 arrives at time 2, waits until time 6, and runs to time 13. The answer is [0,0,0].',
  },
  'edge-idle': {
    example: 'idle', answer: [1, 1, 1],
    narration: 'Server 1 has weight 2 and server 0 has weight 7, so server 1 is chosen whenever it is idle. Each one-unit task finishes before the next arrives, so server 1 is idle again each time. Server 0 never runs, and the clock jumps over the idle gaps. The answer is [1,1,1].',
  },
  'edge-single': {
    example: 'single', answer: [0],
    narration: 'There is one task and one server, so the only choice is server 0. The task starts at time 0 and runs for its full duration. The answer is [0].',
  },
  'edge-simultaneous': {
    example: 'simultaneous', answer: [1, 0, 1, 0],
    narration: 'Both servers finish at time 4, so both return to the idle pool before any new task is chosen. Task 2 then takes server 1 because its weight 1 is lighter than server 0 weight 3. Task 3 also starts at time 4 and takes server 0. The answer is [1,0,1,0].',
  },
  'edge-long': {
    example: 'long', answer: [0, 1, 1],
    narration: 'Server 0 has weight 2 and takes task 0, which blocks it until time 6. Task 1 arrives at time 1 while server 0 is busy, so it uses server 1. Task 2 arrives at time 2, when server 1 has just freed, so it reuses server 1. The answer is [0,1,1].',
  },
  'edge-heavy': {
    example: 'long', answer: [0, 1, 1],
    narration: 'Server 1 has weight 5, heavier than server 0 with weight 2, so it is only chosen when the lighter server is busy. Task 1 uses it because server 0 is still running task 0. Once server 1 is free again, the lighter server is not needed and task 2 goes back to server 1. The answer is [0,1,1].',
  },
  'edge-wait': {
    example: 'simultaneous', answer: [1, 0, 1, 0],
    narration: 'Both servers are busy when task 2 arrives at time 2, so no idle server exists yet. The clock cannot start task 2 until the earliest finish, which is time 4. At that point task 2 chooses among the servers that just freed, and the answer is [1,0,1,0].',
  },
};

const RULES = {
  'rule-arrival-order': 'Task i arrives at time i, and the answers must follow the task order. A task cannot start before it arrives, and an earlier task is always placed first.',
  'rule-weight': 'Among the idle servers, the lightest weight is chosen first, and equal weights go to the smaller index. Weight decides which idle server is picked, not how long a task runs.',
};

const TEXT = {
  'input-output': 'Input: servers, a list of weights, and tasks, a list of durations. Task i arrives at time i. Output: one server index for each task, in task order.',
  'expected-answer': 'For the current input, the answer is one server index per task. The final clock only says when every task has been assigned, not when every task has finished.',
  'intuition-clock': 'The clock only moves forward. When a task arrives while a server is idle, the clock stays put or moves to that arrival, and idle time between arrivals is skipped.',
  'intuition-pools': 'Servers belong to one of two pools. Idle servers can take a task now, and busy servers wait until their finish time has passed.',
  'intuition-finish': 'A busy server is free again at its finish time. When every server is busy, the next possible start is the earliest finish, so the clock jumps there.',
  'alt-scan': 'Scanning every server for each task is correct and easy to check. It costs time proportional to tasks times servers, and it does not use the order of finish times.',
  'alt-heaps': 'Two heaps can hold the idle pool, ordered by weight then index, and the busy pool, ordered by finish time. Each task then takes the root of the idle heap after releases.',
  'alt-events': 'Sorting completions by finish time lets the clock visit only the moments when a server frees. This avoids scanning servers that are still busy.',
  'chosen-strategy': 'Process tasks in arrival order. Release finished servers, wait if none is idle, choose the lightest idle server, then schedule its finish time.',
};

// Solution flow: one state per traced event. Boxes are 170 x 32 on a 650 x 320 layout.
export const FLOW = {
  width: 650, height: 320,
  nodes: [
    { id: 'start', label: 'all servers idle', title: 'Start', plain: 'Every server goes into the idle heap, ordered by weight, then index. The busy heap starts empty.', x: 10, y: 10 },
    { id: 'arrive', label: 'clock = max(clock, i)', title: 'Task i arrives', plain: 'Task i arrives at time i. The clock moves forward to it, or stays if it is already later.', x: 240, y: 10 },
    { id: 'release', label: 'release finish <= clock', title: 'Release finished servers', plain: 'Every busy server whose finish time is at most the clock moves back to the idle heap.', x: 470, y: 10 },
    { id: 'check', label: 'idle heap not empty', title: 'A server is idle', plain: 'At least one server is idle, so the task starts at the current clock without waiting.', x: 240, y: 95 },
    { id: 'wait', label: 'clock = earliest finish', title: 'Every server busy', plain: 'No server is idle, so the clock jumps to the smallest finish time in the busy heap.', x: 470, y: 95 },
    { id: 'rerelease', label: 'release at new clock', title: 'Release after the wait', plain: 'At the new clock, every server finishing then returns to the idle heap, possibly several at once.', x: 470, y: 180 },
    { id: 'choose', label: 'pop (weight, index)', title: 'Choose the lightest', plain: 'The idle heap root is the lightest idle server; equal weights go to the smaller index.', x: 240, y: 180 },
    { id: 'record', label: 'answer.append(server)', title: 'Record the server', plain: 'The chosen server leaves the idle pool and its index is the answer for this task.', x: 10, y: 265 },
    { id: 'assign', label: 'busy.push(clock + d)', title: 'Schedule the finish', plain: 'The task duration sets when the server is free again; it goes into the busy heap with that finish time.', x: 10, y: 180 },
    { id: 'done', label: 'return answer', title: 'Done', plain: 'Every task has a server, so return the recorded indices in task order.', x: 10, y: 95 },
  ],
  edges: [
    { from: 'start', to: 'arrive', label: 'first task', why: 'Tasks are handled in arrival order, starting with task 0.' },
    { from: 'arrive', to: 'release', label: 'free finished', why: 'Servers that finished by now must be idle again before choosing.' },
    { from: 'release', to: 'check', label: 'some idle', why: 'The idle heap is not empty, so the task can start now.' },
    { from: 'release', to: 'wait', label: 'none idle', why: 'Every server is busy, so the task has to wait for the earliest finish.' },
    { from: 'wait', to: 'rerelease', label: 'clock jumped', why: 'The clock is now at a finish time, so at least one server can be released.' },
    { from: 'check', to: 'choose', label: 'pick', why: 'Take the root of the idle heap.' },
    { from: 'rerelease', to: 'choose', label: 'pick', why: 'Choose among the servers that just freed (and any already idle).' },
    { from: 'choose', to: 'record', label: 'take it', why: 'The chosen server leaves the idle pool and becomes the answer for this task.' },
    { from: 'record', to: 'assign', label: 'run task', why: 'The server runs the task until clock + duration.' },
    { from: 'assign', to: 'arrive', label: 'next task', why: 'More tasks remain, so the next one arrives.' },
    { from: 'assign', to: 'done', label: 'no tasks left', why: 'Every task has a server, so the loop ends.' },
  ],
};

// One case per branch of the flow; each input is the smallest that reaches it (authored for this lesson).
export const CASES = [
  { id: 'case-check', title: 'A server is idle', target: 'check', input: { servers: [1], tasks: [1] }, rule: 'At least one server is idle, so the task starts at the current clock.' },
  { id: 'case-wait', title: 'Every server is busy', target: 'wait', input: { servers: [1], tasks: [2, 1] }, rule: 'The only server is still running task 0, so the clock jumps to its finish time.' },
  { id: 'case-rerelease', title: 'Release after the wait', target: 'rerelease', input: { servers: [1], tasks: [2, 1] }, rule: 'At the new clock the server finishes, so it returns to the idle heap.' },
  { id: 'case-choose', title: 'Choose the lightest server', target: 'choose', input: { servers: [3, 1], tasks: [1] }, rule: 'Both servers are idle; server 1 has the smaller weight, so it is chosen.' },
  { id: 'case-assign', title: 'Schedule the finish', target: 'assign', input: { servers: [1], tasks: [3] }, rule: 'The task runs for its duration, so the server is busy until clock + duration.' },
  { id: 'case-done', title: 'Every task assigned', target: 'done', input: { servers: [1], tasks: [1] }, rule: 'No tasks remain, so the recorded servers are returned.' },
];

const list = items => `[${items.join(', ')}]`;
export const formatInput = input => `servers ${list(input.servers)}, tasks ${list(input.tasks)}`;
export const describeState = step => {
  const s = step.scheduling;
  const busy = s.busyTop ? `, earliest finish ${s.busyTop[0]} (S${s.busyTop[1]})` : '';
  return `clock ${s.time}, idle ${list(s.eligible.map(id => `S${id}`))}${busy}, answer ${list(s.output.slice(0, s.outputCount))}`;
};
const caseBeats = caseLearningSteps(definition, CASES, { describeState, formatInput });

// Implementation scenes take one beat per trace frame with that phase.
const PHASE_SCENES = ['start', 'inspect', 'update', 'done'];

// Beats for one scene. Edge and rule scenes get a text beat; implementation scenes get a beat for each matching frame.
export function getLearningSteps({ scene, run }) {
  const cased = caseBeats(scene);
  if (cased) return cased;
  if (PHASE_SCENES.includes(scene.id)) {
    if (!run) return [];
    return run.frames.filter(frame => frame.phase === scene.id).map(frame => {
      const reason = reasons[frame.scheduling?.event];
      return { title: reason ? reason[0] : scene.title, narration: `${frame.why ?? ''} ${frame.message}`.trim(), step: frame };
    });
  }
  const narration = edgeScenes[scene.id]?.narration ?? RULES[scene.id] ?? TEXT[scene.id] ?? scene.title;
  return [{ title: scene.title, narration }];
}
