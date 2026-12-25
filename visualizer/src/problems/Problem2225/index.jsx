import authoredExamples0 from '../../config/examples/collection--2225.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import OverviewVisual from './OverviewVisual';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/prefixAndEncryptionBatch.js';

const definition = { ...definitions[2225], examples: authoredExamples0 };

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
