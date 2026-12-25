import OverviewVisual from './OverviewVisual';
import authoredExamples0 from '../../config/examples/collection--879.js';

import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/intervalAndBudgetBatch.js';

const definition = { ...definitions[879], examples: authoredExamples0 };
function Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => renderSequenceVisual(step, definition)}
    renderReasoning={() => <><h3>What this achieves</h3><p>{definition.strategy}</p></>} />;
}
export default Visualizer;
