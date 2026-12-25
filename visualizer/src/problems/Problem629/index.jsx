import OverviewVisual from './OverviewVisual';
import authoredExamples0 from '../../config/examples/collection--629.js';

import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/intervalAndBudgetBatch.js';
import { buildTrace, phases, code, python } from './algorithm';

const base = definitions[629];
const definition = { ...base, examples: authoredExamples0, build: buildTrace, phases, code, python, pythonStages: undefined };
function Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => renderSequenceVisual(step, definition)}
    renderReasoning={() => <><h3>What this achieves</h3><p>{definition.strategy}</p></>} />;
}
export default Visualizer;
