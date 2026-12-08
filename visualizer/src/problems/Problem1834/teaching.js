// Teaching trace for 1834: the shared solver's frames, each tagged with its state in the solution flow (flow.js).
// The solver is unchanged. Decoration adds a start frame, a done frame, and a node and flowPath on every frame.
import { definitions } from '../families/collectionStories/definitionGroups/continued.js';

const base = definitions[1834];

// Scheduling frames only, a clock-zero start frame, and a done frame after the last run.
// A choice made before any run is the 'choose' state; after a run it is 'choose-again'. Idle works the same way.
export function decorate(run) {
  const scheduled = run.frames.filter(frame => frame.scheduling);
  const first = scheduled[0];
  const start = {
    ...first,
    phase: 'start',
    node: 'start',
    flowPath: ['start'],
    message: 'All tasks are waiting. The CPU is free at clock 0, and nothing has run yet.',
    scheduling: {
      ...first.scheduling,
      time: 0, event: 'Ready', selected: null, arrived: [], rejected: [], jumpTo: null, running: undefined,
      ready: [], busy: [], output: [],
      future: [...first.scheduling.all].sort((a, b) => a.arrival - b.arrival || a.id - b.id),
    },
  };
  let runs = 0;
  let chooses = 0;
  const tagged = scheduled.map(frame => {
    const event = frame.scheduling.event;
    let node;
    if (event === 'Idle') node = runs ? 'idle-again' : 'idle';
    else if (event === 'Choose') { node = chooses ? 'choose-again' : 'choose'; chooses += 1; }
    else { node = 'run'; runs += 1; }
    return { ...frame, node, flowPath: [node] };
  });
  const last = tagged[tagged.length - 1];
  const done = {
    ...last,
    phase: 'done',
    node: 'done',
    flowPath: ['done'],
    message: 'Every task has finished, so the processing order is complete.',
    scheduling: { ...last.scheduling, event: 'Done', selected: null, arrived: [], rejected: [], running: undefined, ready: [], future: [] },
  };
  return { ...run, frames: [start, ...tagged, done] };
}

export const teachingDefinition = { ...base, build(input) { return decorate(base.build(input)); } };
