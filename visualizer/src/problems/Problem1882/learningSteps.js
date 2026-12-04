// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { reasons } from './tutorial.js';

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

// Implementation scenes take one beat per trace frame with that phase.
const PHASE_SCENES = ['start', 'inspect', 'update', 'done'];

// Beats for one scene. Edge and rule scenes get a text beat; implementation scenes get a beat for each matching frame.
export function getLearningSteps({ scene, run }) {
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
