import authoredExamples0 from '../../config/examples/collection--952.js';

import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { definitions } from '../families/collectionStories/definitionGroups/unionRelationsBatch.js';
import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';

const definition = { ...definitions[952], examples: authoredExamples0 };
function Visualizer() { return <SequenceGuidedWorkspace definition={definition} />; }
export default withProblemStory(Visualizer, storyGuide);
