import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import authoredExamples0 from '../../config/examples/collection--1851.js';
import { definitions } from '../families/collectionStories/definitionGroups/range.js';

const definition = { ...definitions[1851], examples: authoredExamples0 };

// The same picture the sequence family draws for each recorded frame.
const renderVisual = ({ step }) => renderSequenceVisual(step, definition);

export default function Problem1851Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={() => (
        <>
          <h3>What this achieves</h3>
          <p>{definition.strategy}</p>
        </>
      )}
    />
  );
}
