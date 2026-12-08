// Teaching trace for 1879: the mask-assignment frames, each tagged with its state in the solution flow (flow.js).
// The solver is unchanged. A pick frame is 'inspect'; its decision frame is 'update' with improves or keeps.
import { definitions } from '../families/collectionStories/definitionGroups/broad.js';

const base = definitions[1879];

const stateOf = frame => {
  if (frame.phase === 'start') return 'start';
  if (frame.phase === 'done') return 'done';
  if (frame.phase === 'inspect') return 'pick';
  return frame.assignment?.decided === 'improves' ? 'improve' : 'keep';
};

export const teachingDefinition = { ...base, build(input) {
  const run = base.build(input);
  return {
    ...run,
    frames: run.frames.filter(frame => frame.assignment).map(frame => {
      const node = stateOf(frame);
      return { ...frame, node, flowPath: [node] };
    }),
  };
} };
