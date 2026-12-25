import authoredExamples0 from '../../config/examples/collection--2094.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import OverviewVisual from './OverviewVisual';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/pathAndRankingBatch.js';

const definition = { ...definitions[2094], examples: authoredExamples0 };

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
