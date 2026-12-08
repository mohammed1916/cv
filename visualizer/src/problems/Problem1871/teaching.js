// Teaching trace for 1871: the jump-window frames, each tagged with its state in the solution flow (flow.js).
// The solver and its per-operation stages are unchanged; this only names each frame's state.
import { definitions } from '../families/collectionStories/definitionGroups/broad.js';
import { jumpWindowDefinition } from './trace.js';

const base = jumpWindowDefinition(definitions[1871], []);

// One state per operation stage. The final frame (phase 'done') is the done state.
const NODE = { init: 'start', loop: 'loop', enter_check: 'enter_check', enter: 'enter', leave_check: 'leave_check', leave: 'leave', update: 'update' };

export const teachingDefinition = { ...base, build(input) {
  const run = base.build(input);
  return {
    ...run,
    frames: run.frames.map(frame => {
      const node = frame.phase === 'done' ? 'done' : NODE[frame.codeStage];
      return { ...frame, node, flowPath: [node] };
    }),
  };
} };
