import OverviewVisual from './OverviewVisual';
import authoredExamples0 from '../../config/examples/collection--510.js';

import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/parentSuccessorBatch.js';

const definition = { ...definitions[510], examples: authoredExamples0 };
const edgeNotes = ["Climb past several right-child ancestors", "The maximum node has no successor", "A single-node tree also has no successor"];

function Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ step }) => renderSequenceVisual(step, definition)}
      renderReasoning={() => (
        <>
          <h3>What this achieves</h3>
          <p>{definition.strategy}</p>
          <ul>{edgeNotes.map(note => <li key={note}>{note}</li>)}</ul>
        </>
      )}
    />
  );
}

export default Visualizer;
