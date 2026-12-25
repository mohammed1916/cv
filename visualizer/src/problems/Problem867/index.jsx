import OverviewVisual from './OverviewVisual';
import authoredExamples0 from '../../config/examples/sequence--867.js';

import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/sequenceStories/definitions';

const definition = { ...definitions[867], examples: authoredExamples0, url: 'https://leetcode.com/problems/transpose-matrix/' };
function Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => renderSequenceVisual(step, definition)}
    renderReasoning={() => <><h3>What this achieves</h3><p>{definition.strategy}</p></>} />;
}
export default Visualizer;
