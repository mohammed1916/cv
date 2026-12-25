import OverviewVisual from './OverviewVisual';
import authoredExamples0 from '../../config/examples/collection--612.js';

import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/recordSelectionBatch.js';
import { buildTrace, phases, code, python } from './algorithm';

const definition = { ...definitions[612], examples: authoredExamples0, build: buildTrace, phases, code, python };
const renderVisual = ({ step }) => renderSequenceVisual(step, definition);
const renderReasoning = () => (<><h3>What this achieves</h3><p>{definition.strategy}</p></>);

export default function Problem612Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} />;
}
