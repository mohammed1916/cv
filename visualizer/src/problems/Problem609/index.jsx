import OverviewVisual from './OverviewVisual';
import authoredExamples0 from '../../config/examples/collection--609.js';

import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/bitsAndTextBatch.js';
import { buildTrace, phases, code, python } from './visualAlgorithm';

const definition = { ...definitions[609], examples: authoredExamples0, build: buildTrace, phases, code, python, pythonStages: undefined };
const renderVisual = ({ step }) => renderSequenceVisual(step, definition);
const renderReasoning = () => (<><h3>What this achieves</h3><p>{definition.strategy}</p></>);

export default function Problem609Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} />;
}
