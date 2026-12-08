// Solution flow for 1834 (single CPU, shortest ready task first): states, arrows and one case per state.
// Layout is on a 650 x 320 grid; every state box is 170 x 32.

export const FLOW = {
  width: 650, height: 320,
  nodes: [
    { id: 'start', label: 'clock 0, sort by arrival', title: 'Start', plain: 'Tasks are sorted by arrival. The CPU is free at clock 0 and nothing has run.', x: 10, y: 10 },
    { id: 'idle', label: 'clock jumps to next arrival', title: 'Nothing is ready', plain: 'No task has arrived by the clock, so the CPU idles and the clock jumps straight to the next arrival.', x: 240, y: 10 },
    { id: 'idle-again', label: 'clock jumps to next arrival', title: 'Idle after a run', plain: 'The CPU is free again but no task is ready, so the clock jumps to the next arrival.', x: 10, y: 210 },
    { id: 'choose', label: 'shortest ready task', title: 'Choose the first task', plain: 'Arrived tasks join the ready set. The shortest duration runs next; equal durations go to the smaller index.', x: 240, y: 110 },
    { id: 'choose-again', label: 'shortest ready task', title: 'Choose after a run', plain: 'The CPU is free and the ready set is not empty. Arrived tasks join, and the shortest duration runs next.', x: 470, y: 110 },
    { id: 'run', label: 'run to completion', title: 'Run the chosen task', plain: 'The chosen task holds the CPU until it finishes. Tasks that arrive meanwhile wait; nothing preempts it.', x: 240, y: 210 },
    { id: 'done', label: 'processing order complete', title: 'Done', plain: 'Every task has run. The processing order is the list of task indices, in the order they ran.', x: 470, y: 270 },
  ],
  edges: [
    { from: 'start', to: 'choose', label: 'task ready at 0', why: 'A task arrives at clock 0, so the ready set is not empty and the CPU chooses at once.' },
    { from: 'start', to: 'idle', label: 'nothing at 0', why: 'Every task arrives later than clock 0, so the CPU idles until the first arrival.' },
    { from: 'idle', to: 'choose', label: 'arrival', why: 'The clock has jumped to an arrival, so that task joins the ready set and the CPU chooses.' },
    { from: 'choose', to: 'run', label: 'start shortest', why: 'The chosen task starts now and keeps the CPU until it finishes.' },
    { from: 'run', to: 'choose-again', label: 'CPU free, tasks ready', why: 'The CPU is free at the finish time, and some task is ready, so the next choice is made.' },
    { from: 'run', to: 'idle-again', label: 'CPU free, none ready', why: 'The CPU is free and no task is waiting, so the clock jumps to the next arrival.' },
    { from: 'run', to: 'done', label: 'no tasks left', why: 'Every task has run, so the processing order is complete.', labelAt: 0.5 },
    { from: 'idle-again', to: 'choose-again', label: 'arrival', why: 'The clock has jumped to an arrival, so that task joins the ready set and the CPU chooses.' },
    { from: 'choose-again', to: 'run', why: 'The newly chosen task starts and keeps the CPU until it finishes.' },
  ],
};

// One case per state. Each input is the smallest that reaches the state.
export const CASES = [
  { id: 'case-start', title: 'Task ready at clock 0', target: 'choose', input: { tasks: [[0, 2]] }, rule: 'A task has arrived at clock 0, so the CPU chooses it at once.' },
  { id: 'case-idle', title: 'Nothing ready at clock 0', target: 'idle', input: { tasks: [[4, 3]] }, rule: 'No task has arrived, so the CPU idles and the clock jumps to the arrival at 4.' },
  { id: 'case-run', title: 'Run the chosen task', target: 'run', input: { tasks: [[0, 2]] }, rule: 'The chosen task runs to completion; nothing interrupts it.' },
  { id: 'case-again', title: 'Choose after a run', target: 'choose-again', input: { tasks: [[0, 2], [1, 1]] }, rule: 'The CPU is free at clock 2 and task 1 arrived at clock 1, so it is ready and gets chosen.' },
  { id: 'case-idle-again', title: 'Idle after a run', target: 'idle-again', input: { tasks: [[0, 1], [5, 1]] }, rule: 'The CPU is free at clock 1 and nothing waits, so the clock jumps to the arrival at 5.' },
  { id: 'case-done', title: 'Every task has run', target: 'done', input: { tasks: [[0, 2]] }, rule: 'No task is left, so the processing order is complete.' },
];

const list = items => `[${items.join(', ')}]`;
export const formatInput = input => `tasks ${JSON.stringify(input.tasks)}`;
export const describeState = step => {
  const s = step.scheduling;
  const ready = (s.ready ?? []).map(task => `T${task.id} (${task.duration})`);
  return `clock ${s.time}, ready ${ready.length ? list(ready) : 'empty'}, order so far ${list(s.output ?? [])}`;
};
