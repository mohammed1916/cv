import { useMemo } from 'react';
import { StoryGuideContext } from './StoryGuideContext';

// Provides the story guide to the Problem notes (edge cases). It no longer adds a separate "Story" panel:
// the Problem panel and the Why it works panel carry that content.
export default function withProblemStory(Visualizer, guide) {
  function ProblemWithStory(props) {
    const value = useMemo(() => guide, []);
    return <StoryGuideContext.Provider value={value}>
      <Visualizer {...props} />
    </StoryGuideContext.Provider>;
  }
  ProblemWithStory.displayName = `Story(${Visualizer.displayName || Visualizer.name || guide.title})`;
  return ProblemWithStory;
}
