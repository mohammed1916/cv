import authoredExamples0 from '../../config/examples/collection--1804.js';

import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/trie.js';
import storyGuide from './storyGuide.json';

const definition = { ...definitions[1804], examples: authoredExamples0 };
const renderVisual = ({ step }) => renderSequenceVisual(step, definition);
const renderReasoning = () => (
  <>
    <h3>What this achieves</h3>
    <p>{definition.strategy}</p>
  </>
);

export default function Problem1804Visualizer() {
  return (
    <StoryGuideContext.Provider value={storyGuide}>
      <GuidedProblemWorkspace definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} />
    </StoryGuideContext.Provider>
  );
}
