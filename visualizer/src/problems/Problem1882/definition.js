import authoredExamples from '../../config/examples/collection--1882.js';
import { definitions } from '../families/collectionStories/definitionGroups/broad.js';
import { reasons } from './tutorial.js';

const RETURN_LINE = 7;
const base = definitions[1882];

// Shared definition with this problem's examples and scheduling-only frames. The shared finisher stamps the final frame with a generic line; this problem's return is pseudocode line 7.
// Each scheduling frame also carries its `why` (the reason-first sentence for its event), so step mode shows the reason from the trace.
export const definition = { ...base, examples: authoredExamples, build(input) {
  const run = base.build(input);
  const frames = run.frames.filter(frame => frame.scheduling)
    .map(frame => {
      const withLine = frame.phase === 'done' ? { ...frame, activeLine: RETURN_LINE } : frame;
      const reason = reasons[frame.scheduling.event];
      return reason ? { ...withLine, why: reason[1] } : withLine;
    });
  return { ...run, frames };
} };
