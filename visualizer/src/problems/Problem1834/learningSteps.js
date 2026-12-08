// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
// The solver is the shared 1834 definition; this file only reads its frames and results.
import { definitions } from '../families/collectionStories/definitionGroups/continued.js';
import { teachingDefinition } from './teaching.js';
import { FLOW, CASES, formatInput, describeState } from './flow.js';
import { caseLearningSteps } from '../../components/shared/caseLessons.js';

const base = definitions[1834];
export { FLOW, CASES };

// Case beats: each case reaches its own state in the teaching trace.
const caseBeats = caseLearningSteps(teachingDefinition, CASES, { describeState, formatInput });

// Authored teaching inputs, written for this guide. Each task is [arrival time, duration].
export const edgeExamples = {
  single: [[4, 3]],
  allTogether: [[3, 2], [3, 1], [3, 2]],
  idleJump: [[10, 2], [30, 1], [31, 4]],
  noPreempt: [[1, 8], [2, 2], [4, 1]],
  arrivalAtFinish: [[1, 3], [4, 2], [4, 1]],
  unsorted: [[5, 1], [1, 1], [3, 1]],
};

// Each requirement edge scene names its example and the rule it demonstrates.
export const edgeScenes = {
  'edge-single-task': { example: 'single' },
  'edge-equal-duration': { example: 'allTogether' },
  'edge-idle-jump': { example: 'idleJump' },
  'edge-no-preempt': { example: 'noPreempt' },
  'edge-overtake': { example: 'noPreempt' },
  'edge-arrival-at-finish': { example: 'arrivalAtFinish' },
  'edge-unsorted-input': { example: 'unsorted' },
  'edge-late-first-arrival': { example: 'unsorted' },
};

export const expectedOrder = {
  single: [0],
  allTogether: [1, 0, 2],
  idleJump: [0, 1, 2],
  noPreempt: [0, 2, 1],
  arrivalAtFinish: [0, 2, 1],
  unsorted: [1, 2, 0],
};

// Solve an input through the shared trace. The same call is used by the workspace and by the tests.
export function solve(tasks) {
  return base.build({ tasks }).result;
}

// The teaching run keeps only the scheduling frames, matching what the normal-view visual renders.
export function teachingRun(tasks) {
  return teachingDefinition.build({ tasks });
}

const fmt = order => `[${order.join(', ')}]`;

const TEXT = {
  'input-output': 'Each task is a pair: its arrival time and its duration. The answer is the order in which one CPU finishes the tasks, written as task indices.',
  'expected-answer': 'The example below has three tasks that arrive together. The CPU takes the shortest one first, and the tie between the two equal durations goes to the smaller index.',
  'ready-set': 'Keep tasks that have not arrived apart from tasks that are ready. Only the ready set competes for the CPU at any moment.',
  'clock-jump': 'If the ready set is empty, nothing can run until the next arrival. The clock jumps straight to that arrival instead of ticking through empty time.',
  'no-preemption': 'Once a task starts, it runs to completion. A shorter task that arrives later waits for the next free moment.',
  'alt-rescan': 'Rescanning every task at each decision is correct and simple. It costs a full pass over all tasks for each of the n choices.',
  'alt-heap': 'A min-heap of ready tasks, keyed by duration then index, gives the next choice in logarithmic time. Tasks are moved into it as the clock passes their arrival.',
  'alt-permutations': 'Trying every order and keeping the first one that matches the rule is exponential. It is shown only to rule it out.',
  'chosen-strategy': 'Sort tasks by arrival, keep a pointer into that list, and use a min-heap of ready tasks. This keeps each choice cheap and matches the rule exactly.',
};

// Narration for each requirement edge case, built from the real result of its example.
function edgeNarration(scene, order) {
  const sentences = {
    'edge-single-task': [`One task arrives, so there is nothing to compare.`, `The CPU idles until its arrival, runs it once, and returns ${fmt(order)}.`],
    'edge-equal-duration': [`All three tasks arrive at clock 3 with durations 2, 1, and 2.`, `The shortest task 1 runs first, then tasks 0 and 2 tie on duration, so the smaller index 0 runs before 2.`, `The answer is ${fmt(order)}.`],
    'edge-idle-jump': [`The CPU has nothing to do until clock 10, so the clock jumps there.`, `Task 1 arrives at 30 and task 2 at 31, each after the CPU is idle again.`, `The answer is ${fmt(order)}.`],
    'edge-no-preempt': [`Task 0 starts at clock 1 and keeps the CPU until it finishes at 9.`, `Tasks 1 and 2 arrive during that run but cannot interrupt it.`, `Once the CPU frees, the shorter task 2 goes before task 1, giving ${fmt(order)}.`],
    'edge-overtake': [`When the CPU frees at 9, task 2 has duration 1 and task 1 has duration 2.`, `Task 2 arrived later than task 1 but is shorter, so it overtakes and runs first.`, `The answer is ${fmt(order)}.`],
    'edge-arrival-at-finish': [`Task 0 finishes at clock 4, the same clock at which tasks 1 and 2 arrive.`, `Both arrivals are visible before the choice is made, so the shorter task 2 runs first.`, `The answer is ${fmt(order)}.`],
    'edge-unsorted-input': [`The tasks arrive out of order in the input: the list is not sorted by arrival.`, `The original indices stay attached to each task, so the answer names them correctly as ${fmt(order)}.`],
    'edge-late-first-arrival': [`The first arrival is at clock 1, not at zero, so the first jump starts the schedule.`, `Each later gap is also skipped by a clock jump, and the answer is ${fmt(order)}.`],
  };
  return sentences[scene.id].join(' ');
}

const EDGE_TITLES = {
  'edge-single-task': 'One task',
  'edge-equal-duration': 'Equal durations',
  'edge-idle-jump': 'Idle gap',
  'edge-no-preempt': 'No preemption',
  'edge-overtake': 'Shorter task overtakes',
  'edge-arrival-at-finish': 'Arrival at finish',
  'edge-unsorted-input': 'Unsorted input',
  'edge-late-first-arrival': 'Late first arrival',
};

// Lead sentence for each implementation phase; the frame's own message follows it.
const PHASE_LEAD = {
  inspect: 'The CPU checks what is ready at this clock.',
  update: 'This frame is one scheduling decision or one run of the chosen task.',
  done: 'Every task has finished, so the processing order is complete.',
};

// Implementation scenes take one beat per frame of their trace phase.
// The start frame carries no scheduling state, so the teaching run does not include it.
export function getLearningSteps({ scene, run }) {
  const cased = caseBeats(scene);
  if (cased) return cased;
  if (edgeScenes[scene.id]) {
    const { example } = edgeScenes[scene.id];
    const order = solve(edgeExamples[example]);
    return [{ title: EDGE_TITLES[scene.id], narration: edgeNarration(scene, order) }];
  }
  if (['start', 'inspect', 'update', 'done'].includes(scene.id)) {
    const frames = (run?.frames ?? []).filter(frame => frame.phase === scene.id);
    return frames.map(step => ({
      title: scene.title,
      narration: `${PHASE_LEAD[scene.id] ?? ''} ${step.message}`.trim(),
      step,
    }));
  }
  if (scene.id === 'walkthrough' || scene.source === 'algorithm-trace') return [];
  const text = TEXT[scene.id] ?? scene.title;
  return [{ title: scene.title, narration: text }];
}

export function taskRows(example) {
  return edgeExamples[example].map(([arrival, duration], id) => ({ id, arrival, duration }));
}
