import authoredExamples0 from '../../config/examples/collection--924.js';

import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { definitions } from '../families/collectionStories/definitionGroups/malwareComponentsBatch.js';
import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';

const definition = { ...definitions[924], examples: authoredExamples0 };
function Visualizer() { return <SequenceGuidedWorkspace definition={definition} />; }
export default withProblemStory(Visualizer, storyGuide);
