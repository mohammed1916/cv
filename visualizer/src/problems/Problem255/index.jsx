import authoredExamples0 from '../../config/examples/collection--255.js';

import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/earlyCanonicalBatch.js';
import OverviewVisual from './OverviewVisual';

const definition = { ...definitions[255], examples: authoredExamples0 };

// Same picture and reasoning panel as SequenceGuidedWorkspace, rendered directly by the guided workspace.
const renderVisual = ({ step }) => renderSequenceVisual(step, definition);

function Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition} renderOverview={() => <OverviewVisual />}
    renderVisual={renderVisual}
    renderReasoning={() => (
      <>
        <h3>What this achieves</h3>
        <p>{definition.strategy}</p>
      </>
    )}
  />;
}

export default Visualizer;
