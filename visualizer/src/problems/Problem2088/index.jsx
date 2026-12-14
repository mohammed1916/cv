import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import authoredExamples0 from '../../config/examples/collection--2088.js';

import { definitions } from '../families/collectionStories/definitionGroups/palindromeAndMeetingBatch.js';
import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';
import { renderPyramidVisual } from './PyramidVisual';

const definition = { ...definitions[2088], examples: authoredExamples0 };

function renderReasoning() {
  return (
    <>
      <h3>What this achieves</h3>
      <p>{definition.strategy}</p>
      <h3>Compare the two passes</h3>
      <p>
        The upright pass grows each pyramid from its apex toward the cells below it; the inverse pass grows toward the cells above. Each pyramid is counted once, from its apex, in the pass that matches its orientation, so the two pass totals are added.
      </p>
      <h3>Try the boundaries</h3>
      <ul>
        {definition.examples.slice(1).map((e) => <li key={e.label}>{e.label}</li>)}
      </ul>
    </>
  );
}

function Visualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={renderPyramidVisual} renderReasoning={renderReasoning} />;
}

export default withProblemStory(Visualizer, storyGuide);
