import authoredExamples0 from '../../config/examples/collection--1774.js';

import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/forward.js';
import storyGuide from './storyGuide.json';

const definition = { ...definitions[1774], examples: authoredExamples0 };
const renderVisual = ({ step }) => renderSequenceVisual(step, definition);
const renderReasoning = () => (
  <>
    <h3>What this achieves</h3>
    <p>{definition.strategy}</p>
  </>
);

export default function Problem1774Visualizer() {
  return (
    <StoryGuideContext.Provider value={storyGuide}>
      <GuidedProblemWorkspace definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} />
    </StoryGuideContext.Provider>
  );
}
