import authoredExamples0 from '../../config/examples/collection--2068.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/distributionAndRobotBatch.js';
import OverviewVisual from './OverviewVisual';

const definition = { ...definitions[2068], examples: authoredExamples0 };

// The family's own picture (renderSequenceVisual) is drawn at each recorded frame; the guided stages supply the rest.
export default function Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ step }) => renderSequenceVisual(step, definition)}
      renderReasoning={() => (
        <>
          <h3>What this achieves</h3>
          <p>{definition.strategy}</p>
        </>
      )}
    />
  );
}
