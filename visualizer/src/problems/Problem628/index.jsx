import OverviewVisual from './OverviewVisual';
import authoredExamples0 from '../../config/examples/sequence--628.js';

import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/sequenceStories/definitions';
import { code, python, LINE_MAP } from './algorithm';

const base = definitions[628];
const definition = {
  ...base,
  examples: authoredExamples0,
  url: 'https://leetcode.com/problems/maximum-product-of-three-numbers/',
  code,
  python,
  pythonStages: undefined,
  build: raw => {
    const trace = base.build(raw);
    return { ...trace, frames: trace.frames.map(frame => ({ ...frame, activeLine: LINE_MAP[frame.activeLine] ?? frame.activeLine })) };
  },
};
function Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => renderSequenceVisual(step, definition)}
    renderReasoning={() => <><h3>What this achieves</h3><p>{definition.strategy}</p></>} />;
}
export default Visualizer;
